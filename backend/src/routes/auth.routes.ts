import { Router } from "express";
import {
  forgotPassword,
  googleLogin,
  login,
  logout,
  refresh,
  register,
  resetPassword,
  verifyEmail
} from "../controllers/auth.controller.js";

export const authRouter = Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/refresh", refresh);
authRouter.post("/logout", logout);
authRouter.post("/google", googleLogin);
authRouter.get("/verify-email", verifyEmail);
authRouter.post("/forgot-password", forgotPassword);
authRouter.post("/reset-password", resetPassword);
