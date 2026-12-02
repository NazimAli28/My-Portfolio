import { Link } from 'react-router'
import { Seo } from '@/components/Seo'
import { PageTransition } from '@/components/motion/PageTransition'
import { projects } from '@/content/projects'

export default function NotFound() {
  return (
    <PageTransition>
      <Seo title="Page not found" />
      <section className="container-page flex min-h-dvh flex-col justify-center pt-28 pb-20">
        <p className="text-muted">Error 404</p>
        <h1 tabIndex={-1} className="mt-4 text-5xl outline-none sm:text-6xl">
          This page doesn't exist.
        </h1>
        <p className="measure text-muted mt-4 text-lg">
          The link may be old or mistyped. Head back home, or open one of the case studies.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="bg-accent-fill rounded-full px-5 py-2.5 font-semibold text-white">
            Go to the home page
          </Link>
          {projects.map((p) => (
            <Link
              key={p.slug}
              to={`/projects/${p.slug}`}
              className="border-line hover:border-text rounded-full border px-5 py-2.5 font-medium transition-colors"
            >
              {p.title}
            </Link>
          ))}
        </div>
      </section>
    </PageTransition>
  )
}
