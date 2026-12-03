import type { SideProject } from '@/types/content'
import { withBase } from '@/content/projects'
import { isShown } from '@/lib/site-settings'

/** Smaller builds shown as cards with a live demo. Repos are private. */
export const allSideProjects: SideProject[] = [
  {
    slug: 'marketing',
    title: 'Marketing Co-Pilot',
    type: 'Social media planner for small businesses',
    summary:
      'Plan, design, approve and post social content for several clients from one place. Clients approve posts from a WhatsApp link without logging in.',
    points: [
      'Today view lists what to post, with the image, caption and one-tap copy',
      'Calendar with drag-to-reschedule and client filters',
      'Post editor with layouts, brand colours and a live preview',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    year: '2026',
    live: 'https://nazimsfix-marketing.vercel.app/',
    note: 'Clickable demo with sample data. Nothing is posted.',
    cover: withBase({
      src: '/projects/marketing/today.webp',
      thumb: '/projects/marketing/today-thumb.webp',
      alt: 'Today screen listing overdue and scheduled posts with Save image, Copy caption and Mark as posted actions',
      w: 1440,
      h: 900,
    }),
  },
  {
    slug: 'mdcat',
    title: 'MDCAT prep platform',
    type: 'Concept for a medical entry test academy',
    summary:
      'A student portal and admin CMS pitched to an MDCAT academy: topic-wise practice, timed mock tests, a mistake notebook and a merit calculator for Sindh and Punjab colleges.',
    points: [
      'Practice sets with instant feedback and explanations',
      'Merit calculator compared with past closing merit',
      'Admin edits to questions and site content show up live',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    year: '2026',
    live: 'https://parhaayi-mdcat-demo.vercel.app/',
    note: 'Pitch demo with sample questions. The login page lists demo accounts.',
    cover: withBase({
      src: '/projects/mdcat/merit.webp',
      thumb: '/projects/mdcat/merit-thumb.webp',
      alt: 'Merit calculator with MDCAT, FSc and Matric fields beside a table of past closing merit for Sindh medical colleges',
      w: 1440,
      h: 770,
    }),
  },
]

export const sideProjects = allSideProjects.filter((s) => isShown(s.slug))
