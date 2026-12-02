import type { SkillGroup } from '@/types/content'

export const skills: SkillGroup[] = [
  { name: 'Languages', items: ['TypeScript', 'JavaScript', 'PHP', 'Python', 'SQL', 'HTML', 'CSS'] },
  {
    name: 'Backend and APIs',
    items: ['Next.js', 'React', 'Laravel', 'REST APIs', 'discord.py'],
  },
  { name: 'Databases', items: ['MySQL', 'MariaDB', 'SQLite', 'Relational modelling'] },
  {
    name: 'Machine learning',
    items: ['Regression', 'Classification', 'Neural networks'],
  },
  {
    name: 'Practices',
    items: ['Role-based access', 'Secure coding', 'Code review', 'Git and GitHub', 'SDLC'],
  },
  { name: 'CMS', items: ['WordPress', 'WooCommerce'] },
  { name: 'Learning now', items: ['Node.js', 'Express', 'Deep learning'] },
]
