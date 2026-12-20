import { Asset } from '../components/Asset'
import { AmbienteArte } from '../components/Arte'
import { MARCA } from '../data/contato'

export function Sobre() {
  return (
    <section id="sobre" className="secao secao--escura sobre" aria-labelledby="sobre-titulo">
      <div className="container sobre__grade">
        <div className="sobre__texto" data-revelar>
          <p className="sobretitulo">Sobre a Cabral</p>
          <h2 id="sobre-titulo" className="titulo">
            Cafés especiais brasileiros, <em>pelo olhar de um nordestino.</em>
          </h2>
          <p>
            A Cabral Cafés é uma curadoria. A gente procura cafés especiais pelo Brasil, prova, escolhe e leva até você, com o
            jeito de quem cresceu sabendo que café é para ser servido com tempo e conversa.
          </p>
          <p>
            Daqui de {MARCA.cidade.replace('/', ', ')}, para os apreciadores de todo canto.
          </p>
          <p className="sobre__bordao">{MARCA.bordao}</p>
        </div>
        <div className="sobre__colagem" aria-hidden="false">
          <div className="sobre__foto sobre__foto--a moldura" data-paralaxe="-8">
            <Asset nome="amb-casario" ajuste="cover" alt="Rua histórica do Nordeste com casarões coloridos e uma xícara de café em primeiro plano" sizes="(max-width: 899px) 80vw, 32vw" fallback={<AmbienteArte nome="amb-casario" />} />
          </div>
          <div className="sobre__foto sobre__foto--b moldura" data-paralaxe="10">
            <Asset nome="amb-moka" ajuste="cover" alt="Cafeteira italiana no fogão com uma xícara ao lado" sizes="(max-width: 899px) 60vw, 22vw" fallback={<AmbienteArte nome="amb-moka" />} />
          </div>
          <div className="sobre__foto sobre__foto--c moldura" data-paralaxe="-4">
            <Asset nome="amb-fazenda" ajuste="cover" alt="Fazenda de café com frutos maduros ao entardecer" sizes="(max-width: 899px) 70vw, 26vw" fallback={<AmbienteArte nome="amb-fazenda" />} />
          </div>
        </div>
      </div>
    </section>
  )
}
