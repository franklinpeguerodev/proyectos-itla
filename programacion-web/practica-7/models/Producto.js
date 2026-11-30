const mongoose = require('mongoose')

// Esquema de un producto de la tienda
const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },
    descripcion: {
        type: String,
        required: [true, 'La descripcion es obligatoria']
    },
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    creadoEn: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model('Producto', productoSchema)
