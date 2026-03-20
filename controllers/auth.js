const Usuario = require('../modules/usuario')
const bcrypt = require('bcryptjs')

async function comparePassword(plaintextPassword, hash) {
    const result = await bcrypt.compare(plaintextPassword, hash);
    return result;
}

const login = async (req, res) => {

    const { nombre_a, password } = req.body

    try {

        const usuario = await Usuario.findOne({ nombre_a })

        if (!usuario) {
            return res.status(400).json({
                msg: "Aeropuerto no encontrado"
            })
        }

        const resultado = await comparePassword(password, usuario.password)

        if (resultado === true) {
            return res.status(200).json({
                msg: "Acceso correcto",
                usuario
            })
        } else {
            return res.status(400).json({
                msg: "Password incorrecto"
            })
        }

    } catch (err) {

        return res.status(500).json({
            msg: "Contacte al administrador"
        })

    }
}

module.exports = {
    login
}