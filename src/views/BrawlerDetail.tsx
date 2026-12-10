import { useMemo } from 'react';
import { useMeta } from '../lib/store';
import { bestMapsFor, brawlerIndex } from '../lib/meta';
import { countersFor, reverseCounters } from '../data/counters';
import { classEs } from '../data/modes';
import type { Brawler } from '../api/types';
import { Avatar, BrawlerChip, ClassTag, Empty, ModeTag, Section, TierBadge, pct } from '../components/ui';
import { href } from '../lib/router';

function uniq(a: string[]): string[] {
  return [...new Set(a)];
}

export default function BrawlerDetail({ name }: { name: string }) {
  const { data } = useMeta();
  const idx = useMemo(() => brawlerIndex(data.brawlers), [data.brawlers]);
  const brawler: Brawler = idx.get(name) ?? { id: null, name, className: 'Unknown', rarity: '' };
  const c = countersFor(brawler.name, brawler.className);
  const rev = reverseCounters(brawler.name);
  const lookup = (n: string): Brawler => idx.get(n) ?? { id: null, name: n, className: 'Unknown', rarity: '' };

  const counteredBy = uniq([...c.counteredBy, ...rev.beatenBy]).map(lookup);
  const strongVs = uniq([...c.strongVs, ...rev.beats]).map(lookup);

  // Sugerencias por clase (útil para brawlers nuevos sin lista curada).
  const byClass = (classes: string[]) =>
    data.brawlers.filter((b) => classes.includes(b.className) && b.name !== brawler.name);

  const maps = useMemo(() => bestMapsFor(data, brawler), [data, brawler]);

  return (
    <>
      <a className="back" href={href('brawlers')}>
        ← Brawlers
      </a>
      <div className="brawler-hero">
        <Avatar brawler={brawler} size={96} />
        <div>
          <h1>{brawler.name}</h1>
          <div className="map-tags">
            <ClassTag name={brawler.className} />
            {brawler.rarity && (
              <span className="tag" style={{ color: brawler.rarityColor, borderColor: brawler.rarityColor }}>
                {brawler.rarity}
              </span>
            )}
          </div>
          {c.tip && <p className="tip">💡 {c.tip}</p>}
        </div>
      </div>

      <div className="two-col">
        <Section title={<span className="bad">Le ganan (counters)</span>}>
          {counteredBy.length ? (
            <div className="tier-items">
              {counteredBy.map((b) => (
                <BrawlerChip key={b.name} brawler={b} />
              ))}
            </div>
          ) : (
            <>
              <p className="muted small">
                Sin lista curada todavía. Por su clase ({classEs(brawler.className)}), sufre contra:{' '}
                {c.classCounteredBy.map(classEs).join(', ') || '—'}.
              </p>
              <div className="tier-items">
                {byClass(c.classCounteredBy)
                  .slice(0, 8)
                  .map((b) => (
                    <BrawlerChip key={b.name} brawler={b} />
                  ))}
              </div>
            </>
          )}
        </Section>
        <Section title={<span className="good">Les gana</span>}>
          {strongVs.length ? (
            <div className="tier-items">
              {strongVs.map((b) => (
                <BrawlerChip key={b.name} brawler={b} />
              ))}
            </div>
          ) : (
            <>
              <p className="muted small">
                Por su clase, suele ganar a: {c.classStrongVs.map(classEs).join(', ') || '—'}.
              </p>
              <div className="tier-items">
                {byClass(c.classStrongVs)
                  .slice(0, 8)
                  .map((b) => (
                    <BrawlerChip key={b.name} brawler={b} />
                  ))}
              </div>
            </>
          )}
        </Section>
      </div>

      <Section title="Mejores mapas competitivos para este brawler">
        {maps.length ? (
          <ul className="list-plain">
            {maps.slice(0, 10).map(({ map, pick, rank, total }) => (
              <li key={`${map.mode}-${map.name}`} className="map-line">
                <a href={href('mapa', map.mode, map.name)}>
                  <ModeTag mode={map.mode} /> {map.name}
                </a>
                <span className="map-line-stats">
                  <TierBadge tier={pick.tier} /> {pct(pick.winRate)} · #{rank}/{total}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>Sin estadísticas de mapas disponibles (necesitas conexión).</Empty>
        )}
      </Section>
      <p className="muted small">
        Counters: guía base + relaciones inversas (si X le gana a {brawler.name}, aparece aquí). Las estadísticas de
        mapas vienen de Brawlify.
      </p>
    </>
  );
}

