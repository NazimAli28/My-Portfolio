import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import clsx from 'clsx'
import { Check, ExternalLink as ExternalIcon, FileUp, LoaderCircle, LogOut } from 'lucide-react'
import { allProjects } from '@/content/projects'
import { allSideProjects } from '@/content/side-projects'
import { allWordpressSites } from '@/content/wordpress'
import { profile } from '@/content/profile'
import { Seo } from '@/components/Seo'
import { PageTransition } from '@/components/motion/PageTransition'
import {
  GitHubError,
  fileToBase64,
  latestDeploy,
  readFile,
  textToBase64,
  writeFile,
} from '@/lib/github'
import { RESUME_PATH, SETTINGS_PATH, type SiteSettings } from '@/lib/site-settings'

const TOKEN_KEY = 'admin-token'
const MAX_PDF = 10 * 1024 * 1024

type Item = { slug: string; title: string; type: string; thumb?: string; featured?: boolean }

const groups: { name: string; items: Item[] }[] = [
  {
    name: 'Case studies',
    items: allProjects.map((p) => ({
      slug: p.slug,
      title: p.title,
      type: p.type,
      thumb: p.cover.thumb,
      featured: p.featured,
    })),
  },
  {
    name: 'More projects',
    items: allSideProjects.map((s) => ({
      slug: s.slug,
      title: s.title,
      type: s.type,
      thumb: s.cover.thumb,
    })),
  },
  {
    name: 'WordPress sites',
    items: allWordpressSites.map((w) => ({
      slug: w.slug,
      title: w.name,
      type: `WordPress, ${w.industry.toLowerCase()}`,
      thumb: w.thumb,
    })),
  },
]

type Deploy = 'idle' | 'publishing' | 'live' | 'failed' | 'unknown'

/** Private page to show or hide projects and replace the resume. Saves to the repo on GitHub. */
export default function Admin() {
  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY) ?? '',
  )
  const [settings, setSettings] = useState<{ sha: string; data: SiteSettings } | null>(null)
  const [hidden, setHidden] = useState<string[]>([])
  const [pdf, setPdf] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [deploy, setDeploy] = useState<Deploy>('idle')
  const [deployUrl, setDeployUrl] = useState('')
  const pdfInput = useRef<HTMLInputElement>(null)

  // noindex: this page should never show up in search results
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  // Load the current settings from the repo (not the built copy, which may be older)
  useEffect(() => {
    if (!token || settings) return
    let cancelled = false
    readFile(token, SETTINGS_PATH)
      .then((f) => {
        if (cancelled) return
        const data = JSON.parse(f.text) as SiteSettings
        setSettings({ sha: f.sha, data })
        setHidden(data.hiddenProjects)
      })
      .catch((e: unknown) => {
        if (cancelled) return
        signOut()
        setError(
          e instanceof GitHubError && (e.status === 401 || e.status === 404)
            ? 'That token was not accepted. Check that it has access to the My-Portfolio repository with Contents read and write.'
            : 'Could not reach GitHub. Check your connection and try again.',
        )
      })
    return () => {
      cancelled = true
    }
  }, [token, settings])

  const dirty = useMemo(() => {
    if (!settings) return false
    const a = [...settings.data.hiddenProjects].sort().join()
    const b = [...hidden].sort().join()
    return a !== b || !!pdf
  }, [settings, hidden, pdf])

  function signIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const t = String(form.get('token') ?? '').trim()
    if (!t) return
    setError('')
    ;(form.get('remember') ? localStorage : sessionStorage).setItem(TOKEN_KEY, t)
    setToken(t)
  }

  function signOut() {
    localStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
    setToken('')
    setSettings(null)
    setPdf(null)
  }

  function choosePdf(file: File | undefined) {
    setNotice('')
    if (!file) return
    if (file.type !== 'application/pdf') return setError('Choose a PDF file.')
    if (file.size > MAX_PDF) return setError('The PDF is larger than 10 MB. Export a smaller file.')
    setError('')
    setPdf(file)
  }

  async function save() {
    if (!settings) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      let lastCommit = ''
      let resumeVersion = settings.data.resumeVersion
      if (pdf) {
        let sha: string | undefined
        try {
          sha = (await readFile(token, RESUME_PATH)).sha
        } catch {
          sha = undefined
        }
        const r = await writeFile(token, RESUME_PATH, await fileToBase64(pdf), 'Update resume', sha)
        lastCommit = r.commit
        resumeVersion = r.sha.slice(0, 8)
      }
      const data: SiteSettings = { hiddenProjects: [...hidden].sort(), resumeVersion }
      const r = await writeFile(
        token,
        SETTINGS_PATH,
        textToBase64(JSON.stringify(data, null, 2) + '\n'),
        pdf ? 'Update resume and project visibility' : 'Update project visibility',
        settings.sha,
      )
      lastCommit = r.commit || lastCommit
      setSettings({ sha: r.sha, data })
      setPdf(null)
      if (pdfInput.current) pdfInput.current.value = ''
      setNotice('Saved.')
      trackDeploy(lastCommit)
    } catch (e) {
      setError(
        e instanceof GitHubError && e.status === 409
          ? 'The settings changed somewhere else since you opened this page. Reload the page and try again.'
          : e instanceof GitHubError && e.status === 403
            ? 'Your token can read but not save. Give it Contents read and write access.'
            : 'Saving failed. Nothing was changed. Try again.',
      )
    } finally {
      setBusy(false)
    }
  }

  // Follow the deploy that the save started (needs Actions read access; otherwise just a note)
  function trackDeploy(commit: string) {
    setDeploy('publishing')
    let tries = 0
    const tick = async () => {
      const run = await latestDeploy(token)
      if (!run) return setDeploy('unknown')
      setDeployUrl(run.html_url)
      if (run.head_sha === commit && run.status === 'completed') {
        return setDeploy(run.conclusion === 'success' ? 'live' : 'failed')
      }
      if (++tries < 40) window.setTimeout(tick, 8000)
      else setDeploy('unknown')
    }
    window.setTimeout(tick, 5000)
  }

  if (!token || !settings) {
    return (
      <AdminShell>
        <h1 className="text-4xl">Portfolio admin</h1>
        <p className="text-muted mt-3">
          Sign in with a GitHub access token to show or hide projects and replace your resume.
        </p>
        {token && !error ? (
          <p className="text-muted mt-10 flex items-center gap-2" role="status">
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Loading your
            settings…
          </p>
        ) : (
          <form onSubmit={signIn} className="card mt-10 p-6">
            <label htmlFor="token" className="font-semibold">
              GitHub access token
            </label>
            <input
              id="token"
              name="token"
              type="password"
              autoComplete="off"
              spellCheck={false}
              required
              className="border-line bg-bg focus:border-accent mt-2 w-full rounded-[var(--radius-input)] border px-3 py-2.5 font-mono text-sm outline-none"
            />
            <label className="text-muted mt-4 flex items-center gap-2 text-sm">
              <input type="checkbox" name="remember" className="accent-[var(--c-accent)]" /> Keep me
              signed in on this device
            </label>
            {error && (
              <p className="mt-4 text-sm text-red-600 dark:text-red-400" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="bg-accent-fill mt-6 rounded-full px-6 py-3 font-semibold text-white hover:shadow-[var(--glow)]"
            >
              Sign in
            </button>
          </form>
        )}
        <details className="text-muted mt-8 text-sm">
          <summary className="text-text cursor-pointer font-medium">How to make a token</summary>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li>
              Open{' '}
              <a
                className="link"
                href="https://github.com/settings/personal-access-tokens/new"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub, new fine-grained token
              </a>
              .
            </li>
            <li>Repository access: Only select repositories, then My-Portfolio.</li>
            <li>
              Permissions: Contents, Read and write. Optionally Actions, Read-only, to see when the
              site is live.
            </li>
            <li>Generate the token, copy it and paste it above. GitHub shows it only once.</li>
          </ol>
        </details>
      </AdminShell>
    )
  }

  return (
    <AdminShell>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl">Portfolio admin</h1>
          <p className="text-muted mt-3">
            Choose what visitors see. Changes go live about a minute after you save.
          </p>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="border-line hover:border-accent inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
        >
          <LogOut className="size-4" aria-hidden="true" /> Sign out
        </button>
      </div>

      {groups.map((g) => (
        <section key={g.name} className="mt-12" aria-labelledby={`g-${g.name}`}>
          <h2
            id={`g-${g.name}`}
            className="font-sans text-sm font-semibold tracking-normal"
            style={{ fontStretch: '100%' }}
          >
            {g.name}
          </h2>
          <ul className="divide-line border-line mt-4 divide-y rounded-2xl border">
            {g.items.map((it) => {
              const on = !hidden.includes(it.slug)
              return (
                <li key={it.slug} className="flex items-center gap-4 p-3 sm:p-4">
                  {it.thumb ? (
                    <img
                      src={it.thumb}
                      alt=""
                      className="border-line h-10 w-16 shrink-0 rounded-md border object-cover object-top sm:h-12 sm:w-20"
                    />
                  ) : (
                    <span className="bg-raised h-10 w-16 shrink-0 rounded-md sm:h-12 sm:w-20" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="leading-snug font-semibold">
                      {it.title}
                      {it.featured && (
                        <span className="bg-accent-soft text-accent-ink ml-2 inline-block rounded-full px-2 py-0.5 align-middle text-xs font-medium">
                          Featured
                        </span>
                      )}
                    </p>
                    <p className="text-muted truncate text-sm">{it.type}</p>
                  </div>
                  <span
                    className={clsx('hidden text-sm sm:inline', on ? 'text-text' : 'text-muted')}
                  >
                    {on ? 'Shown' : 'Hidden'}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-label={`Show ${it.title}`}
                    onClick={() =>
                      setHidden((h) => (on ? [...h, it.slug] : h.filter((s) => s !== it.slug)))
                    }
                    className={clsx(
                      'relative h-7 w-12 shrink-0 rounded-full border transition-colors',
                      on ? 'bg-accent-fill border-transparent' : 'bg-raised border-line',
                    )}
                  >
                    <span
                      className={clsx(
                        'absolute top-0.5 left-0.5 size-[1.375rem] rounded-full bg-white shadow transition-transform',
                        on && 'translate-x-5',
                      )}
                    />
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      <section className="mt-12" aria-labelledby="resume-title">
        <h2
          id="resume-title"
          className="font-sans text-sm font-semibold tracking-normal"
          style={{ fontStretch: '100%' }}
        >
          Resume
        </h2>
        <div className="border-line mt-4 flex flex-wrap items-center gap-4 rounded-2xl border p-4">
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{pdf ? pdf.name : 'Muhammad-Nazim-Ali-Resume.pdf'}</p>
            <p className="text-muted text-sm">
              {pdf
                ? `${(pdf.size / 1024).toFixed(0)} KB, uploads when you save`
                : 'The file visitors download from the site'}
            </p>
          </div>
          {!pdf && (
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1 text-sm"
            >
              Open current <ExternalIcon className="size-3.5" aria-hidden="true" />
            </a>
          )}
          <label className="border-line hover:border-accent inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm focus-within:outline-2">
            <FileUp className="size-4" aria-hidden="true" />
            {pdf ? 'Choose another PDF' : 'Upload a new PDF'}
            <input
              ref={pdfInput}
              type="file"
              accept="application/pdf"
              className="sr-only"
              onChange={(e) => choosePdf(e.target.files?.[0])}
            />
          </label>
        </div>
      </section>

      <div className="sheet sticky bottom-3 mt-12 flex items-center justify-between gap-3 rounded-2xl p-3 sm:bottom-4 sm:p-4">
        <div className="text-sm" role="status" aria-live="polite">
          {error ? (
            <span className="text-red-600 dark:text-red-400">{error}</span>
          ) : busy ? (
            'Saving…'
          ) : dirty ? (
            'You have unsaved changes.'
          ) : notice ? (
            <DeployNote state={deploy} url={deployUrl} />
          ) : (
            <span className="text-muted">Everything is saved.</span>
          )}
        </div>
        <button
          type="button"
          onClick={save}
          disabled={!dirty || busy}
          className="bg-accent-fill inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-white hover:shadow-[var(--glow)] disabled:opacity-40 disabled:hover:shadow-none sm:px-6 sm:py-3"
        >
          {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
          Save and publish
        </button>
      </div>
    </AdminShell>
  )
}

function DeployNote({ state, url }: { state: Deploy; url: string }) {
  if (state === 'live')
    return (
      <span className="inline-flex items-center gap-1.5">
        <Check className="text-accent size-4" aria-hidden="true" /> Saved and live on the site.
      </span>
    )
  if (state === 'failed')
    return (
      <span className="text-red-600 dark:text-red-400">
        Saved, but the site update failed.{' '}
        {url && (
          <a className="link" href={url} target="_blank" rel="noopener noreferrer">
            See what went wrong
          </a>
        )}
      </span>
    )
  if (state === 'publishing')
    return (
      <span className="inline-flex items-center gap-1.5">
        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Saved. Updating the live
        site…
      </span>
    )
  return <span>Saved. The live site updates in about a minute.</span>
}

function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <PageTransition>
      <Seo title="Admin" />
      <div className="mx-auto w-full max-w-2xl px-5 pt-28 pb-24 sm:px-8">
        <Link to="/" className="link text-sm">
          Back to the site
        </Link>
        <div className="mt-6">{children}</div>
      </div>
    </PageTransition>
  )
}
