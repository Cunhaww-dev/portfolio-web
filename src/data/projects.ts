export type SiteKind = 'Cliente' | 'Proposta' | 'Produto próprio' | 'Conceito'

export type Site = {
  slug: string
  name: string
  kind: SiteKind
  summary: string
  story: string
  did: string[]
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
  }
}

function shots(slug: string) {
  return {
    desktop: `/images/sites/${slug}-desktop.webp`,
    desktopSmall: `/images/sites/${slug}-desktop-800.webp`,
    mobile: `/images/sites/${slug}-mobile.webp`,
    mobileFull: `/images/sites/${slug}-mobile-full.webp`,
  }
}

export const sites: Site[] = [
  {
    slug: 'lins',
    name: 'Lins Services',
    kind: 'Cliente',
    summary:
      'Site institucional de uma empresa de vigilância patrimonial para obras, em São Paulo.',
    story:
      'Foi o meu primeiro freela pago, em abril de 2025. Em 2026 eu refiz o visual inteiro e continuo cuidando do site.',
    did: [
      'Páginas de serviços, clientes e trabalhe conosco',
      'Formulário de orçamento e envio de currículo',
      'Política de privacidade de acordo com a LGPD',
      'Domínio, DNS, Cloudflare, hospedagem e SEO',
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
    kind: 'Proposta',
    summary:
      'Landing page para uma casa de rações no Macedo, em Guarulhos. O cliente faz o pedido direto pelo WhatsApp.',
    story:
      'Eu criei o site antes de qualquer contrato, para apresentar pessoalmente ao dono da loja. A identidade usa as cores da fachada.',
    did: [
      'Visual próprio, com cartazes de oferta presos com fita crepe',
      'Pedido pelo WhatsApp em todos os pontos da página',
      'Endereço com mapa e links para as redes da loja',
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
    kind: 'Produto próprio',
    summary:
      'Landing page de pré-lançamento do VetInfo, com lista de espera para veterinários.',
    story:
      'Está no ar em vetinfo.com.br. Em dezembro de 2026 ela já aparecia em primeiro no Google para "vetinfo".',
    did: [
      'Lista de espera com e-mail de confirmação',
      'SEO completo: sitemap, Open Graph e dados estruturados',
      'Deploy automático no Cloudflare Workers a cada push',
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
  name: string
  context: string
  body: string
  stack: string[]
  href?: string
  hrefLabel?: string
  note?: string
}

export const otherProjects: OtherProject[] = [
  {
    name: 'Fechamento dos Correios',
    context: 'Onlog Express',
    body: 'Aplicação desktop que audita as faturas dos Correios pela API deles. Eu construí as telas, as tabelas e o banco. Ela concilia 4,6 milhões de postagens, com o total batendo no centavo.',
    stack: ['C#', 'WPF', 'Dapper', 'MariaDB'],
    note: 'Código privado da empresa',
  },
  {
    name: 'Encurtador de links',
    context: 'Estudo de back-end',
    body: 'API que encurta links e conta cliques. O contador fica no Redis e sincroniza com o banco. Tem rate limit, health check, Swagger e testes.',
    stack: ['NestJS', 'PostgreSQL', 'Redis', 'Vitest'],
    href: 'https://github.com/Cunhaww-dev/url-shortener-backend',
    hrefLabel: 'Ver o código',
  },
  {
    name: 'tcp-node-lab',
    context: 'Estudo de rede e AWS',
    body: 'Um servidor TCP inseguro de propósito. Eu roubei o token de login da minha própria aplicação com tcpdump e depois corrigi com Security Group, TLS e ECS Fargate atrás de um ALB.',
    stack: ['Node.js', 'Docker', 'EC2', 'ECS Fargate'],
    href: 'https://github.com/Cunhaww-dev/tcp-node-lab',
    hrefLabel: 'Ver o código',
  },
]
