import { profile } from '@/content/profile'
import { scrollToTarget } from '@/lib/lenis'

export function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="container-page text-muted flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.location}.
        </p>
        <button type="button" onClick={() => scrollToTarget(0)} className="link text-sm">
          Back to top
        </button>
      </div>
    </footer>
  )
}
