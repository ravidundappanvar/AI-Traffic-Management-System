-- Dummy SQL file for prototype
CREATE DATABASE IF NOT EXISTS traffic_management;
USE traffic_management;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL
);

INSERT INTO users (username, password, role) VALUES ('admin', 'password', 'admin');

CREATE TABLE traffic_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    intersection_id VARCHAR(50),
    vehicle_count INT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);
