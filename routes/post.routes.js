import { Router } from "express";
import {
  changePost,
  createPost,
  deletePost,
  getAllPosts,
  getOnePost,
} from "../controllers/posts.controller.js";

const postRouter = Router();

postRouter
  .post("/posts", createPost)
  .get("/posts", getAllPosts)
  .get("/posts/:id", getOnePost)
  .put("/posts/:id", changePost)
  .delete("/posts/:id", deletePost);

export default postRouter;
