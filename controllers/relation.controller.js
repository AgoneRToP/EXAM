import pool from "../config/database.config.js";

export const getUserPosts = async (req, res) => {
  const { id } = req.params;
  const { rows: users } = await pool.query(
    `
        SELECT u.name, p.title, p.content
        FROM users u
        JOIN posts p ON u.id = p.user_id
        WHERE u.id = ${id}
    `,
  );

  res.json({
    success: true,
    data: users,
  });
};

export const getPostComments = async (req, res) => {
  const { id } = req.params;
  const { rows: users } = await pool.query(
    `
        SELECT 
            u1.name AS author_name, 
            p.title, 
            p.content, 
            u2.name AS commenter_name, 
            c.text 
        FROM users u1 
        JOIN posts p ON u1.id = p.user_id 
        JOIN comments c ON p.id = c.post_id 
        JOIN users u2 ON c.user_id = u2.id 
        WHERE p.id = ${id}
    `,
  );

  res.json({
    success: true,
    data: users,
  });
};