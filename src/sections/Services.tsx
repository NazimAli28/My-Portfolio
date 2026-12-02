import { LayoutDashboard, AppWindow, ShoppingBag } from 'lucide-react'
import { services } from '@/content/services'
import { Block } from './home/Block'

const icons = [LayoutDashboard, AppWindow, ShoppingBag]

/** What a business can hire for, each with the projects that prove it. */
export function Services() {
  return (
    <Block id="services" title="What I can build for you">
      <p className="text-muted mb-8">
        From the first conversation about the problem to the live system, and the fixes after it.
      </p>
      <ul className="group/list space-y-2">
        {services.map((s, i) => {
          const Icon = icons[i]
          return (
            <li
              key={s.title}
              className="lg:hover:bg-surface/70 grid grid-cols-[2.75rem_1fr] gap-4 rounded-2xl py-4 transition-[background-color,opacity] duration-300 lg:-mx-5 lg:px-5 lg:group-hover/list:opacity-50 lg:hover:!opacity-100"
            >
              <span className="bg-accent-soft text-accent flex size-11 items-center justify-center rounded-xl">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3
                  className="font-sans text-lg font-semibold tracking-normal"
                  style={{ fontStretch: '100%' }}
                >
                  {s.title}
                </h3>
                <p className="text-muted mt-1">{s.body}</p>
                <p className="mt-2 text-sm">
                  <span className="text-muted">See: </span>
                  {s.proof}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
