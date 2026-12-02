import type { Project } from '@/types/content'

export const resumeMatcher: Project = {
  slug: 'resume-matcher',
  title: 'AI Resume Job Matcher',
  tagline:
    'Upload a resume, paste a job and see how you fit. Every score is computed in code, and no edit ever invents experience.',
  outcome: 'A live beta with a no-account demo, 9 migrations and 239 automated test cases.',
  year: '2026',
  role: 'Sole developer: product spec, database design, build, deployment',
  type: 'Job-search web app',
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Tailwind 4',
    'Postgres (Supabase)',
    'Prisma 7',
    'LLM API behind a provider interface',
    'Vitest',
  ],
  links: {
    live: 'https://airesumejobmatcher.vercel.app/demo',
    liveLabel: 'Try the demo',
    liveNote: 'No account needed. Sample data.',
  },
  featured: true,
  cover: {
    src: '/projects/resume-matcher/dashboard.webp',
    thumb: '/projects/resume-matcher/dashboard-thumb.webp',
    alt: 'Demo dashboard with a greeting, a momentum score of 86, the next best action and a resume-to-job match form',
    w: 1440,
    h: 900,
  },
  stats: [
    { value: 56, label: 'page routes' },
    { value: 36, label: 'database models' },
    { value: 9, label: 'database migrations' },
    { value: 239, label: 'automated test cases in 30 files' },
  ],
  problem: [
    'Job seekers send the same resume to every job and hear nothing back. Most tools that promise help give a single "ATS score" with no explanation, or rewrite the resume with skills the person never had.',
    'People also lose track of which resume version went to which job, and they rarely get a safe place to practise interviews.',
  ],
  goals: [
    'Show how a resume fits a job, with the factors beside every score.',
    'Suggest resume edits only when they cite the resume or a fact the user confirmed.',
    'Mask personal details before any text reaches a language model.',
    'Keep resumes, jobs, applications and interview practice in one place.',
  ],
  solution: [
    'I built a Next.js app on Postgres. The user adds a profile and resumes, pastes a job, and gets a match with matched and missing requirements. A skill the job wants but the resume lacks becomes a question for the user, never an edit.',
    'The scoring runs in plain code. The language model only handles language: extracting requirements, suggesting edits, writing cover letters and running mock interviews. A guard checks its output against the confirmed facts, and an application board records which resume version went to which job.',
  ],
  features: [
    {
      title: 'Match with visible factors',
      body: 'Each job gets a fit estimate built from its extracted requirements. The factors show beside the score, so the user can see why a job matched or did not.',
    },
    {
      title: 'Evidence-backed resume edits',
      body: 'Edit suggestions must cite the resume or a confirmed fact. A fact guard rejects output that adds claims it cannot trace.',
    },
    {
      title: 'Resume upload and analysis',
      body: 'Upload a PDF and the app extracts its sections, then checks parse health, readability and personal data. Each resume keeps its own versions.',
    },
    {
      title: 'Cover letters',
      body: 'Generate a letter for a job with a chosen length and tone. The same fact guard applies.',
    },
    {
      title: 'Mock interviews with reports',
      body: 'Pick an interview type, difficulty and persona. The app asks questions, scores each answer and ends with a report. It is for practice only.',
    },
    {
      title: 'Application board',
      body: 'Drag applications between stages. Each card links the exact resume version and job source, with interview rounds, contacts and a status history.',
    },
  ],
  gallery: [
    {
      src: '/projects/resume-matcher/landing.webp',
      thumb: '/projects/resume-matcher/landing-thumb.webp',
      alt: 'Landing page of AI Resume Job Matcher with the main headline and a call to try the demo',
      w: 1440,
      h: 900,
      caption: 'Landing page. The demo opens without an account.',
    },
    {
      src: '/projects/resume-matcher/match.webp',
      thumb: '/projects/resume-matcher/match-thumb.webp',
      alt: 'Match screen with step one, choose a saved resume version, and step two, paste the job description',
      w: 1440,
      h: 900,
      caption: 'Match. Pick a resume version, paste the job, and get a fit estimate.',
    },
    {
      src: '/projects/resume-matcher/resume.webp',
      thumb: '/projects/resume-matcher/resume-thumb.webp',
      alt: 'Resume version page with a parse health score of 92 and a readability score of 74, each with its checks',
      w: 1440,
      h: 900,
      caption: 'Resume analysis. Sections, parse health and readability checks.',
    },
    {
      src: '/projects/resume-matcher/interview-report.webp',
      thumb: '/projects/resume-matcher/interview-report-thumb.webp',
      alt: 'Mock interview report with an overall score of 72, strongest and weakest areas, and a rubric breakdown',
      w: 1440,
      h: 900,
      caption:
        'Interview report. A rubric score per dimension, with the strongest and weakest area called out.',
    },
    {
      src: '/projects/resume-matcher/applications.webp',
      thumb: '/projects/resume-matcher/applications-thumb.webp',
      alt: 'Applications board with cards grouped by stage',
      w: 1440,
      h: 900,
      caption: 'Applications board. Cards move between stages and keep the resume version used.',
    },
  ],
  architecture: {
    summary:
      'A Next.js app serves the pages and API routes. The browser never queries the database. Server modules own the rules, scoring and AI calls, and Postgres stores everything.',
    layers: [
      {
        name: 'Browser',
        nodes: [
          { id: 'app', label: 'Next.js App Router', detail: 'Server and client components' },
          { id: 'demo', label: 'Demo mode', detail: 'Sample data held in the client' },
        ],
      },
      {
        name: 'Server modules',
        nodes: [
          { id: 'auth', label: 'Auth and scoping', detail: 'Every user query is scoped by user' },
          { id: 'match', label: 'Match engine', detail: 'Scores computed in code' },
          { id: 'tracker', label: 'Tracker', detail: 'Applications, rounds, analytics' },
        ],
      },
      {
        name: 'Language model',
        nodes: [
          { id: 'provider', label: 'Provider interface', detail: 'Real, mock and dev fakes' },
          { id: 'guard', label: 'Fact guard', detail: 'Checks output against confirmed facts' },
          { id: 'mask', label: 'Sanitizer', detail: 'Masks personal details first' },
        ],
      },
      {
        name: 'Data',
        nodes: [
          { id: 'pg', label: 'Postgres', detail: 'Prisma, 9 migrations' },
          { id: 'tasks', label: 'Task queue and daily job', detail: 'Background tasks, one cron' },
        ],
      },
    ],
  },
  decisions: [
    {
      title: 'Scores computed in code',
      problem:
        'A language model asked for a score gives a different number each run and cannot explain it.',
      choice:
        'The match engine scores requirements with plain code. The model only extracts and writes text. Scores are called estimates.',
      tradeoff:
        'It takes more work than one prompt, and I had to build a skills taxonomy myself. Results stay repeatable and explainable.',
    },
    {
      title: 'Provider interface for the model',
      problem: 'Calling a model API directly makes tests slow, costly and unpredictable.',
      choice:
        'All model calls go through one interface with a real provider, a mock and a dev fake. Output must pass a schema before it is used.',
      tradeoff: 'Every new task needs a schema and a mock. Tests run fast and offline.',
    },
    {
      title: 'Facts must be traceable',
      problem: 'Resume tools often add skills or numbers the person never had.',
      choice:
        'Suggestions cite the resume or a confirmed fact, and a guard checks the output. A missing skill becomes a question.',
      tradeoff:
        'The app suggests less than a tool that writes freely, but it never makes up experience.',
    },
    {
      title: 'Database only through the server',
      problem: 'Resumes hold personal data, so a leaked client key must not expose rows.',
      choice:
        'The browser never queries Postgres. All access goes through server modules that scope every query by user.',
      tradeoff:
        'There is no client-side data fetching shortcut, so each screen needs a server path.',
    },
  ],
  results: [
    'The app is live as a beta, with a no-account demo covering the dashboard, resumes, jobs, match, applications, interviews and settings.',
    'The repo has 56 page routes, 36 database models and 9 migrations.',
    'There are 239 automated test cases in 30 files, including service tests and scoring tests. CI runs lint, type check, tests, build and a dependency audit on every change.',
    'Users can export their data or delete their account from settings.',
  ],
  lessons: [
    'Keep the model for language and use code for decisions. It made the app easier to test and easier to explain.',
    'A provider interface with a mock pays for itself early. Most tests never touch the network.',
    'Privacy rules are cheapest at the start. Masking personal data before every model call was simple to add once and hard to retrofit.',
  ],
}
