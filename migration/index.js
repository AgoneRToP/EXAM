import pool from "../config/database.config.js";

export const TABLE_SCHEMAS = `
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    email VARCHAR(256) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(256) NOT NULL,
    content TEXT NOT NULL,
    user_id INT REFERENCES users(id)
    ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS comments (
    id SERIAL PRIMARY KEY,
    text TEXT NOT NULL,
    post_id INT REFERENCES posts(id)
    ON DELETE CASCADE,
    user_id INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

CREATE TABLE IF NOT EXISTS likes (
    post_id INT REFERENCES posts(id),
    user_id INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, post_id)
);
`;

async function migrateSchema() {
  const client = await pool.connect();
  try {
    await client.query(TABLE_SCHEMAS);
    console.log("ALL TABLES MIGRATE TRUE");
  } catch (error) {
    console.log("ALL TABLES MIGRATE FALSE", error);
  } finally {
    client.release();
  }
}

await migrateSchema();