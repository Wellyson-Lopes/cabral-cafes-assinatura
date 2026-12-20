import { useState } from 'react'
import { resolverLogo } from '../data/assets'
import { SeloArte } from './Arte'

/**
 * Logo da Cabral. Se existir public/assets/logo.svg (ou logo.png/webp),
 * usa o arquivo oficial; senão, o selo provisório desenhado em código.
 */
export function Logo({ tamanho = 56, className = '' }: { tamanho?: number; className?: string }) {
  const src = resolverLogo()
  const [falhou, setFalhou] = useState(false)
  if (src && !falhou) {
    return (
      <img
        src={src}
        alt="Cabral Cafés"
        width={tamanho}
        height={tamanho}
        className={`logo ${className}`}
        onError={() => setFalhou(true)}
        draggable={false}
      />
    )
  }
  return <SeloArte tamanho={tamanho} className={`logo ${className}`} />
}
