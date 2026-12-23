import { site } from '../config.js';

// Mostra um dado de config.js; se estiver vazio, mostra um aviso destacado.
export default function Fill({ k, label }) {
  const value = site[k];
  if (value) return <>{value}</>;
  return <mark className="fill">a preencher: {label}</mark>;
}
