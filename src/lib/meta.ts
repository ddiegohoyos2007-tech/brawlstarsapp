import type { ApiMapStat, Brawler, MapInfo, MetaData } from '../api/types';
import competitive from '../data/competitive.json';
import { COMPETITIVE_MODES, isCompetitiveMode } from '../data/modes';

export type Tier = 'S' | 'A' | 'B' | 'C' | 'D';
export const TIERS: Tier[] = ['S', 'A', 'B', 'C', 'D'];

export interface Pick {
  brawler: Brawler;
  winRate: number;
  useRate: number;
  /** Win rate ajustado por popularidad (evita que un brawler con 3 partidas salga primero). */
  score: number;
  tier: Tier;
}

const norm = (s: string) => s.trim().toLowerCase();

/** Peso de la popularidad: con un use rate igual a K, el win rate cuenta la mitad. */
const K = 1;

export function adjustedWinRate(winRate: number, useRate: number): number {
  const u = Math.max(0, useRate);
  return (winRate * u + 50 * K) / (u + K);
}

/** Tier por percentil dentro de la lista ordenada. */
function tierFor(index: number, total: number): Tier {
  const p = total <= 1 ? 0 : index / (total - 1);
  if (p < 0.1) return 'S';
  if (p < 0.3) return 'A';
  if (p < 0.6) return 'B';
  if (p < 0.85) return 'C';
  return 'D';
}

export function brawlerIndex(brawlers: Brawler[]) {
  const byId = new Map<number, Brawler>();
  const byName = new Map<string, Brawler>();
  for (const b of brawlers) {
    if (b.id != null) byId.set(b.id, b);
    byName.set(norm(b.name), b);
  }
  return {
    byId,
    get: (idOrName: number | string | null | undefined) =>
      typeof idOrName === 'number' ? byId.get(idOrName) : idOrName ? byName.get(norm(idOrName)) : undefined
  };
}

export function picksForStats(stats: ApiMapStat[] | undefined, brawlers: Brawler[]): Pick[] {
  if (!stats?.length) return [];
  const idx = brawlerIndex(brawlers);
  const rows = stats
    .map((s) => {
      const brawler =
        idx.get(s.brawler) ??
        (s.name ? idx.get(s.name) : undefined) ?? {
          id: s.brawler,
          name: s.name ?? `#${s.brawler}`,
          className: 'Unknown',
          rarity: ''
        };
      return {
        brawler,
        winRate: s.winRate,
        useRate: s.useRate,
        score: adjustedWinRate(s.winRate, s.useRate),
        tier: 'C' as Tier
      };
    })
    .sort((a, b) => b.score - a.score);
  rows.forEach((r, i) => (r.tier = tierFor(i, rows.length)));
  return rows;
}

// ---------- Mapas competitivos ----------

const POOL: Record<string, Set<string>> = Object.fromEntries(
  Object.entries(competitive.maps).map(([mode, names]) => [mode, new Set(names.map(norm))])
);

export interface CompMap extends MapInfo {
  inPool: boolean;
  active: boolean;
}

export function competitiveMaps(data: MetaData, includeAll = false): CompMap[] {
  const activeIds = new Set(data.events.active.map((e) => e.map.id ?? e.map.name));
  const out: CompMap[] = [];
  const seen = new Set<string>();
  for (const m of data.maps) {
    if (!isCompetitiveMode(m.mode)) continue;
    const inPool = POOL[m.mode]?.has(norm(m.name)) ?? false;
    const active = activeIds.has(m.id ?? m.name);
    if (!includeAll && !inPool && !active) continue;
    if (includeAll && m.disabled && !inPool && !active) continue;
    const key = `${m.mode}|${norm(m.name)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ ...m, inPool, active });
  }
  // Mapas del pool que no aparecieron en la API (o modo sin conexión).
  for (const [mode, names] of Object.entries(competitive.maps)) {
    for (const name of names) {
      const key = `${mode}|${norm(name)}`;
      if (!seen.has(key)) {
        seen.add(key);
        out.push({ id: null, name, mode, inPool: true, active: false });
      }
    }
  }
  const modeOrder = (m: string) => COMPETITIVE_MODES.indexOf(m);
  return out.sort(
    (a, b) =>
      modeOrder(a.mode) - modeOrder(b.mode) ||
      Number(b.active) - Number(a.active) ||
      Number(b.inPool) - Number(a.inPool) ||
      a.name.localeCompare(b.name)
  );
}

// ---------- Tier list por modo (meta) ----------

export interface MetaRow {
  brawler: Brawler;
  score: number;
  winRate: number;
  useRate: number;
  maps: number;
  tier: Tier;
}

/**
 * Combina las estadísticas de todos los mapas competitivos (de un modo o de
 * todos) para obtener una tier list del meta actual.
 */
export function metaTierList(data: MetaData, mode: string | 'all'): MetaRow[] {
  const maps = competitiveMaps(data).filter((m) => m.stats?.length && (mode === 'all' || m.mode === mode));
  const acc = new Map<string, { b: Brawler; w: number; wr: number; ur: number; n: number }>();
  for (const m of maps) {
    for (const p of picksForStats(m.stats, data.brawlers)) {
      const key = p.brawler.name;
      const a = acc.get(key) ?? { b: p.brawler, w: 0, wr: 0, ur: 0, n: 0 };
      // Ponderado por popularidad en cada mapa.
      const weight = Math.max(p.useRate, 0.05);
      a.w += weight;
      a.wr += p.winRate * weight;
      a.ur += p.useRate;
      a.n += 1;
      acc.set(key, a);
    }
  }
  const rows: MetaRow[] = [...acc.values()].map((a) => {
    const winRate = a.wr / a.w;
    const useRate = a.ur / a.n;
    return { brawler: a.b, winRate, useRate, maps: a.n, score: adjustedWinRate(winRate, useRate), tier: 'C' };
  });
  rows.sort((a, b) => b.score - a.score);
  rows.forEach((r, i) => (r.tier = tierFor(i, rows.length)));
  return rows;
}

/** Qué clases dominan el top del meta: describe el "tipo de meta". */
export function metaStyle(rows: { brawler: Brawler }[], top = 12): Array<{ className: string; count: number }> {
  const counts = new Map<string, number>();
  for (const r of rows.slice(0, top)) {
    const c = r.brawler.className || 'Unknown';
    counts.set(c, (counts.get(c) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([className, count]) => ({ className, count }))
    .sort((a, b) => b.count - a.count);
}

/** Mejores mapas competitivos para un brawler concreto. */
export function bestMapsFor(data: MetaData, brawler: Brawler) {
  const out: Array<{ map: CompMap; pick: Pick; rank: number; total: number }> = [];
  for (const m of competitiveMaps(data)) {
    const picks = picksForStats(m.stats, data.brawlers);
    const rank = picks.findIndex((p) => norm(p.brawler.name) === norm(brawler.name));
    if (rank >= 0) out.push({ map: m, pick: picks[rank], rank: rank + 1, total: picks.length });
  }
  return out.sort((a, b) => b.pick.score - a.pick.score);
}

export function hasLiveStats(data: MetaData): boolean {
  return data.maps.some((m) => m.stats?.length);
}
