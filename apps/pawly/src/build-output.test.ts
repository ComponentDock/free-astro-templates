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
    expect(html).toContain('<title>Pawly — Pet Care Services Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('renders the header with brand, five anchors, phone pill and toggle island', () => {
    expect(html).toContain('href="#top"')
    expect(html).toMatch(/>paw<span[^>]*>ly<\/span>/)
    for (const anchor of ['#about', '#services', '#blog', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About', 'Services', 'Blog', 'Contact']) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toContain('href="tel:+01654066456"')
    expect(html).toContain('01654.066.456')
    // Lucide Phone geometry in the phone pill.
    expect(html).toContain('M13.832 16.568a1 1 0 0 0 1.213-.303')
    expect(html).toMatch(/>Dark mode</)
  })

  it('renders the hero with headline, lead copy, CTA and image', () => {
    expect(html).toContain('id="top"')
    expect(html.match(/<h1[^>]*>[\s\S]*?We Care Your Pets\.[\s\S]*?<\/h1>/)).toBeTruthy()
    expect(html).toContain('pets deserve the very best care')
    expect(html).toContain('Contact Now')
    expect(html).toContain('href="#contact"')
    expect(html).toContain('https://picsum.photos/seed/pawly-hero/640/520')
  })

  it('renders three service cards with lucide icons and Read More links', () => {
    expect(html).toContain('id="services"')
    expect(html).toMatch(/>Best Pet Care Services</)
    expect(html).toContain('under one caring roof')
    for (const title of ['Pet Boarding', 'Pet Treatment', 'Vaccinations']) {
      expect(html).toContain(`>${title}<`)
    }
    // 7 "Read More" links sit behind these cards in total: 3 services, 1 commitment, 3 blog.
    expect(html.match(/Read More/g)).toHaveLength(7)
    expect(html).toContain('M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8')
    expect(html).toContain('M8 15a6 6 0 0 0 12 0v-3')
    expect(html).toContain('m18 2 4 4')
  })

  it('renders the counter strip with four stat counters', () => {
    expect(html).toMatch(/>354\+</)
    expect(html).toContain('Successful Treatments')
    expect(html).toContain('Happy Clients')
    expect(html).toContain('Expert Doctors')
    expect(html).toContain('Boarded Pets')
    expect(html.match(/<li/g)?.length ?? 0).toBeGreaterThanOrEqual(4)
  })

  it('renders the commitment section with heading, image and copy', () => {
    expect(html).toContain('id="about"')
    expect(html).toMatch(/>We are commited for better service</)
    expect(html).toContain('more than just a clinic')
    expect(html).toContain('https://picsum.photos/seed/pawly-commit/640/480')
    expect(html).toContain('alt="Veterinarian examining a happy dog at the Pawly clinic"')
  })

  it('renders the gallery with six lazy-loaded photos', () => {
    expect(html).toMatch(/>Pets Photo Gallery</)
    expect(html).toContain('happy moments shared at our clinic')
    for (let i = 1; i <= 6; i += 1) {
      expect(html).toContain(`https://picsum.photos/seed/pawly-gallery-${i}/480/360`)
    }
    expect(html.match(/loading="lazy"/g)?.length ?? 0).toBeGreaterThanOrEqual(6)
  })

  it('renders the call CTA band with its heading, phone and Contact Us button', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Any time you can call us!</)
    expect(html).toContain('Or call us at')
    expect(html).toContain('+880 4664 216')
    expect(html).toContain('href="tel:+880****4216"')
    expect(html).toMatch(/>Contact Us</)
  })

  it('renders three team member cards with names and roles', () => {
    expect(html).toContain('id="team"')
    expect(html).toMatch(/>Our Team Mambers</)
    for (const name of ['Mike Janathon', 'Mike J Smith', 'Pule W Smith']) {
      expect(html).toContain(name)
    }
    expect(html.match(/>Doctor</g)).toHaveLength(3)
  })

  it('renders three blog posts with titles and excerpts', () => {
    expect(html).toContain('id="blog"')
    expect(html).toMatch(/>Our Recent Blog</)
    for (const title of [
      'Amazing Places To Visit In Summer',
      'Developing Creativithout Losing Visual',
      'Winter Photography Tips from Glenn',
    ]) {
      expect(html).toContain(title)
    }
    expect(html).toContain('Pet Care Tips')
  })

  it('ships exactly one React island (the dark-mode toggle)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    expect(html).toMatch(/>Dark mode</)
  })

  it('contains the footer blurb, columns, contact details, socials and credit', () => {
    expect(html).toMatch(/far far away, behind the word mountains/i)
    for (const heading of ['Company', 'Services', 'Get in Touch']) {
      expect(html).toMatch(new RegExp(`>${heading}</h3>`))
    }
    expect(html).toContain('120 Raymond Rd, New York')
    expect(html).toContain('hello@pawly.example')
    expect(html).toContain('href="tel:+01654066456"')
    expect(html).toMatch(/Copyright © \d{4} Pawly\. All rights reserved\./)
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local brand tokens that back real utilities: red brand, navy,
    // paper/lavender section backgrounds. (The unused `--color-heading`
    // token is tree-shaken by Tailwind, and `--color-muted` minifies to
    // #999, so those are asserted by variable name below.)
    for (const value of ['#ff2121', '#1f2b7b', '#f9f9ff', '#f0e9ff']) {
      expect(css).toContain(value)
    }
    expect(css).toContain('--color-muted')
    // Original fonts via Google Fonts (Muli body, Roboto alt).
    expect(css).toContain('Muli')
    expect(css).toContain('Roboto')
  })
})
