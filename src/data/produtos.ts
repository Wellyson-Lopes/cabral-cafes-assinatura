/**
 * LOJA — produtos para preparar café
 * EXEMPLO — confirmar com a Cabral. Itens, descrições e preços são de exemplo.
 * `imagem` é o nome do arquivo em public/assets (sem extensão).
 */

export type TipoProduto =
  | 'moedor' | 'moka' | 'v60' | 'prensa' | 'chaleira' | 'balanca' | 'filtros' | 'xicara' | 'kit'

export type Produto = {
  id: TipoProduto
  nome: string
  descricao: string
  /** EXEMPLO — preço em reais */
  preco: number
  imagem: string
  categoria: string
}

// EXEMPLO — confirmar com a Cabral
export const PRODUTOS: Produto[] = [
  { id: 'moedor', nome: 'Moedor manual', categoria: 'Moer', descricao: 'Mós de aço e ajuste de moagem do fino ao grosso.', preco: 289.9, imagem: 'prod-moedor' },
  { id: 'moka', nome: 'Cafeteira italiana (moka)', categoria: 'Preparar', descricao: 'A clássica do fogão. Café encorpado em poucos minutos.', preco: 159.9, imagem: 'prod-moka' },
  { id: 'v60', nome: 'Coador V60 com jarra', categoria: 'Preparar', descricao: 'Coador de cerâmica e jarra de vidro para o coado perfeito.', preco: 129.9, imagem: 'prod-v60' },
  { id: 'prensa', nome: 'Prensa francesa', categoria: 'Preparar', descricao: 'Vidro e inox. Café de corpo cheio, sem papel.', preco: 149.9, imagem: 'prod-prensa' },
  { id: 'chaleira', nome: 'Chaleira bico de ganso', categoria: 'Servir', descricao: 'Bico fino para despejar a água com calma e controle.', preco: 239.9, imagem: 'prod-chaleira' },
  { id: 'balanca', nome: 'Balança com timer', categoria: 'Medir', descricao: 'Pesa o café e a água e marca o tempo do preparo.', preco: 119.9, imagem: 'prod-balanca' },
  { id: 'filtros', nome: 'Filtros de papel', categoria: 'Preparar', descricao: 'Pacote de filtros para coador cônico.', preco: 24.9, imagem: 'prod-filtros' },
  { id: 'xicara', nome: 'Xícara de cerâmica', categoria: 'Servir', descricao: 'Feita à mão, com pires. Esmalte creme e borda marrom.', preco: 69.9, imagem: 'prod-xicara' },
]

// EXEMPLO — confirmar com a Cabral
export const KIT: Produto = {
  id: 'kit',
  nome: 'Kit do Apreciador',
  categoria: 'Kit',
  descricao:
    'Um pacote de café especial, moedor manual, coador V60 com jarra, filtros e uma xícara. Tudo para começar o ritual em casa.',
  preco: 499.9,
  imagem: 'prod-kit',
}
