/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import { interTight } from '@/lib/fonts';
import './bio.css';

export const metadata: Metadata = {
  title: 'Teacher Ana | @souteacherana',
};

/* Para adicionar, remover ou reordenar links, edite só esta lista.
   Banners na proporção 1200 × 420. Com `featured`, o card ganha borda dourada
   e o `label` vira botão. */
const LINKS: {
  href: string;
  img: string;
  label: string;
  title: string;
  featured?: boolean;
}[] = [
  {
    href: 'https://riseeducacao.com.br/vst',
    img: '/bio/vst.webp',
    label: 'Garanta sua vaga',
    title: 'Workshop Vivendo Só de Turmas',
    featured: true,
  },
  /*{
    href: 'https://www.riseeducacao.com.br/blackdateacher?utm_source=bioh&utm_medium=hnrq&utm_content=bioh',
    img: 'https://dtfnsnlwyzhalvu7.public.blob.vercel-storage.com/LP%20-%20BLACK%202026/black.webp',
    label: 'GARANTA SUA VAGA',
    title: 'BLACK DA TEACHER',
    featured: true,
  },*/
  {
    href: 'https://teacherana.com.br/diagnostico-de-precificacao/?utm_source=bioh&utm_medium=bioh&utm_content=bioh',
    img: 'https://dtfnsnlwyzhalvu7.public.blob.vercel-storage.com/BIO/vhs.png',
    label: 'Ferramenta gratuita',
    title: 'Diagnóstico do seu Preço',
  },
  {
    href: 'https://www.youtube.com/@souteacherana',
    img: 'https://dtfnsnlwyzhalvu7.public.blob.vercel-storage.com/BIO/yt4.png',
    label: 'Canal no YouTube',
    title: 'Clube do Meio-Dia',
  },
  {
    href: 'https://api.whatsapp.com/send?phone=556791286394&text=Hello!%20%E2%98%BA%EF%B8%8F%20Vi%20sobre%20a%20Sess%C3%A3o%20Diagn%C3%B3stica%20e%20tenho%20interesse.%20Como%20funciona%3F',
    img: 'https://dtfnsnlwyzhalvu7.public.blob.vercel-storage.com/BIO/whats5.png',
    label: 'Fale comigo',
    title: 'Agende sua Sessão Diagnóstico',
  },
];

function Seta() {
  return (
    <svg className="seta" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function BioPage() {
  return (
    <div className={`bio ${interTight.variable}`}>
      <main>
        <div className="wrap topo">
          <header className="perfil">
            {/* Celular: foto do palco com fade. Computador: foto de estúdio no quadro. */}
            <picture className="foto">
              <source media="(min-width: 900px)" srcSet="/bio/ana-estudio.webp" />
              <img src="/bio/ana-palco.webp" alt="Teacher Ana sorrindo" fetchPriority="high" />
            </picture>
            <div className="nome">
              <h1 className="entra">
                Teacher <span>Ana</span>
              </h1>
              <p className="entra">
                Mentora de professores
                <br />
                <a href="https://www.instagram.com/souteacherana">@souteacherana</a>
              </p>
            </div>
          </header>

          <nav className="links" aria-label="Links">
            {LINKS.map((l) =>
              l.featured ? (
                <a key={l.href} href={l.href} className="card destaque entra">
                  <span className="banner">
                    <img src={l.img} alt="" />
                  </span>
                  <span className="corpo">
                    <span className="titulo">{l.title}</span>
                    <span className="botao">
                      {l.label}
                      <Seta />
                    </span>
                  </span>
                </a>
              ) : (
                <a key={l.href} href={l.href} className="card rola">
                  <span className="banner">
                    <img src={l.img} alt="" />
                  </span>
                  <span className="corpo">
                    <span>
                      <span className="rotulo">{l.label}</span>
                      <span className="titulo">{l.title}</span>
                    </span>
                    <Seta />
                  </span>
                </a>
              ),
            )}
          </nav>
        </div>

        <section className="sobre">
          <div className="wrap">
            <div className="rola">
              <p className="quem">Quem é a Teacher Ana de Araújo</p>
              <h2>
                Dar aula boa não era suficiente. Faltava método, estrutura e coragem de cobrar o que
                valia.
              </h2>
            </div>
            <div className="texto rola">
              <p>
                Ana é mãe, esposa, empresária, e foi professora particular antes de ser qualquer
                outra coisa nessa lista. Começou dando aula em casa pra estar perto das filhas. O
                que era pra ser “um jeito de ganhar um extra” virou um negócio que cresceu,
                sustentou a família e mostrou uma verdade incômoda.
              </p>
              <p>
                Desde 2021, ela ajuda professoras particulares a fazerem o mesmo caminho: sair da
                agenda lotada e mal paga pra construir um negócio que cresce mesmo quando elas não
                estão na frente da câmera.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <img src="/bio/lotus.png" alt="" width={72} height={35} />
        <span>© 2026 Teacher Ana · Todos os direitos reservados</span>
      </footer>
    </div>
  );
}
