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
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    // Whitespace-normalised copy for text assertions: source line breaks
    // survive into the exported HTML, so match text against this.
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Landing — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/landing-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Poppins')
  })

  it('contains the navbar shell (brand, four anchors, toggle)', () => {
    expect(flat).toContain('>Landing</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#features', '#about', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'About', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb, CTA and photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Landing pages that convert')
    expect(flat).toContain(
      'From idea to launch in minutes — build a beautiful, fast landing page that turns visitors into customers.',
    )
    expect(flat).toContain('https://picsum.photos/seed/landing-hero/640/560')
    expect(flat.match(/>Get Started<\/a>/g)).toHaveLength(1)
  })

  it('renders the features section with three cards and lucide geometry', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('aria-label="Features"')
    expect(flat).toContain('Everything you need to launch')
    for (const title of ['Lightning Fast', 'Team Ready', 'Grows With You']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide Zap (single path).
    expect(flat).toContain(
      'd="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"',
    )
    // lucide Users (three paths + circle).
    expect(flat).toContain('d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"')
    expect(flat).toContain('<circle cx="9" cy="7" r="4"')
    // lucide TrendingUp (two paths).
    expect(flat).toContain('d="M16 7h6v6"')
    expect(flat).toContain('d="m22 7-8.5 8.5-5-5L2 17"')
  })

  it('renders the about split with photo, heading, blurb and CTA', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('Built for modern teams')
    expect(flat).toContain(
      'Ship faster with a page that feels like your product — every section is customizable, accessible, and ready for your brand in minutes.',
    )
    expect(flat).toContain('https://picsum.photos/seed/landing-about/640/560')
    expect(flat.match(/>Learn More<\/a>/g)).toHaveLength(1)
  })

  it('renders the footer with columns, contact info, socials and credit', () => {
    expect(flat).toContain('id="contact"')
    for (const column of ['About Us', 'Explore', 'Contact Info']) {
      expect(flat).toContain(`>${column}</h2>`)
    }
    expect(flat).toContain('600/B, South Bhadalta, Bagbazar')
    expect(flat).toContain('+1 234 567 890')
    expect(flat).toContain('hello@landing.example')
    // lucide MapPin (path + circle), Phone (path), Mail (path + rect).
    expect(flat).toContain('<circle cx="12" cy="10" r="3"')
    expect(flat).toContain(
      'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
    )
    expect(flat).toContain('d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
    expect(flat.match(/Copyright © \d{4} Landing\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('Made with <span aria-hidden="true">♥</span> by Landing')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    expect(flat.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
  })

  it('ships exactly one React island (navbar, client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
  })

  it('generates the landing tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Violet brand scale keyed on primary-500 (#7c44d6).
    expect(css).toContain('#7c44d6')
    expect(css).toMatch(/#6d22bd\b|#5a1b9c\b/)
    // Unused declared steps still ship (@theme static).
    expect(css).toContain('#f7f3fc')
    expect(css).toContain('#a37cdd')
    // Ink / paper surfaces.
    expect(css).toContain('#1d1d1d')
    expect(css).toContain('#f4f4f4')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts.
    expect(css).toContain('Poppins')
  })
})
