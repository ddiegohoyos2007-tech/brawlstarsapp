import { useMeta } from '../lib/store';
import { competitiveMaps, hasLiveStats, picksForStats } from '../lib/meta';
import { isCompetitiveMode, modeInfo } from '../data/modes';
import { BrawlerChip, Empty, ModeTag, Section, TierBadge, pct } from '../components/ui';
import { href } from '../lib/router';
import type { EventInfo } from '../api/types';

function timeLeft(end?: string): string {
  if (!end) return '';
  const ms = new Date(end).getTime() - Date.now();
  if (!Number.isFinite(ms) || ms <= 0) return '';
  const h = Math.floor(ms / 3.6e6);
  const m = Math.floor((ms % 3.6e6) / 6e4);
  return h >= 24 ? `${Math.floor(h / 24)} d ${h % 24} h` : `${h} h ${m} min`;
}

function EventCard({ ev }: { ev: EventInfo }) {
  const { data } = useMeta();
  const picks = picksForStats(ev.map.stats, data.brawlers).slice(0, 5);
  const mode = modeInfo(ev.map.mode);
  return (
    <a className="event-card" href={href('mapa', ev.map.mode, ev.map.name)} style={{ borderColor: mode.color }}>
      <div className="event-head">
        <ModeTag mode={ev.map.mode} />
        <span className="muted small">{timeLeft(ev.endTime) && `Termina en ${timeLeft(ev.endTime)}`}</span>
      </div>
      <h3>{ev.map.name}</h3>
      {picks.length ? (
        <div className="pick-row">
          {picks.map((p) => (
            <div key={p.brawler.name} className="pick-mini">
              <BrawlerChip brawler={p.brawler} sub={<><TierBadge tier={p.tier} /> {pct(p.winRate)}</>} />
            </div>
          ))}
        </div>
      ) : (
        <p className="muted small">Abre el mapa para ver los mejores picks.</p>
      )}
    </a>
  );
}

export default function Home() {
  const { data } = useMeta();
  const active = data.events.active.filter((e) => isCompetitiveMode(e.map.mode));
  const others = data.events.active.filter((e) => !isCompetitiveMode(e.map.mode));
  const pool = competitiveMaps(data);

  return (
    <>
      <Section title="Mapas competitivos activos ahora">
        {active.length ? (
          <div className="grid-events">
            {active.map((ev) => (
              <EventCard key={`${ev.slot}-${ev.map.name}`} ev={ev} />
            ))}
          </div>
        ) : (
          <Empty>
            {hasLiveStats(data)
              ? 'No hay eventos competitivos activos en este momento.'
              : 'Conéctate a internet para ver los eventos activos de Brawlify.'}
          </Empty>
        )}
      </Section>

      <Section title="Accesos rápidos">
        <div className="quick">
          <a className="quick-card" href={href('meta')}>
            <strong>Tier list del meta</strong>
            <span>Los brawlers más fuertes por modo</span>
          </a>
          <a className="quick-card" href={href('mapas')}>
            <strong>{pool.length} mapas de competitivo</strong>
            <span>Mejores picks y bans por mapa</span>
          </a>
          <a className="quick-card" href={href('brawlers')}>
            <strong>Counters</strong>
            <span>A quién le gana y quién le gana a cada brawler</span>
          </a>
        </div>
      </Section>

      {others.length > 0 && (
        <Section title="Otros eventos">
          <ul className="list-plain">
            {others.map((ev) => (
              <li key={`${ev.slot}-${ev.map.name}`}>
                <a href={href('mapa', ev.map.mode, ev.map.name)}>
                  <ModeTag mode={ev.map.mode} /> {ev.map.name}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
