const { Router } = require('express');
const router = Router();

// Importamos la función login desde el controlador
const { login } = require('../controllers/usuario'); 

// Definimos la ruta POST para el login
router.post('/login', login);

// ¡IMPORTANTE! Exportamos el router, no la función
module.exports = router;