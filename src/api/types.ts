// Tipos (parciales) de la API pública de Brawlify: https://api.brawlify.com/v1
// Solo se tipan los campos que usa la app; el resto se ignora.

export interface ApiBrawler {
  id: number;
  name: string;
  hash?: string;
  rarity?: { id?: number; name: string; color?: string };
  class?: { id?: number; name: string };
  imageUrl?: string;
  imageUrl2?: string;
  description?: string;
}

export interface ApiMapStat {
  brawler: number;
  name?: string;
  winRate: number;
  useRate: number;
  starRate?: number;
}

export interface ApiGameMode {
  id?: number;
  name: string;
  hash?: string;
  color?: string;
  bgColor?: string;
  imageUrl?: string;
}

export interface ApiMap {
  id: number;
  name: string;
  hash?: string;
  disabled?: boolean;
  imageUrl?: string;
  gameMode: ApiGameMode;
  lastActive?: number | null;
  dataUpdated?: number | null;
  stats?: ApiMapStat[];
}

export interface ApiEvent {
  slot?: { id?: number; name?: string };
  startTime?: string;
  endTime?: string;
  map: ApiMap;
}

export interface ApiEvents {
  active: ApiEvent[];
  upcoming: ApiEvent[];
}

/** Datos normalizados que usa toda la app. */
export interface Brawler {
  id: number | null;
  name: string;
  className: string;
  rarity: string;
  rarityColor?: string;
  imageUrl?: string;
}

export interface MapInfo {
  id: number | null;
  name: string;
  mode: string; // nombre del modo en inglés tal como viene de la API
  modeColor?: string;
  imageUrl?: string;
  disabled?: boolean;
  stats?: ApiMapStat[];
  dataUpdated?: number | null;
}

export interface MetaData {
  source: 'live' | 'snapshot' | 'cache' | 'base';
  fetchedAt: number;
  brawlers: Brawler[];
  maps: MapInfo[];
  events: { active: EventInfo[]; upcoming: EventInfo[] };
}

export interface EventInfo {
  slot: string;
  startTime?: string;
  endTime?: string;
  map: MapInfo;
}
