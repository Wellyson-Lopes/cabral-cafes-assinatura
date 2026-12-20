/**
 * PLANOS DE ASSINATURA
 * EXEMPLO — confirmar com a Cabral. Nomes, quantidades e preços são de exemplo.
 * O preço é por entrega. Na quinzenal, são 2 entregas por mês.
 */

export type Plano = {
  id: string
  nome: string
  pacotes: number
  /** gramas por pacote */
  gramas: number
  /** EXEMPLO — preço por entrega, em reais */
  preco: number
  resumo: string
  itens: string[]
  destaque?: boolean
}

// EXEMPLO — confirmar com a Cabral
export const PLANOS: Plano[] = [
  {
    id: 'descoberta',
    nome: 'Descoberta',
    pacotes: 1,
    gramas: 250,
    preco: 59.9,
    resumo: 'Para começar a conhecer os especiais.',
    itens: ['1 pacote de 250 g por entrega', 'Café escolhido por você ou pela curadoria', 'Em grão ou moído do seu jeito'],
  },
  {
    id: 'apreciador',
    nome: 'Apreciador',
    pacotes: 2,
    gramas: 250,
    preco: 109.9,
    resumo: 'Para quem toma café todo dia.',
    itens: ['2 pacotes de 250 g por entrega', 'Dá para misturar dois cafés', 'Em grão ou moído do seu jeito'],
    destaque: true,
  },
  {
    id: 'confraria',
    nome: 'Confraria',
    pacotes: 4,
    gramas: 250,
    preco: 199.9,
    resumo: 'Para a casa cheia ou o escritório.',
    itens: ['4 pacotes de 250 g por entrega', 'Monte a seleção com até quatro cafés', 'Em grão ou moído do seu jeito'],
  },
]

export const FORMAS = [
  { id: 'grao', nome: 'Em grão', dica: 'Mais frescor: você mói na hora.' },
  { id: 'moido', nome: 'Moído', dica: 'Já pronto para o seu método.' },
] as const

export const MOAGENS = [
  { id: 'fina', nome: 'Fina', uso: 'espresso' },
  { id: 'media-fina', nome: 'Média-fina', uso: 'moka' },
  { id: 'media', nome: 'Média', uso: 'coado / V60' },
  { id: 'grossa', nome: 'Grossa', uso: 'prensa francesa' },
] as const

export const FREQUENCIAS = [
  { id: 'mensal', nome: 'Mensal', entregasPorMes: 1 },
  { id: 'quinzenal', nome: 'Quinzenal', entregasPorMes: 2 },
] as const

export const CURADORIA = 'Escolha da curadoria (surpresa a cada entrega)'
