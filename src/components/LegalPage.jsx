import Fill from './Fill.jsx';
import '../styles/legal.css';

// Layout das páginas de texto (privacidade, termos):
// título, data de atualização, índice e as seções.
export default function LegalPage({ kicker, title, intro, sections }) {
  return (
    <article className="legal">
      <header className="legal-head">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        <p className="muted small">
          Última atualização: <Fill k="atualizadoEm" label="data" />
        </p>
      </header>

      <div className="legal-body">
        <nav className="toc" aria-label="Nesta página">
          <p className="toc-title">Nesta página</p>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>{s.title}</a>
          ))}
        </nav>

        <div className="legal-text">
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
