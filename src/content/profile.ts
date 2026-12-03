import type { Profile, Stat } from '@/types/content'
import { asset } from '@/lib/asset'
import { siteSettings } from '@/lib/site-settings'

export const profile: Profile = {
  name: 'Muhammad Nazim Ali',
  shortName: 'Nazim Ali',
  role: 'Software developer',
  headline: 'Software that businesses run on.',
  pitch:
    'I am Nazim, a developer in Karachi. I build web apps, internal tools and 3D online stores, from the first spec to the live product.',
  intro:
    'Software developer in Karachi. For three years I have built the systems a creative agency runs on, from a sales CRM used by 50 staff to a Discord bot for order look-ups. I also build storefronts and web apps for clients.',
  location: 'Karachi, Pakistan',
  timeZone: 'Asia/Karachi',
  email: 'nazimalionline@gmail.com',
  phone: '+92 347 8399828',
  phoneHref: 'tel:+923478399828',
  availability: 'Available for projects and full-time roles',
  resume:
    asset('/resume/Muhammad-Nazim-Ali-Resume.pdf') +
    (siteSettings.resumeVersion ? `?v=${siteSettings.resumeVersion}` : ''),
  socials: {
    github: 'https://github.com/NazimAli28',
    linkedin: 'https://www.linkedin.com/in/mnazimali',
  },
}

/** Animated counters in About. Sources: resume, SalesHub, project list. */
export const stats: Stat[] = [
  { value: 3, suffix: '+', label: 'years building software for a working business' },
  { value: 50, label: 'staff run their sales day on SalesHub' },
  { value: 7, label: 'products shipped, from CRMs to a 3D store' },
  { value: 20, label: 'WordPress and WooCommerce sites delivered' },
]

/** Statement that lights up word by word in About */
export const statement =
  'I build the systems behind the business: who can change what, what needs approval, what the customer finally sees, and what the log says afterwards.'
