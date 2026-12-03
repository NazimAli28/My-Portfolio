/**
 * Minimal GitHub REST client for the /admin page. Talks only to api.github.com with the
 * token the owner pastes in; the token is kept in this browser and never in the site's code.
 */
const API = 'https://api.github.com/repos/NazimAli28/My-Portfolio'
const BRANCH = 'main'

export class GitHubError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message)
  }
}

async function gh<T>(token: string, path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(API + path, {
    ...init,
    headers: {
      Accept: 'application/vnd.github.object+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
  })
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string }
    throw new GitHubError(body.message ?? res.statusText, res.status)
  }
  return res.json() as Promise<T>
}

type FileInfo = { sha: string; content: string }

/** Reads a file from the main branch. `text` is decoded UTF-8 (empty for large files). */
export async function readFile(token: string, path: string) {
  const f = await gh<FileInfo>(token, `/contents/${path}?ref=${BRANCH}`)
  const bytes = Uint8Array.from(atob(f.content.replace(/\n/g, '')), (c) => c.charCodeAt(0))
  return { sha: f.sha, text: new TextDecoder().decode(bytes) }
}

/** Creates or replaces a file on main as one commit. Returns the new file and commit shas. */
export async function writeFile(
  token: string,
  path: string,
  base64: string,
  message: string,
  sha?: string,
) {
  const r = await gh<{ content: { sha: string }; commit: { sha: string } }>(
    token,
    `/contents/${path}`,
    {
      method: 'PUT',
      body: JSON.stringify({ message, content: base64, branch: BRANCH, ...(sha ? { sha } : {}) }),
    },
  )
  return { sha: r.content.sha, commit: r.commit.sha }
}

export const textToBase64 = (s: string) => {
  let bin = ''
  for (const b of new TextEncoder().encode(s)) bin += String.fromCharCode(b)
  return btoa(bin)
}

export const fileToBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1] ?? '')
    r.onerror = () => reject(r.error)
    r.readAsDataURL(file)
  })

type Run = { status: string; conclusion: string | null; html_url: string; head_sha: string }

/** Latest deploy run on main, or null if the token can't read Actions. */
export async function latestDeploy(token: string): Promise<Run | null> {
  try {
    const r = await gh<{ workflow_runs: Run[] }>(token, `/actions/runs?branch=${BRANCH}&per_page=1`)
    return r.workflow_runs[0] ?? null
  } catch {
    return null
  }
}
