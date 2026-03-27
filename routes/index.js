import { Router } from "express";
import userRouter from "./user.routes.js";
import postRouter from "./post.routes.js";
import commentRouter from "./comment.routes.js";
import likeRouter from "./like.routes.js";
import relationRouter from "./relation.routes.js";

const apiRouter = Router();

apiRouter.use(
  userRouter,
  postRouter,
  commentRouter,
  likeRouter,
  relationRouter,
);

export default apiRouter;
