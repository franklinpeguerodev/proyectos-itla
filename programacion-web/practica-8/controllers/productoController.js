const Producto = require('../models/Producto')

// Responde según el tipo de error de MongoDB.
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

// Lista los productos del más reciente al más antiguo.
async function listarProductos(req, res) {
    try {
        const productos = await Producto.find().sort({ creadoEn: -1 })
        res.status(200).json(productos)
    } catch (error) {
        responderError(res, error)
    }
}

// Busca un producto por su ID.
async function obtenerProducto(req, res) {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.status(200).json(producto)
    } catch (error) {
        responderError(res, error)
    }
}

// Valida los campos y guarda un producto nuevo.
async function crearProducto(req, res) {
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
}

// Actualiza los campos del producto y conserva su ID.
async function actualizarProducto(req, res) {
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
}

// Elimina un producto y devuelve el registro eliminado.
async function eliminarProducto(req, res) {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json({ mensaje: 'Producto eliminado', producto })
    } catch (error) {
        responderError(res, error)
    }
}

module.exports = { listarProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto }
