import type { Text } from '../i18n/locale'

export type SiteKind = 'client' | 'pitch' | 'product' | 'concept'

export const kindLabel: Record<SiteKind, Text> = {
  client: { pt: 'Cliente', en: 'Client' },
  pitch: { pt: 'Proposta', en: 'Pitch' },
  product: { pt: 'Produto próprio', en: 'My own product' },
  concept: { pt: 'Conceito', en: 'Concept' },
}

export type Site = {
  slug: string
  name: string
  kind: SiteKind
  summary: Text
  story: Text
  did: Text[]
  stack: string[]
  url: string
  urlLabel: string
  repo?: string
  /** Prints em /images/sites/<slug>-*.webp */
  shots: {
    desktop: string
    desktopSmall: string
    mobile: string
    mobileFull: string
    mobileFullHeight: number
  }
}

function shots(slug: string, mobileFullHeight = 5538) {
  return {
    desktop: `/images/sites/${slug}-desktop.webp`,
    desktopSmall: `/images/sites/${slug}-desktop-800.webp`,
    mobile: `/images/sites/${slug}-mobile.webp`,
    mobileFull: `/images/sites/${slug}-mobile-full.webp`,
    mobileFullHeight,
  }
}

export const sites: Site[] = [
  {
    slug: 'lins',
    name: 'Lins Services',
    kind: 'client',
    summary: {
      pt: 'Site institucional de uma empresa de vigilância patrimonial para obras, em São Paulo.',
      en: 'Company website for a security business that guards construction sites in São Paulo.',
    },
    story: {
      pt: 'Foi o meu primeiro freela pago, em abril de 2025. Em 2026 eu refiz o visual inteiro e continuo cuidando do site.',
      en: 'It was my first paid freelance job, in April 2025. In 2026 I redesigned the whole site, and I still take care of it.',
    },
    did: [
      {
        pt: 'Páginas de serviços, clientes e trabalhe conosco',
        en: 'Pages for services, clients and job applications',
      },
      {
        pt: 'Formulário de orçamento e envio de currículo',
        en: 'Quote form and resume upload',
      },
      {
        pt: 'Política de privacidade de acordo com a LGPD',
        en: 'Privacy policy that follows the LGPD (Brazilian data law)',
      },
      {
        pt: 'Domínio, DNS, Cloudflare, hospedagem e SEO',
        en: 'Domain, DNS, Cloudflare, hosting and SEO',
      },
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind', 'shadcn/ui'],
    url: 'https://linsservices.com.br',
    urlLabel: 'linsservices.com.br',
    repo: 'https://github.com/Cunhaww-dev/lins-service-site',
    shots: shots('lins'),
  },
  {
    slug: 'cantinho',
    name: 'Cantinho do Pet',
    kind: 'pitch',
    summary: {
      pt: 'Landing page para uma casa de rações no Macedo, em Guarulhos. O cliente faz o pedido direto pelo WhatsApp.',
      en: 'Landing page for a pet food store in Macedo, Guarulhos. Customers order straight from WhatsApp.',
    },
    story: {
      pt: 'Eu criei o site antes de qualquer contrato, para apresentar pessoalmente ao dono da loja. A identidade usa as cores da fachada.',
      en: 'I made the site before any contract, to show it to the store owner in person. The look uses the colors of the storefront.',
    },
    did: [
      {
        pt: 'Visual próprio, com cartazes de oferta presos com fita crepe',
        en: 'Its own look, with sale posters held by masking tape',
      },
      {
        pt: 'Pedido pelo WhatsApp em todos os pontos da página',
        en: 'WhatsApp ordering from every part of the page',
      },
      {
        pt: 'Endereço com mapa e links para as redes da loja',
        en: 'Address with a map and links to the store social media',
      },
    ],
    stack: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
    url: 'https://cantinhopetlp.vercel.app',
    urlLabel: 'cantinhopetlp.vercel.app',
    repo: 'https://github.com/Cunhaww-dev/cantinho_pet_lp',
    shots: shots('cantinho'),
  },
  {
    slug: 'vetinfo-lp',
    name: 'VetInfo',
    kind: 'product',
    summary: {
      pt: 'Landing page de pré-lançamento do VetInfo, com lista de espera para veterinários.',
      en: 'Pre-launch landing page for VetInfo, with a waitlist for vets.',
    },
    story: {
      pt: 'Está no ar em vetinfo.com.br. Em dezembro de 2026 ela já aparecia em primeiro no Google para "vetinfo".',
      en: 'It is live at vetinfo.com.br. In December 2026 it was already the first Google result for "vetinfo".',
    },
    did: [
      {
        pt: 'Lista de espera com e-mail de confirmação',
        en: 'Waitlist with a confirmation email',
      },
      {
        pt: 'SEO completo: sitemap, Open Graph e dados estruturados',
        en: 'Full SEO: sitemap, Open Graph and structured data',
      },
      {
        pt: 'Deploy automático no Cloudflare Workers a cada push',
        en: 'Automatic deploy to Cloudflare Workers on every push',
      },
    ],
    stack: ['Next.js 16', 'Tailwind', 'Cloudflare Workers', 'Resend'],
    url: 'https://www.vetinfo.com.br',
    urlLabel: 'vetinfo.com.br',
    repo: 'https://github.com/Cunhaww-dev/Vetinfo-LP',
    shots: shots('vetinfo-lp'),
  },
]

/** Negócios fictícios, feitos para mostrar outros estilos de site */
export const concepts: Site[] = []

export type OtherProject = {
  name: Text
  context: Text
  body: Text
  stack: string[]
  href?: string
  note?: Text
}

export const otherProjects: OtherProject[] = [
  {
    name: { pt: 'Fechamento dos Correios', en: 'Correios invoice audit' },
    context: same('Onlog Express'),
    body: {
      pt: 'Aplicação desktop que audita as faturas dos Correios pela API deles. Eu construí as telas, as tabelas e o banco. Ela concilia 4,6 milhões de postagens, com o total batendo no centavo.',
      en: 'A desktop app that audits the invoices of Correios (the Brazilian postal service) through their API. I built the screens, the tables and the database. It reconciles 4.6 million shipments, and the total matches to the cent.',
    },
    stack: ['C#', 'WPF', 'Dapper', 'MariaDB'],
    note: { pt: 'Código privado da empresa', en: 'Private company code' },
  },
  {
    name: { pt: 'Encurtador de links', en: 'Link shortener' },
    context: { pt: 'Estudo de back-end', en: 'Back-end study' },
    body: {
      pt: 'API que encurta links e conta cliques. O contador fica no Redis e sincroniza com o banco. Tem rate limit, health check, Swagger e testes.',
      en: 'An API that shortens links and counts clicks. The counter lives in Redis and syncs with the database. It has rate limiting, a health check, Swagger and tests.',
    },
    stack: ['NestJS', 'PostgreSQL', 'Redis', 'Vitest'],
    href: 'https://github.com/Cunhaww-dev/url-shortener-backend',
  },
  {
    name: same('tcp-node-lab'),
    context: { pt: 'Estudo de rede e AWS', en: 'Networking and AWS study' },
    body: {
      pt: 'Um servidor TCP inseguro de propósito. Eu roubei o token de login da minha própria aplicação com tcpdump e depois corrigi com Security Group, TLS e ECS Fargate atrás de um ALB.',
      en: 'A TCP server that is insecure on purpose. I stole the login token of my own app with tcpdump, then fixed it with a Security Group, TLS and ECS Fargate behind an ALB.',
    },
    stack: ['Node.js', 'Docker', 'EC2', 'ECS Fargate'],
    href: 'https://github.com/Cunhaww-dev/tcp-node-lab',
  },
]

function same(text: string): Text {
  return { pt: text, en: text }
}
