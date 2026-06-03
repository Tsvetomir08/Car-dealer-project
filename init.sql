CREATE DATABASE IF NOT EXISTS carsdb;

USE carsdb;

CREATE TABLE IF NOT EXISTS cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    brand VARCHAR(50),
    model VARCHAR(50),
    price DECIMAL(10,2)
);

INSERT INTO cars (brand, model, price) VALUES
('BMW', '320d', 28000),
('Audi', 'A4', 32000),
('Mercedes', 'C220', 39000);