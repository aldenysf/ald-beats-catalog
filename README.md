# ALD BEATS — Catálogo

Landing page en Angular (standalone components, Angular 17) para catálogo de artista:
discografía con reproductores de Spotify embebidos, video destacado de YouTube,
enlaces a plataformas y catálogo de beats (Beatstars).

## Cómo correrlo

Necesitas Node.js 18+ instalado.

```bash
npm install
npm start
```

Esto abre el sitio en `http://localhost:4200`.

Para generar la build de producción (carpeta `dist/`, lista para subir a
Vercel, Netlify o cualquier hosting estático):

```bash
npm run build
```

## Dónde editar cada cosa

Todo el contenido (títulos, links, IDs de Spotify, video, email de contacto)
vive en un solo archivo:

```
src/app/data/catalog-data.ts
```

Para agregar un nuevo álbum o single, agrega un objeto al arreglo `releases`
con el ID de Spotify del álbum (la parte de la URL después de `/album/`).

## Estructura

```
src/app/
  components/
    hero/            → portada con nombre, bio y CTA
    vinyl-label/      → etiqueta reutilizable tipo "A1 / B2" (numeración de secciones)
    discography/      → tarjetas con reproductor de Spotify por álbum
    featured-video/    → video de YouTube embebido
    platforms/         → lista de enlaces (Spotify, Apple Music, YouTube)
    beats-catalog/     → CTA hacia tu tienda de Beatstars
    contact-cta/        → botón de contacto por email
  data/
    catalog-data.ts     → toda la data del sitio, un solo lugar para editar
```

## Vender directamente desde el sitio

Ahora mismo el botón de "Catálogo Beatstars" saca al visitante a tu tienda
en Beatstars — es la forma más simple y ya funciona hoy. Dos caminos si
más adelante quieres vender sin salir del sitio:

1. **Widget de Beatstars**: desde tu panel de Beatstars puedes generar un
   reproductor/tienda embebible (`<iframe>`). Se pega directo en
   `beats-catalog.component.html`, no requiere backend.
2. **Checkout propio**: carrito y pago con tarjeta dentro del sitio requiere
   un backend (o un servicio como Stripe Checkout) para procesar pagos de
   forma segura — no es algo que se pueda hacer solo con Angular en el
   frontend. Es un buen siguiente paso una vez que el catálogo esté online.

## Personalizar colores y tipografía

Los tokens de diseño (colores, fuentes, espaciados) están centralizados en
`src/styles.scss`, bajo `:root`. Cambia ahí y se propaga a todo el sitio.

## Foto de perfil / logo

Agrega tu imagen a `src/assets/` y reemplázala en el componente que
prefieras (por ejemplo, junto al wordmark en `hero.component.html`) con
una etiqueta `<img>` normal.
