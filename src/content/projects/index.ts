import type { Image, Project } from '@/types/content'
import { asset } from '@/lib/asset'
import { isShown } from '@/lib/site-settings'
import { resumeMatcher } from './resume-matcher'
import { fashion } from './fashion'
import { saleshub } from './saleshub'
import { teamhub } from './teamhub'
import { opsbot } from './opsbot'

export const withBase = (img: Image): Image => ({
  ...img,
  src: asset(img.src),
  thumb: asset(img.thumb),
})

/**
 * Display order, ranked by what a visitor gets from the live link:
 * Resume Matcher (no-account demo, fast) → Fashion (3D storefront, best on desktop) →
 * SalesHub (production tool, static demo) → TeamHub, OpsBot (case study only).
 */
/** Every case study, including ones hidden from the admin page */
export const allProjects: Project[] = [resumeMatcher, fashion, saleshub, teamhub, opsbot].map(
  (p) => ({
    ...p,
    cover: withBase(p.cover),
    gallery: p.gallery.map(withBase),
  }),
)

/** Case studies shown on the site */
export const projects = allProjects.filter((p) => isShown(p.slug))

export const featuredProjects = projects.filter((p) => p.featured)

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}
