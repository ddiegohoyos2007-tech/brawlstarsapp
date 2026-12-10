import { useMemo, useState } from 'react';
import { useMeta } from '../lib/store';
import { metaStyle, metaTierList, TIERS } from '../lib/meta';
import { COMPETITIVE_MODES, classEs, modeInfo } from '../data/modes';
import { BrawlerChip, Empty, Section, TierBadge, classColor, pct } from '../components/ui';

export default function MetaTiers() {
  const { data } = useMeta();
  const [mode, setMode] = useState<string>('all');
  const rows = useMemo(() => metaTierList(data, mode), [data, mode]);
  const style = useMemo(() => metaStyle(rows), [rows]);

  return (
    <Section title="Tier list del meta competitivo">
      <div className="filters">
        <button className={mode === 'all' ? 'on' : ''} onClick={() => setMode('all')}>
          General
        </button>
        {COMPETITIVE_MODES.map((m) => (
          <button
            key={m}
            className={mode === m ? 'on' : ''}
            style={mode === m ? { background: modeInfo(m).color } : undefined}
            onClick={() => setMode(m)}
          >
            {modeInfo(m).es}
          </button>
        ))}
      </div>

      {!rows.length ? (
        <Empty>Conéctate a internet para calcular la tier list con los datos actuales de Brawlify.</Empty>
      ) : (
        <>
          <div className="meta-style">
            <strong>Tipo de meta:</strong>
            {style.slice(0, 4).map((s) => (
              <span key={s.className} className="tag" style={{ color: classColor(s.className), borderColor: classColor(s.className) }}>
                {classEs(s.className)} ×{s.count}
              </span>
            ))}
            <span className="muted small">(clases en el top 12)</span>
          </div>
          {mode !== 'all' && modeInfo(mode).hint && <p className="muted">{modeInfo(mode).hint}</p>}
          {TIERS.map((t) => {
            const row = rows.filter((r) => r.tier === t);
            if (!row.length) return null;
            return (
              <div key={t} className="tier-row">
                <TierBadge tier={t} />
                <div className="tier-items">
                  {row.map((r) => (
                    <BrawlerChip key={r.brawler.name} brawler={r.brawler} sub={pct(r.winRate)} />
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted small">
            Combina las estadísticas de los mapas competitivos{mode === 'all' ? '' : ` de ${modeInfo(mode).es}`},
            ponderadas por uso en cada mapa.
          </p>
        </>
      )}
    </Section>
  );
}
