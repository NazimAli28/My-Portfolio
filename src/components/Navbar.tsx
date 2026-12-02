import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'motion/react'
import clsx from 'clsx'
import { Search } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { SectionLink } from '@/components/ui/SectionLink'
import { sections } from '@/content/nav'
import { profile } from '@/content/profile'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { lockScroll } from '@/lib/lenis'
import { pushLayer } from '@/lib/layers'
import { openPalette } from '@/lib/events'

export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useScrollSpy(
    sections.map((s) => s.id),
    isHome,
  )
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8))

  // Mobile sheet is modal: lock scroll, Escape closes, page behind is inert, focus moves in
  useEffect(() => {
    if (!open) return
    const unlock = lockScroll()
    const popLayer = pushLayer(() => setOpen(false))
    const behind = [document.getElementById('main'), document.querySelector('footer')]
    behind.forEach((el) => el?.setAttribute('inert', ''))
    requestAnimationFrame(() => document.querySelector<HTMLElement>('#mobile-menu a')?.focus())
    return () => {
      behind.forEach((el) => el?.removeAttribute('inert'))
      popLayer()
      unlock()
    }
  }, [open])

  // Close the sheet when the route changes (state-from-props pattern, no effect)
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  return (
    <>
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          isHome && 'lg:hidden',
          scrolled || open
            ? 'border-line bg-bg/90 backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <Link to="/" aria-label={`${profile.shortName}, home`} className="rounded-sm">
            <Logo />
          </Link>

          <nav aria-label="Sections" className="hidden items-center gap-7 md:flex">
            {sections.map((s) => (
              <SectionLink
                key={s.id}
                to={s.id}
                aria-current={active === s.id ? 'true' : undefined}
                className={clsx(
                  'text-[0.9375rem] transition-colors',
                  active === s.id ? 'text-text' : 'text-muted hover:text-text',
                )}
              >
                {s.label}
              </SectionLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openPalette}
              className="text-muted hover:text-text hidden size-9 items-center justify-center rounded-full transition-colors sm:flex"
              aria-label="Open command menu (Ctrl K)"
              title="Search (Ctrl K)"
            >
              <Search className="size-[18px]" aria-hidden="true" />
            </button>
            <ThemeToggle />
            <SectionLink
              to="contact"
              className="bg-accent-fill ml-2 hidden rounded-full px-4 py-2 text-sm font-semibold text-white transition-shadow hover:shadow-[var(--glow)] md:inline-block"
            >
              Start a project
            </SectionLink>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="text-text ml-1 rounded-full px-3 py-1.5 text-sm font-medium md:hidden"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="bg-bg fixed inset-0 z-40 flex flex-col justify-end px-6 pt-24 pb-10 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {sections.map((s) => (
                <SectionLink
                  key={s.id}
                  to={s.id}
                  onNavigate={() => setOpen(false)}
                  className="font-display text-text hover:text-accent text-5xl"
                >
                  {s.label}
                </SectionLink>
              ))}
            </nav>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="bg-accent-fill rounded-full px-5 py-2.5 font-semibold text-white"
              >
                Email me
              </a>
              <a
                href={profile.resume}
                download
                className="border-line rounded-full border px-5 py-2.5 font-medium"
              >
                Download resume
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
