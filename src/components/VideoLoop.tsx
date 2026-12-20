import { useEffect, useRef, useState, type ReactNode } from 'react'
import { resolverVideo, resolverImagem } from '../data/assets'
import { movimentoReduzido } from '../lib/util'

type Props = {
  /** nome do vídeo sem extensão (ex.: video-moedor). O pôster é `<nome>-poster.jpg`. */
  nome: string
  /** descrição para leitor de tela */
  rotulo: string
  /** o que mostrar se o vídeo ainda não existir (normalmente a foto de antes) */
  reserva: ReactNode
  className?: string
}

/**
 * Vídeo curto em loop, mudo, sem controles.
 * Só baixa quando chega perto da tela e só toca enquanto está visível
 * (economiza bateria e dados no celular). Com "reduzir movimento", fica parado no pôster.
 */
export function VideoLoop({ nome, rotulo, reserva, className = '' }: Props) {
  const src = resolverVideo(nome)
  const poster = resolverImagem(`${nome}-poster`)?.src
  const caixa = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [perto, setPerto] = useState(false)
  const [pronto, setPronto] = useState(false)
  const parado = movimentoReduzido()

  useEffect(() => {
    const el = caixa.current
    if (!el || !src) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setPerto(true)
        const v = video.current
        if (!v || parado) return
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { rootMargin: '300px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [src, parado])

  if (!src) return <>{reserva}</>

  return (
    <div ref={caixa} className={`video-loop ${pronto ? 'is-ok' : ''} ${className}`}>
      {poster && <img className="video-loop__poster" src={poster} alt="" aria-hidden="true" decoding="async" />}
      {perto && !parado && (
        <video
          ref={video}
          className="video-loop__video"
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-label={rotulo}
          onCanPlay={() => setPronto(true)}
        />
      )}
      {parado && <span className="sr-only">{rotulo}</span>}
    </div>
  )
}
