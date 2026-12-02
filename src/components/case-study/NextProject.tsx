import { Link } from 'react-router'
import { Button } from '@/components/ui/Button'
import { getNextProject } from '@/content/projects'
import type { Project } from '@/types/content'

export function NextProject({ project }: { project: Project }) {
  const next = getNextProject(project.slug)

  return (
    <div className="container-page pb-24">
      <section aria-labelledby="next-project" className="border-line border-t pt-12">
        <h2 id="next-project" className="text-muted font-sans text-sm font-normal tracking-normal">
          Next project
        </h2>
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-6 grid items-center gap-8 md:grid-cols-12"
        >
          <div className="md:col-span-6">
            <p className="font-display group-hover:text-accent text-5xl transition-colors sm:text-7xl">
              {next.title}
            </p>
            <p className="measure text-muted mt-4 text-lg">{next.tagline}</p>
          </div>
          <div className="frame md:col-span-6">
            <img
              src={next.cover.thumb}
              alt=""
              width={next.cover.w}
              height={next.cover.h}
              loading="lazy"
              className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.015]"
            />
          </div>
        </Link>

        <div className="mt-14 flex flex-wrap gap-3">
          <Button to="/#contact">Start a project</Button>
          <Button variant="secondary" to="/#work">
            All projects
          </Button>
        </div>
      </section>
    </div>
  )
}
