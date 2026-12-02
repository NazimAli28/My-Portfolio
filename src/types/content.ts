/** Content model. All copy lives in src/content/*.ts. */

export interface Link {
  label: string
  href: string
}

export interface Profile {
  name: string
  shortName: string
  role: string
  headline: string
  /** One or two sentences under the hero headline */
  pitch: string
  intro: string
  location: string
  timeZone: string
  email: string
  phone: string
  phoneHref: string
  availability: string
  resume: string
  /** Portrait shown beside the name (optional) */
  photo?: string
  socials: { github: string; linkedin: string }
}

export interface Stat {
  value: number
  suffix?: string
  label: string
}

export interface Experience {
  company: string
  role: string
  start: string
  end: string | null
  location: string
  summary: string
  highlights: string[]
}

export interface Education {
  school: string
  degree: string
  start: string
  end: string
  location: string
}

export interface Course {
  title: string
  provider: string
  date: string
  items: string[]
  url?: string
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface Image {
  src: string
  thumb: string
  alt: string
  w: number
  h: number
  caption?: string
}

export interface Feature {
  title: string
  body: string
}

export interface Decision {
  title: string
  problem: string
  choice: string
  tradeoff: string
}

export interface ArchNode {
  id: string
  label: string
  detail?: string
}

export interface Architecture {
  summary: string
  /** Rendered left-to-right as connected layers, e.g. Browser → API → DB */
  layers: { name: string; nodes: ArchNode[] }[]
}

export interface ProjectVersion {
  label: 'v1' | 'v2'
  title: string
  summary: string
  stack: string[]
  points: string[]
}

export interface Project {
  slug: 'resume-matcher' | 'fashion' | 'saleshub' | 'teamhub' | 'opsbot'
  title: string
  tagline: string
  /** One-line outcome shown on cards */
  outcome: string
  year: string
  role: string
  type: string
  stack: string[]
  /** All repos are private: live demos only */
  links: { live?: string; liveLabel?: string; liveNote?: string }
  /** Shown large in Selected work */
  featured: boolean
  cover: Image
  stats: Stat[]
  problem: string[]
  goals: string[]
  solution: string[]
  features: Feature[]
  gallery: Image[]
  architecture: Architecture
  decisions: Decision[]
  results: string[]
  lessons: string[]
  versions?: ProjectVersion[]
}

export interface WPSite {
  slug: string
  name: string
  url?: string
  thumb?: string
  fullShot?: string
  industry: string
  summary: string
  features: string[]
  stack: string[]
  year: string
  placeholder: boolean
}

/** Smaller project shown as a card with a live demo link (no case-study page) */
export interface SideProject {
  slug: string
  title: string
  type: string
  summary: string
  points: string[]
  stack: string[]
  year: string
  live: string
  note?: string
  cover: Image
}
