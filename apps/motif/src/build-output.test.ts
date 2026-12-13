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
    expect(html).toContain('<title>Motif — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900')
    expect(html).toContain(
      'a free creative business landing template with services, features, portfolio, workflow, and a call-to-action, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, five anchors, Login, toggle)', () => {
    expect(flat).toContain('>Motif</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#about', '#services', '#portfolio', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About Us', 'Services', 'Portfolio', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Login</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb and the CTA', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('A Clean and Modern Template')
    expect(flat).toContain(
      'Etiam nec odio vestibulum est mattis effic iturut magna. Pellentesque sit am et tellus blandit. Etiam nec odio vestibul.',
    )
    expect(flat).toContain('>Get your freebie template now!</a>')
    // Hand-merged ButtonLink classes (real twMerge resolution keeps h-10 text-sm).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-white px-10 py-3.5 text-primary-500 hover:bg-primary-50',
    )
    expect(flat).toContain("url('https://picsum.photos/seed/motif-hero/1600/900')")
  })

  it('renders the highlights with six numbered cards and lucide geometry', () => {
    expect(flat).toContain('aria-label="Highlights"')
    for (const title of [
      'No1 in Sales!',
      'Online Marketing',
      'Modern Design',
      'Easy Customize',
      'Fast Performance',
      'Great Support',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (let n = 1; n <= 6; n += 1) {
      expect(flat).toContain(`${String(n).padStart(2, '0')}.`)
    }
    // lucide badge-check (first path), palette dot, chart-line axis.
    expect(flat).toContain('d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0')
    expect(flat).toContain('<circle cx="13.5" cy="6.5" r="0.5"')
    expect(flat).toContain('d="M3 3v16a2 2 0 0 0 2 2h16"')
  })

  it('renders the clients band with the heading and six seeded logos', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>All our clients love our work</h2>')
    for (let n = 1; n <= 6; n += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/motif-client-${n}/240/120`)
    }
  })

  it('renders the services with three cards and lucide geometry', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('>What you get if you start your business with us</h2>')
    for (const title of ['Development', 'Design', 'SEO']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide code-xml (both alias paths), pen-tool (capital M), search circle.
    expect(flat).toContain('d="m18 16 4-4-4-4"')
    expect(flat).toContain('d="m14.5 4-5 16"')
    expect(flat).toContain('d="M15.707 21.293a1 1 0 0 1-1.414 0')
    expect(flat).toContain('<circle cx="11" cy="11" r="8"')
  })

  it('renders the feature cards with four value props', () => {
    expect(flat).toContain('aria-label="Features"')
    for (const title of [
      'No1 in Sales!',
      'Documentation inside',
      'Modern Design',
      'Marketing Strategist',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide rocket path + target rings.
    expect(flat).toContain('d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11')
    expect(flat).toContain('<circle cx="12" cy="12" r="10"')
  })

  it('renders the portfolio with six seeded project cards', () => {
    expect(flat).toContain('id="portfolio"')
    expect(flat).toContain('>See our Online Portfolio</h2>')
    for (let n = 1; n <= 6; n += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/motif-work-${n}/600/480`)
    }
    expect(flat).toContain('>DFR Corp. Branding</span>')
    expect(flat).toContain('>Orbit Print Pack</span>')
  })

  it('renders the workflow with four numbered steps', () => {
    expect(flat).toContain('aria-label="Workflow"')
    expect(flat).toContain('>This is how we work on Projects</h2>')
    for (const title of [
      'This is the first step',
      'This is the second step',
      'This is the third step',
      'This is the fourth step',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // Step badges ship trimmed: `>1.</span>` (the highlights numerals are
    // two-digit, so the `>` prefix disambiguates them).
    expect(flat).toContain('>1.</span>')
    expect(flat).toContain('>4.</span>')
  })

  it('renders the call-to-action band', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('Give us a shout')
    expect(flat).toContain('>Are you Ready to have a Talk?</h2>')
    expect(flat).toContain('>Contact Us</a>')
    expect(flat).toContain("url('https://picsum.photos/seed/motif-cta/1600/700')")
  })

  it('renders the footer with columns, socials, copyright and credit', () => {
    expect(flat).toContain('>About Motif</h3>')
    expect(flat).toContain('>Fast links</h3>')
    expect(flat).toContain('>Blog</h3>')
    expect(flat).toContain('>Contact Info</h3>')
    expect(flat).toContain('href="#about-us"')
    expect(flat).toContain('43 Raymouth Rd. Baltemoer, London 3910')
    expect(flat).toContain('+1 (123) 456-7890')
    expect(flat).toContain('info@motif.com')
    expect(flat).toContain('Why we love stock photos')
    expect(flat.match(/Copyright © \d{4} Motif\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('Made with <span aria-hidden="true">♥</span> by Motif')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three inverted socials in the footer.
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    // lucide map-pin circle + mail rect.
    expect(flat).toContain('<circle cx="12" cy="10" r="3"')
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
  })

  it('ships exactly one React island (Navbar — client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
  })

  it('generates the motif tokens and font into the stylesheet', () => {
    expect(css).not.toBe('')
    // Blue primary ramp (design keys on it — the app redeclares it after
    // the shared tokens.css, so later @theme wins).
    expect(css).toContain('#4a7aec')
    expect(css).toContain('#b9caf8')
    expect(css).toContain('#273f8f')
    // ink / muted / paper surfaces.
    expect(css).toContain('#211b31')
    expect(css).toContain('#404551')
    expect(css).toContain('#f1f2f3')
    // Shared indigo must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#4f46e5')
    // Font declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Roboto')
  })
})
