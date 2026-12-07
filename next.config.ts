import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },

  // 90 é usado nas fotos da home; 75 segue sendo o padrão das outras rotas.
  images: { qualities: [75, 90] },

  // Landing pages em HTML puro ficam em public/lp/ e ganham um endereço limpo aqui.
  async rewrites() {
    return [{ source: '/teacherads', destination: '/lp/teacherads.html' }];
  },

  async redirects() {
    return [
      // Endereço antigo da bio, mantido para links já compartilhados.
      { source: '/bioh', destination: '/bio', permanent: true },
    ];
  },
};

export default nextConfig;
