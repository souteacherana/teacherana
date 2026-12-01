import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { fredoka } from '@/lib/fonts';
import './emmy.css';

export const metadata: Metadata = {
  title: 'Boa sorte Emmy!!!',
  robots: { index: false, follow: false },
};

function Nuvem({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={`nuvem ${className ?? ''}`} style={style} viewBox="0 0 200 110" aria-hidden>
      <g fill="#fff">
        <ellipse cx="60" cy="72" rx="48" ry="30" />
        <ellipse cx="104" cy="52" rx="46" ry="40" />
        <ellipse cx="148" cy="74" rx="40" ry="26" />
        <rect x="40" y="70" width="124" height="32" rx="16" />
      </g>
      <g className="nuvem-rosto">
        <circle cx="88" cy="74" r="3.2" fill="#8a4a63" />
        <circle cx="120" cy="74" r="3.2" fill="#8a4a63" />
        <path d="M97 80 q7 7 14 0" fill="none" stroke="#8a4a63" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="79" cy="82" rx="6" ry="3.5" fill="#ffb3cf" />
        <ellipse cx="129" cy="82" rx="6" ry="3.5" fill="#ffb3cf" />
      </g>
    </svg>
  );
}

function Coelho({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={`coelho ${className ?? ''}`} style={style} viewBox="0 0 160 210" aria-hidden>
      {/* orelhas */}
      <g className="orelha orelha-e">
        <ellipse cx="58" cy="52" rx="15" ry="46" fill="#fff" />
        <ellipse cx="58" cy="56" rx="7" ry="32" fill="#ffc2d9" />
      </g>
      <g className="orelha orelha-d">
        <ellipse cx="102" cy="52" rx="15" ry="46" fill="#fff" />
        <ellipse cx="102" cy="56" rx="7" ry="32" fill="#ffc2d9" />
      </g>
      {/* rabinho e corpo */}
      <circle cx="128" cy="170" r="13" fill="#fff" />
      <ellipse cx="80" cy="165" rx="46" ry="40" fill="#fff" />
      <ellipse cx="80" cy="172" rx="24" ry="22" fill="#fff0f6" />
      {/* patinhas */}
      <ellipse cx="56" cy="200" rx="18" ry="9" fill="#fff" />
      <ellipse cx="104" cy="200" rx="18" ry="9" fill="#fff" />
      {/* cabeça */}
      <circle cx="80" cy="108" r="42" fill="#fff" />
      <g className="olhos">
        <circle cx="65" cy="104" r="5" fill="#6b3a50" />
        <circle cx="95" cy="104" r="5" fill="#6b3a50" />
        <circle cx="66.6" cy="102.2" r="1.7" fill="#fff" />
        <circle cx="96.6" cy="102.2" r="1.7" fill="#fff" />
      </g>
      <ellipse cx="54" cy="118" rx="8" ry="5" fill="#ffb3cf" />
      <ellipse cx="106" cy="118" rx="8" ry="5" fill="#ffb3cf" />
      <path d="M76 113 h8 l-4 5 z" fill="#ff8fb8" />
      <path d="M80 118 q-6 8 -12 3 M80 118 q6 8 12 3" fill="none" stroke="#6b3a50" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function Coracao({ style }: { style: CSSProperties }) {
  return (
    <svg className="coracao" style={style} viewBox="0 0 32 30" aria-hidden>
      <path d="M16 28 C4 19 1 13 1 8.5 A7.5 7.5 0 0 1 16 6 A7.5 7.5 0 0 1 31 8.5 C31 13 28 19 16 28 Z" fill="currentColor" />
    </svg>
  );
}

const CORACOES = [
  { left: '8%', size: 22, delay: 0, dur: 11 },
  { left: '19%', size: 14, delay: 4, dur: 9 },
  { left: '31%', size: 26, delay: 7, dur: 13 },
  { left: '44%', size: 16, delay: 2, dur: 10 },
  { left: '57%', size: 24, delay: 6, dur: 12 },
  { left: '69%', size: 14, delay: 1, dur: 9 },
  { left: '80%', size: 20, delay: 5, dur: 11 },
  { left: '91%', size: 16, delay: 8, dur: 10 },
];

export default function Emmy() {
  return (
    <main className={`emmy ${fredoka.variable}`}>
      <div className="ceu" aria-hidden>
        <Nuvem className="n1" />
        <Nuvem className="n2" />
        <Nuvem className="n3" />
        <Nuvem className="n4" />
        <Nuvem className="n5" />
        {CORACOES.map((c, i) => (
          <Coracao
            key={i}
            style={
              {
                left: c.left,
                width: c.size,
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.dur}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <h1>
        <span className="linha">Boa sorte</span>
        <span className="linha nome">Emmy!!!</span>
      </h1>

      <div className="chao" aria-hidden>
        <div className="colina colina-fundo" />
        <div className="colina colina-frente" />
        <Coelho className="c1" />
        <Coelho className="c2" />
        <Coelho className="c3" />
        <Coelho className="c4" />
        <Coelho className="c5" />
      </div>
    </main>
  );
}
