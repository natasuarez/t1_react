# t1_react — Aureum & Rick and Morty Character Explorer

Aplicación web construida con **React** y **Vite** que reúne una página principal con catálogo de productos, vistas de autenticación (**Iniciar sesión**, **Registro** y **Recuperar contraseña**) y un explorador interactivo conectado a la API pública de **Rick and Morty**.

## Tabla de contenidos

- [Características principales](#características-principales)
- [Ejercicio de props](#ejercicio-de-props)
- [Rutas de la aplicación](#rutas-de-la-aplicación)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y ejecución local](#instalación-y-ejecución-local)
- [Despliegue y control de versiones](#despliegue-y-control-de-versiones)

## Características principales

- **Página principal y catálogo (`Main.jsx`):** Presentación con enfoque de joyería y oro fino (`#D4AF37`), cinta de beneficios y sección de productos destacados.
- **Autenticación funcional (`Login.jsx`, `Register.jsx`, `ForgotPassword.jsx`):**
  - Inicio de sesión con estado controlado, casilla de recordar sesión y mensajes de confirmación.
  - Registro de usuario con validación de longitud y coincidencia de contraseña.
  - Flujo de recuperación de contraseña con confirmación de envío.
- **Buscador de Rick and Morty API (`Rickandmorty.jsx`):**
  - Consulta en tiempo real a `https://rickandmortyapi.com/api/character` filtrando por nombre (`name`) y página (`page`).
  - Cancelación de peticiones en curso con `AbortController` para evitar respuestas desfasadas al escribir rápido.
  - Paginación (`Anterior` / `Siguiente`), botón para limpiar búsqueda, ordenamiento alfabético (`A-Z` / `Z-A`) y manejo de estados de carga y sin resultados.

## Ejercicio de props

El proyecto aplica el paso de `props` de componentes padres a componentes hijos:

- **`ProductCard` (`src/features/auth/components/ProductCard.jsx`):** Recibe `imagen`, `titulo`, `descripcion`, `precio` y `pureza` desde `Main.jsx` para renderizar cada pieza del catálogo.
- **`CharacterCard` (`src/features/landing/components/CharacterCard.jsx`):** Recibe `character`, `isSelected` y la función *callback* `onSelectCharacter` desde `Rickandmorty.jsx` para resaltar la tarjeta activa y mostrar el detalle del personaje seleccionado.

## Rutas de la aplicación

Configuradas en `src/App.jsx` con `BrowserRouter` (`basename="/t1_react"`) y carga perezosa (`React.lazy` + `Suspense`):

| Ruta | Componente | Descripción |
| :--- | :--- | :--- |
| `/` | `Main` | Landing page y catálogo de productos |
| `/login` | `Login` | Formulario de inicio de sesión |
| `/registro` | `Register` | Formulario de creación de cuenta |
| `/recuperar-password` | `ForgotPassword` | Formulario para recuperar contraseña |
| `/rickandmorty` | `Rickandmorty` | Buscador y explorador de personajes de Rick and Morty |

## Tecnologías utilizadas

- **React** (`useState`, `useEffect`, `Suspense`, `lazy`)
- **React Router DOM** (`BrowserRouter`, `Routes`, `Route`, `Link`)
- **Vite** (servidor de desarrollo y *build* de producción)
- **Bootstrap** & estilos en línea
- **Rick and Morty API** (`https://rickandmortyapi.com/api/character`)

## Estructura del proyecto

```text
t1_react/
├── public/
├── src/
│   ├── assets/
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── ForgotPassword.jsx
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Main.jsx
│   │   │   │   ├── ProductCard.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── hooks/
│   │   │   ├── pages/
│   │   │   └── services/
│   │   └── landing/
│   │       ├── components/
│   │       │   ├── CharacterCard.jsx
│   │       │   ├── Footer.jsx
│   │       │   ├── Header.jsx
│   │       │   ├── Main.jsx
│   │       │   └── Rickandmorty.jsx
│   │       ├── hooks/
│   │       ├── pages/
│   │       └── services/
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
<<<<<<< HEAD
└── vite.config.js
=======
└── vite.config.js
>>>>>>> 0e288bb8de86ec4ea4610e93d73a62c286c976ed
