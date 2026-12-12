# Minería de Datos — Prácticas

Repositorio de prácticas y entregas de la materia **Minería de Datos** del **ITLA**, organizadas por número y tema. Trabajan con conjuntos de datos reales y presentan sus estadísticas y visualizaciones tanto en aplicaciones de escritorio hechas con Python como en dashboards interactivos con Tableau.

| | |
|---|---|
| **Materia** | Minería de Datos |
| **Institución** | ITLA |
| **Autor** | Franklin Junior Peguero Perez — Matrícula 2025-2010 |

---

## Índice de prácticas

| Práctica | Tema | Contenido | Nivel |
|---|---|---|---|
| [Práctica 1](./practica-1/) | Análisis de aguacates | Exploración de datos, tablas resumen y gráfico de dispersión con Python | Básico |
| [Práctica 2](./practica-2/) | Catálogo de Netflix | Estadísticos básicos y comparación anual de películas y series | Básico |
| [Parte I (Tableau)](./Parte%20I%20(Tableau)/) | Dashboard de Netflix (Proyecto parcial) | Página web con tarjetas KPI e inserción interactiva de Tableau Public | Intermedio |

---

## Práctica 1 — Análisis del dataset de aguacates

**Objetivo:** explorar el dataset `avocado.csv` y presentar información descriptiva de sus precios, regiones, años y tipos de aguacate en una interfaz gráfica.

### Contenido de la aplicación

- Resumen con dimensiones del dataset y estadísticas del precio promedio.
- Vistas tabulares de los primeros 100 y los últimos 20 registros.
- Gráfico de dispersión que relaciona el año con `AveragePrice` para California, New York y Chicago.
- Interfaz de escritorio con pestañas, construida con PyQt5 e integrada con Matplotlib.

### Estructura de archivos

```text
practica-1/
├── .gitignore
├── avocado.csv
├── avocado_analysis.py
├── pyproject.toml
└── scatter_avocado.png
```

Al ejecutar la aplicación, Matplotlib guarda el gráfico en `scatter_avocado.png`. Si el archivo ya existe en la carpeta, se sobrescribe con el gráfico nuevo.

### Tecnologías utilizadas

- Python.
- Pandas para leer y consultar el archivo CSV.
- Matplotlib para crear el gráfico de dispersión.
- PyQt5 para la interfaz gráfica de escritorio.
- `pyproject.toml` contiene opciones de configuración para mypy.

### Cómo ejecutar la práctica

Se requiere Python y las dependencias `pandas`, `matplotlib` y `PyQt5`. Desde la carpeta `practica-1`, instala las dependencias y ejecuta el script:

```bash
python -m pip install pandas matplotlib PyQt5
python avocado_analysis.py
```

El archivo `avocado.csv` debe permanecer junto al script; la aplicación lo carga desde la misma carpeta.

---

## Práctica 2 — Análisis del catálogo de Netflix

**Objetivo:** explorar `netflix_titles.csv`, completar los datos faltantes con cero y comparar la cantidad de películas y series por año de lanzamiento.

### Contenido de la aplicación

- Resumen con el tamaño del dataset y la cantidad de valores NA restantes tras la limpieza.
- Estadísticos descriptivos de las columnas numéricas y categóricas.
- Vistas tabulares de los primeros 10 y los últimos 15 registros.
- Gráfico de barras agrupadas para películas y series entre 2010 y 2021, inclusive.
- Interfaz de escritorio construida con PyQt5 e integrada con Matplotlib.

### Estructura de archivos

```text
practica-2/
├── .gitignore
├── netflix_analysis.py
└── netflix_titles.csv
```

### Tecnologías utilizadas

- Python.
- Pandas para leer, limpiar y consultar el archivo CSV.
- Matplotlib para crear el gráfico de barras.
- PyQt5 para la interfaz gráfica de escritorio.
- `.gitignore` excluye la caché y los archivos compilados de Python.

### Cómo ejecutar la práctica

Se requiere Python y las dependencias `pandas`, `matplotlib` y `PyQt5`. Desde la carpeta `practica-2`, instala las dependencias y ejecuta:

```bash
python -m pip install pandas matplotlib PyQt5
python netflix_analysis.py
```

El CSV debe permanecer junto al script. El gráfico se basa en `release_year`; si un año no tiene títulos en el dataset, se muestra con conteo cero.

---

## Parte I (Tableau) — Dashboard de análisis de Netflix (Proyecto parcial)

**Objetivo:** presentar de forma visual e interactiva el análisis del catálogo de Netflix mediante un dashboard publicado en Tableau Public, integrado en una página web estática con un resumen de métricas clave (KPI).

### Contenido de la página

- Encabezado principal (**Dashboard de análisis — Netflix**) y subtítulo descriptivo.
- Cuadrícula de tarjetas de resumen KPI: `6,234` títulos en total, `4,265` películas (68 %), `1,969` series (32 %) y `Dramas` como categoría principal.
- Contenedor del dashboard con barra superior informativa y la inserción interactiva original de Tableau Public.
- Diseño oscuro y responsivo adaptable a pantallas de escritorio, tablet y móvil.

### Estructura de archivos

```text
Parte I (Tableau)/
├── index.html
└── css/
    └── styles.css
```

### Tecnologías utilizadas

- HTML5 para la estructura semántica de la página.
- CSS3 (`css/styles.css`) con variables CSS, Flexbox, CSS Grid, media queries para diseño responsivo y clases/comentarios en español.
- Tableau Public (`viz_v1.js`) para la visualización interactiva embebida.

### Cómo visualizar la entrega

Abre el archivo `Parte I (Tableau)/index.html` directamente en cualquier navegador web moderno. Se requiere conexión a internet para cargar la tipografía `Inter` desde Google Fonts y el dashboard interactivo desde Tableau Public.

---

## Convenciones del repositorio

- Cada práctica vive en su propia carpeta: `practica-N`, y las entregas parciales en su carpeta correspondiente (como `Parte I (Tableau)`).
- Los datos fuente necesarios para ejecutar cada práctica se guardan junto al código.
- Cada práctica incluye su propio `.gitignore` cuando genera archivos locales.
- La Práctica 1 incluye una copia del gráfico generado. Ambas prácticas ignoran la caché de Python.
- Las dependencias se instalan con `pip` y se documentan en el README de la práctica correspondiente.
