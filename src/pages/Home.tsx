import { Seo } from '@/components/Seo'
import { PageTransition } from '@/components/motion/PageTransition'
import { Intro } from '@/sections/home/Intro'
import { Work } from '@/sections/home/Work'
import { About } from '@/sections/About'
import { Services } from '@/sections/Services'
import { Experience } from '@/sections/Experience'
import { Contact } from '@/sections/Contact'
import { profile } from '@/content/profile'

/** Home: fixed intro on the left, sections scroll on the right (stacked on small screens). */
export default function Home() {
  return (
    <PageTransition focusHeading={false}>
      <Seo />
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:flex lg:justify-between lg:gap-12 lg:px-12">
        <Intro />
        <div className="relative z-10 lg:w-[50%] lg:pt-20 lg:pb-40">
          <About />
          <Work />
          <Services />
          <Experience />
          <Contact />
          <footer className="text-muted border-line border-t py-8 text-sm lg:pb-0">
            © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Tailwind
            CSS.
          </footer>
        </div>
      </div>
    </PageTransition>
  )
}
