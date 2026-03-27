import { Router } from "express";
import { createLike, deleteLike } from "../controllers/likes.controller.js";

const likeRouter = Router();

likeRouter.post("/posts/:id/like", createLike).delete("/posts/:id/like", deleteLike);

export default likeRouter;
