export const profile = {
  name: 'Lucas Fabri',
  role: 'Desenvolvedor full stack',
  city: 'São Paulo',
  email: 'dev.cunhaww@gmail.com',
  whatsapp: '5511960549510',
  github: 'https://github.com/Cunhaww-dev',
  linkedin: 'https://www.linkedin.com/in/lucas-cunha-fabri/',
  repo: 'https://github.com/Cunhaww-dev/portfolio-web',
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`
}

export const stack = [
  {
    label: 'Uso todo dia',
    items: [
      'Node.js',
      'Express',
      'TypeScript',
      'React',
      'Next.js',
      'PostgreSQL',
      'Docker',
    ],
  },
  {
    label: 'Já usei em empresa',
    items: [
      'PHP',
      'C#',
      'Angular',
      'React Native',
      'MySQL',
      'MariaDB',
      'SQL Server',
    ],
  },
  {
    label: 'Estudando agora',
    items: ['AWS (Cloud Practitioner)', 'Python', 'IA com LLMs e RAG'],
  },
] as const

/** Os dados batem com o currículo de 23/12/2026 */
export const education = [
  {
    title: 'Bacharelado em Ciência da Computação',
    where: 'Universidade São Judas Tadeu',
    when: '2024 a 2029',
    status: 'Em andamento',
  },
  {
    title: 'Desenvolvedor Full Stack',
    where: 'Impacta Tecnologia',
    when: 'fev a out de 2024',
    status: '',
  },
] as const

export const courses = [
  { name: 'Ignite', where: 'Rocketseat', note: 'Concluído' },
  { name: 'Full Stack', where: 'Rocketseat', note: '' },
  { name: 'Cloud Practitioner', where: 'AWS Skill Builder', note: 'Estudando' },
] as const

export const languages = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'B2, EF SET 57/100' },
  { name: 'Italiano', level: 'Básico' },
] as const
