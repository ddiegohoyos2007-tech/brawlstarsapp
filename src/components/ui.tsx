import { useState, type ReactNode } from 'react';
import type { Brawler } from '../api/types';
import type { Tier } from '../lib/meta';
import { classEs, modeInfo } from '../data/modes';
import { href } from '../lib/router';

const CLASS_COLORS: Record<string, string> = {
  'Damage Dealer': '#f97316',
  Tank: '#ef4444',
  Marksman: '#38bdf8',
  Artillery: '#a3e635',
  Controller: '#c084fc',
  Assassin: '#f43f5e',
  Support: '#34d399'
};

export function classColor(c: string): string {
  return CLASS_COLORS[c] ?? '#8b8bb0';
}

export function Avatar({ brawler, size = 48 }: { brawler: Brawler; size?: number }) {
  const [failed, setFailed] = useState(false);
  const initials = brawler.name
    .replace(/[^A-Za-z0-9 ]/g, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, borderColor: classColor(brawler.className) }}
      aria-hidden="true"
    >
      {brawler.imageUrl && !failed ? (
        <img src={brawler.imageUrl} alt="" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className="avatar-initials" style={{ fontSize: size * 0.36 }}>
          {initials}
        </span>
      )}
    </span>
  );
}

export function BrawlerChip({ brawler, sub }: { brawler: Brawler; sub?: ReactNode }) {
  return (
    <a className="chip-brawler" href={href('brawler', brawler.name)}>
      <Avatar brawler={brawler} size={44} />
      <span className="chip-name">{brawler.name}</span>
      {sub != null && <span className="chip-sub">{sub}</span>}
    </a>
  );
}

export function TierBadge({ tier }: { tier: Tier }) {
  return <span className={`tier tier-${tier}`}>{tier}</span>;
}

export function ClassTag({ name }: { name: string }) {
  return (
    <span className="tag" style={{ color: classColor(name), borderColor: classColor(name) }}>
      {classEs(name)}
    </span>
  );
}

export function ModeTag({ mode }: { mode: string }) {
  const m = modeInfo(mode);
  return (
    <span className="tag mode-tag" style={{ background: m.color }}>
      {m.es}
    </span>
  );
}

export function pct(n: number, digits = 1): string {
  return `${n.toFixed(digits)}%`;
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="empty">{children}</div>;
}

export function Section({ title, right, children }: { title: ReactNode; right?: ReactNode; children: ReactNode }) {
  return (
    <section className="section">
      <div className="section-head">
        <h2>{title}</h2>
        {right}
      </div>
      {children}
    </section>
  );
}
