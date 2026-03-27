import { Router } from "express";
import {
  createComment,
  deleteComment,
  getPostComments,
} from "../controllers/comments.controller.js";

const commentRouter = Router();

commentRouter
  .post("/comments", createComment)
  .get("/posts/:id/comments", getPostComments)
  .delete("/comments", deleteComment);

export default commentRouter;
