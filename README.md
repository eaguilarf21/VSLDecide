# Decide tu futuro — Landing Page (VSL)

Landing page de alta conversión para el curso online de coaching y orientación vocacional **"Decide tu futuro"** (por Coach Enrique Aguilar), optimizada para tráfico móvil desde TikTok, Instagram y WhatsApp.

## Stack

- **Vite + React + Tailwind CSS v4**
- **`serve`** para servir la compilación estática en producción (**Railway / Nixpacks**)

## Configuración centralizada (`src/config/siteConfig.js`)

Todos los enlaces, precios e IDs de video viven en un solo archivo: [`src/config/siteConfig.js`](src/config/siteConfig.js).

### Cómo activar tu video VSL en el Hero mañana

1. Sube el video VSL a YouTube (en modo *Público* o *No listado*).
2. Copia **solo el ID** del video (por ejemplo, si la URL es `https://www.youtube.com/watch?v=ABC123xyz`, el ID es `ABC123xyz`).
3. Abre `src/config/siteConfig.js` y pégalo en `HERO_VSL_YOUTUBE_ID`:
   ```js
   HERO_VSL_YOUTUBE_ID: "ABC123xyz",
   ```
4. Haz `git add`, `git commit` y `git push` a `main`. Railway recompilará automáticamente y el Hero reemplazará la portada comercial por el reproductor 16:9.

Para volver a mostrar la portada comercial, deja `HERO_VSL_YOUTUBE_ID: ""`.

## Activos gráficos

Las imágenes originales de `Imágenes/Portadas/` e `Imágenes/Foto/` fueron normalizadas (sin tildes ni espacios) y optimizadas para carga móvil en `public/images/`:

- `portada-curso.jpg` — Portada comercial del Hero (cuando `HERO_VSL_YOUTUBE_ID` está vacío)
- `banner-horizontal.jpg` — Imagen Open Graph (`og:image`, 1200×630) para previsualización en WhatsApp, Instagram y TikTok
- `portada-inicio.jpg`, `portada-vocacion.jpg`, `portada-ocupacion.jpg`, `portada-profesion.jpg`, `portada-miedos.jpg`, `portada-decision.jpg`, `portada-cierre.jpg` — Portadas de las 7 secciones/misiones
- `coach-enrique.jpg` — Foto personal de Coach Enrique Aguilar (orientada verticalmente y recortada)

> **Nota para WhatsApp:** Una vez que tengas tu dominio público de Railway (ej. `https://decidetufuturo.up.railway.app`), es recomendable actualizar las etiquetas `og:image` y `twitter:image` en `index.html` usando la URL absoluta completa (`https://TU-DOMINIO/images/banner-horizontal.jpg`) para que todos los crawlers de WhatsApp/Meta muestren siempre la miniatura.

## Comandos locales

```bash
npm install
npm run dev       # Servidor de desarrollo
npm run build     # Compilación de producción en /dist
npm start         # Sirve /dist con serve en 0.0.0.0:$PORT (igual que Railway)
```

## Subir a GitHub y desplegar en Railway

### 1. Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "Landing page VSL Decide tu futuro lista para Railway"
git branch -M main
git remote add origin https://github.com/eaguilarf21/VSLDecide.git
git push -u origin main
```

### 2. Desplegar en Railway

1. Entra a [railway.app](https://railway.app) e inicia sesión con GitHub.
2. Haz clic en **New Project → Deploy from GitHub repo** y selecciona `eaguilarf21/VSLDecide`.
3. Railway detectará automáticamente **Nixpacks** y ejecutará:
   - Build: `npm run build` (`vite build`)
   - Start: `npm start` (`serve -s dist -l tcp://0.0.0.0:${PORT:-3000}`)
4. En **Settings → Networking**, genera un dominio público (**Generate Domain**) o conecta tu dominio propio.
5. Cada vez que hagas `git push` a `main`, Railway volverá a compilar y publicar automáticamente.
