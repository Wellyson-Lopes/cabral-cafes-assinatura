import { Asset } from '../components/Asset'
import { AmbienteArte } from '../components/Arte'
import { Logo } from '../components/Logo'
import { BotaoWhats, IconeWhats } from '../components/BotaoWhats'
import { INSTAGRAM_URL, INSTAGRAM_USUARIO, MARCA } from '../data/contato'
import { saudacao } from '../lib/util'
import { irPara } from '../lib/scroll'

export function Rodape() {
  const ir = (e: React.MouseEvent<HTMLAnchorElement>, alvo: string) => {
    e.preventDefault()
    irPara(alvo)
  }
  return (
    <footer className="rodape">
      <div className="rodape__faixa" aria-hidden="true">
        <Asset nome="amb-graos" alt="" ajuste="cover" sizes="100vw" fallback={<AmbienteArte nome="amb-graos" />} />
        <p className="rodape__bordao" data-revelar>{MARCA.bordao}</p>
      </div>
      <div className="container rodape__grade">
        <div className="rodape__marca">
          <Logo tamanho={88} />
          <p>
            <strong>{MARCA.nome}</strong>
            <br />
            {MARCA.assinatura}. Curadoria de cafés especiais brasileiros, de {MARCA.cidade}.
          </p>
        </div>
        <nav className="rodape__nav" aria-label="Rodapé">
          <a href="#vitrine" onClick={(e) => ir(e, '#vitrine')}>Cafés</a>
          <a href="#planos" onClick={(e) => ir(e, '#planos')}>Planos</a>
          <a href="#loja" onClick={(e) => ir(e, '#loja')}>Loja</a>
          <a href="#sobre" onClick={(e) => ir(e, '#sobre')}>Sobre</a>
          <a href="#duvidas" onClick={(e) => ir(e, '#duvidas')}>Dúvidas</a>
        </nav>
        <div className="rodape__contato">
          <BotaoWhats mensagem={`${saudacao} Vim pelo site e queria saber mais sobre a assinatura de café.`} className="botao botao--claro">
            <IconeWhats /> Falar no WhatsApp
          </BotaoWhats>
          <a className="rodape__insta" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
            </svg>
            Instagram {INSTAGRAM_USUARIO}
          </a>
        </div>
      </div>
      <p className="container rodape__copy">© {new Date().getFullYear()} {MARCA.nome}. Todos os direitos reservados.</p>
    </footer>
  )
}
