require('dotenv').config({ quiet: true })

const express = require('express')
const mongoose = require('mongoose')
const Usuario = require('./models/Usuario')
const authRoutes = require('./routes/authRoutes')
const productoRoutes = require('./routes/productoRoutes')

const app = express()
const PORT = process.env.PORT || 3000

// Lee el cuerpo JSON y monta las rutas de la API.
app.use(express.json())
app.use('/auth', authRoutes)
app.use('/productos', productoRoutes)

// Devuelve 400 si el cuerpo de la petición tiene JSON inválido.
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ mensaje: 'El cuerpo de la peticion debe ser JSON valido' })
    }

    res.status(500).json({ mensaje: 'Error interno del servidor' })
})

// Conecta a MongoDB y prepara el índice de emails antes de recibir peticiones.
async function iniciarServidor() {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        await Usuario.init()
        console.log('Conectado a MongoDB')
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error.message)
        process.exit(1)
    }
}

iniciarServidor()
