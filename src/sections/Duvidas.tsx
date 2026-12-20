import { FAQ } from '../data/faq'

export function Duvidas() {
  return (
    <section id="duvidas" className="secao secao--creme duvidas" aria-labelledby="duvidas-titulo">
      <div className="container duvidas__grade">
        <header className="secao__cabeca" data-revelar>
          <p className="sobretitulo">Dúvidas</p>
          <h2 id="duvidas-titulo" className="titulo">
            Perguntas <em>frequentes.</em>
          </h2>
        </header>
        <div className="duvidas__lista">
          {FAQ.map((f) => (
            <details key={f.pergunta} className="pergunta" data-revelar>
              <summary>
                <span>{f.pergunta}</span>
                <span className="pergunta__icone" aria-hidden="true" />
              </summary>
              <p>{f.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
