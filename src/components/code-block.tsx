import { useEffect, useState } from 'react'
import { useT } from '../i18n/locale'
import { ExternalLink } from './external-link'
import { GitHubIcon, LockIcon } from './icons'

type Lang = 'typescript' | 'python'

type Props = {
  code: string
  lang: Lang
  file: string
  /** Sem href, o trecho é de um repositório privado */
  href?: string
}

// Tema próprio, nas cores do portfólio, para o código não parecer colado de outro site
const theme = {
  name: 'portfolio',
  type: 'dark' as const,
  colors: {
    'editor.background': '#1e2421',
    'editor.foreground': '#e6eae5',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#93a19a', fontStyle: 'italic' },
    },
    {
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'keyword.control',
        'keyword.operator.new',
      ],
      settings: { foreground: '#f2d14b' },
    },
    {
      scope: ['string', 'string.quoted', 'string.template'],
      settings: { foreground: '#b9dccb' },
    },
    {
      scope: ['entity.name.function', 'support.function', 'meta.function-call'],
      settings: { foreground: '#9fc2f5' },
    },
    {
      scope: [
        'entity.name.type',
        'entity.name.class',
        'support.class',
        'support.type',
        'entity.other.inherited-class',
      ],
      settings: { foreground: '#f0b98d' },
    },
    {
      scope: ['constant', 'constant.numeric', 'constant.language'],
      settings: { foreground: '#f0b98d' },
    },
    {
      scope: ['variable.parameter', 'variable.other.readwrite'],
      settings: { foreground: '#e6eae5' },
    },
    {
      scope: ['punctuation', 'meta.brace'],
      settings: { foreground: '#b7c1bb' },
    },
  ],
}

let highlighter: Promise<import('shiki/core').HighlighterCore> | null = null

function getHighlighter() {
  highlighter ??= (async () => {
    const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] =
      await Promise.all([
        import('shiki/core'),
        import('shiki/engine/javascript'),
      ])
    return createHighlighterCore({
      themes: [theme],
      langs: [
        import('shiki/langs/typescript.mjs'),
        import('shiki/langs/python.mjs'),
      ],
      engine: createJavaScriptRegexEngine(),
    })
  })().catch((error) => {
    highlighter = null
    throw error
  })
  return highlighter
}

/** Trecho de código real, com o caminho do arquivo e, se o repositório for público, o link para o GitHub */
export function CodeBlock({ code, lang, file, href }: Props) {
  const t = useT()
  const [html, setHtml] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    getHighlighter()
      .then((h) => h.codeToHtml(code.trim(), { lang, theme: 'portfolio' }))
      .then((result) => {
        if (alive) setHtml(result)
      })
      .catch(() => {
        // Sem destaque de sintaxe, o código continua legível
      })
    return () => {
      alive = false
    }
  }, [code, lang])

  return (
    <figure className="code-block overflow-hidden rounded-2xl bg-grafite text-[#e6eae5]">
      <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-small">
        <span className="truncate font-mono text-[0.8125rem] text-[#b7c1bb]">
          {file}
        </span>
        {href ? (
          <ExternalLink
            href={href}
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-papel hover:text-marca"
          >
            <GitHubIcon size={15} />
            {t('Ver no GitHub', 'View on GitHub')}
          </ExternalLink>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[#b7c1bb]">
            <LockIcon size={15} />
            {t('Repositório privado', 'Private repository')}
          </span>
        )}
      </figcaption>
      <div className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-[1.7] md:p-5 md:text-[0.875rem]">
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre>
            <code>{code.trim()}</code>
          </pre>
        )}
      </div>
    </figure>
  )
}
