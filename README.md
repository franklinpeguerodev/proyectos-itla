# Proyectos del quinto cuatrimestre — ITLA

Este repositorio reúne los mini proyectos y prácticas que iré realizando en el **ITLA** a lo largo de mi **quinto cuatrimestre**. Cada carpeta de primer nivel representa una materia; dentro de ella, las prácticas se organizan por número y contienen su propio código, recursos e instrucciones.

| | |
|---|---|
| **Institución** | ITLA |
| **Cuatrimestre** | Quinto |

---

## Proyectos por materia

| Materia | Descripción | Prácticas actuales |
|---|---|---|
| [Programación Web](./programacion-web/README.md) | Desarrollo web con HTML, CSS, JavaScript y React. Consumo de APIs y desarrollo de una API con Express, MongoDB y JWT. | [Práctica 1](./programacion-web/practica-1/), [Práctica 2](./programacion-web/practica-2/), [Práctica 3](./programacion-web/practica-3/), [Práctica 4](./programacion-web/practica-4/), [Práctica 6](./programacion-web/practica-6/), [Práctica 7](./programacion-web/practica-7/), [Práctica 8](./programacion-web/practica-8/) |
| [Minería de Datos](./mineria-de-datos/README.md) | Prácticas de exploración y visualización de datos con Python y Tableau. | [Práctica 1: análisis de aguacates](./mineria-de-datos/practica-1/), [Práctica 2: catálogo de Netflix](./mineria-de-datos/practica-2/), [Parte I (Tableau): dashboard de Netflix](./mineria-de-datos/Parte%20I%20(Tableau)/) |

---

## ¿Qué contiene cada proyecto?

### Programación Web

- **Práctica 1 — Blog de *The Walking Dead*:** página de reseña con estructura HTML semántica, navegación por secciones y estilos CSS con tema oscuro.
- **Práctica 2 — Portafolio personal:** página responsive con datos personales, habilidades técnicas y una galería de proyectos; usa CSS Grid y recursos gráficos propios. Incluye los scripts de interactividad agregados en la Práctica 3.
- **Práctica 3 — Lista de la compra:** aplicación de supermercado con JavaScript puro para agregar, completar, eliminar y ordenar productos, con contador y mensajes de validación.
- **Práctica 4 — Explorador de personajes:** página que consume la API pública de Rick and Morty con `fetch`, búsqueda por nombre, paginación y tarjetas generadas dinámicamente.
- **Práctica 6 — API REST de productos.** API con Node.js y Express para consultar, crear, actualizar y eliminar productos de un catálogo en memoria.
- **Práctica 7 — API de productos con MongoDB.** Guarda el catálogo con Mongoose para conservar los datos entre reinicios.
- **Práctica 8 — Arquitectura MVC y JWT.** Separa modelos, controladores y rutas, agrega registro e inicio de sesión y protege los cambios del catálogo.
- **Asignación 3 — Lista de la compra con React.** Guarda la lista en el navegador. Las instrucciones están en el [README de la aplicación](./programacion-web/asignacion%203/lista-compra/README.md).

Consulta el [README de Programación Web](./programacion-web/README.md) para ver detalles, estructura y cómo abrir cada práctica.

### Minería de Datos

- **Práctica 1 — Análisis de aguacates:** aplicación de escritorio en Python que lee un CSV, resume dimensiones y precios, muestra registros en tablas y grafica el precio promedio por año y región.
- **Práctica 2 — Análisis del catálogo de Netflix:** aplicación de escritorio en Python que explora los datos del catálogo, presenta estadísticos y compara la cantidad de películas y series por año de lanzamiento.
- **Parte I (Tableau) — Dashboard de análisis de Netflix (Proyecto parcial):** página web estática con tarjetas de resumen KPI y la inserción interactiva del dashboard publicado en Tableau Public.

Consulta el [README de Minería de Datos](./mineria-de-datos/README.md) para ver dependencias e instrucciones de ejecución.

---

## Organización

```text
proyectos-itla/
├── README.md
├── programacion-web/
│   ├── README.md
│   ├── practica-1/
│   ├── practica-2/
│   ├── practica-3/
│   ├── practica-4/
│   ├── practica-6/
│   ├── practica-7/
│   ├── practica-8/
│   └── asignacion 3/lista-compra/
└── mineria-de-datos/
    ├── README.md
    ├── Parte I (Tableau)/
    ├── practica-1/
    └── practica-2/
```

Conforme avance el cuatrimestre, agregaré nuevas materias y prácticas manteniendo esta organización. Las instrucciones específicas para ejecutar o consultar cada trabajo estarán en el README de su materia.
