# Práctica 8 — Arquitectura MVC y autenticación con JWT

API de productos con Node.js, Express y MongoDB. Guarda las contraseñas como hashes de bcrypt. Cualquier persona puede consultar el catálogo. Para crear, actualizar o eliminar productos se necesita un token JWT válido.

## Configuración

Se requiere Node.js 20.19 o posterior y una instancia de MongoDB en ejecución. Desde `programacion-web/practica-8`, copia `.env.example` a `.env`. El ejemplo usa MongoDB local, la base `tienda` y el puerto `3000`. Ajusta `MONGODB_URI` si usas otra conexión y completa `JWT_SECRET` con una clave larga y aleatoria. Puedes generarla con este comando.

```bash
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Guarda la clave en `.env`. Git ignora ese archivo y la carpeta `node_modules`.

```bash
npm ci
npm start
```

La URL local es `http://localhost:3000` con el puerto del ejemplo.

## Estructura

- `app.js` configura Express, conecta a MongoDB y monta las rutas.
- `models/` define los esquemas de productos y usuarios. El email de cada usuario es único.
- `controllers/` contiene el CRUD de productos, el registro y el inicio de sesión.
- `routes/` enlaza cada ruta con su controlador.
- `middlewares/auth.js` verifica la firma y el vencimiento del token JWT.

## Endpoints

| Método | Ruta | Acción | Acceso | Respuestas |
|---|---|---|---|---|
| POST | `/auth/registro` | Registrar un usuario | Público | `201`, `400`, `409` |
| POST | `/auth/login` | Iniciar sesión | Público | `200`, `400`, `401` |
| GET | `/productos` | Listar productos | Público | `200` |
| GET | `/productos/:id` | Consultar un producto | Público | `200`, `400`, `404` |
| POST | `/productos` | Crear un producto | Bearer token | `201`, `400`, `401` |
| PUT | `/productos/:id` | Actualizar un producto | Bearer token | `200`, `400`, `401`, `404` |
| DELETE | `/productos/:id` | Eliminar un producto | Bearer token | `200`, `400`, `401`, `404` |

## Pruebas en Postman

Usa **Body → raw → JSON** en las peticiones que tienen cuerpo. Postman agrega `Content-Type: application/json`.

### Registro e inicio de sesión

Envía `POST /auth/registro` con estos datos de ejemplo.

```json
{
  "nombre": "Ana Pérez",
  "email": "ana@example.com",
  "password": "ClaveSoloParaPruebas"
}
```

Para `POST /auth/login`, usa el mismo `email` y `password`.

```json
{
  "email": "ana@example.com",
  "password": "ClaveSoloParaPruebas"
}
```

El login devuelve `token` y los datos públicos del usuario. Copia el valor de `token` y pégalo en **Authorization → Bearer Token** en cada petición protegida. El token dura una hora.

```http
Authorization: Bearer TU_TOKEN
```

### CRUD de productos

Envía `POST /productos` con el token y este cuerpo.

```json
{
  "nombre": "Teclado",
  "descripcion": "Teclado USB",
  "precio": 1200
}
```

Copia el `_id` de la respuesta. Úsalo en lugar de `:id` en `GET`, `PUT` y `DELETE` de un producto. Puedes encontrarlo también con `GET /productos` o en el campo `_id` de la colección `productos` en MongoDB Compass.

Para `PUT /productos/:id`, envía el token y el cuerpo completo con los valores actualizados.

```json
{
  "nombre": "Teclado",
  "descripcion": "Teclado USB",
  "precio": 1350
}
```

Envía `GET` y `DELETE` con el cuerpo vacío. Para `DELETE`, incluye el token.

### Resultados esperados

| Caso | Respuesta |
|---|---|
| Registrar un usuario nuevo | `201` con los datos públicos del usuario |
| Registrar el mismo email | `409` |
| Iniciar sesión con credenciales correctas | `200` con el token |
| Iniciar sesión con contraseña incorrecta | `401` |
| Listar productos sin token | `200` |
| Crear un producto sin token | `401` |
| Crear un producto con token válido | `201` |
| Actualizar un producto con token válido | `200` |
| Eliminar un producto con un token alterado | `401` |
| Eliminar un producto con token válido | `200` |

En MongoDB Compass, abre la colección `usuarios` de la base configurada. El valor de `password` se guarda como un hash de bcrypt que empieza con `$2a$` o `$2b$`.
