/*
  A trajetória como um git log: o mais recente em cima.
  Cada lane é uma branch. "main" é a carreira, "freela" são os sites
  para clientes e "vetinfo" é o produto próprio.
*/
export type Lane = 'main' | 'freela' | 'vetinfo'

export const lanes: Record<Lane, { index: number; color: string }> = {
  main: { index: 0, color: 'var(--color-grafite)' },
  freela: { index: 1, color: 'var(--color-tinta)' },
  vetinfo: { index: 2, color: 'var(--color-musgo)' },
}

export type Commit = {
  date: string
  lane: Lane
  title: string
  body?: string
  /** Primeiro commit da branch: a linha nasce aqui, saindo da main */
  fork?: boolean
  link?: { label: string; href: string }
}

export const commits: Commit[] = [
  {
    date: 'dez 2026',
    lane: 'vetinfo',
    title: 'Infra do VetInfo pronta',
    body: 'Configurei uma VPS ARM64 na Oracle Cloud com Docker, Nginx, Cloudflare, firewall e backup diário criptografado, com restauração testada.',
  },
  {
    date: 'dez 2026',
    lane: 'vetinfo',
    title: 'Landing page no Cloudflare Workers',
    body: 'Deploy a cada push. Em dezembro ela já aparecia em primeiro no Google para "vetinfo".',
    link: { label: 'vetinfo.com.br', href: 'https://www.vetinfo.com.br' },
  },
  {
    date: 'nov 2026',
    lane: 'vetinfo',
    title: 'Front-end do VetInfo e CI',
    body: 'Comecei o front-end em React, Vite e TanStack Router. Os dois repositórios ganharam CI no GitHub Actions.',
  },
  {
    date: 'nov 2026',
    lane: 'freela',
    title: 'Proposta para o Cantinho do Pet',
    body: 'Landing page que criei para apresentar a uma casa de rações em Guarulhos.',
  },
  {
    date: 'out 2026',
    lane: 'freela',
    title: 'Redesign da Lins Services',
  },
  {
    date: 'out 2026',
    lane: 'main',
    title: 'Laboratório de segurança na AWS',
    body: 'Ataquei a minha própria aplicação para entender rede na prática. Depois corrigi com TLS e ECS Fargate atrás de um ALB.',
    link: {
      label: 'tcp-node-lab',
      href: 'https://github.com/Cunhaww-dev/tcp-node-lab',
    },
  },
  {
    date: 'out 2026',
    lane: 'vetinfo',
    title: 'A IA do VetInfo, em Python',
    body: 'Comecei o serviço de IA com arquitetura hexagonal e testes. A regra principal: resposta sem fonte não existe.',
  },
  {
    date: 'ago 2026',
    lane: 'vetinfo',
    title: 'Recomecei o back-end do zero',
    body: 'O projeto virou VetInfo. Troquei o MVC por DDD e Clean Architecture por módulo.',
  },
  {
    date: 'jun 2026',
    lane: 'vetinfo',
    title: 'Landing page do VetInfo',
    body: 'Comecei a landing page, com lista de espera, antes do sistema.',
  },
  {
    date: 'fev 2026',
    lane: 'vetinfo',
    fork: true,
    title: 'Primeira versão do VetInfo',
    body: 'Ainda com outro nome, em Express e MySQL. Ela serviu para eu entender o problema.',
  },
  {
    date: 'jan 2026',
    lane: 'main',
    title: 'Dev full stack na Onlog Express',
    body: 'Sistemas de logística em produção, com PHP, C#, SQL e Node.js. O Fechamento dos Correios concilia 4,6 milhões de postagens.',
  },
  {
    date: 'abr 2025',
    lane: 'freela',
    fork: true,
    title: 'Primeiro freela pago',
    body: 'O site da Lins Services, de ponta a ponta: código, domínio, DNS, hospedagem e SEO.',
    link: { label: 'linsservices.com.br', href: 'https://linsservices.com.br' },
  },
  {
    date: 'nov 2024',
    lane: 'main',
    title: 'Primeiro emprego como dev, na Dopster.io',
    body: 'Fiz todo o front-end de um sistema fiscal de CT-e em Angular 18, com testes em Jest e código aprovado no SonarQube.',
  },
  {
    date: 'nov 2022',
    lane: 'main',
    title: 'Auxiliar de TI na Elétrica Takei',
    body: 'Minhas primeiras automações: busca de cabos no sistema de vendas com AutoHotkey, e consultas no SQL Server.',
  },
]
