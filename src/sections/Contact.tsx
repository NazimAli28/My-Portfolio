import { Button } from '@/components/ui/Button'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { profile } from '@/content/profile'
import { useCopy } from '@/hooks/useCopy'
import { Block } from './home/Block'

export function Contact() {
  const { copied, copy } = useCopy()

  return (
    <Block id="contact" title="Contact">
      <p
        className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-none font-bold tracking-[-0.035em]"
        style={{ fontStretch: '112%' }}
      >
        Let's build yours.
      </p>
      <p className="text-muted mt-5">
        Have a project, or a role in mind? Tell me what your team does today and where it gets
        stuck. I usually reply within a day.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="font-display decoration-accent hover:text-accent mt-6 inline-block text-[clamp(1.25rem,2.4vw,1.75rem)] font-bold break-all underline decoration-2 underline-offset-[0.2em] transition-colors"
      >
        {profile.email}
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button href={`mailto:${profile.email}`}>Email me</Button>
        <Button variant="secondary" onClick={() => copy(profile.email)}>
          {copied ? 'Copied' : 'Copy email'}
        </Button>
      </div>
      <span className="sr-only" role="status">
        {copied ? 'Email address copied' : ''}
      </span>
      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
        <li>
          <a href={profile.phoneHref} className="link">
            {profile.phone}
          </a>
        </li>
        <li>
          <ExternalLink href={profile.socials.linkedin}>LinkedIn</ExternalLink>
        </li>
        <li>
          <ExternalLink href={profile.socials.github}>GitHub</ExternalLink>
        </li>
      </ul>
    </Block>
  )
}
