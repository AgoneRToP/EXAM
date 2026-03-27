import express from "express";
import apiRouter from "./routes/index.js";

const app = express();

app.use(express.json());

app.use("/blog_platform_api", apiRouter);

const PORT = 2469;
app.listen(PORT, () => {
  console.log(`listening on ${PORT}
        http://localhost:${PORT}/blog_platform_api`);
});
