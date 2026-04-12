-- Learnify Database Setup for XAMPP MySQL
-- E-Learning Platform

CREATE DATABASE IF NOT EXISTS my_app_db;
USE my_app_db;

-- Users Table (with profile image)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    profile_image VARCHAR(255) DEFAULT 'default.png',
    role ENUM('student', 'instructor') DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Courses Table
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    thumbnail VARCHAR(255),
    instructor VARCHAR(100),
    category VARCHAR(50),
    duration VARCHAR(50),
    level VARCHAR(50) DEFAULT 'Beginner',
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Enrollments Table
CREATE TABLE IF NOT EXISTS enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    progress INT DEFAULT 0,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_accessed TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (user_id, course_id)
);

-- Insert Sample Courses
INSERT INTO courses (title, description, thumbnail, instructor, category, duration, level) VALUES
('HTML Fundamentals', 'Master the building blocks of web development. Learn HTML5 semantics, forms, tables, and best practices for creating structured webpages.', 'html.png', 'Kavana B Raj', 'Web Development', '10 hours', 'Beginner'),
('Python Programming', 'Learn Python from scratch. Cover variables, functions, OOP, and build real projects.', 'python.png', 'Kavana B Raj', 'Programming', '15 hours', 'Beginner'),
('Java for Beginners', 'Start your programming journey with Java. Learn OOP concepts and build applications.', 'java.png', 'Kavana B Raj', 'Programming', '12 hours', 'Beginner'),
('Web Development Full Stack', 'Complete web development bootcamp covering HTML, CSS, JS, PHP, and MySQL.', 'web.png', 'Kavana B Raj', 'Web Development', '25 hours', 'Intermediate');

-- Add profile_image column if users table exists (for existing databases)
-- ALTER TABLE users ADD COLUMN profile_image VARCHAR(255) DEFAULT 'default.png';
-- ALTER TABLE users ADD COLUMN role ENUM('student', 'instructor') DEFAULT 'student';
