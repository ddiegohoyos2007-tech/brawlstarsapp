import { useMemo, useState } from 'react';
import { useMeta } from '../lib/store';
import { CLASS_ORDER, classEs } from '../data/modes';
import { BrawlerChip, Empty, Section } from '../components/ui';

export default function Brawlers() {
  const { data } = useMeta();
  const [q, setQ] = useState('');
  const [cls, setCls] = useState('all');
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return [...data.brawlers]
      .filter((b) => (cls === 'all' || b.className === cls) && (!term || b.name.toLowerCase().includes(term)))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [data.brawlers, q, cls]);

  return (
    <Section title={`Brawlers y counters (${data.brawlers.length})`}>
      <input className="search" placeholder="Buscar brawler…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="filters">
        <button className={cls === 'all' ? 'on' : ''} onClick={() => setCls('all')}>
          Todas
        </button>
        {CLASS_ORDER.map((c) => (
          <button key={c} className={cls === c ? 'on' : ''} onClick={() => setCls(c)}>
            {classEs(c)}
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="grid-brawlers">
          {list.map((b) => (
            <BrawlerChip key={b.name} brawler={b} sub={classEs(b.className)} />
          ))}
        </div>
      ) : (
        <Empty>No se encontró ningún brawler.</Empty>
      )}
    </Section>
  );
}
