import { Link } from 'react-router-dom';
import Fill from './Fill.jsx';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-logo">Sales Barbearia</p>
          <p className="muted">Seu corte, seu horário.</p>
        </div>

        <div className="footer-col">
          <p className="footer-title">Ajuda</p>
          <Link to="/suporte">Central de suporte</Link>
          <Link to="/excluir-conta">Excluir minha conta</Link>
        </div>

        <div className="footer-col">
          <p className="footer-title">Legal</p>
          <Link to="/privacidade">Política de privacidade</Link>
          <Link to="/termos">Termos de uso</Link>
        </div>

        <div className="footer-col">
          <p className="footer-title">Contato</p>
          <span><Fill k="email" label="e-mail" /></span>
          <span><Fill k="whatsapp" label="WhatsApp" /></span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} <Fill k="razaoSocial" label="razão social" /></span>
        <span>CNPJ <Fill k="cnpj" label="CNPJ" /></span>
      </div>
    </footer>
  );
}
