import type { Text } from '../i18n/locale'

/*
  A trajetória como um git log: o mais recente em cima.
  Cada lane é uma branch. "main" é a carreira, "freela" são os sites
  para clientes e "vetinfo" é o produto próprio.
*/
export type Lane = 'main' | 'freela' | 'vetinfo'

export const lanes: Record<Lane, { index: number; color: string }> = {
  main: { index: 0, color: '#1e2421' },
  freela: { index: 1, color: '#2e4a7d' },
  vetinfo: { index: 2, color: '#2f5d50' },
}

export type Commit = {
  /** Mês no formato AAAA-MM */
  month: string
  lane: Lane
  title: Text
  body?: Text
  /** Primeiro commit da branch: a linha nasce aqui, saindo da main */
  fork?: boolean
  link?: { label: string; href: string }
}

export const commits: Commit[] = [
  {
    month: '2026-12',
    lane: 'vetinfo',
    title: {
      pt: 'Infra do VetInfo pronta',
      en: 'VetInfo infrastructure ready',
    },
    body: {
      pt: 'Configurei uma VPS ARM64 na Oracle Cloud com Docker, Nginx, Cloudflare, firewall e backup diário criptografado, com restauração testada.',
      en: 'I set up an ARM64 VPS on Oracle Cloud with Docker, Nginx, Cloudflare, a firewall and daily encrypted backups, with a tested restore.',
    },
  },
  {
    month: '2026-12',
    lane: 'vetinfo',
    title: {
      pt: 'Landing page no Cloudflare Workers',
      en: 'Landing page on Cloudflare Workers',
    },
    body: {
      pt: 'Deploy a cada push. Em dezembro ela já aparecia em primeiro no Google para "vetinfo".',
      en: 'It deploys on every push. In December it was already the first Google result for "vetinfo".',
    },
    link: { label: 'vetinfo.com.br', href: 'https://www.vetinfo.com.br' },
  },
  {
    month: '2026-11',
    lane: 'vetinfo',
    title: { pt: 'Front-end do VetInfo e CI', en: 'VetInfo front-end and CI' },
    body: {
      pt: 'Comecei o front-end em React, Vite e TanStack Router. Os dois repositórios ganharam CI no GitHub Actions.',
      en: 'I started the front-end with React, Vite and TanStack Router. Both repositories got CI on GitHub Actions.',
    },
  },
  {
    month: '2026-11',
    lane: 'freela',
    title: {
      pt: 'Proposta para o Cantinho do Pet',
      en: 'Pitch for Cantinho do Pet',
    },
    body: {
      pt: 'Landing page que criei para apresentar a uma casa de rações em Guarulhos.',
      en: 'A landing page I made to pitch to a pet food store in Guarulhos.',
    },
  },
  {
    month: '2026-10',
    lane: 'freela',
    title: { pt: 'Redesign da Lins Services', en: 'Lins Services redesign' },
  },
  {
    month: '2026-10',
    lane: 'main',
    title: {
      pt: 'Laboratório de segurança na AWS',
      en: 'Security lab on AWS',
    },
    body: {
      pt: 'Ataquei a minha própria aplicação para entender rede na prática. Depois corrigi com TLS e ECS Fargate atrás de um ALB.',
      en: 'I attacked my own app to learn networking in practice. Then I fixed it with TLS and ECS Fargate behind an ALB.',
    },
    link: {
      label: 'tcp-node-lab',
      href: 'https://github.com/Cunhaww-dev/tcp-node-lab',
    },
  },
  {
    month: '2026-10',
    lane: 'vetinfo',
    title: { pt: 'A IA do VetInfo, em Python', en: 'VetInfo AI, in Python' },
    body: {
      pt: 'Comecei o serviço de IA com arquitetura hexagonal e testes. A regra principal: resposta sem fonte não existe.',
      en: 'I started the AI service with hexagonal architecture and tests. The main rule: there is no answer without a source.',
    },
  },
  {
    month: '2026-08',
    lane: 'vetinfo',
    title: {
      pt: 'Recomecei o back-end do zero',
      en: 'I restarted the back-end from scratch',
    },
    body: {
      pt: 'O projeto virou VetInfo. Troquei o MVC por DDD e Clean Architecture por módulo.',
      en: 'The project became VetInfo. I replaced MVC with DDD and Clean Architecture per module.',
    },
  },
  {
    month: '2026-06',
    lane: 'vetinfo',
    title: { pt: 'Landing page do VetInfo', en: 'VetInfo landing page' },
    body: {
      pt: 'Comecei a landing page, com lista de espera, antes do sistema.',
      en: 'I started the landing page, with a waitlist, before the system.',
    },
  },
  {
    month: '2026-02',
    lane: 'vetinfo',
    fork: true,
    title: {
      pt: 'Primeira versão do VetInfo',
      en: 'First version of VetInfo',
    },
    body: {
      pt: 'Ainda com outro nome, em Express e MySQL. Ela serviu para eu entender o problema.',
      en: 'It still had another name, with Express and MySQL. It helped me understand the problem.',
    },
  },
  {
    month: '2026-01',
    lane: 'main',
    title: {
      pt: 'Dev full stack na Onlog Express',
      en: 'Full stack dev at Onlog Express',
    },
    body: {
      pt: 'Sistemas de logística em produção, com PHP, C#, SQL e Node.js. O Fechamento dos Correios concilia 4,6 milhões de postagens.',
      en: 'Logistics systems in production, with PHP, C#, SQL and Node.js. The Correios invoice audit reconciles 4.6 million shipments.',
    },
  },
  {
    month: '2025-04',
    lane: 'freela',
    fork: true,
    title: { pt: 'Primeiro freela pago', en: 'First paid freelance job' },
    body: {
      pt: 'O site da Lins Services, de ponta a ponta: código, domínio, DNS, hospedagem e SEO.',
      en: 'The Lins Services website, end to end: code, domain, DNS, hosting and SEO.',
    },
    link: { label: 'linsservices.com.br', href: 'https://linsservices.com.br' },
  },
  {
    month: '2024-11',
    lane: 'main',
    title: {
      pt: 'Primeiro emprego como dev, na Dopster.io',
      en: 'First job as a dev, at Dopster.io',
    },
    body: {
      pt: 'Fiz todo o front-end de um sistema fiscal de CT-e em Angular 18, com testes em Jest e código aprovado no SonarQube.',
      en: 'I built the whole front-end of a CT-e tax document system in Angular 18, with Jest tests and code approved by SonarQube.',
    },
  },
  {
    month: '2022-11',
    lane: 'main',
    title: {
      pt: 'Auxiliar de TI na Elétrica Takei',
      en: 'IT assistant at Elétrica Takei',
    },
    body: {
      pt: 'Minhas primeiras automações: busca de cabos no sistema de vendas com AutoHotkey, e consultas no SQL Server.',
      en: 'My first automations: a cable search in the sales system with AutoHotkey, and SQL Server queries.',
    },
  },
]
