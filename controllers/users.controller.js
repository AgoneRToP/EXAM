import pool from "../config/database.config.js";

export const createUser = async (req, res) => {
  const { name, email } = req.body;
  const { rows: data } = await pool.query(
    `
        INSERT INTO users (name, email)
        VALUES ($1, $2)
        RETURNING *
    `,
    [name, email],
  );

  res.json({
    success: true,
    data,
  });
};

export const getAllUsers = async (req, res) => {
  const { rows: users } = await pool.query(
    `
        SELECT * FROM users
    `,
  );

  res.json({
    success: true,
    data: users,
  });
};

export const getOneUser = async (req, res) => {
  const { id } = req.params;
  const { rows: users } = await pool.query(
    `
        SELECT * FROM users
        WHERE id = ${id}
    `,
  );

  res.json({
    success: true,
    data: users,
  });
};
