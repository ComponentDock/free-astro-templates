// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the coverage
 * provider, so the static page is verified where it actually ships — in
 * `dist/` (see docs/verification.md). If the build has not run yet, this test
 * runs it first, so `npx vitest run` is self-contained.
 */
const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = path.resolve(appDir, '../..')
const distHtml = path.join(appDir, 'dist', 'index.html')

function buildOnce() {
  if (existsSync(distHtml)) return
  execFileSync(path.join(repoRoot, 'node_modules', '.bin', 'astro'), ['build'], {
    cwd: appDir,
    stdio: 'inherit',
    timeout: 180_000,
  })
}

describe('build output (dist/index.html)', () => {
  let html = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Velocity — App &amp; SaaS Landing Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + five section anchors + Download + toggle)', () => {
    expect(html).toContain('>Velocity</a>')
    for (const anchor of ['#home', '#features', '#pricing', '#blog', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Home</)
    expect(html).toMatch(/>Features</)
    expect(html).toMatch(/>Pricing</)
    expect(html).toMatch(/>Blog</)
    expect(html).toMatch(/>Contact</)
    expect(html).toMatch(/>Download</)
    expect(html).toMatch(/>Dark mode</)
  })

  it('renders the hero with eyebrow, headline, copy and CTAs', () => {
    expect(html).toContain('id="home"')
    expect(html).toMatch(/>App &amp; SaaS Landing Page</)
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?Promote your app with Velocity[\s\S]*?<\/h1>/)
    expect(html).toContain('Get more users to promote your app with this template')
    expect(html).toMatch(/>Get Start Now</)
    expect(html).toMatch(/>Download Now</)
    expect(html).toContain('https://picsum.photos/seed/velocity-hero/1200/900')
    // Rocket geometry.
    expect(html).toContain('M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2')
    expect(html).toContain('M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11')
  })

  it('renders the three feature blocks with headings, copy and icon geometries', () => {
    expect(html).toContain('id="features"')
    for (const title of [
      'Manage team in One Place',
      'All-powerful Pointing has no control',
      'Establish a solid online presence',
    ]) {
      expect(html).toContain(`>${title}<`)
    }
    expect(html).toContain('Keep your whole team, projects, and conversations')
    // Users geometry (circle).
    expect(html).toContain('cx="9" cy="7" r="4"')
    // Zap geometry.
    expect(html).toContain('M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002')
    // Globe geometry.
    expect(html).toContain('M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20')
    expect(html).toContain('https://picsum.photos/seed/velocity-1/800/600')
    expect(html).toContain('https://picsum.photos/seed/velocity-2/800/600')
    expect(html).toContain('https://picsum.photos/seed/velocity-3/800/600')
  })

  it('renders the how-it-works steps in order with their icon geometries', () => {
    expect(html).toMatch(/>How it works</)
    expect(html).toMatch(/>Get started in three simple steps</)
    const order = ['Sign Up for free', 'Make your profile', 'Enjoy the app'].map((step) =>
      html.indexOf(`>${step}<`),
    )
    expect(order.every((index) => index >= 0)).toBe(true)
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(html).toMatch(/>01</)
    expect(html).toMatch(/>02</)
    expect(html).toMatch(/>03</)
    // UserPlus lines.
    expect(html).toContain('x1="19" y1="8" x2="19" y2="14"')
    expect(html).toContain('x1="22" y1="11" x2="16" y2="11"')
    // UserCircle geometry (two circles).
    expect(html).toContain('cx="12" cy="12" r="10"')
    expect(html).toContain('cx="12" cy="10" r="3"')
    // Smile geometry.
    expect(html).toContain('M16.472 15a6 6 0 01-8.943 0')
  })

  it('renders the features strip with both rows and Download Now buttons', () => {
    expect(html).toContain('id="blog"')
    expect(html).toMatch(/>Features that give you real feel</)
    expect(html).toMatch(/>Easy setup and management</)
    expect(html).toContain('Get up and running in minutes')
    expect(html).toContain('https://picsum.photos/seed/velocity-4/800/600')
    expect(html).toContain('https://picsum.photos/seed/velocity-5/800/600')
    // Sparkles + Settings geometries.
    expect(html).toContain('M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594')
    expect(html).toContain('M9.671 4.136a2.34 2.34 0 0 1 4.659 0')
    // Hero + two feature rows all carry a Download Now pill.
    expect(html.match(/>Download Now</g)?.length).toBe(3)
  })

  it('renders the testimonials with heading, four cards, quote and star glyphs', () => {
    expect(html).toMatch(/>Review from our regular users</)
    for (const name of ['Robert Smile', 'Sarah Mitchell', 'James Carter', 'Emma Wilson']) {
      expect(html).toContain(`>${name}<`)
    }
    expect(html).toContain('Velocity helped us launch in record time')
    expect(html).toContain('aria-label="5 out of 5 stars"')
    // Quote geometry (both glyph paths).
    expect(html).toContain('M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2')
    // Star geometry, five per card × four cards.
    expect(html.match(/M11\.525 2\.295a\.53\.53 0 0 1 \.95 0/g)?.length).toBe(20)
  })

  it('renders the pricing section with three plans and Get Now buttons', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Unlock full Power</)
    for (const plan of ['Basic', 'Team', 'Business']) {
      expect(html).toContain(`>${plan}<`)
    }
    expect(html).toContain('>$06<')
    expect(html).toContain('Unlimited Users')
    expect(html.match(/>Get Now</g)?.length).toBe(3)
  })

  it('renders the CTA band with headline and store download buttons', () => {
    expect(html).toContain('id="download"')
    expect(html).toMatch(/>Get start from now and increase productivity</)
    expect(html).toMatch(/>Download from Apple Store</)
    expect(html).toMatch(/>Download from Play Store</)
    // Apple geometry.
    expect(html).toContain('M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11')
  })

  it('ships exactly one React island (the dark-mode toggle)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, copyright and Component Dock credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toContain('>Velocity</h3>')
    expect(html).toContain('a complete app &amp; SaaS landing page for your next launch')
    for (const column of ['Services', 'Useful Links', 'Downloads']) {
      expect(html).toContain(`>${column}<`)
    }
    for (const link of ['Team management', 'Collaboration', 'Todo', 'Events']) {
      expect(html).toContain(`>${link}<`)
    }
    expect(html).toMatch(/Copyright © \d{4} Velocity\. All rights reserved\./)
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the orange brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local @theme: the whole orange primary scale (50–900) redeclared
    // after the shared tokens.css import — later @theme wins.
    for (const tone of ['#fff4ec', '#ffcba8', '#ff8442', '#ff5e13', '#e04e0a', '#933206']) {
      expect(css).toContain(tone)
    }
    // Accents and section bands.
    expect(css).toContain('--color-accent')
    expect(css).toContain('#37ef8d')
    expect(css).toContain('#0181f5')
    expect(css).toContain('#415094')
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('#f0e9ff')
    expect(css).toContain('--color-muted')
    // The shared indigo primary must be gone: the app's orange scale won.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts (display + body).
    expect(css).toContain('Poppins')
    expect(css).toContain('Roboto')
  })
})
