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
    expect(html).toContain('<title>Vantix — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/vantix-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Josefin+Sans')
    expect(html).toContain('family=Mulish')
  })

  it('contains the navbar shell (brand, four anchors, quote button, toggle)', () => {
    expect(flat).toContain('>Vantix</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#services', '#about', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Services', 'About', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Get Free Quote</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb, CTA and photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('We provide best IT solution')
    expect(flat).toContain('Naxly brings the power of data science')
    expect(flat).toContain('https://picsum.photos/seed/vantix-hero/640/560')
    // The hero CTA shares its accessible name with the navbar pill — count
    // both occurrences of the merged ButtonLink markup.
    expect(flat.match(/>Get Free Quote<\/a>/g)).toHaveLength(2)
  })

  it('renders the services section with three cards and lucide geometry', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('aria-label="Services"')
    expect(flat).toContain('IT solutions for startup and enterprises')
    for (const title of ['Managed IT services', 'Backup and recovery', 'Cyber security']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide ServerCog (first + server-box paths).
    expect(flat).toContain('d="m10.852 14.772-.383.923"')
    expect(flat).toContain(
      'd="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5"',
    )
    // lucide DatabaseBackup (ellipse + arrow path).
    expect(flat).toContain('<ellipse cx="12" cy="5" rx="9" ry="3"')
    expect(flat).toContain(
      'd="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16"',
    )
    // lucide ShieldCheck (shield + tick).
    expect(flat).toContain('d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01')
    expect(flat).toContain('d="m9 12 2 2 4-4"')
  })

  it('renders the features section with its eyebrow, heading and two tiles', () => {
    expect(flat).toContain('aria-label="New features"')
    expect(flat).toContain('>New Features</p>')
    expect(flat).toContain('Grow your business fast.')
    for (const title of ['Engage Teammates', 'Level Up Productivity']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat.match(/>Learn More<\/a>/g)).toHaveLength(2)
    // lucide Users (three paths + circle).
    expect(flat).toContain('d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"')
    expect(flat).toContain('<circle cx="9" cy="7" r="4"')
    // lucide Rocket.
    expect(flat).toContain(
      'd="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"',
    )
  })

  it('renders the industries section with four cards', () => {
    expect(flat).toContain('aria-label="Industries"')
    expect(flat).toContain('IT services customized for your industry')
    // Titles carry `&`, escaped through the expression output (matches the
    // React reference's HTML).
    for (const title of [
      'Industries &amp; Manufacturing',
      'Education &amp; Health',
      'Retail &amp; Ecommerce',
      'Travel &amp; Hospitality',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide Factory, GraduationCap, ShoppingBag, Plane.
    expect(flat).toContain(
      'd="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"',
    )
    expect(flat).toContain('d="M21.42 10.922a1 1 0 0 0-.019-1.838')
    expect(flat).toContain('d="M3.103 6.034h17.794"')
    expect(flat).toContain(
      'd="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"',
    )
  })

  it('renders the CTA band with its heading and white pill', () => {
    expect(flat).toContain('aria-label="Call to action"')
    expect(flat).toContain('Innovative IT Solution for your Business &amp; Startup')
    expect(flat).toContain('>Get Started Now</a>')
    expect(flat).toContain('bg-primary-500')
  })

  it('renders the about section with photo, CTA and three stats', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('Vantix - Partner for Your Business')
    expect(flat).toContain('https://picsum.photos/seed/vantix-about/640/520')
    expect(flat).toContain('>Request a Quote</a>')
    for (const [value, label] of [
      ['2500+', 'Projects Completed'],
      ['350+', 'Happy Clients'],
      ['20+', 'Years of Experience'],
    ]) {
      expect(flat).toContain(`>${value}</dd>`)
      expect(flat).toContain(`>${label}</dd>`)
    }
  })

  it('renders the case studies with three cards', () => {
    expect(flat).toContain('aria-label="Case studies"')
    expect(flat).toContain('Some of Our Great Stuffs')
    expect(flat.match(/>Inspire Design Studio<\/h3>/g)).toHaveLength(3)
    expect(flat.match(/https:\/\/picsum\.photos\/seed\/vantix-case-/g)).toHaveLength(3)
    expect(flat.match(/alt="Case study \d preview"/g)).toHaveLength(3)
  })

  it('renders the footer with columns, contact info, socials and credit', () => {
    expect(flat).toContain('id="contact"')
    for (const column of ['About Us', 'Contact Info', 'Important Link', 'Newsletter']) {
      expect(flat).toContain(`>${column}</h2>`)
    }
    expect(flat).toContain('600/B, South Bhadalta, Bagbazar')
    expect(flat).toContain('+1 234 567 890')
    expect(flat).toContain('hello@vantix.example')
    // lucide MapPin (path + circle), Phone (path), Mail (path + rect).
    expect(flat).toContain('<circle cx="12" cy="10" r="3"')
    expect(flat).toContain(
      'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
    )
    expect(flat).toContain('d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
    expect(flat).toContain('aria-label="Newsletter signup"')
    expect(flat).toContain('placeholder="Email Address"')
    expect(flat.match(/>Subscribe<\/button>/g)).toHaveLength(1)
    expect(flat.match(/Copyright © \d{4} Vantix\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('Made with <span aria-hidden="true">♥</span> by Vantix')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    expect(flat.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
  })

  it('ships exactly two React islands (navbar, newsletter form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
  })

  it('generates the vantix tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Pink brand scale keyed on primary-500 (#ff4495).
    expect(css).toContain('#ff4495')
    expect(css).toMatch(/#f01f7c\b|#d11264\b/)
    // Navy / violet dark sections and light section backgrounds.
    expect(css).toContain('#232f55')
    expect(css).toContain('#140c40')
    expect(css).toContain('#f9f9ff')
    // Body token — lightningcss shortens #999999 → #999.
    expect(css).toMatch(/#999999\b|#999\b/)
    // Declared-but-unused accents still ship (@theme static).
    expect(css).toContain('#4cd3e3')
    expect(css).toContain('#f0e9ff')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts.
    expect(css).toContain('Josefin Sans')
    expect(css).toContain('Mulish')
  })
})
