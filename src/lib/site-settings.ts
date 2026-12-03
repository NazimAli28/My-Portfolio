import raw from '@/content/site-settings.json'

/**
 * Settings edited from the /admin page. Saved as src/content/site-settings.json in the repo,
 * so a change goes live with the next deploy. No database.
 */
export interface SiteSettings {
  /** Slugs of projects hidden from the site */
  hiddenProjects: string[]
  /** Changes when a new resume is uploaded, so browsers fetch the new PDF */
  resumeVersion: string
}

export const siteSettings = raw as SiteSettings
export const SETTINGS_PATH = 'src/content/site-settings.json'
export const RESUME_PATH = 'public/resume/Muhammad-Nazim-Ali-Resume.pdf'

export const isShown = (slug: string) => !siteSettings.hiddenProjects.includes(slug)
