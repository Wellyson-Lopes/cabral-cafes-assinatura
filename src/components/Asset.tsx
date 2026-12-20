import { useEffect, useRef, useState, type ReactNode } from 'react'
import { resolverImagem } from '../data/assets'

type Props = {
  /** nome do arquivo sem extensão (ex.: '01-cena') */
  nome: string
  alt: string
  /** ilustração provisória mostrada enquanto a imagem não existe ou não carregou */
  fallback: ReactNode
  className?: string
  sizes?: string
  prioridade?: boolean
  /** false = ainda não pede o arquivo (pré-carregamento controlado) */
  carregar?: boolean
  /** suaviza as bordas (imagem com fundo liso ainda sem recorte) */
  suavizar?: 'radial' | 'borda' | false
  ajuste?: 'cover' | 'contain'
}

/**
 * Imagem que nunca quebra: se o arquivo existir, aparece com um fade;
 * se não existir ou falhar, fica a ilustração provisória.
 */
export function Asset({ nome, alt, fallback, className = '', sizes = '100vw', prioridade, carregar = true, suavizar = false, ajuste = 'contain' }: Props) {
  const img = resolverImagem(nome)
  const [estado, setEstado] = useState<'carregando' | 'ok' | 'erro'>('carregando')
  const ref = useRef<HTMLImageElement>(null)
  const caixa = useRef<HTMLDivElement>(null)
  // carregamento sob demanda próprio (mais previsível que loading="lazy")
  const [perto, setPerto] = useState(!!prioridade)
  useEffect(() => {
    if (perto || !img || !carregar) return
    const el = caixa.current
    if (!el || !('IntersectionObserver' in window)) return setPerto(true)
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setPerto(true)
          io.disconnect()
        }
      },
      { rootMargin: '800px 400px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [perto, img, carregar])

  useEffect(() => {
    const el = ref.current
    if (el && el.complete && el.naturalWidth > 0) setEstado('ok')
  }, [carregar, perto])

  const mostrarImagem = img && carregar && perto && estado !== 'erro'
  const ok = mostrarImagem && estado === 'ok'

  return (
    <div ref={caixa} className={`asset asset--${ajuste} ${ok ? 'is-ok' : ''} ${suavizar ? `asset--suave-${suavizar}` : ''} ${className}`}>
      {!ok && <div className="asset__reserva">{fallback}</div>}
      {mostrarImagem && (
        <picture>
          {img.sources.map((s) => (
            <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={sizes} />
          ))}
          <img
            ref={ref}
            src={img.src}
            alt={alt}
            sizes={sizes}
            decoding="async"
            loading="eager"
            fetchPriority={prioridade ? 'high' : 'auto'}
            draggable={false}
            onLoad={() => setEstado('ok')}
            onError={() => setEstado('erro')}
          />
        </picture>
      )}
      {!ok && alt && <span className="sr-only">{alt}</span>}
      {import.meta.env.DEV && !ok && fallback !== null && <span className="asset__tag">{nome}</span>}
    </div>
  )
}
