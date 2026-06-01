-- V2: Seed Data

-- Insert roles
INSERT IGNORE INTO roles (name) VALUES ('ROLE_ADMIN'), ('ROLE_TEACHER'), ('ROLE_STUDENT');

-- Insert default admin user (password: Admin@123)
-- BCrypt hash of 'Admin@123'
INSERT IGNORE INTO users (id, username, email, password, first_name, last_name, is_enabled)
VALUES (1, 'admin', 'admin@sms.edu',
        '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeuEkxMV9fJKPsNv6',
        'System', 'Administrator', TRUE);

-- Assign ADMIN role to admin user
INSERT IGNORE INTO user_roles (user_id, role_id)
SELECT 1, id FROM roles WHERE name = 'ROLE_ADMIN';

-- Insert sample teacher user (password: Teacher@123)
INSERT IGNORE INTO users (id, username, email, password, first_name, last_name, is_enabled)
VALUES (2, 'teacher1', 'teacher1@sms.edu',
        '$2a$12$8MVhVGOxPWGm3XMiZXwZY.KaV1UBXsMXKdnf3.7YBz9v6LIzUmkf6',
        'John', 'Smith', TRUE);

INSERT IGNORE INTO user_roles (user_id, role_id)
SELECT 2, id FROM roles WHERE name = 'ROLE_TEACHER';

-- Insert departments
INSERT IGNORE INTO departments (id, name, code, description) VALUES
(1, 'Computer Science', 'CS', 'Department of Computer Science and Engineering'),
(2, 'Mathematics', 'MATH', 'Department of Mathematics and Statistics'),
(3, 'Physics', 'PHY', 'Department of Physics and Applied Sciences'),
(4, 'Business Administration', 'BBA', 'Department of Business and Management');

-- Insert sample courses
INSERT IGNORE INTO courses (code, name, description, credit_hours, department_id, teacher_id, max_students, semester, academic_year, status)
VALUES
('CS101', 'Introduction to Programming', 'Fundamentals of programming using Python', 3, 1, 2, 60, 'Fall', '2024-25', 'ACTIVE'),
('CS201', 'Data Structures', 'Arrays, LinkedLists, Trees, Graphs', 4, 1, 2, 50, 'Fall', '2024-25', 'ACTIVE'),
('MATH101', 'Calculus I', 'Differential and integral calculus', 4, 2, NULL, 70, 'Fall', '2024-25', 'ACTIVE'),
('CS301', 'Database Systems', 'Relational databases and SQL', 3, 1, 2, 45, 'Spring', '2024-25', 'ACTIVE');
