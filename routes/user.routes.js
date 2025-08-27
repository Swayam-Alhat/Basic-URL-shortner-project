import express from "express";
import { userSignUp, userLogin } from "../controllers/user.controllers.js";
const userRouter = express.Router();

userRouter.post("/", userSignUp);

userRouter.post("/login", userLogin);

export default userRouter;
