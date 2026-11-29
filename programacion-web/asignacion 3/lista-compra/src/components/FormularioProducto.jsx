import { useState } from 'react'

// Formulario para escribir y agregar un producto.
// Recibe la prop onAgregar (función del padre) y solo le envía el nombre.
function FormularioProducto({ onAgregar }) {
  // Estado propio del campo de texto
  const [texto, setTexto] = useState('')

  // Se ejecuta al presionar "Agregar" o Enter (el formulario dispara onSubmit)
  function manejarEnvio(e) {
    e.preventDefault()
    const nombre = texto.trim()
    if (nombre === '') return
    onAgregar(nombre)
    setTexto('')
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <input
        type="text"
        className="campo"
        placeholder="Ej: leche, pan, huevos"
        aria-label="Nombre del producto"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit" className="boton-agregar">
        Agregar
      </button>
    </form>
  )
}

export default FormularioProducto
