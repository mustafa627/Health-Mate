import express from "express";
import { signUp, login, getProfile } from "../controller/auth.js";
import { authenticateToken,   } from "../midddleware/auth.js";

const authRouter = express.Router();

authRouter.post("/sign-up", signUp);
authRouter.post("/login", login);

authRouter.get("/profile", authenticateToken, getProfile);

export { authRouter };
