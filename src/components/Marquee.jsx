// Faixa com os nomes dos cortes rolando sem parar.
const cortes = ['Degradê', 'Corte clássico', 'Barba na navalha', 'Sobrancelha', 'Pigmentação'];

export default function Marquee() {
  const itens = [...cortes, ...cortes];
  return (
    <div className="marquee" aria-label={`Serviços: ${cortes.join(', ')}`}>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((metade) => (
          <div className="marquee-half" key={metade}>
            {itens.map((nome, i) => (
              <span key={i}>
                {nome}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
