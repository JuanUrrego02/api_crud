const { Router } = require('express');

const router = Router();

const { usuariosGet, usuariosPost, usuariosPut, usuariosDelete, promGet } =
require('../controllers/usuario');

router.get('/', usuariosGet);
router.get('/promedio', promGet);

router.post('/', usuariosPost);
router.put('/', usuariosPut);
router.delete('/', usuariosDelete);

module.exports = router;