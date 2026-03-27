import { Router } from "express";
import {
  createUser,
  getAllUsers,
  getOneUser,
} from "../controllers/users.controller.js";

const userRouter = Router();

userRouter
  .post("/users", createUser)
  .get("/users", getAllUsers)
  .get("/users/:id", getOneUser);

export default userRouter;
