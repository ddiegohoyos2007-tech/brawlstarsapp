import { useMeta } from './lib/store';
import { href, useRoute } from './lib/router';
import Home from './views/Home';
import Maps from './views/Maps';
import MapDetail from './views/MapDetail';
import MetaTiers from './views/MetaTiers';
import Brawlers from './views/Brawlers';
import BrawlerDetail from './views/BrawlerDetail';
import Info from './views/Info';

const NAV = [
  { key: '', label: 'Hoy', icon: '⚡' },
  { key: 'mapas', label: 'Mapas', icon: '🗺️' },
  { key: 'meta', label: 'Meta', icon: '🏆' },
  { key: 'brawlers', label: 'Counters', icon: '⚔️' },
  { key: 'info', label: 'Info', icon: 'ⓘ' }
];

function StatusPill() {
  const { data, loading, refresh } = useMeta();
  const label = loading
    ? 'Actualizando…'
    : data.source === 'live' || data.source === 'cache'
      ? 'Datos al día'
      : data.source === 'snapshot'
        ? 'Copia diaria'
        : 'Sin conexión';
  const cls = loading ? 'loading' : data.source === 'base' ? 'off' : data.source === 'snapshot' ? 'warn' : 'ok';
  return (
    <button className={`status ${cls}`} onClick={refresh} title="Actualizar datos">
      <span className="dot" /> {label}
    </button>
  );
}

export default function App() {
  const { path } = useRoute();
  const [section, a, b] = path;

  let view;
  if (section === 'mapa' && a && b) view = <MapDetail key={a + b} mode={a} name={b} />;
  else if (section === 'mapas') view = <Maps />;
  else if (section === 'meta') view = <MetaTiers />;
  else if (section === 'brawler' && a) view = <BrawlerDetail key={a} name={a} />;
  else if (section === 'brawlers') view = <Brawlers />;
  else if (section === 'info') view = <Info />;
  else view = <Home />;

  const activeNav = section === 'mapa' ? 'mapas' : section === 'brawler' ? 'brawlers' : (section ?? '');

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href={href()}>
          <img src="./icons/icon.svg" alt="" width={30} height={30} />
          <span>
            Brawl <b>Meta Picks</b>
          </span>
        </a>
        <StatusPill />
      </header>
      <main className="content">{view}</main>
      <footer className="credit">
        Datos de <a href="https://brawlify.com/es" target="_blank" rel="noreferrer">Brawlify</a> · App de fans no oficial
      </footer>
      <nav className="tabbar">
        {NAV.map((n) => (
          <a key={n.key} href={href(...(n.key ? [n.key] : []))} className={activeNav === n.key ? 'on' : ''}>
            <span className="tab-icon">{n.icon}</span>
            <span>{n.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
