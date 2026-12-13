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
    expect(html).toContain('<title>OnePage — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800')
    expect(html).toContain(
      'a free one-page app landing template with a hero, feature cards, an about split, and a footer, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, four anchors, toggle)', () => {
    expect(flat).toContain('>OnePage</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#features', '#about', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'About', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb and the CTA', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('One Page, Infinite Possibilities')
    expect(flat).toContain(
      'Build a stunning single page website that tells your whole story — services, products, apps, or SaaS.',
    )
    expect(flat).toContain('>Get Started</a>')
    expect(flat).toContain('href="#features"')
    // Hand-merged ButtonLink class (real twMerge resolution keeps h-10 text-sm).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-white px-9 py-3.5 text-primary-600 hover:bg-primary-50',
    )
    expect(flat).toContain('linear-gradient(135deg, #a5b4fc 0%, #4f46e5 45%, #4338ca 100%)')
  })

  it('renders the features section with three cards and lucide geometry', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('>Why OnePage</p>')
    expect(flat).toContain('>Everything You Need, One Page</h2>')
    for (const title of ['Lightning Fast', 'Fully Responsive', 'Easy to Customize']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // Card's shared class set hand-merged with the per-card modifier.
    expect(flat).toContain(
      'rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 p-8 text-center',
    )
    // lucide gauge path, smartphone rect + dot, sliders track paths.
    expect(flat).toContain('d="M3.34 19a10 10 0 1 1 17.32 0"')
    expect(flat).toContain('<rect x="5" y="2" width="14" height="20" rx="2" ry="2"')
    expect(flat).toContain('d="M10 5H3"')
    expect(flat.match(/lorem ipsum/gi)?.length).toBeGreaterThanOrEqual(4)
  })

  it('renders the about split with heading, blurb, CTA and seeded image', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>About OnePage</p>')
    expect(flat).toContain('>Designed to Convert</h2>')
    expect(flat).toContain('>Learn More</a>')
    expect(flat).toContain('href="#contact"')
    expect(flat).toContain('https://picsum.photos/seed/onepage-1/640/480')
    expect(flat).toContain('alt="One Page website preview"')
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-primary-500 px-8 py-3 text-white hover:bg-primary-600',
    )
  })

  it('renders the footer with columns, socials, copyright and credit', () => {
    expect(flat).toContain('>Product</h3>')
    expect(flat).toContain('>Company</h3>')
    expect(flat).toContain('>Support</h3>')
    expect(flat).toContain('aria-label="Product"')
    expect(flat).toContain('aria-label="Company"')
    expect(flat).toContain('aria-label="Support"')
    expect(flat.match(/© \d{4} OnePage\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three socials in the footer.
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    expect(flat).toContain('href="https://github.com"')
    expect(flat).toContain('href="https://x.com"')
    expect(flat).toContain('href="https://linkedin.com"')
  })

  it('ships exactly one React island (Navbar — client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
  })

  it('generates the onepage tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Indigo primary ramp (design keys on it — the app redeclares it after
    // the shared tokens.css, so later @theme wins).
    expect(css).toContain('#4f46e5')
    expect(css).toContain('#4338ca')
    expect(css).toContain('#a5b4fc')
    expect(css).toContain('#1f2937')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Font declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Poppins')
  })
})
