import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import '../styles/header.css';

const links = [
  { to: '/suporte', label: 'Suporte' },
  { to: '/privacidade', label: 'Privacidade' },
  { to: '/termos', label: 'Termos' },
  { to: '/excluir-conta', label: 'Excluir conta' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [rolou, setRolou] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  // o cabeçalho ganha fundo quando a página rola
  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={rolou || open ? 'header scrolled' : 'header'}>
      <div className="header-inner">
        <Link to="/" className="logo" aria-label="Sales Barbearia, início">
          <span className="logo-sales">Sales</span>
          <span className="logo-tag">Barbearia</span>
        </Link>

        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>

        <nav id="menu" className={open ? 'nav open' : 'nav'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav-link">
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
