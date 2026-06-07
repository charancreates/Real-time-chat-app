import mongoose, { Schema } from "mongoose";

const messageSchema = mongoose.Schema({
  text: { type: String, required: true },
  room: { type: String },
  user: { type: Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
});

export const Message = mongoose.model("Message", messageSchema);
