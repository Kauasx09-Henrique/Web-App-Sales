import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../config.js';
import Phone from '../components/Phone.jsx';
import DemoPhone from '../components/DemoPhone.jsx';
import Reveal from '../components/Reveal.jsx';
import Marquee from '../components/Marquee.jsx';
import '../styles/home.css';

const passos = [
  { tela: 'barb', titulo: 'Escolha quem vai cortar.', texto: 'Foto, especialidade e nota de cada barbeiro. Sem preferência? O app pega o primeiro horário livre.' },
  { tela: 'serv', titulo: 'Veja o corte antes.', texto: 'Cada serviço mostra a foto do resultado, o tempo e o preço. Dá para juntar corte e barba.' },
  { tela: 'data', titulo: 'Um calendário claro.', texto: 'Só aparecem os dias e horários livres de verdade, de manhã e à tarde.' },
  { tela: 'pag', titulo: 'Pix, crédito ou débito.', texto: 'Você escolhe agora e paga na barbearia. Nenhum valor é cobrado pelo app.' },
  { tela: 'ok', titulo: 'Agendado.', texto: 'Comprovante na hora e aviso no celular assim que o barbeiro confirmar.' },
];

const areas = [
  {
    id: 'cliente',
    nome: 'Cliente',
    titulo: 'Agenda em menos de um minuto.',
    telas: ['home', 'ok'],
    itens: ['Carrossel com os cortes em alta', 'Localização e rota até a barbearia', 'Agendamento em quatro passos', 'Comprovante e lembretes no celular'],
  },
  {
    id: 'barbeiro',
    nome: 'Barbeiro',
    titulo: 'O pedido chega na hora.',
    telas: ['bHome', 'bAg'],
    itens: ['Aceitar ou recusar pedidos com um toque', 'Cortes do dia, previsão e nota', 'Linha do tempo do dia', 'Agenda organizada por dia'],
  },
  {
    id: 'admin',
    nome: 'Administrador',
    titulo: 'A barbearia inteira em um lugar.',
    telas: ['aPre', 'aAvi'],
    itens: ['Usuários e desbloqueio de contas', 'Preço de cada serviço', 'Avisos por notificação', 'Equipe e horários dos barbeiros'],
  },
];

const atalhos = [
  { to: '/suporte', titulo: 'Central de suporte', texto: 'Dúvidas sobre agendamento, senha, pagamento e contato.' },
  { to: '/privacidade', titulo: 'Política de privacidade', texto: 'Quais dados usamos, para quê e quais são os seus direitos.' },
  { to: '/termos', titulo: 'Termos de uso', texto: 'As regras para usar o aplicativo.' },
  { to: '/excluir-conta', titulo: 'Excluir minha conta', texto: 'Como apagar sua conta e seus dados.' },
];

function Lojas() {
  return (
    <div className="actions">
      {[['App Store', site.appStore], ['Google Play', site.googlePlay]].map(([nome, link]) =>
        link ? (
          <a key={nome} className="btn" href={link} target="_blank" rel="noreferrer">Baixar na {nome}</a>
        ) : (
          <span key={nome} className="btn btn-ghost" aria-disabled="true">Em breve na {nome}</span>
        )
      )}
    </div>
  );
}

function Hero() {
  const ref = useRef(null);

  // brilho que acompanha o mouse
  function mover(e) {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  }

  return (
    <section className="hero" ref={ref} onPointerMove={mover}>
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-word">Sales</span>
      </div>

      <div className="hero-inner">
        <div className="hero-text">
          <p className="pill"><span className="dot" />App para Android e iPhone</p>
          <h1 className="hero-title">
            <span className="line"><span>Seu corte,</span></span>
            <span className="line"><em>seu horário.</em></span>
          </h1>
          <p className="lead">
            Agende na {site.nome} em menos de um minuto: escolha o barbeiro, veja o corte antes e reserve o
            horário. O resto chega no seu celular.
          </p>
          <Lojas />
          <ul className="hero-facts">
            <li>Agendamento em 4 passos</li>
            <li>Pix, crédito ou débito</li>
            <li>Aviso no celular</li>
          </ul>
        </div>

        <div className="hero-visual">
          <DemoPhone />
          <div className="float float-notif" aria-hidden="true">
            <span className="notif-icon">S</span>
            <div>
              <p className="notif-top">Sales Barbearia · agora</p>
              <p className="notif-title">Horário confirmado</p>
              <p className="notif-text">Qua, 16 dez · 14:00 com Rafael</p>
            </div>
          </div>
          <div className="float float-pay" aria-hidden="true">
            <span className="on">Pix</span>
            <span>Crédito</span>
            <span>Débito</span>
          </div>
        </div>
      </div>

      <a href="#como-funciona" className="scroll-hint" aria-label="Ver como funciona">
        <span />
      </a>
    </section>
  );
}

function ComoFunciona() {
  const [ativo, setAtivo] = useState(0);
  const refs = useRef([]);

  // o passo que está no meio da tela vira o "ativo"
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setAtivo(Number(e.target.dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="como" id="como-funciona">
      <div className="como-inner">
        <div className="como-steps">
          <Reveal className="como-head">
            <p className="kicker">Como funciona</p>
            <h2>Do toque ao corte,<br /><em>sem complicação.</em></h2>
          </Reveal>

          {passos.map((p, i) => (
            <div
              key={p.tela}
              data-i={i}
              ref={(el) => (refs.current[i] = el)}
              className={i === ativo ? 'como-step on' : 'como-step'}
            >
              <span className="como-num">Passo {i + 1} de {passos.length}</span>
              <div>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </div>
              <Phone className="como-phone-mobile">
                <img src={`/img/${p.tela}.webp`} alt="" loading="lazy" />
              </Phone>
            </div>
          ))}
        </div>

        <div className="como-sticky">
          <Phone className="phone-lg">
            {passos.map((p, i) => (
              <img
                key={p.tela}
                src={`/img/${p.tela}.webp`}
                alt={i === ativo ? `Tela do app: ${p.titulo}` : ''}
                className={i === ativo ? 'fade-scr on' : 'fade-scr'}
                loading="lazy"
              />
            ))}
          </Phone>
          <div className="como-bar">
            <span style={{ width: `${((ativo + 1) / passos.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function TresOlhares() {
  const [i, setI] = useState(0);
  const area = areas[i];

  return (
    <section className="areas">
      <div className="areas-inner">
        <Reveal className="areas-head">
          <div>
            <p className="kicker">Um agendamento, três olhares</p>
            <h2>Feito para quem corta,<br /><em>quem agenda e quem gerencia.</em></h2>
          </div>
          <div className="tabs" role="tablist" style={{ '--i': i }}>
            <span className="tabs-pill" />
            {areas.map((a, k) => (
              <button key={a.id} role="tab" aria-selected={k === i} onClick={() => setI(k)}>
                {a.nome}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="area" key={area.id} role="tabpanel">
          <div className="area-text">
            <h3>{area.titulo}</h3>
            <ul className="area-list">
              {area.itens.map((t, k) => (
                <li key={t} style={{ '--k': k }}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="area-phones">
            {area.telas.map((t) => (
              <Phone key={t}>
                <img src={`/img/${t}.webp`} alt="" loading="lazy" />
              </Phone>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ComoFunciona />
      <TresOlhares />

      <section className="cta">
        <Reveal className="cta-inner">
          <h2>Pronto para o<br /><em>próximo corte?</em></h2>
          <p className="lead">Baixe o app e agende em menos de um minuto.</p>
          <Lojas />
        </Reveal>
      </section>

      <section className="atalhos-wrap">
        <Reveal>
          <h2>Ajuda e informações</h2>
        </Reveal>
        <div className="atalhos">
          {atalhos.map((a, k) => (
            <Reveal key={a.to} delay={k * 80}>
              <Link to={a.to} className="atalho">
                <h3>{a.titulo}</h3>
                <p>{a.texto}</p>
                <span className="seta">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
