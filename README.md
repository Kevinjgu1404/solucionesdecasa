# SolucionesDeCasa

Sitio editorial estático sobre limpieza, pequeños arreglos, organización del hogar y cocina práctica, creado con Astro y preparado para desplegarse en Vercel.

La experiencia es mobile-first, no necesita base de datos y genera HTML estático. Incluye 22 artículos Markdown, rutas por categoría, páginas legales de partida, sitemap, robots, datos estructurados, búsqueda local, progreso de lectura, compartir por WhatsApp y preferencias de cookies.

## Requisitos

- Node.js 22.12 o superior.
- npm 10 o superior.

## Desarrollo local

```bash
npm install
cp .env.example .env
npm run dev
```

Abre `http://localhost:4321`.

Comandos disponibles:

```bash
npm run dev              # servidor de desarrollo
npm run check            # validación Astro y TypeScript
npm run build            # validación y build estático
npm run preview          # previsualiza dist/
npm run content:generate # regenera los 22 Markdown desde el guion editorial
```

## Estructura

```text
public/
  images/                 SVG de portada y categorías
scripts/
  generate-articles.mjs   fuente estructurada de los 22 artículos
src/
  components/             cabecera, tarjetas, cookies, compartir y progreso
  content/articles/
    limpieza/
    arreglos/
    organizacion/
    cocina-practica/
  layouts/                layout SEO común
  pages/                  rutas Astro, legales e institucionales
  styles/                 sistema visual responsive
```

Cada artículo está en Markdown y declara `title`, `description`, `date`, `category` y `keywords`, además de imagen, tiempo de lectura y tipo de schema.

## Variables de entorno

Copia `.env.example` a `.env` únicamente en local. En Vercel configura:

| Variable | Uso | Valor inicial |
| --- | --- | --- |
| `SITE_URL` | Canonical, sitemap y robots | `https://solucionesdecasa.vercel.app` |
| `PUBLIC_COOKIEBOT_ID` | ID de dominio de Cookiebot (CMP TCF) | Vacío |
| `PUBLIC_GA_MEASUREMENT_ID` | Google Analytics — **en uso real** | `G-F5LHM10BP7` |
| `PUBLIC_ADSENSE_CLIENT_ID` | AdSense tras consentimiento | Vacío |

`PUBLIC_GA_MEASUREMENT_ID` tiene además un valor de reserva (`G-F5LHM10BP7`) fijado directamente en [src/layouts/BaseLayout.astro](src/layouts/BaseLayout.astro) para que Analytics funcione aunque no se defina la variable en Vercel; solo hace falta declarar la variable si quieres apuntar a otra propiedad (p. ej. en un entorno de staging). No actives AdSense hasta revisar los textos legales y dar de alta `PUBLIC_COOKIEBOT_ID`.

## Consentimiento, Analytics y AdSense

La gestión del consentimiento usa [Cookiebot](https://www.cookiebot.com) (plan gratuito, un solo dominio), una CMP certificada por Google y compatible con el TCF de IAB, requisito para servir anuncios de AdSense a usuarios del EEE, Reino Unido o Suiza. Cookiebot bloquea el script de Google Analytics (`type="text/plain" data-cookieconsent="statistics"`) y el de AdSense (`data-cookieconsent="marketing"`) hasta que la persona da su consentimiento explícito para cada categoría.

Antes de monetizar:

1. Crea una cuenta gratuita en Cookiebot, da de alta el dominio y define `PUBLIC_COOKIEBOT_ID`.
2. Obtén revisión legal de Aviso Legal, Privacidad y Cookies.
3. Actualiza el inventario real de cookies, proveedores y plazos en la página de Cookies.
4. Verifica el bloqueo y la revocación del consentimiento de Analytics (botón "Configurar cookies" del pie de página) e introduce el ID de AdSense solo cuando esté todo revisado.

Referencias oficiales: [Guía de cookies de la AEPD](https://www.aepd.es/guias/guia-cookies.pdf), [requisitos de consentimiento de Google AdSense](https://support.google.com/adsense/answer/13554020?hl=es) y [LSSI en el BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758).

## Subir por primera vez a GitHub

Desde la carpeta raíz del proyecto:

```bash
git init
git add .
git commit -m "feat: crear sitio estático SolucionesDeCasa"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/solucionesdecasa.git
git push -u origin main
```

Antes, crea en GitHub un repositorio vacío llamado `solucionesdecasa`, sin README, `.gitignore` ni licencia generados por GitHub. Sustituye `TU_USUARIO` por tu usuario real. También puedes usar la URL SSH:

```bash
git remote add origin git@github.com:TU_USUARIO/solucionesdecasa.git
```

## Conectar a Vercel

1. En Vercel, selecciona **Add New → Project**.
2. Importa el repositorio `solucionesdecasa`.
3. Vercel detectará Astro. El archivo `vercel.json` fija `npm run build` y `dist`.
4. Añade `SITE_URL=https://solucionesdecasa.vercel.app` en las variables del proyecto. Si Vercel asigna otro subdominio, usa la URL real.
5. Despliega y comprueba `/sitemap.xml` y `/robots.txt`.

Cuando compres `solucionesdecasa.com`, añade el dominio en Vercel y cambia `SITE_URL` por `https://solucionesdecasa.com` antes de volver a desplegar.

## Contenido y límites

Las guías evitan promesas médicas y distinguen mantenimiento doméstico de intervenciones profesionales. Los textos legales son plantillas comentadas y visibles como pendientes de revisión. El formulario de contacto envía por AJAX al endpoint de Formspree configurado en `src/pages/contacto/index.astro`; no hay backend propio.
