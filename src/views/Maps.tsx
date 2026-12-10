import { useMemo, useState } from 'react';
import { useMeta } from '../lib/store';
import { competitiveMaps } from '../lib/meta';
import { COMPETITIVE_MODES, modeInfo } from '../data/modes';
import { Empty, ModeTag, Section } from '../components/ui';
import { href } from '../lib/router';

export default function Maps() {
  const { data } = useMeta();
  const [mode, setMode] = useState<string>('all');
  const [all, setAll] = useState(false);
  const [q, setQ] = useState('');

  const maps = useMemo(() => {
    const term = q.trim().toLowerCase();
    return competitiveMaps(data, all).filter(
      (m) => (mode === 'all' || m.mode === mode) && (!term || m.name.toLowerCase().includes(term))
    );
  }, [data, mode, all, q]);

  return (
    <Section
      title="Mapas de competitivo"
      right={
        <label className="toggle">
          <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} />
          Incluir todos los mapas
        </label>
      }
    >
      <input className="search" placeholder="Buscar mapa…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="filters">
        <button className={mode === 'all' ? 'on' : ''} onClick={() => setMode('all')}>
          Todos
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
      {maps.length === 0 ? (
        <Empty>No hay mapas con ese filtro.</Empty>
      ) : (
        <div className="grid-maps">
          {maps.map((m) => (
            <a key={`${m.mode}-${m.name}`} className="map-card" href={href('mapa', m.mode, m.name)}>
              <div className="map-thumb" style={{ background: modeInfo(m.mode).color + '33' }}>
                {m.imageUrl ? <img src={m.imageUrl} alt="" loading="lazy" /> : <span>{m.name[0]}</span>}
              </div>
              <div className="map-info">
                <strong>{m.name}</strong>
                <div className="map-tags">
                  <ModeTag mode={m.mode} />
                  {m.active && <span className="tag live">EN ROTACIÓN</span>}
                  {m.inPool && !m.active && <span className="tag">Ranked</span>}
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </Section>
  );
}
