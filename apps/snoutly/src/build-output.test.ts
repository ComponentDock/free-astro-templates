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
    expect(html).toContain('<title>Snoutly — Pet Care Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand, phone, six anchors, volunteer CTA, toggle)', () => {
    expect(html).toContain('>Snoutly</a>')
    expect(html).toContain('href="tel:+02213256365"')
    expect(html).toContain('+02 213 - 256 (365)')
    for (const anchor of ['#top', '#about', '#services', '#adopt', '#testimonials', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About', 'Services', 'Adopt', 'Reviews', 'Contact']) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toMatch(/Become a Volunteer/)
    expect(html).toContain('Dark mode')
  })

  it('renders the hero with eyebrow, headline, lead copy and both CTAs', () => {
    expect(html).toContain('id="top"')
    expect(html).toContain('Welcome to Snoutly')
    expect(html.match(/<h1[^>]*>[\s\S]*?Give your pet Best Care[\s\S]*?<\/h1>/)).toBeTruthy()
    expect(html).toContain('treats your companion like family')
    expect(html).toContain('href="#services"')
    expect(html).toContain('Our Services')
    expect(html).toContain('https://picsum.photos/seed/snoutly-hero/1600/800')
  })

  it('renders the about block with heading, copy, button and image', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('We care your pet As you care')
    expect(html).toContain('closest companion')
    expect(html).toContain('>About Us<')
    expect(html).toContain('https://picsum.photos/seed/snoutly-about/560/520')
  })

  it('renders three service cards with inline-SVG icons and Read More links', () => {
    expect(html).toContain('id="services"')
    expect(html).toMatch(/>We Provide Best Services</)
    expect(html).toContain('ease suffering through')
    for (const service of ['Pet Surgeries', 'Pet Adoption', 'Pet Care']) {
      expect(html).toContain(`>${service}<`)
    }
    expect(html.match(/Read More/g)).toHaveLength(3)
    // Stethoscope, PawPrint and HeartHandshake render as stroke SVGs.
    expect(html.match(/stroke-linecap="round"/g)?.length ?? 0).toBeGreaterThanOrEqual(3)
  })

  it('renders the adoption section with both counters and the Browse Now CTA', () => {
    expect(html).toContain('id="adopt"')
    expect(html).toMatch(/>We need your help Adopt Us</)
    expect(html).toContain('590+')
    expect(html).toContain('Pets Available')
    expect(html).toContain('300+')
    expect(html).toContain('Happy Clients')
    expect(html).toMatch(/>Browse Now</)
  })

  it('renders three testimonial quotes with their authors', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toMatch(/>What Pet Owners Say</)
    expect(html).toContain('Jon Miller')
    expect(html).toContain('Sarah Mitchell')
    expect(html).toContain('David Chen')
    expect(html.match(/<figure/g)).toHaveLength(3)
  })

  it('ships exactly two React islands (theme toggle, newsletter form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, newsletter, socials, copyright and credit', () => {
    expect(html).toContain('id="newsletter-email"')
    expect(html).toContain('for="newsletter-email"')
    expect(html).toMatch(/>Subscribe Newsletter</)
    expect(html).toContain('sanitary and disinfection guidelines')
    expect(html).toMatch(/>Free Trial</)
    for (const heading of ['Menu', 'Contact', 'Address', 'Opening Hour']) {
      expect(html).toMatch(new RegExp(`>${heading}</h3>`))
    }
    expect(html).toContain('700, Green lane, New York, USA')
    expect(html).toContain('Mon-Fri (9.00-6.00)')
    expect(html).toContain('reserve@snoutly.com')
    expect(html.match(/Copyright © \d{4} Snoutly\. All rights reserved\./)).toBeTruthy()
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#53c9bb')
    expect(css).toContain('#3fb3a4')
    expect(css).toContain('#ff5b5b')
    expect(css).toContain('#415094')
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('#2c3563')
    // Original font via Google Fonts (Quicksand, body + headings).
    expect(css).toContain('Quicksand')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
