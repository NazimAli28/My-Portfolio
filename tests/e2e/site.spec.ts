import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const projects = ['resume-matcher', 'fashion', 'saleshub', 'teamhub', 'opsbot']

/** Pin the theme before the page loads. */
async function setup(page: Page, theme: 'dark' | 'light' = 'dark') {
  await page.addInitScript((t) => {
    if (!localStorage.getItem('theme-v2')) localStorage.setItem('theme-v2', t)
  }, theme)
}

async function noHorizontalOverflow(page: Page) {
  const { sw, cw } = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }))
  expect(sw).toBeLessThanOrEqual(cw)
}

async function allImagesLoad(page: Page) {
  // Scroll through so lazy images load, then check none are broken
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
  })
  await page.waitForLoadState('networkidle')
  const broken = await page.evaluate(() =>
    [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
  )
  expect(broken).toEqual([])
}

test.describe('home', () => {
  test('renders hero, sections and no console errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await setup(page)
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Muhammad Nazim Ali')
    for (const id of ['about', 'work', 'services', 'experience', 'contact']) {
      await expect(page.locator(`#${id}`)).toBeAttached()
    }
    await noHorizontalOverflow(page)
    await allImagesLoad(page)
    expect(errors).toEqual([])
  })

  test('projects link to live demos, never to private repos', async ({ page }) => {
    await setup(page)
    await page.goto('/')
    for (const name of ['Marketing Co-Pilot', 'MDCAT prep platform']) {
      await expect(page.getByRole('link', { name: new RegExp(name) })).toHaveAttribute(
        'target',
        '_blank',
      )
    }
    const repoLinks = await page.locator('a[href*="github.com/NazimAli28/"]').count()
    expect(repoLinks).toBe(0)
  })

  test('resume PDF is served', async ({ request }) => {
    const res = await request.get('/resume/Muhammad-Nazim-Ali-Resume.pdf')
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('pdf')
  })
})

test.describe('navigation', () => {
  test('desktop nav scrolls to sections', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop nav only')
    await setup(page)
    await page.goto('/')
    await page
      .getByRole('navigation', { name: 'Sections' })
      .getByRole('link', { name: 'Contact' })
      .click()
    await expect
      .poll(async () =>
        page.evaluate(() => document.getElementById('contact')!.getBoundingClientRect().top),
      )
      .toBeLessThan(200)
  })

  test('mobile menu opens and navigates', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only')
    await setup(page)
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).click()
    await page
      .getByRole('navigation', { name: 'Mobile' })
      .getByRole('link', { name: 'About' })
      .click()
    await expect(page.locator('#mobile-menu')).toHaveCount(0)
    await expect
      .poll(async () =>
        page.evaluate(() => document.getElementById('about')!.getBoundingClientRect().top),
      )
      .toBeLessThan(200)
  })

  test('project card opens case study and back restores scroll', async ({ page }) => {
    await setup(page)
    await page.goto('/')
    const card = page.locator('#work').getByRole('link', { name: 'SalesHub', exact: true })
    await card.scrollIntoViewIfNeeded()
    const before = await page.evaluate(() => window.scrollY)
    await card.click()
    await expect(page).toHaveURL(/\/projects\/saleshub$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('SalesHub')
    await expect(page).toHaveTitle(/SalesHub/)
    await page.goBack()
    await expect(page).toHaveURL(/\/$/)
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeGreaterThan(before - 400)
  })

  test('unknown routes show the 404 page', async ({ page }) => {
    await setup(page)
    await page.goto('/nope')
    await expect(page.getByRole('heading', { level: 1 })).toContainText("doesn't exist")
    await page.goto('/projects/nope')
    await expect(page.getByRole('heading', { level: 1 })).toContainText("doesn't exist")
  })
})

test.describe('case studies', () => {
  for (const slug of projects) {
    test(`${slug} renders with working images`, async ({ page }) => {
      await setup(page)
      await page.goto(`/projects/${slug}`)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(await page.locator('a[href*="github.com/NazimAli28/"]').count()).toBe(0)
      await noHorizontalOverflow(page)
      await allImagesLoad(page)
    })
  }

  test('gallery lightbox opens and closes with Escape', async ({ page }) => {
    await setup(page)
    await page.goto('/projects/saleshub')
    const thumb = page.locator('main button:has(img)').first()
    await thumb.scrollIntoViewIfNeeded()
    await thumb.click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })
})

test.describe('command palette', () => {
  test('Ctrl+K opens and jumps to a case study', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard shortcut is a desktop feature')
    await setup(page)
    await page.goto('/')
    await page.keyboard.press('Control+k')
    await expect(page.getByRole('dialog', { name: 'Command menu' })).toBeVisible()
    await page.keyboard.type('opsbot')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/projects\/opsbot$/)
  })
})

test.describe('theme + motion preferences', () => {
  test('theme toggle switches and persists', async ({ page }) => {
    await setup(page)
    await page.goto('/')
    await page.getByRole('button', { name: 'Switch to light theme' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })

  test('reduced motion: page renders fully', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('#work')).toBeAttached()
    await ctx.close()
  })
})

test.describe('accessibility (axe)', () => {
  for (const theme of ['dark', 'light'] as const) {
    for (const path of ['/', '/projects/fashion', '/projects/saleshub']) {
      test(`${path} has no serious violations (${theme})`, async ({ page }) => {
        await setup(page, theme)
        await page.goto(path)
        await page.waitForTimeout(2500)
        const results = await new AxeBuilder({ page }).exclude('[aria-hidden="true"]').analyze()
        const serious = results.violations
          .filter((v) => v.impact === 'serious' || v.impact === 'critical')
          .map(
            (v) =>
              `${v.id}: ${v.nodes
                .slice(0, 3)
                .map((n) => n.target.join(' '))
                .join(' | ')}`,
          )
        expect(serious).toEqual([])
      })
    }
  }
})

test.describe('admin', () => {
  test('signs in, hides a project, uploads a resume and saves to GitHub', async ({ page }) => {
    const settings = { hiddenProjects: [], resumeVersion: '' }
    const puts: { path: string; body: { message: string; content: string; sha?: string } }[] = []
    await page.route('https://api.github.com/**', async (route) => {
      const req = route.request()
      const url = new URL(req.url())
      const path = decodeURIComponent(url.pathname.split('/contents/')[1] ?? '')
      if (req.method() === 'GET' && path === 'src/content/site-settings.json') {
        return route.fulfill({
          json: {
            sha: 'settings-sha',
            content: Buffer.from(JSON.stringify(settings)).toString('base64'),
          },
        })
      }
      if (req.method() === 'GET' && path.endsWith('.pdf')) {
        return route.fulfill({ json: { sha: 'pdf-sha', content: '' } })
      }
      if (req.method() === 'PUT') {
        puts.push({ path, body: req.postDataJSON() })
        return route.fulfill({
          json: { content: { sha: `new-${puts.length}-sha00` }, commit: { sha: 'c1' } },
        })
      }
      return route.fulfill({ json: { workflow_runs: [] } })
    })

    await setup(page)
    await page.goto('/admin')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    await page.getByLabel('GitHub access token').fill('test-token-not-real')
    await page.getByRole('button', { name: 'Sign in' }).click()

    const opsbot = page.getByRole('switch', { name: 'Show OpsBot' })
    await expect(opsbot).toHaveAttribute('aria-checked', 'true')
    await opsbot.click()
    await expect(opsbot).toHaveAttribute('aria-checked', 'false')

    await page.locator('input[type="file"]').setInputFiles({
      name: 'resume.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4 test'),
    })
    await page.getByRole('button', { name: 'Save and publish' }).click()
    await expect(page.getByRole('status').filter({ hasText: 'Saved' })).toBeVisible()

    expect(puts.map((p) => p.path)).toEqual([
      'public/resume/Muhammad-Nazim-Ali-Resume.pdf',
      'src/content/site-settings.json',
    ])
    expect(puts[0].body.sha).toBe('pdf-sha')
    expect(puts[1].body.sha).toBe('settings-sha')
    const saved = JSON.parse(Buffer.from(puts[1].body.content, 'base64').toString())
    expect(saved).toEqual({ hiddenProjects: ['opsbot'], resumeVersion: 'new-1-sh' })
  })
})
