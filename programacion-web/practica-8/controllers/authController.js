const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// Devuelve los datos del usuario que se pueden incluir en la respuesta.
function datosUsuario({ _id, nombre, email }) {
    return { _id, nombre, email }
}

// Registra al usuario y guarda el hash de la contraseña.
async function registrarUsuario(req, res) {
    const { nombre, email, password } = req.body || {}

    if (typeof nombre !== 'string' || !nombre.trim() ||
        typeof email !== 'string' || !email.trim() ||
        typeof password !== 'string' || !password) {
        return res.status(400).json({ mensaje: 'nombre, email y password son obligatorios' })
    }

    try {
        const usuarioExistente = await Usuario.findOne({ email })
        if (usuarioExistente) {
            return res.status(409).json({ mensaje: 'El email ya está registrado' })
        }

        const hash = await bcrypt.hash(password, 10)
        const usuario = await Usuario.create({ nombre, email, password: hash })
        res.status(201).json({ mensaje: 'Usuario registrado', usuario: datosUsuario(usuario) })
    } catch (error) {
        // El índice también rechaza el email si dos registros llegan al mismo tiempo.
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'El email ya está registrado' })
        }

        res.status(500).json({ mensaje: 'Error interno del servidor' })
    }
}

// Comprueba las credenciales y genera un token válido por una hora.
async function iniciarSesion(req, res) {
    const { email, password } = req.body || {}

    if (typeof email !== 'string' || !email.trim() ||
        typeof password !== 'string' || !password) {
        return res.status(400).json({ mensaje: 'email y password son obligatorios' })
    }

    try {
        const usuario = await Usuario.findOne({ email })
        if (!usuario || !(await bcrypt.compare(password, usuario.password))) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' })
        }

        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: '1h' })
        res.status(200).json({ mensaje: 'Login exitoso', token, usuario: datosUsuario(usuario) })
    } catch {
        res.status(500).json({ mensaje: 'Error interno del servidor' })
    }
}

module.exports = { registrarUsuario, iniciarSesion }
