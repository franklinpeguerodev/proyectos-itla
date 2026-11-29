import { useState, useEffect, useMemo } from 'react'
import FormularioProducto from './components/FormularioProducto.jsx'
import ItemProducto from './components/ItemProducto.jsx'
import './App.css'

const CLAVE_STORAGE = 'lista-compra'

function App() {
  // Lista de productos. Se lee de localStorage al iniciar (inicializador perezoso)
  // para que el efecto de guardado no sobrescriba los datos con una lista vacía.
  const [productos, setProductos] = useState(() => {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE_STORAGE))
      return Array.isArray(datos) ? datos : []
    } catch {
      return []
    }
  })

  // Dirección del orden de la vista: null (inserción), "asc" (A-Z) o "desc" (Z-A)
  const [orden, setOrden] = useState(null)

  // Guarda la lista en localStorage cada vez que cambia
  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(productos))
  }, [productos])

  // Lista visible: se calcula a partir del estado sin modificarlo
  const productosVisibles = useMemo(() => {
    if (orden === null) return productos
    const ordenados = [...productos].sort((a, b) => a.nombre.localeCompare(b.nombre))
    return orden === 'desc' ? ordenados.reverse() : ordenados
  }, [productos, orden])

  // Valor derivado: cantidad de productos que aún no se han comprado
  const pendientes = productos.filter((p) => !p.comprado).length

  // Agrega un producto nuevo al final de la lista
  function agregar(nombre) {
    setProductos((prev) => [...prev, { id: Date.now(), nombre, comprado: false }])
  }

  // Invierte el campo "comprado" del producto con ese id
  function alternar(id) {
    setProductos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, comprado: !p.comprado } : p)),
    )
  }

  // Elimina el producto con ese id
  function eliminar(id) {
    setProductos((prev) => prev.filter((p) => p.id !== id))
  }

  // Cambia el orden: null -> A-Z -> Z-A -> A-Z ...
  function alternarOrden() {
    setOrden((actual) => (actual === 'asc' ? 'desc' : 'asc'))
  }

  const textoOrden =
    orden === 'asc' ? 'Ordenar A-Z' : orden === 'desc' ? 'Ordenar Z-A' : 'Ordenar'

  return (
    <main className="contenedor">
      <div className="tarjeta">
        <h1>Lista de la compra</h1>

        <FormularioProducto onAgregar={agregar} />

        <div className="barra">
          <span className="contador">
            {pendientes} {pendientes === 1 ? 'pendiente' : 'pendientes'}
          </span>
          <button type="button" className="boton-ordenar" onClick={alternarOrden}>
            {textoOrden}
          </button>
        </div>

        {productos.length === 0 ? (
          <p className="vacio">No hay productos en la lista.</p>
        ) : (
          <ul className="lista">
            {productosVisibles.map((p) => (
              <ItemProducto
                key={p.id}
                producto={p}
                onAlternar={alternar}
                onEliminar={eliminar}
              />
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}

export default App
