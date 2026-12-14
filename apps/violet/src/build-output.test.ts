// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the coverage
 * provider, so the static page is verified where it actually ships — in
 * `dist/` (see docs/verification.md). If the build has not run yet, this
 * test runs it first, so `npx vitest run` is self-contained.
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
    expect(html).toContain('<title>Violet — Startup Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Open+Sans')
    expect(html).toContain('family=Roboto')
    expect(html).toContain(
      'a free startup landing template with a gradient hero, feature cards, a testimonial, a team grid, a contact band with a used-worldwide map, and a footer, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, five anchors, toggle)', () => {
    expect(flat).toContain('>Violet</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#features', '#testimonials', '#team', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'Testimonials', 'Team', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, subheading and the Discover pill', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Choose a powerful design for your Start-up')
    expect(flat).toContain('Get your freebie template now!')
    expect(flat).toContain('>Discover</a>')
    // lucide Rocket geometry.
    expect(flat).toContain(
      'd="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"',
    )
    expect(flat).toContain(
      'd="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"',
    )
  })

  it('renders the features section with three cards and Read More links', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('>Discover the features</h2>')
    expect(flat).toContain('>We are young but bold<')
    for (const title of ['Brand Identity', 'Online Marketing', 'Social Media']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat.match(/>Read More</g)).toHaveLength(3)
    // lucide Palette (blob + 4 filled dots), Megaphone, Share2 (3 circles
    // + 2 crossing lines) and ArrowRight geometry.
    expect(flat).toContain(
      'd="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"',
    )
    expect(flat.match(/fill="currentColor"><\/circle>/g)).toHaveLength(4)
    expect(flat).toContain(
      'd="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"',
    )
    expect(flat.match(/<circle cx="18" cy="5" r="3"/g)).toHaveLength(1)
    expect(flat.match(/<line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/g)).toHaveLength(1)
    expect(flat).toContain('d="m12 5 7 7-7 7"')
  })

  it('renders the testimonials section with the quote and the reviewer', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('>They are the best</h2>')
    expect(flat).toContain('It is a long established fact that a reader will be distracted')
    expect(flat).toContain('>Chriss Turner</div>')
    expect(flat).toContain('>CEO Enterprise</div>')
    // lucide Quote geometry (both marks).
    expect(flat).toContain(
      'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
    )
    expect(flat).toContain(
      'd="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
    )
  })

  it('renders the team section with three member cards', () => {
    expect(flat).toContain('id="team"')
    expect(flat).toContain('>We build a strong team of great people</h2>')
    for (const member of [
      'Maya Chen',
      'Jonas Weber',
      'Ava Patel',
      'Creative Director',
      'Lead Developer',
      'Marketing Lead',
    ]) {
      expect(flat).toContain(member)
    }
    expect(flat.match(/https:\/\/picsum\.photos\/seed\/violet-team-\d\/400\/300/g)).toHaveLength(3)
  })

  it('renders the contact section with details and the used-worldwide band', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>Get in touch, send us an e-mail or call us</h2>')
    expect(flat).toContain('href="mailto:hello@violet.app"')
    expect(flat).toContain('href="tel:+155****2026"')
    expect(flat).toContain('+1 (555) 013-2026')
    expect(flat).toContain('aria-label="Used worldwide"')
    expect(flat).toContain('>Used worldwide</h3>')
    expect(flat).toContain(
      'background-image: radial-gradient(circle, #9b8aff 1.5px, transparent 1.5px)',
    )
    for (const city of ['New York', 'London', 'Dubai', 'Singapore']) {
      expect(flat).toContain(`>${city}</span>`)
    }
    // lucide MapPin ×4 + Mail rect + Phone geometry.
    expect(
      flat.match(
        /d="M20 10c0 4\.993-5\.539 10\.193-7\.399 11\.799a1 1 0 0 1-1\.202 0C9\.539 20\.193 4 14\.993 4 10a8 8 0 0 1 16 0"/g,
      ),
    ).toHaveLength(4)
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
    expect(flat).toContain(
      'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
    )
  })

  it('renders the footer with widget columns, socials, copyright and credit', () => {
    expect(flat).toContain('>Product</h3>')
    expect(flat).toContain('>Company</h3>')
    expect(flat).toContain('>Support</h3>')
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    expect(flat).toContain('href="https://github.com"')
    expect(flat).toContain('href="https://x.com"')
    expect(flat).toContain('href="https://linkedin.com"')
    expect(flat.match(/© \d{4} Violet\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
  })

  it('ships exactly one React island (Navbar, client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    // Navbar island initial state: lucide Moon geometry.
    expect(flat).toContain(
      'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
    )
  })

  it('generates the violet tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Purple primary ramp (brand #9b8aff), blue accent, muted text, ink.
    expect(css).toContain('#9b8aff')
    expect(css).toContain('#6e5de0')
    expect(css).toContain('#6ebdfe')
    expect(css).toContain('#7c8d93')
    expect(css).toContain('#0b1033')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Open Sans')
    expect(css).toContain('Roboto')
  })
})
