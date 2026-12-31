import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Connect, Plugin } from 'vite'
import { SITE, pages } from './src/data/seo'
import type { PageMeta } from './src/data/seo'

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

const escapeAttr = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

/** Troca o valor de um atributo dentro de uma tag do <head>. Falha alto se não achar. */
function setInHead(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) throw new Error(`seo-pages: não achei ${pattern}`)
  return html.replace(pattern, (_, start: string, end: string) => {
    return `${start}${escapeAttr(value)}${end}`
  })
}

function withMeta(html: string, page: PageMeta) {
  const url = `${SITE}${page.path}`
  const meta = (key: string) =>
    new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`)

  let out = setInHead(html, /(<title>)[^<]*(<\/title>)/, page.title.pt)
  out = setInHead(out, meta('description'), page.description.pt)
  out = setInHead(out, meta('og:title'), page.title.pt)
  out = setInHead(out, meta('og:description'), page.description.pt)
  out = setInHead(out, meta('og:url'), url)
  out = setInHead(out, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url)
  if (page.jsonLd) {
    const script = `<script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>`
    out = out.replace('</head>', `    ${script}\n  </head>`)
  }
  return out
}

/**
 * O app roda no navegador, então o HTML que chega é o mesmo para toda rota.
 * Depois do build, este plugin grava um HTML por página (vetinfo.html,
 * sites.html) com o título, a descrição e o link canônico certos no <head>.
 * A Vercel entrega cada um pela sua rota (vercel.json).
 */
function seoPages(): Plugin {
  return {
    name: 'seo-pages',
    apply: 'build',
    writeBundle(options) {
      const dir = options.dir ?? path.resolve('dist')
      const indexFile = path.join(dir, 'index.html')
      const base = fs.readFileSync(indexFile, 'utf-8')
      for (const page of Object.values(pages) as PageMeta[]) {
        const file =
          page.path === '/'
            ? indexFile
            : path.join(dir, `${page.path.slice(1)}.html`)
        fs.writeFileSync(file, withMeta(base, page))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    conceptPages(),
    seoPages(),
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
