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
      pt: 'Landing page no ar e servidor pronto',
      en: 'Landing page live and server ready',
    },
    body: {
      pt: 'A landing page já aparece em primeiro no Google para "vetinfo". O servidor de produção roda com Docker e backup diário.',
      en: 'The landing page is already the first Google result for "vetinfo". The production server runs on Docker with daily backups.',
    },
    link: { label: 'vetinfo.com.br', href: 'https://www.vetinfo.com.br' },
  },
  {
    month: '2026-11',
    lane: 'freela',
    title: {
      pt: 'Redesign da Lins e proposta do Cantinho do Pet',
      en: 'Lins redesign and a pitch for Cantinho do Pet',
    },
  },
  {
    month: '2026-08',
    lane: 'vetinfo',
    title: {
      pt: 'Recomecei o VetInfo do zero',
      en: 'I restarted VetInfo from scratch',
    },
    body: {
      pt: 'Troquei o MVC por DDD e Clean Architecture. Depois veio o serviço de IA, em Python.',
      en: 'I replaced MVC with DDD and Clean Architecture. Later I added the AI service, in Python.',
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
      pt: 'Sistemas de logística em produção, com PHP, C#, SQL e Node.js.',
      en: 'Logistics systems in production, with PHP, C#, SQL and Node.js.',
    },
  },
  {
    month: '2025-04',
    lane: 'freela',
    fork: true,
    title: { pt: 'Primeiro freela pago', en: 'First paid freelance job' },
    body: {
      pt: 'O site da Lins Services, de ponta a ponta: código, domínio, hospedagem e SEO.',
      en: 'The Lins Services website, end to end: code, domain, hosting and SEO.',
    },
  },
  {
    month: '2024-11',
    lane: 'main',
    title: {
      pt: 'Primeiro emprego como dev, na Dopster.io',
      en: 'First job as a dev, at Dopster.io',
    },
    body: {
      pt: 'Fiz o front-end de um sistema fiscal de CT-e em Angular 18, com testes em Jest.',
      en: 'I built the front-end of a CT-e tax document system in Angular 18, with Jest tests.',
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
      pt: 'Minhas primeiras automações, com AutoHotkey e SQL Server.',
      en: 'My first automations, with AutoHotkey and SQL Server.',
    },
  },
]
