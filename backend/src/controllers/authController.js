import { User } from "../models/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    const token = jwt.sign(
      { id: user._id, username: user.name, email: user.email },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.json({ name: name, email: email, token });
  } catch (error) {
    console.log(error);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "user not found" });
    }
    const success = await bcrypt.compare(password, user.password);
    if (success) {
      const token = jwt.sign(
        { id: user._id, username: user.name, email: user.email },
        process.env.JWT_SECRET,
        {
          expiresIn: "7d",
        },
      );
      res.json({ name: user.name, email, token });
    } else {
      return res.status(401).json({ error: "wrong id or password" });
    }
  } catch (error) {
    console.log(error);
  }
};
