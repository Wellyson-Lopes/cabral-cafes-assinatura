import type { ReactNode } from 'react'
import { linkWhatsApp } from '../lib/util'
import { useApp } from '../lib/contexto'
import { INSTAGRAM_URL } from '../data/contato'

type Props = { mensagem: string | (() => string); children: ReactNode; className?: string; rotulo?: string }

export function IconeWhats() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="icone">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}

/** Botão de pedido. Com número configurado, abre o WhatsApp com a mensagem pronta. */
export function BotaoWhats({ mensagem, children, className = 'botao', rotulo }: Props) {
  const { avisar } = useApp()
  const texto = typeof mensagem === 'function' ? mensagem() : mensagem
  const href = linkWhatsApp(texto)
  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={rotulo}>
        {children}
      </a>
    )
  }
  return (
    <button
      type="button"
      className={className}
      aria-label={rotulo}
      onClick={() =>
        avisar('Os pedidos pelo WhatsApp entram aqui em breve. Por enquanto, fale com a Cabral pelo Instagram.', {
          href: INSTAGRAM_URL,
          rotulo: 'Abrir o Instagram',
        })
      }
    >
      {children}
    </button>
  )
}
