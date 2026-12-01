
const conexao = require('../db');

// Listar consumos
async function listar(req, res) {
    try {
        const [resultado] = await conexao.query(
            'SELECT * FROM consumo'
        );

        res.json(resultado);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Buscar consumo por ID
async function buscar(req, res) {
    try {
        const { id } = req.params;

        const [resultado] = await conexao.query(
            'SELECT * FROM consumo WHERE id = ?',
            [id]
        );

        res.json(resultado);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Cadastrar consumo
async function cadastrar(req, res) {
    try {
        const {
            usuarioId,
            local,
            equipamento,
            consumoKwh,
            mesReferencia,
            status
        } = req.body;

        const [resultado] = await conexao.query(
            `INSERT INTO consumo
            (usuarioId, local, equipamento, consumoKwh, mesReferencia, status)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [usuarioId, local, equipamento, consumoKwh, mesReferencia, status]
        );

        res.status(201).json({
            mensagem: 'Consumo cadastrado!',
            id: resultado.insertId
        });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Atualizar consumo
async function atualizar(req, res) {
    try {
        const { id } = req.params;

        const {
            usuarioId,
            local,
            equipamento,
            consumoKwh,
            mesReferencia,
            status
        } = req.body;

        await conexao.query(
            `UPDATE consumo SET
            usuarioId = ?,
            local = ?,
            equipamento = ?,
            consumoKwh = ?,
            mesReferencia = ?,
            status = ?
            WHERE id = ?`,
            [usuarioId, local, equipamento, consumoKwh, mesReferencia, status, id]
        );

        res.json({ mensagem: 'Consumo atualizado!' });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Excluir consumo
async function excluir(req, res) {
    try {
        const { id } = req.params;

        await conexao.query(
            'DELETE FROM consumo WHERE id = ?',
            [id]
        );

        res.json({ mensagem: 'Consumo excluido!' });
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

// Média de consumo
async function media(req, res) {
    try {
        const [resultado] = await conexao.query(
            'SELECT AVG(consumoKwh) AS mediaConsumo FROM consumo'
        );

        res.json(resultado[0]);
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
    media
};
