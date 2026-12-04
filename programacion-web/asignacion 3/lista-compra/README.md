# Lista de la compra

Aplicación web sencilla para anotar los productos que necesitas comprar. Está hecha con **React 19** (componentes funcionales y hooks) y **Vite**, en JavaScript.

## Requisitos

- [Node.js](https://nodejs.org/) (versión LTS reciente)
- npm (se instala junto con Node.js)

## Instalación

```bash
npm ci
```

## Ejecución

```bash
npm run dev
```

Luego abre la URL que muestra la terminal (por defecto `http://localhost:5173`).

Ejecuta los comandos desde `programacion-web/asignacion 3/lista-compra`. Para generar y previsualizar la versión de producción, usa estos comandos.

```bash
npm run build
npm run preview
```

## Funcionalidades

- **Agregar** productos con el botón "Agregar" o con la tecla Enter. Los espacios al inicio y al final se ignoran, y no se agregan campos vacíos.
- **Marcar / desmarcar como comprado** haciendo clic en el producto. Los comprados aparecen tachados y en gris.
- **Eliminar** un producto con su botón "Eliminar".
- **Ordenar** la vista: el primer clic ordena A-Z, el siguiente Z-A, y así alterna. La lista guardada no cambia de orden.
- **Contador** de productos pendientes (con singular y plural).
- **Persistencia**: la lista se guarda en `localStorage` con la clave `lista-compra`, así que se conserva al recargar la página.

## Estructura de carpetas

```
lista-compra/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── main.jsx                  # Monta <App /> dentro de <StrictMode>
│   ├── App.jsx                   # Componente principal: estado y lógica
│   ├── App.css                   # Estilos de la aplicación
│   ├── index.css                 # Reset y estilos globales
│   └── components/
│       ├── FormularioProducto.jsx  # Campo de texto y botón "Agregar"
│       └── ItemProducto.jsx        # Un producto de la lista
├── index.html
├── package.json
└── vite.config.js
```
