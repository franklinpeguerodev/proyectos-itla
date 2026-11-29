// Muestra un solo producto de la lista.
// No modifica el producto: solo llama a las funciones que recibe por props,
// pasándoles el id del producto.
function ItemProducto({ producto, onAlternar, onEliminar }) {
  return (
    <li className="item">
      <label className="item-contenido">
        <input
          type="checkbox"
          checked={producto.comprado}
          onChange={() => onAlternar(producto.id)}
        />
        <span className={producto.comprado ? 'nombre comprado' : 'nombre'}>
          {producto.nombre}
        </span>
      </label>
      <button
        type="button"
        className="boton-eliminar"
        onClick={() => onEliminar(producto.id)}
      >
        Eliminar
      </button>
    </li>
  )
}

export default ItemProducto
