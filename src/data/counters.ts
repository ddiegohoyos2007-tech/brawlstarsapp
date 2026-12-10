// Guía de counters. Brawlify no publica datos de enfrentamientos directos,
// así que esta guía combina:
//  1) Una lista curada por brawler (editable aquí abajo).
//  2) Reglas por clase para cualquier brawler que no esté en la lista
//     (por ejemplo, brawlers nuevos que llegan desde Brawlify).
//
// counteredBy = quién le gana    |    strongVs = a quién le gana

export interface CounterEntry {
  counteredBy: string[];
  strongVs: string[];
  tip: string;
}

export const COUNTERS: Record<string, CounterEntry> = {
  Shelly: {
    counteredBy: ['Barley', 'Piper', 'Brock', 'Belle', 'Dynamike'],
    strongVs: ['El Primo', 'Bull', 'Rosa', 'Darryl', 'Frank', 'Mortis', 'Edgar'],
    tip: 'Mantén la distancia y no te metas en arbustos sin revisarlos; su súper atraviesa tanques.'
  },
  Colt: {
    counteredBy: ['Mortis', 'Edgar', 'Darryl', 'Leon', 'Fang'],
    strongVs: ['Frank', 'Barley', 'Dynamike', 'Pam'],
    tip: 'Su daño depende de acertar todas las balas: muévete en zigzag y cierra distancia por los lados.'
  },
  Bull: {
    counteredBy: ['Shelly', 'Colette', 'Spike', 'Gale', 'Emz'],
    strongVs: ['Piper', 'Barley', 'Dynamike', 'Brock', 'Tick'],
    tip: 'Guarda el control (knockback/stun) para cuando entre; a media distancia no hace casi nada.'
  },
  Brock: {
    counteredBy: ['Mortis', 'Edgar', 'Leon', 'Stu', 'Fang'],
    strongVs: ['Barley', 'Tick', 'El Primo', 'Frank'],
    tip: 'Sus cohetes son lentos: esquiva lateralmente y entra cuando acaba de recargar.'
  },
  Rico: {
    counteredBy: ['Edgar', 'Mortis', 'Crow', 'Stu'],
    strongVs: ['Bull', 'El Primo', 'Darryl', 'Barley'],
    tip: 'En mapas con muchas paredes es muy peligroso; búscalo en zonas abiertas.'
  },
  Spike: {
    counteredBy: ['Leon', 'Mortis', 'Crow', 'Edgar', 'Piper'],
    strongVs: ['Rosa', 'Frank', 'El Primo', 'Bull', 'Darryl'],
    tip: 'Tiene poca vida: castígalo a distancia o con asesinos que salten encima.'
  },
  Barley: {
    counteredBy: ['Mortis', 'Edgar', 'Crow', 'Leon', 'Stu', 'Fang'],
    strongVs: ['Shelly', 'Bull', 'El Primo', 'Rosa', 'Jacky'],
    tip: 'Los lanzadores no se defienden cuerpo a cuerpo: salta encima o flanquea.'
  },
  Jessie: {
    counteredBy: ['Piper', 'Brock', 'Mortis', 'Edgar'],
    strongVs: ['Bull', 'El Primo', 'Rosa', 'Darryl'],
    tip: 'Destruye la torreta primero; sin ella pierde mucho control de zona.'
  },
  Nita: {
    counteredBy: ['Piper', 'Barley', 'Colette', 'Belle'],
    strongVs: ['Mortis', 'Edgar', 'Leon', 'Crow'],
    tip: 'Elimina al oso desde lejos y no pelees de cerca contra los dos a la vez.'
  },
  Dynamike: {
    counteredBy: ['Mortis', 'Edgar', 'Crow', 'Leon', 'Fang'],
    strongVs: ['Shelly', 'Bull', 'El Primo', 'Rosa'],
    tip: 'Sus dinamitas tardan en caer: mantente en movimiento y entra sin dudar.'
  },
  'El Primo': {
    counteredBy: ['Shelly', 'Colette', 'Gale', 'Spike', 'Emz'],
    strongVs: ['Barley', 'Dynamike', 'Tick', 'Piper', 'Brock'],
    tip: 'Ralentízalo o empújalo antes de que use el súper; sin súper le cuesta llegar.'
  },
  Mortis: {
    counteredBy: ['Shelly', 'Bull', 'Gale', 'Bibi', 'Surge', 'Nita'],
    strongVs: ['Piper', 'Brock', 'Barley', 'Dynamike', 'Tick', 'Bea'],
    tip: 'Su dash es predecible: dispara hacia donde va a aterrizar.'
  },
  Crow: {
    counteredBy: ['Bull', 'Darryl', 'Bibi', 'Leon', 'Edgar'],
    strongVs: ['Poco', 'Pam', 'Byron', 'Barley', 'Tick'],
    tip: 'Su veneno anula la curación: no confíes en tu sanador contra él.'
  },
  Poco: {
    counteredBy: ['Crow', 'Piper', 'Edgar', 'Belle', 'Brock'],
    strongVs: ['Shelly', 'Mortis', 'Darryl', 'Jacky'],
    tip: 'Enfoca primero al curador; los brawlers de anticuración (Crow, Belle) lo anulan.'
  },
  Bo: {
    counteredBy: ['Spike', 'Brock', 'Barley', 'Piper'],
    strongVs: ['Leon', 'Mortis', 'Edgar', 'Crow'],
    tip: 'Sus minas revelan arbustos; acércate por zonas despejadas.'
  },
  Piper: {
    counteredBy: ['Mortis', 'Edgar', 'Leon', 'Stu', 'Fang', 'Crow'],
    strongVs: ['Barley', 'Tick', 'Brock', 'Pam', 'Poco'],
    tip: 'Hace poco daño de cerca: acércate y no le des tiro limpio a larga distancia.'
  },
  Pam: {
    counteredBy: ['Crow', 'Piper', 'Brock', 'Belle'],
    strongVs: ['Shelly', 'Mortis', 'Darryl', 'Edgar'],
    tip: 'Destruye la torreta de curación; el anticuración reduce mucho su valor.'
  },
  Tara: {
    counteredBy: ['Piper', 'Brock', 'Colt', 'Belle'],
    strongVs: ['Leon', 'Barley', 'Tick', 'Dynamike'],
    tip: 'Su súper reúne al equipo: sepárate de tus aliados cuando lo tenga cargado.'
  },
  Darryl: {
    counteredBy: ['Shelly', 'Colette', 'Bull', 'Gale', 'Emz'],
    strongVs: ['Barley', 'Tick', 'Piper', 'Brock', 'Dynamike'],
    tip: 'Ten un control (stun o knockback) listo para cuando ruede hacia ti.'
  },
  Penny: {
    counteredBy: ['Mortis', 'Edgar', 'Leon', 'Crow'],
    strongVs: ['Barley', 'Tick', 'Dynamike', 'Sprout'],
    tip: 'El cañón es su fuerza: destrúyelo o ataca a Penny por el flanco.'
  },
  Frank: {
    counteredBy: ['Colette', 'Shelly', 'Spike', 'Emz', 'Colt'],
    strongVs: ['Barley', 'Piper', 'Brock', 'Tick'],
    tip: 'Su ataque es lento: aléjate durante la animación e interrúmpelo con stun.'
  },
  Gene: {
    counteredBy: ['Mortis', 'Edgar', 'Piper', 'Brock'],
    strongVs: ['Bull', 'El Primo', 'Frank', 'Rosa'],
    tip: 'Esquiva la mano y no te quedes en línea recta frente a él.'
  },
  Tick: {
    counteredBy: ['Mortis', 'Edgar', 'Crow', 'Leon', 'Fang', 'Stu'],
    strongVs: ['Shelly', 'Bull', 'El Primo', 'Rosa', 'Jacky'],
    tip: 'Tiene muy poca vida: cualquier asesino que llegue lo elimina.'
  },
  Leon: {
    counteredBy: ['Bo', 'Tara', 'Emz', 'Shelly', 'Nita'],
    strongVs: ['Piper', 'Brock', 'Barley', 'Tick', 'Spike'],
    tip: 'Controla los arbustos y mantente cerca de tu equipo cuando desaparezca.'
  },
  Rosa: {
    counteredBy: ['Colette', 'Shelly', 'Spike', 'Emz', 'Colt'],
    strongVs: ['Barley', 'Tick', 'Piper', 'Brock'],
    tip: 'Espera a que se acabe su escudo; entonces es vulnerable.'
  },
  Carl: {
    counteredBy: ['Piper', 'Brock', 'Mortis', 'Edgar'],
    strongVs: ['Bull', 'Shelly', 'El Primo'],
    tip: 'Ataca justo cuando lanza el pico: tarda en volver.'
  },
  Bibi: {
    counteredBy: ['Shelly', 'Colette', 'Barley', 'Spike'],
    strongVs: ['Mortis', 'Edgar', 'Leon', 'Fang', 'Crow'],
    tip: 'Con el bate cargado empuja: no la dejes acercarse cuando lo tiene.'
  },
  '8-Bit': {
    counteredBy: ['Mortis', 'Edgar', 'Leon', 'Fang'],
    strongVs: ['Bull', 'El Primo', 'Rosa', 'Darryl'],
    tip: 'Es muy lento: rodéalo y destruye su torreta de daño.'
  },
  Bea: {
    counteredBy: ['Mortis', 'Edgar', 'Leon', 'Fang', 'Stu'],
    strongVs: ['Bull', 'El Primo', 'Frank', 'Rosa'],
    tip: 'Si su tiro cargado está listo, no te expongas; entra cuando falle.'
  },
  Emz: {
    counteredBy: ['Piper', 'Brock', 'Mortis', 'Edgar'],
    strongVs: ['Bull', 'El Primo', 'Rosa', 'Darryl', 'Frank'],
    tip: 'Hace menos daño de cerca: pégate a ella o atácala desde muy lejos.'
  },
  Gale: {
    counteredBy: ['Piper', 'Brock', 'Barley', 'Belle'],
    strongVs: ['Bull', 'El Primo', 'Darryl', 'Mortis', 'Edgar'],
    tip: 'No te acerques mientras tenga súper: te devuelve a tu lado.'
  },
  Sprout: {
    counteredBy: ['Mortis', 'Edgar', 'Crow', 'Leon', 'Fang'],
    strongVs: ['Shelly', 'Bull', 'El Primo', 'Rosa'],
    tip: 'Su muro corta caminos: rodéalo y acaba con él cuerpo a cuerpo.'
  },
  Surge: {
    counteredBy: ['Piper', 'Brock', 'Colette', 'Gale'],
    strongVs: ['Mortis', 'Edgar', 'Darryl', 'Leon'],
    tip: 'Mátalo antes de que suba de nivel con el súper.'
  },
  Colette: {
    counteredBy: ['Leon', 'Mortis', 'Edgar', 'Piper'],
    strongVs: ['Frank', 'Rosa', 'El Primo', 'Bull', 'Darryl'],
    tip: 'Hace daño por porcentaje de vida: los tanques sufren más contra ella.'
  },
  Byron: {
    counteredBy: ['Mortis', 'Edgar', 'Crow', 'Leon'],
    strongVs: ['Bull', 'El Primo', 'Frank'],
    tip: 'Es frágil: presiónalo con asesinos y anticuración.'
  },
  Edgar: {
    counteredBy: ['Shelly', 'Bull', 'Gale', 'Bibi', 'Surge', 'Jacky'],
    strongVs: ['Piper', 'Brock', 'Barley', 'Tick', 'Byron'],
    tip: 'Su salto es visible: muévete y responde con daño de cerca.'
  },
  Stu: {
    counteredBy: ['Shelly', 'Bull', 'Bibi', 'Gale'],
    strongVs: ['Barley', 'Tick', 'Piper', 'Brock'],
    tip: 'Tiene poca vida: aguanta sus dashes y castígalo cuando se acerque.'
  },
  Belle: {
    counteredBy: ['Mortis', 'Edgar', 'Leon', 'Stu', 'Fang'],
    strongVs: ['Poco', 'Pam', 'Byron', 'Barley'],
    tip: 'Su marca amplifica el daño: escóndete tras paredes cuando te marque.'
  },
  Gus: {
    counteredBy: ['Mortis', 'Edgar', 'Crow', 'Leon'],
    strongVs: ['Barley', 'Tick', 'Brock'],
    tip: 'Sus escudos salvan aliados; enfócalo a él primero.'
  },
  Fang: {
    counteredBy: ['Shelly', 'Bull', 'Bibi', 'Gale', 'Surge'],
    strongVs: ['Piper', 'Brock', 'Barley', 'Tick', 'Belle'],
    tip: 'Su súper rebota entre enemigos cercanos: separaos.'
  },
  Meg: {
    counteredBy: ['Colette', 'Spike', 'Emz', 'Shelly'],
    strongVs: ['Barley', 'Tick', 'Piper'],
    tip: 'Destruye el robot rápido: sin él es muy frágil.'
  },
  Mandy: {
    counteredBy: ['Mortis', 'Edgar', 'Leon', 'Fang'],
    strongVs: ['Barley', 'Tick', 'Bull', 'El Primo'],
    tip: 'Necesita cargar para hacer daño a distancia: presiónala sin parar.'
  }
};

/** Reglas por clase (nombres de clase de Brawlify, en inglés). */
const CLASS_RULES: Record<string, { counteredBy: string[]; strongVs: string[]; tip: string }> = {
  Tank: {
    counteredBy: ['Damage Dealer', 'Controller'],
    strongVs: ['Artillery', 'Marksman'],
    tip: 'Los tanques sufren contra daño alto de cerca, ralentizaciones y empujes.'
  },
  Assassin: {
    counteredBy: ['Tank', 'Controller'],
    strongVs: ['Artillery', 'Marksman', 'Support'],
    tip: 'Los asesinos pierden contra brawlers aguantadores y con control (stun, knockback).'
  },
  Artillery: {
    counteredBy: ['Assassin'],
    strongVs: ['Tank', 'Damage Dealer'],
    tip: 'Los lanzadores pierden contra quienes saltan encima de ellos.'
  },
  Marksman: {
    counteredBy: ['Assassin', 'Tank'],
    strongVs: ['Artillery', 'Support'],
    tip: 'Los francotiradores sufren cuando alguien cierra la distancia.'
  },
  'Damage Dealer': {
    counteredBy: ['Marksman', 'Artillery'],
    strongVs: ['Tank'],
    tip: 'Los de daño a media distancia pierden contra alcance superior.'
  },
  Controller: {
    counteredBy: ['Marksman', 'Assassin'],
    strongVs: ['Tank', 'Assassin'],
    tip: 'El control gana a brawlers que necesitan acercarse.'
  },
  Support: {
    counteredBy: ['Assassin', 'Marksman'],
    strongVs: ['Damage Dealer'],
    tip: 'Los apoyos sufren contra anticuración y daño que llega por detrás.'
  }
};

export interface ResolvedCounters {
  counteredBy: string[];
  strongVs: string[];
  tip: string;
  /** 'curated' = lista manual; 'class' = deducido por clase. */
  kind: 'curated' | 'class';
  classCounteredBy: string[];
  classStrongVs: string[];
}

export function countersFor(name: string, className: string): ResolvedCounters {
  const rule = CLASS_RULES[className];
  const curated = COUNTERS[name];
  return {
    counteredBy: curated?.counteredBy ?? [],
    strongVs: curated?.strongVs ?? [],
    tip: curated?.tip ?? rule?.tip ?? '',
    kind: curated ? 'curated' : 'class',
    classCounteredBy: rule?.counteredBy ?? [],
    classStrongVs: rule?.strongVs ?? []
  };
}

/** Devuelve quién tiene a `name` en su lista de víctimas (relación inversa). */
export function reverseCounters(name: string): { beatenBy: string[]; beats: string[] } {
  const beatenBy: string[] = [];
  const beats: string[] = [];
  for (const [other, entry] of Object.entries(COUNTERS)) {
    if (other === name) continue;
    if (entry.strongVs.includes(name)) beatenBy.push(other);
    if (entry.counteredBy.includes(name)) beats.push(other);
  }
  return { beatenBy, beats };
}
