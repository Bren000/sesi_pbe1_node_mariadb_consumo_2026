
DROP DATABASE IF EXISTS gestao_consumo;

CREATE DATABASE gestao_consumo;

USE gestao_consumo;

-- Tabela usuario
CREATE TABLE usuario (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL
);

-- Tabela consumo
CREATE TABLE consumo (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    usuarioId INT NOT NULL,
    local VARCHAR(100) NOT NULL,
    equipamento VARCHAR(50) NOT NULL,
    consumoKwh DECIMAL(10,2) NOT NULL,
    mesReferencia VARCHAR(15) NOT NULL,
    status ENUM('Baixo','Normal','Elevado') DEFAULT 'Baixo' NOT NULL
);

ALTER TABLE consumo
ADD CONSTRAINT fk_registra
FOREIGN KEY (usuarioId) REFERENCES usuario(id);

-- Inserindo usuarios
INSERT INTO usuario (nome, email, senha) VALUES
('Jacinto Penna', 'jacinto@email.com', PASSWORD('senha123')),
('Fujiro Nakombi', 'fujiro@email.com', PASSWORD('senha123')),
('Lindo Omar', 'lindo@email.com', PASSWORD('senha123'));

-- Inserindo consumos
INSERT INTO consumo
(usuarioId, local, equipamento, consumoKwh, mesReferencia, status)
VALUES
(1, 'Sala de aula do 1 ano B', 'Ar condicionado', 185.4, '2026-09', 'Elevado'),
(1, 'Sala de aula do 1 ano B', 'Projetor multimidia', 85.4, '2026-09', 'Normal'),
(2, 'Sala de aula do 1 ano B', 'Computador do professor', 45.1, '2026-09', 'Baixo'),
(2, 'Sala de aula do 1 ano A', 'Ar condicionado', 190.1, '2026-09', 'Elevado'),
(3, 'Sala de aula do 1 ano A', 'Projetor multimidia', 86.1, '2026-09', 'Normal');

-- Consultas para testar
SELECT * FROM usuario;

SELECT * FROM consumo;

SHOW TABLES;
