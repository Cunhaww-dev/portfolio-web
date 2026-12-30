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

export const education = [
  {
    title: 'Ciência da Computação',
    where: 'Universidade São Judas',
    when: '2024 a 2029, em andamento',
  },
  {
    title: 'Ignite',
    where: 'Rocketseat',
    when: 'Concluído',
  },
  {
    title: 'Inglês B2',
    where: 'EF SET 57/100',
    when: 'Agosto de 2026',
  },
] as const
