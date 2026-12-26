import { useState } from 'react';
import Field from './Field';

export function PlayRobot() {
  const [on, setOn] = useState(false);
  return <section className="drive"><div className="wrap">
    <div className="play-row">
      <div><h2>Drive the robot</h2><p>{on ? 'Tap the field to steer, or click it and use the arrow keys.' : 'A small field with our number on the robot. See how many balls you can collect.'}</p></div>
      <button type="button" className="btn" onClick={() => setOn(!on)}>{on ? 'Close game' : 'Play'}</button>
    </div>
    {on && <Field />}
  </div></section>;
}

// The footer robot gets a different attachment on every page.
const extras: Record<string, JSX.Element> = {
  '/': <><path d="M58 8 L82 0" stroke="#c9cedd" strokeWidth="6" /><circle cx="82" cy="4" r="4" fill="#ffc93c" /></>,
  '/projects': <><rect x="28" y="-2" width="30" height="20" rx="3" fill="#0e1236" stroke="#fff" strokeWidth="2" /><path d="M36 4l-4 4 4 4M50 4l4 4-4 4M45 3l-4 10" stroke="#6ee7a8" strokeWidth="2" fill="none" /></>,
  '/robotics': <><path d="M62 30V-4M70 30V-4" stroke="#c9cedd" strokeWidth="3" /><path d="M58 -4h24v7" stroke="#ffc93c" strokeWidth="4" fill="none" /><circle cx="80" cy="10" r="6" fill="#ffc93c" /></>,
  '/academics': <><path d="M22 2 43-6 64 2 43 10Z" fill="#0e1236" stroke="#fff" strokeWidth="2" /><path d="M58 4v13" stroke="#ffc93c" strokeWidth="2" /><circle cx="58" cy="18" r="3" fill="#ffc93c" /></>,
  '/music': <><path d="M34 8c-2 14 22 14 20-2" stroke="#ffc93c" strokeWidth="5" fill="none" /><path d="M46 -6h18l-5 14h-8Z" fill="#ffc93c" /><g className="notes" fill="#fff"><circle cx="74" cy="6" r="3" /><path d="M76 6V-6l7 3" stroke="#fff" strokeWidth="2" fill="none" /></g></>,
  '/deca': <><rect x="54" y="12" width="28" height="18" rx="3" fill="#8a5a2b" stroke="#fff" strokeWidth="2" /><path d="M62 12V7h12v5" stroke="#fff" strokeWidth="2" fill="none" /><path d="M40 6h8l-2 6 4 12-6 5-6-5 4-12Z" fill="#d92f3a" /></>,
};

export function PatrolBot({ page }: { page: string }) {
  return <div className="patrol" aria-hidden="true"><svg viewBox="0 -8 90 64" width="66" height="47" overflow="visible">
    <rect x="22" y="6" width="42" height="26" rx="3" fill="#c9cedd" />
    {extras[page] ?? extras['/']}
    <rect x="4" y="28" width="78" height="18" rx="7" fill={page === '/music' || page === '/academics' ? '#2f3bb0' : '#d92f3a'} stroke="#fff" strokeWidth="3" />
    <text x="43" y="42" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">3739</text>
    {[18, 68].map(x => <g className="wheel" key={x}><circle cx={x} cy="47" r="8" fill="#000" stroke="#fff" strokeWidth="2" /><path d={`M${x - 7} 47h14M${x} 40v14`} stroke="#fff" strokeWidth="2" /></g>)}
  </svg></div>;
}

// A different moving backdrop behind each page title.
export function Decor({ kind }: { kind: 'code' | 'grades' | 'notes' | 'chart' }) {
  const items = { code: ['</>', '{ }', 'C++', '( );', 'C#'], grades: ['A+', '99', 'π', '∑', '96'], notes: ['♪', '♫', '♩', '♬', '♪'], chart: ['', '', '', '', ''] }[kind];
  if (kind === 'chart') return <div className="decor case" aria-hidden="true">
    <svg viewBox="0 0 240 220">
      <ellipse className="shadow" cx="120" cy="205" rx="92" ry="9" />
      <g className="bag">
        <path d="M88 82V66q0-12 12-12h40q12 0 12 12v16" fill="none" />
        <rect x="28" y="108" width="184" height="86" rx="14" fill="#3f6df0" />
        <g className="lid">
          <rect x="28" y="82" width="184" height="42" rx="14" fill="#5a85ff" />
          <rect x="105" y="110" width="30" height="26" rx="5" fill="#ffc93c" />
        </g>
      </g>
    </svg>
  </div>;
  return <div className={`decor ${kind}`} aria-hidden="true">
    {items.map((t, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{t}</span>)}
  </div>;
}
