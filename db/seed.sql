USE campfix;

INSERT INTO users (name, email, password, role) VALUES
('Admin', 'admin@campfix.edu', '$2a$10$C6UzMDM.H6dfI/f/IKcEeOxrYv2r7ZPz7YwY6zA2rQ9aQjvQxV9lO', 'admin'),
('Authority', 'authority@campfix.edu', '$2a$10$C6UzMDM.H6dfI/f/IKcEeOxrYv2r7ZPz7YwY6zA2rQ9aQjvQxV9lO', 'authority');
-- Note: the sample bcrypt hash is not a real password; replace during real setup.
