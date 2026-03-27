import { Router } from "express";
import { getUserPosts, getPostComments } from "../controllers/relation.controller.js";

const relationRouter = Router;

relationRouter
  .get("/users/:id/posts", getUserPosts)
  .get("/posts/:id/comments", getPostComments);

export default relationRouter;
