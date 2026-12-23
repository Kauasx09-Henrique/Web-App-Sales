import { useEffect, useState } from 'react';
import Phone from './Phone.jsx';

// Celular que navega sozinho pelo agendamento, como no vídeo do app.
// tap = onde o "dedo" toca, em pixels da tela de 390 × 844.
const FLUXO = [
  { tela: 'login', legenda: 'Entrar com Google', tempo: 2600, tap: [195, 699] },
  { tela: 'home', longa: true, legenda: 'Tudo na primeira tela', tempo: 4200, tap: [195, 624] },
  { tela: 'barb', legenda: 'Escolha o barbeiro', tempo: 2600, tap: [195, 786] },
  { tela: 'serv', legenda: 'Veja o corte antes', tempo: 2600, tap: [195, 786] },
  { tela: 'data', legenda: 'Escolha o horário', tempo: 2600, tap: [195, 786] },
  { tela: 'pag', legenda: 'Pix, crédito ou débito', tempo: 2600, tap: [195, 786] },
  { tela: 'rev', legenda: 'Revise e confirme', tempo: 2600, tap: [195, 786] },
  { tela: 'ok', legenda: 'Agendado!', tempo: 3200 },
];

const semAnimacao = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function DemoPhone() {
  const [parado] = useState(semAnimacao);
  const [i, setI] = useState(parado ? 1 : 0);
  const [rolou, setRolou] = useState(false);
  const [toque, setToque] = useState(-1);

  useEffect(() => {
    if (parado) return;
    const passo = FLUXO[i];
    const timers = [];
    setRolou(false);
    setToque(-1);
    if (passo.longa) timers.push(setTimeout(() => setRolou(true), 600));
    if (passo.tap) timers.push(setTimeout(() => setToque(i), passo.tempo - 650));
    timers.push(setTimeout(() => setI((i + 1) % FLUXO.length), passo.tempo));
    return () => timers.forEach(clearTimeout);
  }, [i, parado]);

  const anterior = (i - 1 + FLUXO.length) % FLUXO.length;
  const atual = FLUXO[i];

  return (
    <div className="demo">
      <Phone className="phone-hero">
        {FLUXO.map((p, k) => {
          const estado = k === i ? 'on' : k === anterior ? 'off' : 'next';
          return (
            <div key={p.tela} className={`scr ${estado}`}>
              {p.longa ? (
                <>
                  <img
                    className={`tall ${(k === i && rolou) || k === anterior ? 'scrolled' : ''}`}
                    src="/img/home_tall.webp"
                    alt=""
                  />
                  <span className="scr-fade" />
                  <img className="scr-tab" src="/img/tab_home.webp" alt="" />
                </>
              ) : (
                <img src={`/img/${p.tela}.webp`} alt="" />
              )}
            </div>
          );
        })}
        {toque === i && atual.tap && (
          <span
            key={`tap-${i}`}
            className="tap"
            style={{ left: `${atual.tap[0] / 3.9}%`, top: `${atual.tap[1] / 8.44}%` }}
          />
        )}
      </Phone>

      <div className="demo-caption" aria-live="polite">
        <span className="demo-step">
          {i + 1}/{FLUXO.length}
        </span>
        <span key={i} className="demo-label">{atual.legenda}</span>
      </div>
    </div>
  );
}
