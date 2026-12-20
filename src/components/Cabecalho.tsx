import { useEffect, useRef, useState } from 'react'
import { Logo } from './Logo'
import { gsap, ScrollTrigger, irPara, liberarRolagem, pararRolagem } from '../lib/scroll'
import { movimentoReduzido } from '../lib/util'
import { INSTAGRAM_URL } from '../data/contato'

const LINKS = [
  { href: '#vitrine', rotulo: 'Cafés' },
  { href: '#como-funciona', rotulo: 'Como funciona' },
  { href: '#planos', rotulo: 'Planos' },
  { href: '#loja', rotulo: 'Loja' },
  { href: '#sobre', rotulo: 'Sobre' },
  { href: '#duvidas', rotulo: 'Dúvidas' },
]

export function Cabecalho() {
  const ref = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [aberto, setAberto] = useState(false)

  // sólido depois da vitrine; esconde ao descer e volta ao subir
  useEffect(() => {
    const el = ref.current!
    const solido = () => {
      const v = document.getElementById('vitrine')
      const limite = v ? v.offsetTop + v.offsetHeight - 72 : 0
      el.classList.toggle('is-solido', window.scrollY > limite)
    }
    solido()
    window.addEventListener('scroll', solido, { passive: true })
    window.addEventListener('resize', solido)
    const st = { kill: () => {
      window.removeEventListener('scroll', solido)
      window.removeEventListener('resize', solido)
    } }
    const dir = ScrollTrigger.create({
      start: 120,
      end: 'max',
      onUpdate: (s) => el.classList.toggle('is-escondido', s.direction === 1 && s.scroll() > 400),
      onLeaveBack: () => el.classList.remove('is-escondido'),
    })
    return () => {
      st.kill()
      dir.kill()
    }
  }, [])

  useEffect(() => {
    if (!aberto) return
    pararRolagem()
    const q = gsap.utils.selector(menuRef)
    if (!movimentoReduzido()) {
      gsap.fromTo(menuRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 })
      gsap.fromTo(q('.menu__link'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.05, ease: 'expo.out' })
    }
    q('a')[0]?.focus()
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('keydown', esc)
      liberarRolagem()
    }
  }, [aberto])

  const navegar = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setAberto(false)
    window.setTimeout(() => irPara(href), aberto ? 60 : 0)
  }

  return (
    <>
      <a className="pular-conteudo" href="#conteudo" onClick={(e) => navegar(e, '#conteudo')}>
        Pular para o conteúdo
      </a>
      <header className="cabecalho" ref={ref}>
        <a className="cabecalho__marca" href="#vitrine" onClick={(e) => navegar(e, '#vitrine')} aria-label="Cabral Cafés, voltar ao início">
          <Logo tamanho={44} />
          <span className="cabecalho__nome">
            Cabral Cafés
            <small>Para os Apreciadores</small>
          </span>
        </a>
        <nav className="cabecalho__nav" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => navegar(e, l.href)}>
              {l.rotulo}
            </a>
          ))}
        </nav>
        <a className="botao botao--pequeno cabecalho__cta" href="#planos" onClick={(e) => navegar(e, '#planos')}>
          Assinar
        </a>
        <button
          type="button"
          className="cabecalho__menu"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          onClick={() => setAberto((a) => !a)}
        >
          <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
          <span className="hamburguer" aria-hidden="true" />
        </button>
      </header>

      {aberto && (
        <div className="menu" id="menu-celular" ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu">
          <nav aria-label="Menu do celular">
            <ul>
              {LINKS.map((l) => (
                <li key={l.href} className="menu__mascara">
                  <a className="menu__link" href={l.href} onClick={(e) => navegar(e, l.href)}>
                    {l.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="menu__insta" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram @cabralcafes
          </a>
          <button type="button" className="menu__fechar" onClick={() => setAberto(false)}>
            Fechar
          </button>
        </div>
      )}
    </>
  )
}
