/*
  Título e descrição de cada página, para o Google e para as prévias de link.
  Este arquivo é lido em dois lugares:
  - nas rotas, pelo useDocumentMeta, que troca os textos ao mudar de idioma
  - no build (vite.config.ts), que grava um HTML por página com os textos em
    português já no <head>. Assim o Google e o WhatsApp leem o título certo
    sem precisar rodar o JavaScript.
  Ele não importa nada do app porque o vite.config.ts também usa.
*/

type Text = { pt: string; en: string }

export const SITE = 'https://www.lucasfabri.com.br'

export type PageMeta = {
  path: string
  title: Text
  description: Text
  /** Dados estruturados extras, só desta página */
  jsonLd?: Record<string, unknown>
}

export const pages = {
  home: {
    path: '/',
    title: {
      pt: 'Lucas Fabri | Desenvolvedor Full Stack em São Paulo',
      en: 'Lucas Fabri | Full Stack Developer in São Paulo',
    },
    description: {
      pt: 'Desenvolvedor full stack em São Paulo, com React, Node.js e TypeScript. Construo o VetInfo, um prontuário para veterinários, e crio sites para pequenos negócios.',
      en: 'Full stack developer in São Paulo, working with React, Node.js and TypeScript. I build VetInfo, a medical record app for vets, and make websites for small businesses.',
    },
  },
  vetinfo: {
    path: '/vetinfo',
    title: {
      pt: 'VetInfo: prontuário digital para veterinários | Lucas Fabri',
      en: 'VetInfo: a medical record app for vets | Lucas Fabri',
    },
    description: {
      pt: 'Como eu construo o VetInfo, um prontuário digital para veterinários: DDD e Clean Architecture em Node.js, testes, CI, IA em Python e infra própria.',
      en: 'How I build VetInfo, a medical record app for vets: DDD and Clean Architecture in Node.js, tests, CI, AI in Python and my own infrastructure.',
    },
  },
  sites: {
    path: '/sites',
    title: {
      pt: 'Criação de sites para pequenos negócios | Lucas Fabri',
      en: 'Websites for small businesses | Lucas Fabri',
    },
    description: {
      pt: 'Landing pages e sites institucionais para pequenos negócios de São Paulo e região: rápidos, feitos para o celular, com WhatsApp, SEO e domínio próprio.',
      en: 'Landing pages and company websites for small businesses in São Paulo: fast, made for phones, with WhatsApp, SEO and your own domain.',
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Criação de sites para pequenos negócios',
      serviceType: 'Criação de sites',
      url: `${SITE}/sites`,
      provider: { '@id': `${SITE}/#person` },
      areaServed: [
        { '@type': 'City', name: 'São Paulo' },
        { '@type': 'City', name: 'Guarulhos' },
      ],
    },
  },
} satisfies Record<string, PageMeta>
