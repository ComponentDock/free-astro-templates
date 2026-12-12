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
    expect(html).toContain('<title>Strive — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/strive-')
  })

  it('contains the header shell (brand + three anchors + toggle)', () => {
    expect(html).toContain('>Strive</a>')
    expect(html).toContain('border-l-4 border-primary-500')
    for (const anchor of ['#home', '#about', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About', 'Contact']) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toContain('aria-label="Switch to dark mode"')
    expect(html).toContain('aria-label="Main navigation"')
  })

  it('renders the coral gradient hero with headline, blurb, CTA and illustration', () => {
    expect(html).toContain('id="home"')
    expect(html).toContain('from-primary-500 to-primary-400')
    expect(html).toMatch(/<h1[^>]*>\s*Another cool free template from Component Dock\s*</)
    expect(html).toContain(
      'A clean, modern landing page to launch your next project — built to move fast, designed to stand out.',
    )
    expect(html).toMatch(/>Try it Free</)
    expect(html).toContain('https://picsum.photos/seed/strive-hero/600/450')
    expect(html).toContain('alt="Strive hero dashboard illustration"')
  })

  it('renders the achievements section with the three metrics', () => {
    expect(html).toMatch(/>Our Achievements</)
    for (const label of ['Members', 'Likes', 'Share']) {
      expect(html).toContain(`>${label}</p>`)
    }
    expect(html).toContain('>0 M+</p>')
    expect(html.match(/>0 K\+</g)).toHaveLength(2)
  })

  it('renders the brand trust section with three icon cards', () => {
    expect(html).toContain('id="about"')
    expect(html).toMatch(/>Leading brands trust Strive for good</)
    expect(html).toContain(
      'Used by fast-growing teams who value clean design and dependable performance.',
    )
    for (const title of ['Fast setup', 'Modern design', 'Reliable support']) {
      expect(html).toContain(`>${title}</h3>`)
    }
    expect(html.match(/<article/g)).toHaveLength(3)
    // lucide Rocket + Palette + HeartHandshake geometry.
    expect(html).toContain(
      'd="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"',
    )
    expect(html).toContain(
      'd="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"',
    )
    expect(html).toContain('d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676')
  })

  it('renders three feature rows with heading, blurb, CTA and illustration', () => {
    expect(html.match(/>Far far away Behind the Word Mountains</g)).toHaveLength(3)
    expect(html.match(/>Learn more</g)).toHaveLength(3)
    for (const row of [1, 2, 3]) {
      expect(html).toContain(`https://picsum.photos/seed/strive-feature-${row}/600/450`)
      expect(html).toContain(`alt="Strive feature illustration ${row}"`)
    }
    // The middle row puts the image on the right at lg.
    expect(html).toContain('lg:[&amp;>*:first-child]:order-2')
  })

  it('renders the testimonial with quote glyph, quote and byline', () => {
    expect(html).toMatch(/>Join over 1M\+ people who enjoy using our app</)
    expect(html).toContain(
      'there live the blind texts — and yet the app still works beautifully for everyone.',
    )
    expect(html).toContain('>Kayla Bryant</h3>')
    expect(html).toContain('>Social Media Manager</p>')
    expect(html).toContain('https://picsum.photos/seed/strive-customer/96/96')
    // lucide Quote geometry.
    expect(html).toContain(
      'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
    )
  })

  it('renders the contact section with its form island', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Fill out the form</)
    expect(html).toContain('for="contact-name"')
    expect(html).toContain('id="contact-company-size"')
    expect(html).toMatch(/>3\+<\/option>/)
    expect(html).toContain('>Send message</button>')
  })

  it('ships exactly two React islands (theme toggle + contact form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    expect(html).toContain('aria-label="Switch to dark mode"')
  })

  it('contains the footer columns, socials, copyright and Component Dock credit', () => {
    expect(html).toContain('<footer')
    for (const title of ['About', 'Solutions', 'Why Strive', 'Resources', 'Company']) {
      expect(html).toContain(`>${title}</h3>`)
    }
    expect(html).toMatch(/Copyright © \d{4} Strive\. All rights reserved\./)
    expect(html).toContain('Terms &amp; Conditions')
    expect(html).toContain('>Privacy Policy</a>')
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the coral brand tokens and the Raleway font into the stylesheet', () => {
    expect(css).not.toBe('')
    // Brand coral: buttons/metrics/accents #ff926b, lighter #ffa585.
    expect(css).toContain('#ff926b')
    expect(css).toContain('#ffa585')
    // Ink headings + night footer + paper/mist bands.
    expect(css).toContain('#000000')
    expect(css).toContain('#262626')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('#f9f9f9')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts (display + body).
    expect(css).toContain('Raleway')
  })
})
