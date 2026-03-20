require('dotenv').config();
const express = require('express');
const { dbConnection } = require('./database/config');

const app = express();

dbConnection();
app.use(express.json());

const aeropuertosRoutes = require('./routes/usuarios');
app.use('/api/usuarios', aeropuertosRoutes);

app.get('/', (req, res) => {
    res.send('API funcionando correctamente');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Servidor corriendo en puerto', PORT);
});