import express from "express";
import {
  adminLogin,
  loginUser,
  registerUse,
} from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/register", registerUse);
userRouter.post("/login", loginUser);
userRouter.post("/admin", adminLogin);

export default userRouter;
