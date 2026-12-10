import { useEffect, useState } from 'react';

// Router mínimo por hash (#/mapas, #/brawler/Shelly...). Funciona igual en
// la web, en GitHub Pages y dentro de la app nativa (Capacitor).

export interface Route {
  path: string[];
}

function parse(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '');
  return { path: raw.split('/').filter(Boolean).map(decodeURIComponent) };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function href(...parts: Array<string | number>): string {
  return '#/' + parts.map((p) => encodeURIComponent(String(p))).join('/');
}
