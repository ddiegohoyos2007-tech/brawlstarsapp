import { useMeta } from '../lib/store';
import { Section } from '../components/ui';
import competitive from '../data/competitive.json';

const SOURCE_TEXT = {
  live: 'En vivo desde Brawlify',
  cache: 'Guardados en tu dispositivo',
  snapshot: 'Copia automática diaria',
  base: 'Datos base (sin conexión)'
} as const;

export default function Info() {
  const { data, loading, error, refresh } = useMeta();
  return (
    <>
      <Section title="Datos">
        <ul className="list-plain info-list">
          <li>
            <strong>Origen:</strong> {SOURCE_TEXT[data.source]}
          </li>
          <li>
            <strong>Última actualización:</strong>{' '}
            {data.fetchedAt ? new Date(data.fetchedAt).toLocaleString('es') : '—'}
          </li>
          <li>
            <strong>Brawlers:</strong> {data.brawlers.length} · <strong>Mapas:</strong> {data.maps.length}
          </li>
          <li>
            <strong>Pool competitivo:</strong> temporada {competitive.updated}
          </li>
          {error && (
            <li className="bad small">
              No se pudo contactar con Brawlify ({error}). Se muestran los últimos datos disponibles.
            </li>
          )}
        </ul>
        <button className="btn" onClick={refresh} disabled={loading}>
          {loading ? 'Actualizando…' : 'Actualizar ahora'}
        </button>
        <p className="muted small">
          La app se actualiza sola cada hora y cada vez que la abres. Las estadísticas, mapas y brawlers nuevos llegan
          automáticamente desde <a href="https://brawlify.com/es" target="_blank" rel="noreferrer">Brawlify</a>.
        </p>
      </Section>

      <Section title="Instalar la app">
        <ul className="list-plain info-list">
          <li>
            <strong>iPhone / iPad (Safari):</strong> botón Compartir → «Añadir a pantalla de inicio».
          </li>
          <li>
            <strong>Samsung / Android (Chrome o Samsung Internet):</strong> menú ⋮ → «Instalar app» o «Añadir página
            a» → «Pantalla de inicio».
          </li>
          <li>
            <strong>Ordenador:</strong> icono de instalar en la barra de direcciones de Chrome o Edge.
          </li>
        </ul>
      </Section>

      <Section title="Aviso">
        <p className="muted small">
          Aplicación de fans, no oficial. No está afiliada, respaldada ni patrocinada por Supercell. Brawl Stars y sus
          personajes son marcas de Supercell; las imágenes y estadísticas provienen de la API pública de Brawlify. Para
          más información consulta la Política de contenido de fans de Supercell.
        </p>
      </Section>
    </>
  );
}
