-- Drop tables if they exist
DROP TABLE IF EXISTS employees;
DROP TABLE IF EXISTS users;

-- Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'employee'))
);

-- Create employees table
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(100),
    position VARCHAR(100),
    hire_date DATE,
    user_id INTEGER REFERENCES users(id)
);

-- Insert admin user
-- Password for admin@edms.com is "admin123"
INSERT INTO users (email, password, role) VALUES
('admin@edms.com', '$2b$10$xNguddrRzG3nc1R4whOGJ.PpQZIGNjAYO3ibo/Ev9kPUMvGfCtcaG', 'admin');

-- Insert sample employees
-- Link the first employee to the admin user
INSERT INTO employees (first_name, last_name, email, phone, department, position, hire_date, user_id) VALUES
('John', 'Doe', 'john.doe@example.com', '123-456-7890', 'Engineering', 'Software Engineer', '2023-01-15', 1),
('Jane', 'Smith', 'jane.smith@example.com', '098-765-4321', 'Marketing', 'Marketing Manager', '2022-03-20', NULL),
('Peter', 'Jones', 'peter.jones@example.com', '555-555-5555', 'Sales', 'Sales Representative', '2023-05-10', NULL),
('Mary', 'Johnson', 'mary.johnson@example.com', '111-222-3333', 'Human Resources', 'HR Coordinator', '2021-11-01', NULL),
('Chris', 'Lee', 'chris.lee@example.com', '444-555-6666', 'Engineering', 'QA Tester', '2023-08-22', NULL),
('Patricia', 'Brown', 'patricia.brown@example.com', '777-888-9999', 'Finance', 'Accountant', '2020-07-15', NULL),
('Robert', 'Davis', 'robert.davis@example.com', '222-333-4444', 'IT', 'System Administrator', '2023-09-01', NULL),
('Linda', 'Miller', 'linda.miller@example.com', '666-777-8888', 'Engineering', 'UI/UX Designer', '2022-12-10', NULL),
('David', 'Wilson', 'david.wilson@example.com', '999-000-1111', 'Sales', 'Sales Manager', '2021-02-28', NULL),
('Jennifer', 'Moore', 'jennifer.moore@example.com', '333-444-5555', 'Marketing', 'Content Strategist', '2023-10-05', NULL);