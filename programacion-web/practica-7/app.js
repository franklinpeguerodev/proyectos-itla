// Carga las variables del archivo .env (MONGODB_URI, PORT)
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

// Responde un error de validacion, de formato de id o inesperado
function responderError(res, error) {
    if (error.name === 'ValidationError') {
        const mensaje = Object.values(error.errors).map(e => e.message).join('. ')
        return res.status(400).json({ mensaje })
    }

    if (error.name === 'CastError') {
        return res.status(400).json({ mensaje: 'Id no valido' })
    }

    console.error('Error inesperado:', error)
    res.status(500).json({ mensaje: 'Error interno del servidor' })
}

// GET - Consultar el catalogo completo, del mas reciente al mas antiguo
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find().sort({ creadoEn: -1 })
        res.status(200).json(productos)
    } catch (error) {
        responderError(res, error)
    }
})

// GET - Buscar un producto por su ID
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(producto)
    } catch (error) {
        responderError(res, error)
    }
})

// POST - Registrar un producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body || {}

        if (!nombre || !descripcion || precio == null || precio === '') {
            return res.status(400).json({ mensaje: 'nombre, descripcion y precio son obligatorios' })
        }

        const producto = await Producto.create({ nombre, descripcion, precio })
        res.status(201).json(producto)
    } catch (error) {
        responderError(res, error)
    }
})

// PUT - Actualizar todos los campos y conservar el ID
app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body || {}

        if (!nombre || !descripcion || precio == null || precio === '') {
            return res.status(400).json({ mensaje: 'nombre, descripcion y precio son obligatorios' })
        }

        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { returnDocument: 'after', runValidators: true }
        )

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(producto)
    } catch (error) {
        responderError(res, error)
    }
})

// DELETE - Retirar un producto y devolver el registro eliminado
app.delete('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json({ mensaje: 'Producto eliminado', producto })
    } catch (error) {
        responderError(res, error)
    }
})

// Responde 400 si el cuerpo de la peticion no es JSON valido, sin mostrar el stack
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ mensaje: 'El cuerpo de la peticion debe ser JSON valido' })
    }

    responderError(res, error)
})

// Conecta a MongoDB y, si tiene exito, inicia el servidor HTTP
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB')
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`)
        })
    })
    .catch(error => {
        console.error('Error al conectar a MongoDB:', error.message)
        process.exit(1)
    })
