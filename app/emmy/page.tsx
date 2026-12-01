import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Copiar from '@/components/emmy/Copiar';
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

const BASE = 'https://uf1zryrgsgn1eqk8.public.blob.vercel-storage.com/trilha-do-professor-empreendedor';

/* Arquivos da Trilha do Professor Empreendedor no blob. Para mudar a lista, edite só aqui. */
const MODULOS: { titulo: string; arquivos: { nome: string; path: string; tarefa?: boolean }[] }[] = [
  { titulo: 'Módulo 1', arquivos: [{ nome: 'Pilares de um professor valorizado', path: 'modulo-01/modulo-1-pilares-de-um-professor-valorizado.pdf' }] },
  {
    titulo: 'Módulo 2',
    arquivos: [
      { nome: 'Precificação', path: 'modulo-02/modulo-2-precificacao.pdf' },
      { nome: 'Controle financeiro empresarial', path: 'modulo-02/tarefas/controle-financeiro-empresarial.xlsx', tarefa: true },
      { nome: 'Controle financeiro pessoal', path: 'modulo-02/tarefas/controle-financeiro-pessoal.xls', tarefa: true },
      { nome: 'Tabela de crescimento próspero', path: 'modulo-02/tarefas/tabela-de-crescimento-prospero.xlsx', tarefa: true },
      { nome: 'VHS', path: 'modulo-02/tarefas/vhs.docx', tarefa: true },
    ],
  },
  {
    titulo: 'Módulo 3',
    arquivos: [
      { nome: 'Gestão de tempo', path: 'modulo-03/modulo-3-gestao-de-tempo.pdf' },
      { nome: 'Schedule: exercício do encontro', path: 'modulo-03/tarefas/schedule-exercicio-do-encontro-0203.xls', tarefa: true },
    ],
  },
  { titulo: 'Módulo 4', arquivos: [{ nome: 'Formas de divulgação', path: 'modulo-04/modulo-4-o-formas-de-divulgacao.pdf' }] },
  {
    titulo: 'Módulo 5',
    arquivos: [
      { nome: 'Instagram', path: 'modulo-05/modulo-5-instagram.pdf' },
      { nome: 'Editorial de planejamento de divulgação 2025', path: 'modulo-05/tarefas/editorial-de-planejamento-de-divulgacao-2025-10k.xlsx', tarefa: true },
      { nome: 'Editorial de planejamento Instagram 2023', path: 'modulo-05/tarefas/editorial-planejamento-instagram-2023-pronto.xlsx', tarefa: true },
      { nome: 'Modelo de controle de tráfego pago', path: 'modulo-05/tarefas/modelo-de-controle-de-trafego-pago.xlsx', tarefa: true },
    ],
  },
  {
    titulo: 'Módulo 6',
    arquivos: [
      { nome: 'Reunião de negócios', path: 'modulo-06/modulo-6-reuniao-de-negocios.pdf' },
      { nome: 'Reunião de negócios: sequência', path: 'modulo-06/modulo-6-reuniao-de-negocios-sequencia.pdf' },
      { nome: 'Desafio 7D', path: 'modulo-06/tarefas/desafio-7d.pdf', tarefa: true },
      { nome: 'Desafio 7D: relatório', path: 'modulo-06/tarefas/desafio-7d-relatorio.docx', tarefa: true },
      { nome: 'Modelo de script', path: 'modulo-06/tarefas/modelo-de-script.pdf', tarefa: true },
    ],
  },
  { titulo: 'Módulo 7', arquivos: [{ nome: 'Técnica de venda', path: 'modulo-07/modulo-7-tecnica-de-venda.pdf' }] },
  { titulo: 'Módulo 8', arquivos: [{ nome: 'Encontro: contrato e retenção', path: 'modulo-08/modulo-8-o-encontro-contrato-e-retencao.pdf' }] },
  { titulo: 'Módulo 9', arquivos: [{ nome: 'Encontro: escalando seus ganhos', path: 'modulo-09/modulo-9-o-encontro-escalando-seus-ganhos.pdf' }] },
  { titulo: 'Módulo 10', arquivos: [{ nome: 'Primeiros passos de um infoproduto', path: 'modulo-10/modulo-10-o-primeiros-passos-de-um-infoproduto.pdf' }] },
];

const TOTAL = MODULOS.reduce((n, m) => n + m.arquivos.length, 0);

export default function Emmy() {
  return (
    <main className={`emmy ${fredoka.variable}`}>
      <div className="cena">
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

      <a href="#links" className="descer">
        Os links estão aqui embaixo <span aria-hidden>↓</span>
      </a>
      </div>

      <section className="lista" id="links">
        <h2>Os links da Trilha</h2>
        <p className="lista-sub">São {TOTAL} arquivos. Clique em “Copiar link” e cole no Astron Members.</p>
        <div className="modulos">
          {MODULOS.map((m) => (
            <article key={m.titulo} className="modulo">
              <h3>{m.titulo}</h3>
              <ul>
                {m.arquivos.map((a) => {
                  const url = `${BASE}/${a.path}`;
                  return (
                    <li key={a.path}>
                      <div className="arq">
                        <span className={`selo ${a.tarefa ? 'selo-tarefa' : ''}`}>{a.tarefa ? 'Tarefa' : 'Módulo'}</span>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          {a.nome}
                        </a>
                        <span className="ext">.{a.path.split('.').pop()}</span>
                      </div>
                      <Copiar url={url} nome={a.nome} />
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
        <p className="fim">Você consegue, Emmy! ♥</p>
      </section>
    </main>
  );
}
