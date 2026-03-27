import pool from "../config/database.config.js";

export const createComment = async (req, res) => {
  const { text, post_id, user_id } = req.body;
  const { rows: data } = await pool.query(
    `
        INSERT INTO comments (text, post_id, user_id)
        VALUES ($1, $2, $3)
        RETURNING *
    `,
    [text, post_id, user_id],
  );

  res.json({
    success: true,
    data,
  });
};

export const getPostComments = async (req, res) => {
  const { id } = req.params;
  const { rows: comments } = await pool.query(
    `
        SELECT * FROM comments
        WHERE post_id = ${id}
    `,
  );

  res.json({
    success: true,
    data: comments,
  });
};

export const deleteComment = async (req, res) => {
  const { id } = req.params;

  await pool.query(
    `
        DELETE FROM comments
        WHERE id = ${id}
    `,
  );

  res.status(204).send();
};