# AUREUM — Fine Gold & Jewelry (`t1_react`)

Aplicación web interactiva desarrollada con **React**, **Vite** y **Bootstrap** que reúne el catálogo y flujo de compra de **AUREUM** (joyería fina y oro de inversión de 18K y 24K), autenticación de usuarios, comunicación de componentes mediante `props` y *callbacks*, soporte **PWA** y un módulo explorador de personajes conectado a la **Rick and Morty API**.


https://natasuarez.github.io/t1_react/rickandmorty

---

## Tabla de Contenidos

- [Descripción del Proyecto](#descripción-del-proyecto)
- [Funcionalidades](#funcionalidades)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Arquitectura y Flujo de Datos](#arquitectura-y-flujo-de-datos)
- [Rutas de la Aplicación](#rutas-de-la-aplicación)
- [Estructura del Repositorio](#estructura-del-repositorio)
- [Instalación y Configuración](#instalación-y-configuración)
- [Scripts Disponibles](#scripts-disponibles)
- [Despliegue en GitHub Pages](#despliegue-en-github-pages)
- [Autora](#autora)

---

## Descripción del Proyecto

**AUREUM** es una aplicación web *single-page* estructurada por características (`features/auth` y `features/landing`) que implementa:

- Navegación con **React Router DOM** (`BrowserRouter` con `basename="/t1_react"`).
- Estado global del carrito de compras sincronizado con `localStorage` y compartido entre `Header`, `Main`, `ProductCard` y la vista `/carrito`.
- Flujos de registro, inicio de sesión y recuperación de contraseña.
- Consumo asíncrono de la **Rick and Morty API** con búsqueda normalizada, cancelación de peticiones con `AbortController`, paginación, ordenamiento alfabético y panel de detalle interactivo.
- Generación de *build* de producción y recursos PWA mediante **Vite** y `vite-plugin-pwa`.

---

## Funcionalidades

### Tienda y Carrito de Compras
- **Catálogo de piezas:** Presentación de joyas y lingotes con pureza (`18K` y `24K`), descripción, precio y botón de compra con retroalimentación visual.
- **Carrito persistente:** Guarda los productos en `localStorage` (`aureum_cart`), actualiza el contador en la barra superior y permite gestionar cantidades, eliminar ítems, vaciar el carrito o confirmar una compra en `/carrito`.

### Autenticación de Usuarios
- **Registro (`/registro`):** Valida contraseña y confirmación, guarda el usuario y la sesión activa en `localStorage` y redirige automáticamente a la página principal.
- **Inicio de sesión (`/login`):** Valida credenciales frente al usuario registrado (cuando existe), almacena la sesión y redirige a `/`.
- **Recuperación de contraseña (`/recuperar-password`):** Permite solicitar recuperación por correo electrónico y muestra confirmación en pantalla.

### Explorador Rick and Morty API (`/rickandmorty`)
- **Búsqueda por nombre:** Filtra por nombre parcial o completo (por ejemplo, `Rick Sanchez` o `Morty Smith`), normalizando espacios y cancelando peticiones obsoletas con `AbortController`.
- **Paginación y ordenamiento:** Permite avanzar o retroceder páginas según los metadatos de la API y ordenar los resultados de forma ascendente (`A - Z`) o descendente (`Z - A`).
- **Detalle mediante `props` y *callbacks*:** Al seleccionar una tarjeta (`CharacterCard`), se notifica al componente padre (`Rickandmorty`) mediante un *callback* para mostrar su información detallada.

### Diseño y PWA
- **Interfaz adaptable:** Maquetación con cuadrículas y componentes responsivos usando Bootstrap y estilos en línea/utilitarios.
- **Soporte PWA:** Configurado con `vite-plugin-pwa` para generar *manifest* y *Service Worker* durante el *build*.

---

## Tecnologías Utilizadas

- [React](https://react.dev/) (Hooks: `useState`, `useEffect`, `lazy`, `Suspense`)
- [Vite](https://vite.dev/) + [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)
- [React Router DOM](https://reactrouter.com/)
- [Bootstrap](https://getbootstrap.com/)
- [Rick and Morty API](https://rickandmortyapi.com/)
- JavaScript (ES6+), HTML5 y CSS3

---

## Arquitectura y Flujo de Datos

El estado del carrito vive en `App.jsx` y se distribuye hacia los componentes mediante `props`:

- `App.jsx` mantiene `cart`, lo persiste en `localStorage`, calcula el total de artículos (`cartCount`) y expone `onAddToCart`, `onRemove` y `onClear`.
- `Header.jsx` recibe `cartCount` y muestra la cantidad actual de artículos en el enlace a `/carrito`.
- `Main.jsx` recibe `onAddToCart` y lo pasa a cada `ProductCard` junto con los datos del producto.
- `Rickandmorty.jsx` gestiona la consulta a la API y pasa `character`, `isSelected` y `onSelectCharacter` a cada `CharacterCard`.

---

## Rutas de la Aplicación

| Ruta | Vista / Componente | Función |
| :--- | :--- | :--- |
| `/` | `Main` | Página principal con *hero*, beneficios y catálogo destacado. |
| `/cadenas` | `Main` | Vista de catálogo para cadenas y lingotes. |
| `/anillos` | `Main` | Vista de catálogo para anillos y joyas. |
| `/inversion` | `Main` | Vista orientada a oro de inversión. |
| `/carrito` | `CartPage` | Gestión de artículos agregados, eliminación, vaciado y confirmación. |
| `/login` | `Login` | Formulario de inicio de sesión. |
| `/registro` | `Register` | Formulario de creación de cuenta. |
| `/recuperar-password` | `ForgotPassword` | Formulario de recuperación de contraseña. |
| `/rickandmorty` | `Rickandmorty` | Explorador de personajes con búsqueda, paginación y ordenamiento. |

---

## Estructura del Repositorio

```text
t1_react/
├── public/
├── src/
│   ├── features/
│   │   ├── auth/
│   │   │   └── components/
│   │   │       ├── ForgotPassword.jsx
│   │   │       ├── Login.jsx
│   │   │       ├── ProductCard.jsx
│   │   │       └── Register.jsx
│   │   └── landing/
│   │       └── components/
│   │           ├── CharacterCard.jsx
│   │           ├── Footer.jsx
│   │           ├── Header.jsx
│   │           ├── Main.jsx
│   │           └── Rickandmorty.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
