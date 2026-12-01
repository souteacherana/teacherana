'use client';

import { useRef, useState } from 'react';

export default function Copiar({ url, nome }: { url: string; nome: string }) {
  const [copiado, setCopiado] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Sem permissão para a área de transferência: copia por um campo temporário.
      const campo = document.createElement('textarea');
      campo.value = url;
      campo.style.position = 'fixed';
      campo.style.opacity = '0';
      document.body.appendChild(campo);
      campo.select();
      document.execCommand('copy');
      campo.remove();
    }
    setCopiado(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopiado(false), 1800);
  }

  return (
    <button
      type="button"
      className={`copiar ${copiado ? 'copiado' : ''}`}
      onClick={copiar}
      aria-label={`Copiar o link de ${nome}`}
    >
      <span aria-live="polite">{copiado ? 'Copiado! ♥' : 'Copiar link'}</span>
    </button>
  );
}
