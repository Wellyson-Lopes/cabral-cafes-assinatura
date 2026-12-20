/**
 * OS 6 CAFÉS DA VITRINE
 * EXEMPLO — confirmar com a Cabral. Os nomes, origens e notas vêm do
 * ROTEIRO-DE-PROMPTS.md e são fictícios até a Cabral mandar os cafés reais.
 * Para trocar um café, edite só o texto; as imagens seguem o número (01 a 06).
 */

export type Torra = 'clara' | 'média' | 'média-escura'

export type Cafe = {
  /** '01' a '06' — liga o café às imagens 01-cena, 01-pacote, ing-01-... */
  num: string
  nome: string
  origem: string
  /** Palavra gigante que fica atrás do pacote */
  palavra: string
  torra: Torra
  notas: string[]
  /** Linha de destaque logo abaixo do nome */
  destaque: string
  descricao: string
  /** Cor da cena (fundo líquido) */
  cor: string
  /** 'claro' = texto claro sobre fundo escuro; 'escuro' = texto escuro sobre fundo claro (contraste AA) */
  texto: 'claro' | 'escuro'
  /** Arquivos das notas de sabor que flutuam (sem extensão) */
  ingredientes: [string, string]
  /** Sugestão de preparo (orientação geral pela torra, não é ficha técnica) */
  preparo: string
}

// EXEMPLO — confirmar com a Cabral
export const CAFES: Cafe[] = [
  {
    num: '01',
    nome: 'Chapada Diamantina',
    origem: 'Bahia',
    palavra: 'CHAPADA',
    torra: 'clara',
    notas: ['mel', 'pêssego', 'flor de laranjeira'],
    destaque: 'Doce, floral e delicado.',
    descricao:
      'Um café de xícara limpa e perfumada, para quem gosta de sentir as nuances devagar.',
    cor: '#D9A441',
    texto: 'escuro',
    ingredientes: ['ing-01-mel', 'ing-01-pessego'],
    preparo: 'Coado (V60 ou pano) e Aeropress',
  },
  {
    num: '02',
    nome: 'Cerrado Mineiro',
    origem: 'Minas Gerais',
    palavra: 'CERRADO',
    torra: 'média',
    notas: ['caramelo', 'castanha-do-pará', 'chocolate ao leite'],
    destaque: 'Redondo, achocolatado e macio.',
    descricao:
      'O café do dia a dia bem feito: corpo gostoso, doçura de caramelo e final de castanha.',
    cor: '#B7773A',
    texto: 'escuro',
    ingredientes: ['ing-02-castanha', 'ing-02-chocolate'],
    preparo: 'Coado, prensa francesa e moka',
  },
  {
    num: '03',
    nome: 'Sul de Minas',
    origem: 'Minas Gerais',
    palavra: 'MINAS',
    torra: 'média',
    notas: ['cereja de café', 'framboesa', 'chocolate amargo'],
    destaque: 'Frutado, vibrante e profundo.',
    descricao:
      'Frutas vermelhas na frente e chocolate amargo no fundo. Um café que pede atenção.',
    cor: '#7A2230',
    texto: 'claro',
    ingredientes: ['ing-03-framboesa', 'ing-03-chocolate'],
    preparo: 'Coado e prensa francesa',
  },
  {
    num: '04',
    nome: 'Mogiana',
    origem: 'São Paulo e Minas Gerais',
    palavra: 'MOGIANA',
    torra: 'média-escura',
    notas: ['nibs de cacau', 'nozes', 'açúcar mascavo'],
    destaque: 'Encorpado, intenso e acolhedor.',
    descricao:
      'Para quem gosta de café forte sem amargor: cacau, nozes e uma doçura escura de mascavo.',
    cor: '#4A2C1E',
    texto: 'claro',
    ingredientes: ['ing-04-cacau', 'ing-04-noz'],
    preparo: 'Espresso, moka e prensa francesa',
  },
  {
    num: '05',
    nome: 'Montanhas Capixabas',
    origem: 'Espírito Santo',
    palavra: 'CAPIXABA',
    torra: 'clara',
    notas: ['casca de laranja', 'flor de café', 'folha de café'],
    destaque: 'Cítrico, fresco e elegante.',
    descricao:
      'Leve e brilhante, com acidez de laranja e um perfume de flor de café.',
    cor: '#5E7A4A',
    texto: 'claro',
    ingredientes: ['ing-05-laranja', 'ing-05-folha'],
    preparo: 'Coado (V60) e café gelado',
  },
  {
    num: '06',
    nome: 'Edição Nordeste',
    origem: 'Blend da casa',
    palavra: 'NORDESTE',
    torra: 'média-escura',
    notas: ['rapadura', 'canela', 'caju'],
    destaque: 'Doce de rapadura, quente de canela.',
    descricao:
      'Um blend com sotaque: doçura de rapadura, um toque de canela e o frescor do caju.',
    cor: '#C2502E',
    texto: 'claro',
    ingredientes: ['ing-06-rapadura', 'ing-06-canela'],
    preparo: 'Moka, coado e espresso',
  },
]

/** Nome do arquivo de grão de acordo com a torra */
export const torraParaGrao = (t: Torra) =>
  t === 'clara' ? 'clara' : t === 'média' ? 'media' : 'escura'
