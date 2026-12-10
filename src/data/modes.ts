// Modos de juego: nombre en español, color y si forman parte del competitivo
// (Liga/Ranked y torneos usan estos seis modos 3 vs 3).

export interface ModeInfo {
  key: string;
  es: string;
  color: string;
  competitive: boolean;
  /** Qué tipo de brawler suele dominar el modo (texto de ayuda). */
  hint: string;
}

const MODES: Record<string, ModeInfo> = {
  'Gem Grab': {
    key: 'Gem Grab',
    es: 'Atrapagemas',
    color: '#a855f7',
    competitive: true,
    hint: 'Control de medio, aguante y presión a distancia. El portagemas necesita protección.'
  },
  'Brawl Ball': {
    key: 'Brawl Ball',
    es: 'Balón Brawl',
    color: '#3b82f6',
    competitive: true,
    hint: 'Romper paredes, tanques y brawlers con control o empuje para anotar.'
  },
  Heist: {
    key: 'Heist',
    es: 'Atraco',
    color: '#ef4444',
    competitive: true,
    hint: 'Daño sostenido a la caja fuerte y defensa contra quienes la atacan.'
  },
  'Hot Zone': {
    key: 'Hot Zone',
    es: 'Zona restringida',
    color: '#f97316',
    competitive: true,
    hint: 'Control de área, aguante dentro de la zona y negación con lanzadores.'
  },
  Knockout: {
    key: 'Knockout',
    es: 'Noqueo',
    color: '#f59e0b',
    competitive: true,
    hint: 'Largo alcance y poke; perder un brawler cuesta mucho, prima la seguridad.'
  },
  Bounty: {
    key: 'Bounty',
    es: 'Caza estelar',
    color: '#06b6d4',
    competitive: true,
    hint: 'Francotiradores y brawlers seguros; las estrellas obligan a no arriesgar.'
  },
  'Solo Showdown': { key: 'Solo Showdown', es: 'Supervivencia individual', color: '#22c55e', competitive: false, hint: '' },
  'Duo Showdown': { key: 'Duo Showdown', es: 'Supervivencia dúo', color: '#16a34a', competitive: false, hint: '' },
  'Trio Showdown': { key: 'Trio Showdown', es: 'Supervivencia trío', color: '#15803d', competitive: false, hint: '' },
  Showdown: { key: 'Showdown', es: 'Supervivencia', color: '#22c55e', competitive: false, hint: '' },
  Wipeout: { key: 'Wipeout', es: 'Eliminación', color: '#ec4899', competitive: false, hint: '' },
  Duels: { key: 'Duels', es: 'Duelos', color: '#e11d48', competitive: false, hint: '' },
  Siege: { key: 'Siege', es: 'Asedio', color: '#64748b', competitive: false, hint: '' },
  'Brawl Hockey': { key: 'Brawl Hockey', es: 'Hockey Brawl', color: '#0ea5e9', competitive: false, hint: '' },
  'Basket Brawl': { key: 'Basket Brawl', es: 'Baloncesto Brawl', color: '#fb923c', competitive: false, hint: '' },
  'Volley Brawl': { key: 'Volley Brawl', es: 'Voleibol Brawl', color: '#facc15', competitive: false, hint: '' },
  Payload: { key: 'Payload', es: 'Carga', color: '#a3a3a3', competitive: false, hint: '' }
};

export const COMPETITIVE_MODES = Object.values(MODES)
  .filter((m) => m.competitive)
  .map((m) => m.key);

export function modeInfo(name: string): ModeInfo {
  return (
    MODES[name] ?? {
      key: name,
      es: name,
      color: '#8b8bb0',
      competitive: false,
      hint: ''
    }
  );
}

export function isCompetitiveMode(name: string): boolean {
  return modeInfo(name).competitive;
}

const CLASS_ES: Record<string, string> = {
  'Damage Dealer': 'Daño',
  Tank: 'Tanque',
  Marksman: 'Francotirador',
  Artillery: 'Artillero',
  Controller: 'Control',
  Assassin: 'Asesino',
  Support: 'Apoyo',
  Unknown: 'Sin clase'
};

export const CLASS_ORDER = Object.keys(CLASS_ES).filter((c) => c !== 'Unknown');

export function classEs(name: string): string {
  return CLASS_ES[name] ?? name;
}
