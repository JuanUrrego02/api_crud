const { Schema, model } = require('mongoose');

const AeropuertoSchema = Schema({

    nombre_a: {
        type: String,
        required: [true, 'El nombre del aeropuerto es obligatorio']
    },

    direccion_a: {
        type: String,
        required: [true, 'La dirección es obligatoria']
    },

    ciudad_a: {
        type: String,
        required: [true, 'La ciudad es obligatoria']
    },

    pais_a: {
        type: String,
        required: [true, 'El país es obligatorio']
    },

    num_pistas: {
        type: Number,
        required: [true, 'El número de pistas es obligatorio']
    },

    telefono: {
        type: String,
        required: [true, 'El teléfono es obligatorio']
    }

});

module.exports = model('Aeropuerto', AeropuertoSchema);