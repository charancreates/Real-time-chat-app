import { Router } from "express";
import { login, register } from "../controllers/authController.js";

const authRoutes = Router();

authRoutes.route("/register").post(register);
authRoutes.route("/login").post(login);

export default authRoutes;
