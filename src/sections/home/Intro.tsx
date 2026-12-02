import clsx from 'clsx'
import { Mail, Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionLink } from '@/components/ui/SectionLink'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'
import { sections } from '@/content/nav'
import { profile } from '@/content/profile'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { openPalette } from '@/lib/events'

/** Left column on large screens: who I am, the section menu and contact links. Stays in place. */
export function Intro() {
  const active = useScrollSpy(sections.map((s) => s.id)) ?? 'about'

  return (
    <header className="relative z-10 pt-28 pb-16 lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-20">
      <div>
        <div className="flex items-center gap-5">
          {profile.photo && (
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={112}
              height={112}
              className="ring-line size-24 rounded-2xl object-cover object-[50%_18%] ring-1 sm:size-28"
            />
          )}
          <p className="border-line bg-surface/70 text-muted inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="bg-warm absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none" />
              <span className="bg-warm relative inline-flex size-2 rounded-full" />
            </span>
            {profile.availability}
          </p>
        </div>

        <h1 className="mt-8 text-[clamp(2.75rem,5vw,4.25rem)] leading-[0.95]">{profile.name}</h1>
        <p className="mt-5 text-xl font-medium sm:text-2xl">{profile.headline}</p>
        <p className="text-muted mt-4 max-w-md">{profile.pitch}</p>

        <nav aria-label="Sections" className="mt-14 hidden lg:block">
          <ul className="space-y-1">
            {sections.map((s) => {
              const on = active === s.id
              return (
                <li key={s.id}>
                  <SectionLink
                    to={s.id}
                    aria-current={on ? 'true' : undefined}
                    className="group flex items-center gap-4 py-2"
                  >
                    <span
                      aria-hidden="true"
                      className={clsx(
                        'h-px transition-all duration-300 motion-reduce:transition-none',
                        on
                          ? 'bg-accent w-16'
                          : 'bg-muted/60 group-hover:bg-text w-8 group-hover:w-16',
                      )}
                    />
                    <span
                      className={clsx(
                        'text-sm font-medium transition-colors',
                        on ? 'text-text' : 'text-muted group-hover:text-text',
                      )}
                    >
                      {s.label}
                    </span>
                  </SectionLink>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-10 lg:mt-0">
        <div className="flex flex-wrap gap-3">
          <SectionLink
            to="contact"
            className="bg-accent-fill inline-flex items-center rounded-full px-6 py-3 text-[0.9375rem] font-semibold text-white transition-shadow hover:shadow-[var(--glow)]"
          >
            Start a project
          </SectionLink>
          <Button variant="secondary" href={profile.resume} download>
            Download resume
          </Button>
        </div>
        <ul className="text-muted mt-8 flex items-center gap-1" aria-label="Elsewhere">
          <li>
            <IconLink href={profile.socials.github} label="GitHub">
              <GitHubIcon className="size-5" />
            </IconLink>
          </li>
          <li>
            <IconLink href={profile.socials.linkedin} label="LinkedIn">
              <LinkedInIcon className="size-5" />
            </IconLink>
          </li>
          <li>
            <IconLink href={`mailto:${profile.email}`} label="Email" self>
              <Mail className="size-5" aria-hidden="true" />
            </IconLink>
          </li>
          <li className="hidden lg:block">
            <button
              type="button"
              onClick={openPalette}
              className="hover:text-text inline-flex items-center gap-2 rounded-full p-2.5 transition-colors"
            >
              <Search className="size-5" aria-hidden="true" />
              <span className="sr-only">Search the site</span>
              <kbd className="border-line rounded border px-1.5 text-xs" aria-hidden="true">
                Ctrl K
              </kbd>
            </button>
          </li>
          <li className="hidden lg:block">
            <ThemeToggle />
          </li>
        </ul>
      </div>
    </header>
  )
}

function IconLink({
  href,
  label,
  self,
  children,
}: {
  href: string
  label: string
  self?: boolean
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      {...(self ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
      className="hover:text-text inline-flex rounded-full p-2.5 transition-colors"
    >
      {children}
      <span className="sr-only">
        {label}
        {self ? '' : ' (opens in a new tab)'}
      </span>
    </a>
  )
}
