
const express = require('express');
const cors = require('cors');

const routes = require('./src/routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', routes);

app.get('/', (req, res) => {
    res.send('API de Gestão de Energia funcionando!');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
