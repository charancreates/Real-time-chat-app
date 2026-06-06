import express from "express";
import "dotenv/config";
import { createServer } from "http";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import { Server } from "socket.io";
import { logger } from "./middleware/logger.js";
import { Message } from "./models/messageSchema.js";

const app = express();
const port = process.env.PORT || 3000;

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
    await Message.create();
  });
  socket.on("join", async (room) => {
    socket.join(room);
  });
  socket.on("disconnect", () => {
    socket.disconnect();
  });
});

app.use(logger);
app.use(express.json());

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
