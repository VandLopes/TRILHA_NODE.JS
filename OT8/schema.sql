CREATE DATABASE IF NOT EXISTS seguranca_demo;
USE seguranca_demo;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL
);

INSERT INTO usuarios (nome, email, senha) VALUES
('Ana Silva', 'ana@exemplo.com', 'senha123'),
('Bruno Souza', 'bruno@exemplo.com', 'senha456'),
('Carla Pereira', 'carla@exemplo.com', 'senha789');
