import express from "express";
import { signinUser, signupUser } from "../controllers/userController.js";
const userRouter = express.Router();

userRouter.post("/signin", signinUser);
userRouter.post("/signup", signupUser);

export default userRouter;
