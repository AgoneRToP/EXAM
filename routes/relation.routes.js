import { Router } from "express";
import { getUserPosts } from "../controllers/relation.controller";
import { getPostComments } from "../controllers/comments.controller";

const relationRouter = Router;

relationRouter
  .get("/users/:id/posts", getUserPosts)
  .get("/posts/:id/comments", getPostComments);

export default relationRouter;
