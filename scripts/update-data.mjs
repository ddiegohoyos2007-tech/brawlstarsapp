// Descarga brawlers, mapas (con estadísticas de los modos competitivos) y
// eventos de la API pública de Brawlify y los guarda en public/data/snapshot.json.
// Esta copia se publica con la app y sirve de respaldo si un dispositivo no
// puede conectar con Brawlify. Lo ejecuta GitHub Actions cada día.
import { writeFile, mkdir } from 'node:fs/promises';

const API = 'https://api.brawlify.com/v1';
const COMPETITIVE = new Set(['Gem Grab', 'Brawl Ball', 'Heist', 'Hot Zone', 'Knockout', 'Bounty']);

async function get(path) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(API + path, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (attempt === 3) throw new Error(`${path}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

const list = (d) => (Array.isArray(d) ? d : d?.list ?? []);

const normMap = (m) => ({
  id: m.id,
  name: m.name,
  mode: m.gameMode?.name ?? 'Unknown',
  modeColor: m.gameMode?.color,
  imageUrl: m.imageUrl,
  disabled: m.disabled,
  stats: m.stats?.length ? m.stats.map(({ brawler, winRate, useRate }) => ({ brawler, winRate, useRate })) : undefined,
  dataUpdated: m.dataUpdated ?? null
});

const [brawlersRaw, mapsRaw, events] = await Promise.all([get('/brawlers'), get('/maps'), get('/events')]);

const brawlers = list(brawlersRaw).map((b) => ({
  id: b.id,
  name: b.name,
  className: b.class?.name ?? 'Unknown',
  rarity: b.rarity?.name ?? '',
  rarityColor: b.rarity?.color,
  imageUrl: b.imageUrl2 ?? b.imageUrl
}));

const maps = list(mapsRaw).map(normMap);

// Estadísticas de los mapas competitivos activos (si la lista no las trae).
const needStats = maps.filter((m) => COMPETITIVE.has(m.mode) && !m.disabled && !m.stats);
for (const m of needStats) {
  try {
    const full = normMap(await get(`/maps/${m.id}`));
    m.stats = full.stats;
    m.dataUpdated = full.dataUpdated;
  } catch (err) {
    console.warn('Sin estadísticas para', m.name, err.message);
  }
}
for (const m of maps) if (!COMPETITIVE.has(m.mode)) delete m.stats;

const normEvent = (e) => ({ slot: e.slot?.name ?? '', startTime: e.startTime, endTime: e.endTime, map: normMap(e.map) });

const snapshot = {
  source: 'snapshot',
  fetchedAt: Date.now(),
  brawlers,
  maps,
  events: { active: (events.active ?? []).map(normEvent), upcoming: (events.upcoming ?? []).map(normEvent) }
};

if (!brawlers.length || !maps.length) throw new Error('Brawlify devolvió datos vacíos; no se sobrescribe la copia.');

await mkdir(new URL('../public/data/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/data/snapshot.json', import.meta.url), JSON.stringify(snapshot));
console.log(`OK: ${brawlers.length} brawlers, ${maps.length} mapas, ${snapshot.events.active.length} eventos activos.`);
