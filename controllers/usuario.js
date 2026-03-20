const {response} = require('express');
const bcrypt = require('bcryptjs');
const Usuario = require('../modules/usuario');

const usuariosGet = async (req,res =response) =>{
    const {q,nombre_a, page=1, limit} = req.query;
    const usuarios = await Usuario.find();

    res.json({
        usuarios
    });
}

const promGet = async (req,res =response) =>{
    const {q,nombre_a, page=1, limit} = req.query;
    const usuarios = await Usuario.find();

    res.json({
        q,
        nombre_a,
        page,
        limit,
        usuarios,
    });
}

const usuariosPost = async(req,res = response) =>{
    const body = req.body;

    let msg = "";

    const usuario = new Usuario(body);

    const {nombre_a, direccion_a, ciudad_a, pais_a, num_pistas, telefono} = req.body;

    try{

        const salt = bcrypt.genSaltSync(10);

        usuario.password = bcrypt.hashSync(nombre_a, salt);

        await usuario.save();

        msg = "Aeropuerto Registrado";

    }catch (error){

        console.log(error);

        if(error.name==="ValidationError"){
            console.error(Object.values(error.errors).map(val =>val.message));
            msg = Object.values(error.errors).map(val => val.message);
        }

    }

    console.log(msg);

    res.json({
        msg: msg
    });
}

const usuariosPut = async(req, res =response) =>{

    console.log(req.body);

    const {nombre_a, direccion_a, ciudad_a, pais_a, num_pistas, telefono} = req.body;

    await Usuario.findOneAndUpdate(
        {nombre_a:nombre_a},
        {
            direccion_a,
            ciudad_a,
            pais_a,
            num_pistas,
            telefono
        }
    );

    res.json({
        msg: "Aeropuerto Modificado"
    });
}

const usuariosDelete = async(req, res =response) =>{

    const {nombre_a} = req.body;

    await Usuario.findOneAndDelete({nombre_a:nombre_a});

    res.json({
        msg: "Aeropuerto Eliminado"
    });
}

module.exports ={
usuariosGet,
usuariosPost,
usuariosPut,
usuariosDelete,
promGet
}