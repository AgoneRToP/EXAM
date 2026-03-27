import pool from "../config/database.config.js";

export const createPost = async (req, res) => {
  const { title, content, user_id } = req.body;
  const { rows: data } = await pool.query(
    `
        INSERT INTO posts (title, content, user_id)
        VALUES ($1, $2, $3)
        RETURNING *
    `,
    [title, content, user_id],
  );

  res.json({
    success: true,
    data,
  });
};

export const getAllPosts = async (req, res) => {
  const { rows: posts } = await pool.query(
    `
        SELECT * FROM posts
    `,
  );

  res.json({
    success: true,
    data: posts,
  });
};

export const getOnePost = async (req, res) => {
  const { id } = req.params;
  const { rows: posts } = await pool.query(
    `
        SELECT * FROM posts
        WHERE id = ${id}
    `,
  );

  res.json({
    success: true,
    data: posts,
  });
};

export const changePost = async (req, res) => {
  const { id } = req.params;
  const { title, content, user_id } = req.body;
  const { rows: posts } = await pool.query(
    `
        UPDATE posts
        SET title = $1, content = $2, user_id = $3
        WHERE id = ${id}
    `,
    [title, content, user_id],
  );

  res.status(204).send();

  res.json({
    success: true,
    data: posts,
  });
};

export const deletePost = async (req, res) => {
  const { id } = req.params;

  await pool.query(
    `
        DELETE FROM posts
        WHERE id = ${id}
    `,
  );

  res.status(204).send();
};
