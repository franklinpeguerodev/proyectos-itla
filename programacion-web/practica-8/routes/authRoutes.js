const express = require('express')
const { registrarUsuario, iniciarSesion } = require('../controllers/authController')

const router = express.Router()

// Rutas públicas para crear una cuenta e iniciar sesión.
router.post('/registro', registrarUsuario)
router.post('/login', iniciarSesion)

module.exports = router
