CREATE DATABASE exam;

\c exam

-- Insert Users
INSERT INTO users (name, email) VALUES 
('Alice Johnson', 'alice@example.com'),
('Bob Smith', 'bob@example.com'),
('Charlie Brown', 'charlie@example.com');

-- Insert Posts
INSERT INTO posts (title, content, user_id) VALUES 
('My First Post', 'Hello world, this is Alice!', 1),
('Database Tips', 'SQL is powerful and fun to learn.', 1),
('Travel Journal', 'I visited the mountains today.', 2);

-- Insert Comments
INSERT INTO comments (text, post_id, user_id) VALUES 
('Great start, Alice!', 1, 2),
('Thanks for the tips!', 2, 3),
('Looks beautiful!', 3, 1),
('Welcome, Alice!', 1, 3);