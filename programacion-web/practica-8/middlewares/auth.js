const jwt = require('jsonwebtoken')

// Lee el token Bearer y verifica que su firma y vencimiento sean válidos.
function verificarToken(req, res, next) {
    const encabezado = req.headers.authorization
    const coincidencia = encabezado?.match(/^Bearer (\S+)$/i)

    if (!coincidencia) {
        return res.status(401).json({ mensaje: 'Falta el token de autenticación' })
    }

    try {
        req.usuario = jwt.verify(coincidencia[1], process.env.JWT_SECRET)
    } catch {
        return res.status(401).json({ mensaje: 'Token inválido o expirado' })
    }

    next()
}

module.exports = verificarToken
