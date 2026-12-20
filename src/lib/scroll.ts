import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { movimentoReduzido } from './util'

gsap.registerPlugin(ScrollTrigger, useGSAP)

let lenis: Lenis | null = null

/** Rolagem suave (Lenis) ligada ao relógio do GSAP. Desligada com "reduzir movimento". */
export function iniciarRolagem() {
  if (lenis || movimentoReduzido()) return lenis
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true, autoRaf: false })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export const pararRolagem = () => {
  lenis?.stop()
  document.documentElement.classList.add('travado')
}
export const liberarRolagem = () => {
  lenis?.start()
  document.documentElement.classList.remove('travado')
}

/** Rola até uma seção (respeita o cabeçalho fixo) */
export function irPara(alvo: string | HTMLElement) {
  const el = typeof alvo === 'string' ? document.querySelector<HTMLElement>(alvo) : alvo
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -8, duration: 1.3 })
  else el.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth' })
  // leva o foco junto, para quem navega por teclado
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

export { gsap, ScrollTrigger, useGSAP }
