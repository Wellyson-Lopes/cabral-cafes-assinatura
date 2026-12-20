/**
 * Converte as imagens brutas do Gemini para o site.
 *
 *   npm run otimizar                 (lê ../brutos e grava em public/assets)
 *   npm run otimizar -- <entrada> <saida>
 *
 * Para cada imagem gera AVIF + WebP em tamanhos responsivos (ex.: 01-cena-800.webp)
 * e uma versão simples (01-cena.webp). Vídeos .mp4/.webm são copiados como estão.
 * Não faz recorte de fundo (isso é feito à parte).
 * Arquivos de saída que já existem e são mais novos que o bruto são pulados.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const entrada = path.resolve(process.argv[2] ?? path.join(aqui, '../../brutos'))
const saida = path.resolve(process.argv[3] ?? path.join(aqui, '../public/assets'))

// larguras por tipo de imagem
const LARGURAS = [
  [/^\d\d-cena$/, [600, 1000, 1500]],
  [/^\d\d-pacote$/, [480, 800, 1200]],
  [/^\d\d-fundo$/, [960, 1920]],
  [/^amb-/, [800, 1400, 2000]],
  [/^prod-kit$/, [800, 1400]],
  [/^prod-/, [400, 800]],
  [/^(ing-|grao-|cereja)/, [240, 480]],
  [/^logo$/, [256, 512]],
  [/.*/, [800, 1600]],
]

const larguras = (nome) => LARGURAS.find(([re]) => re.test(nome))[1]
const IMAGEM = /\.(png|jpe?g|webp|avif|tiff?)$/i
const VIDEO = /\.(mp4|webm)$/i

if (!fs.existsSync(entrada)) {
  console.error(`Pasta de entrada não encontrada: ${entrada}`)
  process.exit(1)
}
fs.mkdirSync(saida, { recursive: true })

const novoQue = (destino, origem) => fs.existsSync(destino) && fs.statSync(destino).mtimeMs >= fs.statSync(origem).mtimeMs

let feitos = 0
for (const arq of fs.readdirSync(entrada)) {
  const origem = path.join(entrada, arq)
  if (!fs.statSync(origem).isFile()) continue
  const nome = path.parse(arq).name.toLowerCase().replace(/\s+/g, '-')

  if (VIDEO.test(arq)) {
    const destino = path.join(saida, `${nome}${path.extname(arq).toLowerCase()}`)
    if (!novoQue(destino, origem)) {
      fs.copyFileSync(origem, destino)
      console.log(`vídeo  ${arq} -> ${path.basename(destino)}`)
      feitos++
    }
    continue
  }
  if (!IMAGEM.test(arq)) continue
  if (nome === 'logo' && arq.toLowerCase().endsWith('.svg')) continue

  const simples = path.join(saida, `${nome}.webp`)
  if (novoQue(simples, origem)) continue

  const meta = await sharp(origem).metadata()
  const ws = larguras(nome).filter((w) => w < (meta.width ?? 99999))
  if (!ws.length) ws.push(meta.width)
  for (const w of ws) {
    const base = sharp(origem).resize({ width: w, withoutEnlargement: true })
    await base.clone().avif({ quality: 52, effort: 5 }).toFile(path.join(saida, `${nome}-${w}.avif`))
    await base.clone().webp({ quality: 80, alphaQuality: 90, effort: 5 }).toFile(path.join(saida, `${nome}-${w}.webp`))
  }
  const maior = Math.max(...ws)
  await sharp(origem).resize({ width: maior, withoutEnlargement: true }).webp({ quality: 82, alphaQuality: 90 }).toFile(simples)
  console.log(`imagem ${arq} -> ${nome} (${ws.join(', ')} px)`)
  feitos++
}

// logo em SVG é copiada direto
for (const arq of fs.readdirSync(entrada)) {
  if (/^logo\.svg$/i.test(arq)) {
    fs.copyFileSync(path.join(entrada, arq), path.join(saida, 'logo.svg'))
    console.log('logo   logo.svg copiada')
  }
}

console.log(feitos ? `\nPronto: ${feitos} arquivo(s) em ${saida}` : '\nNada novo para converter.')
