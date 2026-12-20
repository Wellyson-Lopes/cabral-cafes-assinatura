import { PRODUTOS, KIT, type Produto } from '../data/produtos'
import { Asset } from '../components/Asset'
import { ProdutoArte } from '../components/Arte'
import { BotaoWhats, IconeWhats } from '../components/BotaoWhats'
import { reais, saudacao } from '../lib/util'
import { SeloExemplo } from './Planos'

const msgProduto = (p: Produto) => `${saudacao} Tenho interesse no produto *${p.nome}* (${reais(p.preco)}, valor do site). Está disponível? Qual o frete para o meu endereço?`

export function Loja() {
  return (
    <section id="loja" className="secao secao--creme loja" aria-labelledby="loja-titulo">
      <div className="container">
        <header className="secao__cabeca secao__cabeca--linha" data-revelar>
          <div>
            <p className="sobretitulo">Loja</p>
            <h2 id="loja-titulo" className="titulo">
              Tudo para preparar <em>um bom café.</em>
            </h2>
          </div>
          <p className="secao__intro">Moedor, coador, moka e o que mais o seu ritual pedir. <SeloExemplo /></p>
        </header>

        <article className="kit" data-revelar aria-labelledby="kit-titulo">
          <div className="kit__imagem">
            <Asset nome={KIT.imagem} alt="Kit com pacote de café, moedor manual, coador, filtros e xícara" sizes="(max-width: 899px) 92vw, 55vw" fallback={<ProdutoArte tipo="kit" />} />
          </div>
          <div className="kit__texto">
            <p className="sobretitulo">{KIT.categoria}</p>
            <h3 id="kit-titulo" className="kit__titulo">{KIT.nome}</h3>
            <p>{KIT.descricao}</p>
            <p className="kit__preco">{reais(KIT.preco)}</p>
            <BotaoWhats mensagem={msgProduto(KIT)} className="botao botao--grande">
              <IconeWhats /> Quero o kit
            </BotaoWhats>
          </div>
        </article>

        <ul className="produtos">
          {PRODUTOS.map((p) => (
            <li key={p.id} className="produto" data-revelar>
              <div className="produto__imagem">
                <Asset nome={p.imagem} alt={p.nome} sizes="(max-width: 899px) 46vw, 22vw" fallback={<ProdutoArte tipo={p.id} />} />
              </div>
              <p className="produto__categoria">{p.categoria}</p>
              <h3 className="produto__nome">{p.nome}</h3>
              <p className="produto__desc">{p.descricao}</p>
              <div className="produto__rodape">
                <span className="produto__preco">{reais(p.preco)}</span>
                <BotaoWhats mensagem={msgProduto(p)} className="botao botao--pequeno" rotulo={`Pedir ${p.nome} pelo WhatsApp`}>
                  Pedir
                </BotaoWhats>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
