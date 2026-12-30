import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Connect, Plugin } from 'vite'

/**
 * Os sites conceito ficam prontos em public/conceitos/<nome>/.
 * Em produção a Vercel já entrega o index.html da pasta. No dev e no
 * preview, este middleware faz o mesmo, para o link /conceitos/<nome>/
 * não cair na rota 404 do portfólio.
 */
function conceptPages(): Plugin {
  const middleware =
    (root: string): Connect.NextHandleFunction =>
    (req, _res, next) => {
      const url = req.url?.split('?')[0] ?? ''
      const match = url.match(/^\/conceitos\/([\w-]+)\/?$/)
      if (match) {
        const file = path.join(root, 'conceitos', match[1], 'index.html')
        if (fs.existsSync(file)) req.url = `/conceitos/${match[1]}/index.html`
      }
      next()
    }

  return {
    name: 'concept-pages',
    configureServer(server) {
      server.middlewares.use(middleware(path.resolve('public')))
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware(path.resolve('dist')))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    conceptPages(),
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    tailwindcss(),
  ],
})
