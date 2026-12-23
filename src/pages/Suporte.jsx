import { useState } from 'react';
import { Link } from 'react-router-dom';
import Fill from '../components/Fill.jsx';
import '../styles/suporte.css';

const perguntas = [
  {
    p: 'Como faço para agendar um horário?',
    r: 'Na tela inicial, toque em "Agendar horário". Escolha o barbeiro, os serviços, o dia e o horário, a forma de pagamento e confirme. O comprovante aparece na hora.',
  },
  {
    p: 'Posso cancelar ou remarcar?',
    r: 'Sim. Abra a aba Agenda, toque no horário e escolha cancelar ou remarcar. O prazo para cancelar sem custo aparece na tela de revisão, antes de você confirmar.',
  },
  {
    p: 'Como funciona o pagamento?',
    r: 'No app você escolhe Pix, cartão de crédito ou débito, e paga na barbearia, no dia do atendimento. O aplicativo não pede nem guarda dados de cartão.',
  },
  {
    p: 'Esqueci minha senha. E agora?',
    r: 'Na tela de login, toque em "Esqueci minha senha" e informe seu e-mail. Você recebe um link para criar uma senha nova. O link vale por pouco tempo, por segurança.',
  },
  {
    p: 'Minha conta foi bloqueada ao tentar entrar.',
    r: 'Depois de 3 tentativas com a senha errada, o acesso fica bloqueado por 5 minutos para proteger sua conta. Espere e tente de novo, ou recupere a senha.',
  },
  {
    p: 'Posso entrar com minha conta Google?',
    r: 'Sim. Na tela de login, toque em "Continuar com Google". Usamos só o seu nome, e-mail e foto de perfil para criar sua conta.',
  },
  {
    p: 'Não estou recebendo os avisos no celular.',
    r: 'Confira se as notificações do app estão permitidas nos ajustes do celular. No iPhone: Ajustes › Notificações › Sales Barbearia. No Android: Configurações › Apps › Sales Barbearia › Notificações.',
  },
  {
    p: 'Como altero meus dados?',
    r: 'Na aba Perfil, toque em "Editar perfil". Você pode mudar nome, telefone e foto.',
  },
  {
    p: 'Como excluo minha conta?',
    r: 'No app: Perfil › Conta › Excluir conta. Também dá para pedir pela web, na página Excluir conta.',
    link: { to: '/excluir-conta', label: 'Ir para Excluir conta' },
  },
];

export default function Suporte() {
  const [busca, setBusca] = useState('');
  const termo = busca.trim().toLowerCase();
  const lista = perguntas.filter(
    (q) => !termo || q.p.toLowerCase().includes(termo) || q.r.toLowerCase().includes(termo)
  );

  return (
    <div className="suporte">
      <header className="page-head">
        <p className="kicker">Central de suporte</p>
        <h1>Como podemos ajudar?</h1>
        <label className="busca">
          <span className="sr-only">Buscar nas perguntas</span>
          <input
            type="search"
            placeholder="Busque: senha, cancelar, pagamento…"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </label>
      </header>

      <div className="suporte-grid">
        <section aria-label="Perguntas frequentes" className="faq">
          <h2>Perguntas frequentes</h2>
          {lista.length === 0 && (
            <p className="muted">Nada encontrado para “{busca}”. Fale com a gente pelos contatos ao lado.</p>
          )}
          {lista.map((q) => (
            <details key={q.p}>
              <summary>{q.p}</summary>
              <p>{q.r}</p>
              {q.link && <Link to={q.link.to} className="text-link">{q.link.label} →</Link>}
            </details>
          ))}
        </section>

        <aside className="contato">
          <h2>Fale com a gente</h2>
          <div className="contato-item">
            <p className="contato-label">E-mail</p>
            <p className="contato-valor"><Fill k="email" label="e-mail" /></p>
          </div>
          <div className="contato-item">
            <p className="contato-label">WhatsApp</p>
            <p className="contato-valor"><Fill k="whatsapp" label="WhatsApp" /></p>
          </div>
          <div className="contato-item">
            <p className="contato-label">Atendimento</p>
            <p className="contato-valor"><Fill k="horario" label="horário" /></p>
          </div>
          <div className="contato-item">
            <p className="contato-label">Endereço</p>
            <p className="contato-valor"><Fill k="endereco" label="endereço" /></p>
          </div>
        </aside>
      </div>
    </div>
  );
}
