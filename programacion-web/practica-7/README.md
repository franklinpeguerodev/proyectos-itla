# Práctica 7 - API de productos con MongoDB

API en Node.js, Express y Mongoose para listar, consultar, crear, actualizar y eliminar productos. Los datos se guardan en MongoDB local (base de datos `tienda`, colección `productos`).

## Requisitos

- Node.js
- MongoDB Community instalado y en ejecución en `mongodb://127.0.0.1:27017`

## Configuración

Copia `.env.example` a `.env` (ya viene con los valores por defecto):

```
MONGODB_URI=mongodb://127.0.0.1:27017/tienda
PORT=3000
```

## Cómo ejecutar

```bash
npm ci
npm start
```

Ejecuta los comandos desde `programacion-web/practica-7`. La API responde en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Acción | Respuestas |
|---|---|---|---|
| GET | `/productos` | Listar los productos (más reciente primero) | `200` |
| GET | `/productos/:id` | Consultar un producto | `200`, `400`, `404` |
| POST | `/productos` | Crear un producto | `201`, `400` |
| PUT | `/productos/:id` | Actualizar un producto | `200`, `400`, `404` |
| DELETE | `/productos/:id` | Eliminar un producto y devolver sus datos | `200`, `400`, `404` |

Para `POST` y `PUT`, envía `Content-Type: application/json` y un cuerpo con `nombre`, `descripcion` y `precio`. Si falta un campo obligatorio o la validación falla, la API devuelve `400`. Si el id tiene formato inválido, devuelve `400`. Si el producto no existe, devuelve `404`.

El campo `_id` aparece al crear o consultar un producto. Úsalo en lugar de `:id` en las rutas que trabajan con un producto específico.

La [Práctica 8](../practica-8/README.md) reorganiza esta API con MVC y agrega autenticación JWT para las operaciones que modifican productos.
