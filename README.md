# Brawl Meta Picks

Guía de **meta competitivo de Brawl Stars**: mapas de competitivo (Ranked), mejores picks y bans por mapa,
tier list por modo y **counters** de cada brawler. Funciona en la **web**, en **iPhone/iPad (iOS)** y en
**Samsung / Android**.

> App de fans no oficial. No está afiliada ni respaldada por Supercell. Datos e imágenes de la
> [API pública de Brawlify](https://brawlify.com/es).

## Qué incluye

| Pantalla | Contenido |
|---|---|
| **Hoy** | Mapas competitivos en rotación ahora mismo con sus 5 mejores picks y el tiempo restante. |
| **Mapas** | Pool de mapas de competitivo por modo (Atrapagemas, Balón Brawl, Atraco, Zona restringida, Noqueo, Caza estelar). Opción para ver todos los mapas. |
| **Mapa** | Picks por tier (S–D), bans recomendados, el mejor brawler de cada clase y tabla completa con win rate y uso. |
| **Meta** | Tier list combinando todos los mapas competitivos (general o por modo) y el «tipo de meta»: qué clases dominan. |
| **Counters** | Para cada brawler: quién le gana, a quién le gana, consejo y sus mejores mapas competitivos. |
| **Info** | Origen y fecha de los datos, botón de actualizar e instrucciones para instalar. |

## Cómo se mantiene actualizada

1. **En vivo**: cada dispositivo consulta `api.brawlify.com` al abrir la app y cada hora. Brawlers nuevos,
   mapas nuevos y estadísticas llegan solos, sin publicar una versión nueva.
2. **Caché**: los últimos datos se guardan en el dispositivo y la app funciona sin conexión.
3. **Copia automática**: la GitHub Action `Actualizar datos de Brawlify` descarga los datos cada 6 horas a
   `public/data/snapshot.json`, como respaldo si un dispositivo no puede conectar con Brawlify.
4. **Datos base**: lista de brawlers y pool competitivo incluidos en la app para el primer arranque sin internet.

### Lo que hay que editar a mano cuando cambie la temporada

- **Pool de mapas competitivos**: `src/data/competitive.json` (nombres en inglés, igual que en Brawlify).
  Los mapas competitivos que estén en rotación se muestran siempre, aunque no estén en la lista.
- **Counters**: `src/data/counters.ts`. Brawlify no publica enfrentamientos directos, así que es una guía
  curada. Los brawlers sin entrada usan reglas por clase (p. ej. los asesinos ganan a los lanzadores).

## Desarrollo

Requisitos: **Node.js 24** (la herramienta de Capacitor lo exige; la web funciona con Node 22).

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## Publicar la web

El workflow `.github/workflows/deploy-web.yml` publica en **GitHub Pages** en cada push a `main`
(activa Pages en *Settings → Pages → Source: GitHub Actions*). En repositorios privados GitHub Pages requiere
un plan de pago; como alternativa, sube la carpeta `dist/` a Netlify, Vercel o Cloudflare Pages.

La web es una **PWA**: se puede instalar en el móvil sin pasar por ninguna tienda.

- **iPhone (Safari)**: Compartir → «Añadir a pantalla de inicio».
- **Samsung (Samsung Internet o Chrome)**: menú → «Añadir página a» / «Instalar app».

## Apps nativas (Capacitor)

Los proyectos nativos ya están generados en `android/` e `ios/`.

### Samsung / Android (Play Store y Galaxy Store)

Necesitas [Android Studio](https://developer.android.com/studio).

```bash
npm run android
```

En Android Studio: *Build → Generate Signed Bundle / APK*. El `.aab` sirve para Google Play; para
**Samsung Galaxy Store** puedes subir el mismo APK/AAB firmado en el portal de Samsung Seller.

### iOS (App Store)

Necesitas un Mac con Xcode y una cuenta de Apple Developer.

```bash
npm run ios
```

En Xcode: elige tu equipo en *Signing & Capabilities* y luego *Product → Archive*.

> Antes de publicar en tiendas revisa la Política de contenido de fans de Supercell: puede que debas cambiar el
> nombre de la app (`appName` en `capacitor.config.ts` y `name` en `vite.config.ts`) y no cobrar por ella.

## Estructura

```
src/api/brawlify.ts     Cliente de la API (vivo → caché → copia → datos base)
src/lib/meta.ts         Puntuación, tiers, tier list por modo, mejores mapas
src/data/               Modos, pool competitivo, counters, brawlers base
src/views/              Pantallas
scripts/update-data.mjs Descarga la copia de datos (lo usa GitHub Actions)
android/, ios/          Proyectos nativos de Capacitor
```

**Puntuación de picks**: win rate ajustado por uso, `(WR·uso + 50·1) / (uso + 1)`, para que un brawler con
muy pocas partidas no aparezca primero por suerte. Los tiers se asignan por percentil dentro de cada mapa.
