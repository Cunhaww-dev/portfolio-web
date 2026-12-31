import { useEffect } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { SITE } from '../data/seo'

function setMeta(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value)
}

/**
 * Atualiza o título, a descrição, o link canônico e o Open Graph da página.
 * Os textos em português também vão para o HTML no build (vite.config.ts).
 * Aqui eles mudam ao trocar de página ou de idioma.
 */
export function useDocumentMeta(
  title: string,
  description: string,
  options: { noindex?: boolean } = {},
) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const { noindex = false } = options

  useEffect(() => {
    const url = `${SITE}${pathname === '/' ? '/' : pathname}`
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (noindex) {
      if (!robots) {
        robots = document.createElement('meta')
        robots.name = 'robots'
        document.head.append(robots)
      }
      robots.content = 'noindex'
    } else {
      robots?.remove()
    }
  }, [title, description, pathname, noindex])
}
