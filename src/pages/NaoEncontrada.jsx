import { Link } from 'react-router-dom';

export default function NaoEncontrada() {
  return (
    <div className="page-head center">
      <p className="kicker">Erro 404</p>
      <h1>Página não encontrada.</h1>
      <p className="lead">O endereço pode ter mudado.</p>
      <Link to="/" className="btn">Voltar ao início</Link>
    </div>
  );
}
