# CorpPortal - Vista Inicio (React)

Migración a React de la vista **Inicio** del sitio [CorpPortal](https://web-dos-primer-momento.vercel.app/), como parte del Primer Momento de Web 2. El enfoque del ejercicio es la componentización de la interfaz.

## Requisitos

- Node.js 18+

## Instalación y ejecución

```bash
npm install
npm run dev
```

Para generar el build de producción:

```bash
npm run build
```

## Estructura del proyecto

```
src/
├── components/
│   ├── Sidebar.jsx      # Navegación lateral (logo, links, usuario)
│   ├── NavLink.jsx       # Link individual de navegación
│   ├── Topbar.jsx        # Barra superior (buscador, íconos)
│   ├── Hero.jsx           # Banner principal de bienvenida
│   ├── FeaturesGrid.jsx  # Grilla de tarjetas de características
│   ├── FeatureCard.jsx   # Tarjeta individual de característica
│   ├── NewsPanel.jsx     # Panel lateral de últimas noticias
│   ├── NewsItem.jsx      # Ítem individual de noticia
│   └── Home.jsx           # Compone Hero + FeaturesGrid + NewsPanel
├── database/
│   └── mock.js            # Datos simulados (nav links, features, noticias, usuario)
├── App.jsx                 # Compone Sidebar + Topbar + Home
├── main.jsx                # Punto de entrada de React
└── index.css                # Variables de diseño (colores, tipografía, espaciado) y estilos
```

## Notas

- Solo se migró la vista **Inicio**, según la asignación individual del ejercicio.
- Los datos (navegación, características, noticias) están simulados en `src/database/mock.js` y se renderizan mediante `.map()`, siguiendo el mismo patrón usado en el proyecto de referencia de maquetación.
