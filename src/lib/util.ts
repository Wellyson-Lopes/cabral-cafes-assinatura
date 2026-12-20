import { WHATSAPP_NUMERO, MARCA } from '../data/contato'

/** R$ 1.234,56 */
export const reais = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 })

export const whatsappConfigurado = () => /^\d{12,13}$/.test(WHATSAPP_NUMERO)

/** Monta o link do WhatsApp com a mensagem pronta. Retorna null se o número ainda não foi configurado. */
export function linkWhatsApp(mensagem: string): string | null {
  if (!whatsappConfigurado()) return null
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`
}

export const saudacao = `Olá, ${MARCA.nome}!`

/* ---------- cores ---------- */
export function hexParaRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function misturar(a: string, b: string, t: number) {
  const A = hexParaRgb(a)
  const B = hexParaRgb(b)
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t))
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('')
}

/* ---------- movimento ---------- */
export const movimentoReduzido = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const ehToque = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches

/** Gerador pseudoaleatório estável (mesma "aleatoriedade" a cada carregamento) */
export function semente(s: number) {
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
