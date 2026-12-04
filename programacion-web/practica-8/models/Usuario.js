const mongoose = require('mongoose')

// Define los campos del usuario y hace que el email sea único.
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
})

module.exports = mongoose.model('Usuario', usuarioSchema)
