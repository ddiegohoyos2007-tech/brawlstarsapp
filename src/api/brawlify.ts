import type {
  ApiBrawler,
  ApiEvent,
  ApiEvents,
  ApiMap,
  Brawler,
  EventInfo,
  MapInfo,
  MetaData
} from './types';
import { BASE_BRAWLERS } from '../data/brawlers-base';
import competitive from '../data/competitive.json';
import { isCompetitiveMode } from '../data/modes';

export const API_BASE = 'https://api.brawlify.com/v1';
const CACHE_KEY = 'bmp:meta:v1';
const MAP_CACHE_PREFIX = 'bmp:map:v1:';
/** Pasado este tiempo, los datos se vuelven a pedir a Brawlify. */
export const REFRESH_MS = 60 * 60 * 1000; // 1 hora

async function getJson<T>(url: string, timeoutMs = 12000): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status} en ${url}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

// ---------- Normalización ----------

export function normBrawler(b: ApiBrawler): Brawler {
  return {
    id: b.id,
    name: b.name,
    className: b.class?.name ?? 'Unknown',
    rarity: b.rarity?.name ?? '',
    rarityColor: b.rarity?.color,
    imageUrl: b.imageUrl2 ?? b.imageUrl
  };
}

export function normMap(m: ApiMap): MapInfo {
  return {
    id: m.id,
    name: m.name,
    mode: m.gameMode?.name ?? 'Unknown',
    modeColor: m.gameMode?.color,
    imageUrl: m.imageUrl,
    disabled: m.disabled,
    stats: m.stats && m.stats.length ? m.stats : undefined,
    dataUpdated: m.dataUpdated ?? null
  };
}

function normEvent(e: ApiEvent): EventInfo {
  return {
    slot: e.slot?.name ?? '',
    startTime: e.startTime,
    endTime: e.endTime,
    map: normMap(e.map)
  };
}

function listOf<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  const list = (data as { list?: T[] })?.list;
  return Array.isArray(list) ? list : [];
}

// ---------- Datos base (sin conexión) ----------

export function baseData(): MetaData {
  const maps: MapInfo[] = [];
  for (const [mode, names] of Object.entries(competitive.maps)) {
    for (const name of names) maps.push({ id: null, name, mode });
  }
  return {
    source: 'base',
    fetchedAt: 0,
    brawlers: BASE_BRAWLERS.map(([name, className]) => ({
      id: null,
      name,
      className,
      rarity: ''
    })),
    maps,
    events: { active: [], upcoming: [] }
  };
}

// ---------- Caché local ----------

function readCache(): MetaData | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as MetaData) : null;
  } catch {
    return null;
  }
}

function writeCache(data: MetaData) {
  // Para no llenar el almacenamiento, solo se guardan estadísticas
  // de los modos competitivos.
  const slim: MetaData = {
    ...data,
    maps: data.maps.map((m) => (isCompetitiveMode(m.mode) ? m : { ...m, stats: undefined }))
  };
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(slim));
  } catch {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ...slim, maps: slim.maps.map((m) => ({ ...m, stats: undefined })) }));
    } catch {
      /* almacenamiento lleno: se ignora */
    }
  }
}

// ---------- Carga ----------

async function fetchLive(): Promise<MetaData> {
  const [brawlersRaw, mapsRaw, eventsRaw] = await Promise.all([
    getJson<unknown>(`${API_BASE}/brawlers`),
    getJson<unknown>(`${API_BASE}/maps`),
    getJson<ApiEvents>(`${API_BASE}/events`).catch(() => ({ active: [], upcoming: [] }) as ApiEvents)
  ]);
  const brawlers = listOf<ApiBrawler>(brawlersRaw).map(normBrawler);
  const maps = listOf<ApiMap>(mapsRaw).map(normMap);
  if (!brawlers.length || !maps.length) throw new Error('Respuesta vacía de Brawlify');

  // Los eventos activos traen estadísticas frescas: se combinan con la lista de mapas.
  const active = (eventsRaw.active ?? []).map(normEvent);
  const upcoming = (eventsRaw.upcoming ?? []).map(normEvent);
  const byId = new Map(maps.map((m) => [m.id, m]));
  for (const ev of [...active, ...upcoming]) {
    const existing = byId.get(ev.map.id);
    if (existing && !existing.stats && ev.map.stats) existing.stats = ev.map.stats;
  }

  return { source: 'live', fetchedAt: Date.now(), brawlers, maps, events: { active, upcoming } };
}

async function fetchSnapshot(): Promise<MetaData> {
  const snap = await getJson<MetaData>(`${import.meta.env.BASE_URL}data/snapshot.json`, 8000);
  if (!snap?.brawlers?.length) throw new Error('Snapshot vacío');
  return { ...snap, source: 'snapshot' };
}

export interface LoadResult {
  data: MetaData;
  error?: string;
}

/**
 * Orden de prioridad:
 *  1. Brawlify en vivo (si `force` o la caché tiene más de 1 hora).
 *  2. Caché local del dispositivo.
 *  3. Instantánea automática publicada con la app (data/snapshot.json).
 *  4. Datos base incluidos en la app.
 */
export async function loadMeta(force = false): Promise<LoadResult> {
  const cached = readCache();
  if (!force && cached && Date.now() - cached.fetchedAt < REFRESH_MS) {
    return { data: { ...cached, source: 'cache' } };
  }
  try {
    const live = await fetchLive();
    writeCache(live);
    return { data: live };
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    if (cached) return { data: { ...cached, source: 'cache' }, error };
    try {
      return { data: await fetchSnapshot(), error };
    } catch {
      return { data: baseData(), error };
    }
  }
}

export function getCachedMeta(): MetaData | null {
  return readCache();
}

/** Estadísticas de un mapa concreto (por si la lista general no las trae). */
export async function loadMapStats(id: number): Promise<MapInfo | null> {
  const key = MAP_CACHE_PREFIX + id;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const c = JSON.parse(raw) as { at: number; map: MapInfo };
      if (Date.now() - c.at < REFRESH_MS * 6) return c.map;
    }
  } catch {
    /* ignorar */
  }
  try {
    const m = normMap(await getJson<ApiMap>(`${API_BASE}/maps/${id}`));
    try {
      localStorage.setItem(key, JSON.stringify({ at: Date.now(), map: m }));
    } catch {
      /* ignorar */
    }
    return m;
  } catch {
    return null;
  }
}
