import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";

const app = express();
const port = process.env.PORT || 3000;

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

app.listen(port, () => {
  console.log("server is running");
});
