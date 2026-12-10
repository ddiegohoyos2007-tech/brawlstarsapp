import { useEffect, useMemo, useState } from 'react';
import { useMeta } from '../lib/store';
import { competitiveMaps, picksForStats, TIERS, type Pick } from '../lib/meta';
import { loadMapStats } from '../api/brawlify';
import type { MapInfo } from '../api/types';
import { CLASS_ORDER, classEs, modeInfo } from '../data/modes';
import { Avatar, BrawlerChip, ClassTag, Empty, ModeTag, Section, TierBadge, pct } from '../components/ui';
import { href } from '../lib/router';

type SortKey = 'score' | 'winRate' | 'useRate';

export default function MapDetail({ mode, name }: { mode: string; name: string }) {
  const { data } = useMeta();
  const base = useMemo<MapInfo>(
    () =>
      data.maps.find((m) => m.mode === mode && m.name === name) ??
      data.events.active.find((e) => e.map.name === name)?.map ??
      competitiveMaps(data, true).find((m) => m.mode === mode && m.name === name) ?? { id: null, name, mode },
    [data, mode, name]
  );
  const [map, setMap] = useState<MapInfo>(base);
  const [loadingStats, setLoadingStats] = useState(false);
  const [sort, setSort] = useState<SortKey>('score');

  useEffect(() => {
    setMap(base);
    if (!base.stats?.length && base.id != null) {
      setLoadingStats(true);
      loadMapStats(base.id).then((m) => {
        if (m?.stats?.length) setMap({ ...base, ...m });
        setLoadingStats(false);
      });
    }
  }, [base]);

  const picks = useMemo(() => picksForStats(map.stats, data.brawlers), [map.stats, data.brawlers]);
  const sorted = useMemo(() => [...picks].sort((a, b) => b[sort] - a[sort]), [picks, sort]);
  const info = modeInfo(map.mode);

  // Bans sugeridos: alto win rate y bastante usados (los que más partidas deciden).
  const bans = useMemo(() => {
    if (!picks.length) return [];
    const medianUse = [...picks].map((p) => p.useRate).sort((a, b) => a - b)[Math.floor(picks.length / 2)];
    return picks.filter((p) => p.useRate >= medianUse).slice(0, 3);
  }, [picks]);

  const bestByClass = useMemo(() => {
    const out: Array<{ cls: string; pick: Pick }> = [];
    for (const cls of CLASS_ORDER) {
      const p = picks.find((x) => x.brawler.className === cls);
      if (p) out.push({ cls, pick: p });
    }
    return out;
  }, [picks]);

  return (
    <>
      <a className="back" href={href('mapas')}>
        ← Mapas
      </a>
      <div className={`map-hero${map.imageUrl ? ' has-img' : ''}`} style={{ borderColor: info.color }}>
        {map.imageUrl && <img className="map-hero-img" src={map.imageUrl} alt={`Mapa ${map.name}`} />}
        <div>
          <ModeTag mode={map.mode} />
          <h1>{map.name}</h1>
          {info.hint && <p className="muted">{info.hint}</p>}
          {map.dataUpdated ? (
            <p className="muted small">Estadísticas actualizadas: {new Date(map.dataUpdated * 1000).toLocaleString('es')}</p>
          ) : null}
        </div>
      </div>

      {!picks.length ? (
        <Empty>
          {loadingStats
            ? 'Cargando estadísticas de Brawlify…'
            : 'Todavía no hay estadísticas para este mapa. Necesitas conexión a internet; si el mapa es nuevo, Brawlify publica datos tras unas horas de partidas.'}
        </Empty>
      ) : (
        <>
          <Section title="Mejores picks por tier">
            {TIERS.filter((t) => t !== 'D').map((t) => {
              const row = picks.filter((p) => p.tier === t);
              if (!row.length) return null;
              return (
                <div key={t} className="tier-row">
                  <TierBadge tier={t} />
                  <div className="tier-items">
                    {row.map((p) => (
                      <BrawlerChip key={p.brawler.name} brawler={p.brawler} sub={pct(p.winRate)} />
                    ))}
                  </div>
                </div>
              );
            })}
          </Section>

          <div className="two-col">
            <Section title="Bans recomendados">
              <div className="tier-items">
                {bans.map((p) => (
                  <BrawlerChip key={p.brawler.name} brawler={p.brawler} sub={`${pct(p.winRate)} · uso ${pct(p.useRate)}`} />
                ))}
              </div>
            </Section>
            <Section title="Mejor de cada clase">
              <ul className="list-plain">
                {bestByClass.map(({ cls, pick }) => (
                  <li key={cls} className="class-best">
                    <span className="class-label">{classEs(cls)}</span>
                    <a href={href('brawler', pick.brawler.name)} className="inline-brawler">
                      <Avatar brawler={pick.brawler} size={28} /> {pick.brawler.name}
                    </a>
                    <span className="muted small">{pct(pick.winRate)}</span>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          <Section
            title="Todos los brawlers"
            right={
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Ordenar por">
                <option value="score">Puntuación</option>
                <option value="winRate">Win rate</option>
                <option value="useRate">Uso</option>
              </select>
            }
          >
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Brawler</th>
                  <th>Tier</th>
                  <th>Win rate</th>
                  <th>Uso</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((p, i) => (
                  <tr key={p.brawler.name}>
                    <td className="muted">{i + 1}</td>
                    <td>
                      <a href={href('brawler', p.brawler.name)} className="inline-brawler">
                        <Avatar brawler={p.brawler} size={28} /> {p.brawler.name}
                      </a>{' '}
                      <ClassTag name={p.brawler.className} />
                    </td>
                    <td>
                      <TierBadge tier={p.tier} />
                    </td>
                    <td>{pct(p.winRate)}</td>
                    <td>{pct(p.useRate, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted small">
              La puntuación es el win rate ajustado por uso: un brawler con pocas partidas no aparece arriba solo por
              suerte. Datos de Brawlify.
            </p>
          </Section>
        </>
      )}
    </>
  );
}
