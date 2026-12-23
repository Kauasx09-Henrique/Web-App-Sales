import { useState } from 'react';
import Fill from '../components/Fill.jsx';
import { site } from '../config.js';
import '../styles/excluir.css';

const passosApp = [
  'Abra o app Sales Barbearia e entre na sua conta.',
  'Toque na aba Perfil.',
  'Toque em Conta › Excluir conta.',
  'Confirme com sua senha. Pronto: você sai do app e a exclusão começa.',
];

const apagados = [
  'Nome, e-mail, telefone e foto de perfil',
  'Senha e acessos com Google',
  'Agendamentos futuros (são cancelados)',
  'Avaliações e comentários',
  'Identificador do aparelho para notificações',
];

const mantidos = [
  'Registros de acesso (data, hora e IP): 6 meses, exigidos pelo Marco Civil da Internet',
  'Histórico de atendimentos sem seu nome (anonimizado), só para estatísticas da barbearia',
];

export default function ExcluirConta() {
  const [email, setEmail] = useState('');
  const [motivo, setMotivo] = useState('');
  const [enviado, setEnviado] = useState(false);

  function enviar(e) {
    e.preventDefault();
    const assunto = 'Pedido de exclusão de conta';
    const corpo =
      `Olá, quero excluir minha conta no app Sales Barbearia.\n\n` +
      `E-mail da conta: ${email}\n` +
      (motivo ? `Motivo (opcional): ${motivo}\n` : '');
    window.location.href =
      `mailto:${site.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
    setEnviado(true);
  }

  return (
    <div className="excluir">
      <header className="page-head">
        <p className="kicker">Exclusão de conta</p>
        <h1>Excluir sua conta e seus dados.</h1>
        <p className="lead">
          Você pode excluir sua conta do app Sales Barbearia a qualquer momento, pelo próprio aplicativo ou por
          esta página. A exclusão é definitiva.
        </p>
      </header>

      <div className="excluir-grid">
        <section className="card">
          <h2>Pelo aplicativo</h2>
          <ol className="lista-passos">
            {passosApp.map((p) => <li key={p}>{p}</li>)}
          </ol>
        </section>

        <section className="card">
          <h2>Pela web</h2>
          <p className="muted">
            Sem acesso ao app? Envie o pedido pelo seu e-mail. Confirmamos que a conta é sua antes de excluir.
          </p>
          <form onSubmit={enviar} className="form">
            <label>
              E-mail da conta
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" />
            </label>
            <label>
              <span>Motivo <span className="muted">(opcional)</span></span>
              <textarea id="motivo" rows="3" value={motivo} onChange={(e) => setMotivo(e.target.value)} />
            </label>
            <button className="btn" type="submit" disabled={!site.email}>Abrir e-mail com o pedido</button>
          </form>
          {enviado && (
            <p className="aviso">Seu aplicativo de e-mail foi aberto com o pedido pronto. É só enviar.</p>
          )}
          <p className="muted small">
            Se o botão não abrir seu e-mail, escreva para <Fill k="email" label="e-mail" /> com o assunto
            “Pedido de exclusão de conta”.
          </p>
        </section>
      </div>

      <section className="dados">
        <h2>O que acontece com seus dados</h2>
        <p>
          A exclusão é concluída em até <Fill k="prazoExclusao" label="prazo" /> após o pedido.
        </p>
        <div className="dados-grid">
          <div>
            <h3>Apagamos</h3>
            <ul>{apagados.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          <div>
            <h3>Guardamos por obrigação legal</h3>
            <ul>{mantidos.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>
      </section>
    </div>
  );
}
