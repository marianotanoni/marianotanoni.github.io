# Mariano Tanoni · Portfolio

Sitio personal estático (HTML, CSS y JavaScript, sin frameworks).

## Estructura

```
portfolio/
├── index.html            Página principal (con SEO y datos estructurados)
├── robots.txt            Indicaciones para buscadores
├── sitemap.xml           Mapa del sitio
<<<<<<< HEAD
=======
├── google40415ea8c55cc848.html   Verificación de Google Search Console (no borrar)
>>>>>>> 6b3a3d3bc2508dc5112ff2296f51009ffa29b617
├── package.json          Scripts para compilar Sass
├── README.md
└── assets/
    ├── css/
    │   └── styles.css    CSS compilado (no editar a mano)
    ├── js/
    │   └── main.js       Menú, scroll suave, fondo de circuitos y fotos
    ├── img/
    │   ├── favicon.svg
    │   └── foto.jpg … foto7.jpg
    └── scss/
        ├── main.scss     Punto de entrada
        ├── abstracts/    Variables (paleta azul) y mixins
        ├── base/         Tokens de color y estilos generales
        ├── layout/       Menú, secciones y pie
        └── components/   Portada, perfil, experiencia, formación,
                          habilidades, proyectos, contacto y utilidades
```

## Editar los estilos

Los estilos se escriben en `assets/scss/` y se compilan a `assets/css/styles.css`.

```bash
npm install       # solo la primera vez
npm run build     # compila una vez
npm run watch     # recompila cada vez que guardás
```

Los colores se cambian en `assets/scss/abstracts/_variables.scss` (mapas `$light` y `$dark`).

<<<<<<< HEAD
## Antes de publicar

Reemplazá `https://tu-dominio.com` por tu dominio real en:
=======
## Publicación

El sitio se publica con GitHub Pages en https://marianotanoni.github.io/

Si algún día usás un dominio propio, reemplazá `https://marianotanoni.github.io` en:
>>>>>>> 6b3a3d3bc2508dc5112ff2296f51009ffa29b617

- `index.html` (canonical, Open Graph, Twitter y JSON-LD)
- `robots.txt`
- `sitemap.xml`
