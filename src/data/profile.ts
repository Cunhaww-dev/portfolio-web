import type { Text } from '../i18n/locale'

export const profile = {
  name: 'Lucas Fabri',
  email: 'dev.cunhaww@gmail.com',
  whatsapp: '5511960549510',
  github: 'https://github.com/Cunhaww-dev',
  linkedin: 'https://www.linkedin.com/in/lucas-cunha-fabri/',
  repo: 'https://github.com/Cunhaww-dev/portfolio-web',
  resume: {
    pdf: '/curriculo/lucas-fabri-curriculo.pdf',
    preview: '/images/curriculo-preview.webp',
    fileName: 'Lucas-Fabri-Curriculo.pdf',
    updated: { pt: 'dezembro de 2026', en: 'December 2026' },
  },
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`
}

const same = (item: string): Text => ({ pt: item, en: item })

export const stack: { label: Text; items: Text[] }[] = [
  {
    label: { pt: 'Uso todo dia', en: 'I use every day' },
    items: [
      'Node.js',
      'Express',
      'TypeScript',
      'React',
      'Next.js',
      'PostgreSQL',
      'Docker',
    ].map(same),
  },
  {
    label: { pt: 'Já usei em empresa', en: 'I have used at work' },
    items: [
      'PHP',
      'C#',
      'Angular',
      'React Native',
      'MySQL',
      'MariaDB',
      'SQL Server',
    ].map(same),
  },
  {
    label: { pt: 'Estudando agora', en: 'Learning now' },
    items: [
      same('AWS (Cloud Practitioner)'),
      same('Python'),
      { pt: 'IA com LLMs e RAG', en: 'AI with LLMs and RAG' },
    ],
  },
]

/** Os dados batem com o currículo de 23/12/2026 */
export const education: {
  title: Text
  where: string
  when: Text
  status?: { label: Text; done?: boolean }
  detail?: Text
}[] = [
  {
    title: {
      pt: 'Bacharelado em Ciência da Computação',
      en: "Bachelor's degree in Computer Science",
    },
    where: 'Universidade São Judas Tadeu',
    when: { pt: '2024 a 2029', en: '2024 to 2029' },
    status: { label: { pt: 'Em andamento', en: 'In progress' } },
  },
  {
    title: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    where: 'Impacta Tecnologia',
    when: { pt: 'fev a out de 2024', en: 'Feb to Oct 2024' },
    status: { label: { pt: 'Concluído', en: 'Completed' }, done: true },
    detail: {
      pt: 'Curso intensivo de 8 meses, com a base de HTML, CSS, JavaScript, React e Angular.',
      en: 'An 8-month intensive course covering the basics of HTML, CSS, JavaScript, React and Angular.',
    },
  },
]

export const courses: { name: string; where: string; note?: Text }[] = [
  {
    name: 'Ignite',
    where: 'Rocketseat',
    note: { pt: 'Concluído', en: 'Completed' },
  },
  { name: 'Full Stack', where: 'Rocketseat' },
  {
    name: 'Cloud Practitioner',
    where: 'AWS Skill Builder',
    note: { pt: 'Estudando', en: 'Studying' },
  },
]

export const languages: { name: Text; level: Text }[] = [
  {
    name: { pt: 'Português', en: 'Portuguese' },
    level: { pt: 'Nativo', en: 'Native' },
  },
  {
    name: { pt: 'Inglês', en: 'English' },
    level: same('B2, EF SET 57/100'),
  },
  {
    name: { pt: 'Italiano', en: 'Italian' },
    level: { pt: 'Básico', en: 'Basic' },
  },
]
