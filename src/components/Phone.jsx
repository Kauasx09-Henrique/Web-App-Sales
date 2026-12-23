import '../styles/phone.css';

// Moldura de celular. O conteúdo (telas) vai dentro de children.
export default function Phone({ className = '', children }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        {children}
        <span className="phone-island" />
      </div>
    </div>
  );
}
