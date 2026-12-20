/**
 * Gera a imagem de prévia do link (public/og-cabral.png, 1200x630) provisória.
 * Rode de novo quando quiser: node scripts/gerar-og.mjs
 * Quando houver a foto 01-cena aprovada, vale trocar por uma composição com ela.
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#1D120B"/>
  <g font-family="Georgia, serif" font-weight="700" fill="#2A1A11" font-size="230" letter-spacing="-6">
    <text x="600" y="400" text-anchor="middle">CABRAL</text>
  </g>
  <circle cx="600" cy="250" r="118" fill="#EFE4D0"/>
  <circle cx="600" cy="250" r="106" fill="none" stroke="#8A5A35" stroke-width="3"/>
  <text x="600" y="282" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="120" fill="#3A2418">C</text>
  <text x="600" y="318" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="24" letter-spacing="5" fill="#3A2418">CABRAL</text>
  <text x="600" y="455" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="58" fill="#EFE4D0">Cabral Cafés</text>
  <text x="600" y="510" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="32" fill="#C08A5B">Assinatura de cafés especiais brasileiros</text>
  <g fill="#D9A441"><rect x="330" y="560" width="90" height="10"/></g><g fill="#B7773A"><rect x="420" y="560" width="90" height="10"/></g>
  <g fill="#7A2230"><rect x="510" y="560" width="90" height="10"/></g><g fill="#4A2C1E"><rect x="600" y="560" width="90" height="10"/></g>
  <g fill="#5E7A4A"><rect x="690" y="560" width="90" height="10"/></g><g fill="#C2502E"><rect x="780" y="560" width="90" height="10"/></g>
</svg>`
await sharp(Buffer.from(svg)).png().toFile(path.join(aqui, '../public/og-cabral.png'))
console.log('og-cabral.png gerada')
