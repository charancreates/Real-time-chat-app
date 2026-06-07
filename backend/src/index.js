import express from "express";
import "dotenv/config";
import { createServer } from "http";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import { Server } from "socket.io";
import { logger } from "./middleware/logger.js";
import { Message } from "./models/messageSchema.js";
import jwt from "jsonwebtoken";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

const httpserver = createServer(app);
const io = new Server(httpserver, {
  cors: {
    origin: "*",
  },
});

io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) return next(new Error("no token"));

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = decoded;
    next();
  } catch (error) {
    next(new Error("invalid token"));
  }
});

const onlineUsers = {};
io.on("connection", (socket) => {
  console.log("connected", socket.user.username);
  socket.on("message", async (data) => {
    await Message.create({
      text: data.text,
      room: data.room,
      user: socket.user.id,
    });
    io.to(data.room).emit("message", {
      text: data.text,
      username: socket.user.username,
    });
  });
  socket.on("join", async (room) => {
    socket.join(room);
    onlineUsers[socket.id] = { username: socket.user.username, room };
    const messages = await Message.find({ room })
      .populate("user", "name")
      .sort({ createdAt: -1 })
      .limit(20);
    console.log(Object.values(onlineUsers));
    const roomUsers = Object.values(onlineUsers).filter((u) => u.room === room);
    io.to(room).emit("onlineUsers", roomUsers);

    socket.emit("history", messages);
  });
  socket.on("disconnect", () => {
    const room = onlineUsers[socket.id]?.room;
    delete onlineUsers[socket.id];
    if (room) {
      const roomUsers = Object.values(onlineUsers).filter(
        (u) => u.room === room,
      );
      io.to(room).emit("onlineUsers", roomUsers);
    }
    console.log("user disconnected");
  });
});

app.use(express.json());
app.use(logger);

async function ConnectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected");
  } catch (error) {
    console.error(error);
  }
}
ConnectDB();

app.use("/auth", authRoutes);

httpserver.listen(port, () => {
  console.log("server is running");
});
