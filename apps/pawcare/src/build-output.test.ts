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
    expect(html).toContain('<title>Pawcare — Pet Care Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (site name + section anchors)', () => {
    expect(html).toContain('>Pawcare</span>')
    expect(html).toContain('href="#about"')
    expect(html).toContain('href="#contact"')
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Contact</)
  })

  it('server-renders the hero with the headline, sub-head and outlined CTA', () => {
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?We Care Your Pets[\s\S]*?<\/h1>/)
    expect(html).toContain('Loving, professional care for your furry family')
    expect(html).toContain('https://picsum.photos/seed/pawcare-hero/1600/900')
    expect(html).toContain('border-brand')
    expect(html).toContain('min-h-[70vh]')
    expect(html).toMatch(/>Contact Us</)
  })

  it('renders the services section with three icon cards', () => {
    expect(html).toContain('Services for every dog')
    expect(html).toContain('Everything your pet needs, under one caring roof.')
    expect(html).toContain('Pet Boarding')
    expect(html).toContain('Healthy Meals')
    expect(html).toContain('Pet Spa')
    expect(html).toContain('bg-lavender')
    // Inline SVG icon geometry (lucide) in the service cards.
    expect(html).toContain('M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8')
    expect(html).toContain('m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8')
    expect(html).toContain(
      'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594',
    )
  })

  it('renders the about section with the CTA and adoption stats', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('We care your pet')
    expect(html).toContain('As you care')
    expect(html).toMatch(/>About Us</)
    expect(html).toContain('452')
    expect(html).toContain('Pets Available')
    expect(html).toContain('52+')
    expect(html).toContain('Happy Volunteers')
  })

  it('renders the testimonial card with name and role', () => {
    expect(html).toContain('Jhon Walker')
    expect(html).toContain('Head of web design')
    expect(html).toContain('https://picsum.photos/seed/pawcare-guardian/80/80')
    expect(html).toContain('spa days are his absolute favorite')
  })

  it('renders the team section with both members', () => {
    expect(html).toContain('Our Team')
    expect(html).toContain('Rala Emaia')
    expect(html).toContain('Senior Director')
    expect(html).toContain('jhon Smith')
    expect(html).toContain('https://picsum.photos/seed/pawcare-team-1/360/300')
    expect(html).toContain('https://picsum.photos/seed/pawcare-team-2/360/300')
  })

  it('renders the CTA band with heading, blurb and phone number', () => {
    expect(html).toContain('Why go with Pawcare?')
    expect(html).toContain('24/7')
    expect(html).toContain('+555 0000 565')
    expect(html).toContain('bg-night')
    // Inline phone icon geometry.
    expect(html).toContain(
      'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
    )
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, contact details, social row and credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toContain('Demomail@gmail.Com')
    expect(html).toContain('700, Green Lane, New York, USA')
    expect(html).toMatch(/>Our Services</)
    expect(html).toMatch(/>Quick Link</)
    expect(html).toContain('Pet Insurance')
    expect(html).toContain('Knowledge Base')
    expect(html).toContain('239 E 5th St, New York')
    expect(html).toContain('NY 10003, USA')
    expect(html).toMatch(/Copyright © \d{4} Pawcare\. All rights reserved\./)
    expect(html.match(/aria-label="Facebook"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Twitter"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Dribbble"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Behance"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, Poppins font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: red-orange brand, paper
    // band, lavender icon chip, ink headings, mist body text, night footer.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#ff3500')
    expect(css).toContain('--color-paper')
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('--color-lavender')
    expect(css).toContain('#f0e9ff')
    expect(css).toContain('--color-ink')
    // Tailwind minifies hex in the exported stylesheet: #222222 -> #222.
    expect(css).toContain('#222')
    expect(css).toContain('--color-mist')
    expect(css).toContain('#999')
    expect(css).toContain('--color-night')
    // Original font via Google Fonts.
    expect(css).toContain('Poppins')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
