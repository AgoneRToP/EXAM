import pool from "../config/database.config.js";

export const createLike = async (req, res) => {
  const { user_id } = req.body;
  const { id } = req.params;
  const { rows: data } = await pool.query(
    `
        INSERT INTO likes (post_id, user_id)
        VALUES ($1, $2)
        RETURNING *
    `,
    [id, user_id],
  );

  res.json({
    success: true,
    data,
  });
};

export const deleteLike = async (req, res) => {
  const { id } = req.params;

  await pool.query(
    `
        DELETE FROM likes
        WHERE post_id = ${id}
    `,
  );

  res.status(204).send();
};