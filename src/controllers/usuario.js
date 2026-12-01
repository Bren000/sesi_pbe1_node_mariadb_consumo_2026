
const conexao = require('../db');
const bcrypt = require('bcryptjs');

// Listar usuarios
async function listar(req, res) {
    try {
        const [resultado] = await conexao.query(
            'SELECT id, nome, email FROM usuario'
        );

        res.json(resultado);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Buscar usuario por ID
async function buscar(req, res) {
    try {
        const { id } = req.params;

        const [resultado] = await conexao.query(
            'SELECT id, nome, email FROM usuario WHERE id = ?',
            [id]
        );

        res.json(resultado);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Cadastrar usuario
async function cadastrar(req, res) {
    try {
        const { nome, email, senha } = req.body;

        const senhaHash = await bcrypt.hash(senha, 10);

        const [resultado] = await conexao.query(
            'INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senhaHash]
        );

        res.status(201).json({
            mensagem: 'Usuario cadastrado!',
            id: resultado.insertId
        });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Atualizar usuario
async function atualizar(req, res) {
    try {
        const { id } = req.params;
        const { nome, email, senha } = req.body;

        await conexao.query(
            'UPDATE usuario SET nome = ?, email = ?, senha = ? WHERE id = ?',
            [nome, email, senha, id]
        );

        res.json({ mensagem: 'Usuario atualizado!' });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Excluir usuario
async function excluir(req, res) {
    try {
        const { id } = req.params;

        await conexao.query(
            'DELETE FROM usuario WHERE id = ?',
            [id]
        );

        res.json({ mensagem: 'Usuario excluido!' });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Login
async function login(req, res) {
    try {
        const { email, senha } = req.body;

        const [resultado] = await conexao.query(
            'SELECT * FROM usuario WHERE email = ?',
            [email]
        );

        if (resultado.length === 0) {
            return res.status(401).json({
                mensagem: 'Email ou senha incorretos'
            });
        }

        const usuario = resultado[0];

        let senhaValida = false;

        if (usuario.senha.startsWith('$2')) {
            senhaValida = await bcrypt.compare(senha, usuario.senha);
        }

        if (!senhaValida) {
            return res.status(401).json({
                mensagem: 'Email ou senha incorretos'
            });
        }

        res.json({
            mensagem: 'Login realizado com sucesso!',
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });

    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

module.exports = {
    listar,
    buscar,
    cadastrar,
    atualizar,
    excluir,
    login
};
