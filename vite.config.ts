import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = path.dirname(fileURLToPath(import.meta.url))
const pastaAssets = path.resolve(raiz, 'public/assets')

/**
 * Lista os arquivos que existem em public/assets e entrega ao site como
 * `virtual:assets-presentes`. Assim o site sabe quais imagens já chegaram
 * sem pedir arquivos que não existem (zero erro 404 no console).
 * No modo de desenvolvimento, soltar ou apagar um arquivo recarrega a página.
 */
function assetsPresentes(): Plugin {
  const id = 'virtual:assets-presentes'
  const idResolvido = '\0' + id
  const listar = () =>
    fs.existsSync(pastaAssets)
      ? fs.readdirSync(pastaAssets).filter((f) => !f.startsWith('.') && !f.endsWith('.md'))
      : []
  return {
    name: 'assets-presentes',
    resolveId(i) {
      if (i === id) return idResolvido
    },
    load(i) {
      if (i === idResolvido) return `export default ${JSON.stringify(listar())}`
    },
    configureServer(server) {
      server.watcher.add(pastaAssets)
      const aoMudar = (arquivo: string) => {
        if (!path.resolve(arquivo).startsWith(pastaAssets)) return
        const mod = server.moduleGraph.getModuleById(idResolvido)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', aoMudar)
      server.watcher.on('unlink', aoMudar)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), assetsPresentes()],
  server: { port: 5180, strictPort: true },
  build: { target: 'es2020', assetsInlineLimit: 0 },
})
