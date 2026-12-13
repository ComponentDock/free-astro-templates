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
    expect(html).toContain('<title>Synapse — SaaS Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800')
    expect(html).toContain('family=Roboto:wght@400;500;700')
    expect(html).toContain(
      'a free SaaS landing template with a hero, how-it-works tiles, CTA splits, pricing, testimonials, and a footer, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, five anchors, Free Trial, toggle)', () => {
    expect(flat).toContain('>Synapse</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#about', '#services', '#pricing', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About', 'Services', 'Pricing', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Free Trial</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb and the two CTAs', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Mass People Oriented Software')
    expect(flat).toContain(
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    )
    expect(flat).toContain('>Get Started</a>')
    expect(flat).toContain('>Download</a>')
    expect(flat).toContain('href="#screenshots"')
    // Hand-merged ButtonLink classes (real twMerge resolution keeps h-10 text-sm).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-white px-9 py-3.5 text-primary-600 hover:bg-primary-50',
    )
    expect(flat).toContain(
      'h-10 text-sm rounded-full border-2 border-white/70 bg-transparent px-9 py-3.5 text-white hover:bg-white/10',
    )
    expect(flat).toContain('linear-gradient(135deg, #62ddff 0%, #3bacf0 45%, #4dabff 100%)')
  })

  it('renders the how-it-works tiles with lucide geometry', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>Stunning Visuals</p>')
    expect(flat).toContain('>How It work for you</h2>')
    for (const title of ['Easy to use', 'Unlimited Colors', 'Unique Features']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide rocket path, palette dots, sparkles star + circle.
    expect(flat).toContain('d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11')
    expect(flat).toContain('<circle cx="13.5" cy="6.5" r="0.5"')
    expect(flat).toContain('<circle cx="4" cy="20" r="2"')
  })

  it('renders the CTA splits (two blue, one inverted) with the heading', () => {
    expect(flat.match(/We've made a life that will change you/g)).toHaveLength(3)
    expect(flat).toContain('We are here to listen from you deliver exellence.')
    expect(flat.match(/>Get Started Now<\/a>/g)).toHaveLength(3)
    expect(flat).toContain('https://picsum.photos/seed/synapse-cta/640/480')
    // The inverted (second) split puts the image on the right.
    expect(flat).toContain('lg:order-2')
    expect(flat).toContain('aria-label="Call to action"')
  })

  it('renders the screenshots section with four seeded shots', () => {
    expect(flat).toContain('id="screenshots"')
    expect(flat).toContain('>Unique Screens that work perfectly</h2>')
    for (let n = 1; n <= 4; n += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/synapse-screen-${n}/480/320`)
    }
  })

  it('renders the pricing section with three plans and Check rows', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Choose Your Price Plan</h2>')
    for (const [name, price] of [
      ['Real Basic', '$39'],
      ['Real Standard', '$69'],
      ['Real Premium', '$99'],
    ]) {
      expect(flat).toContain(`>${name}</h3>`)
      expect(flat).toContain(price)
    }
    expect(flat).toContain('Per Month</span>')
    // Hero's Get Started + three pricing CTAs share the exact label.
    expect(flat.match(/>Get Started<\/a>/g)).toHaveLength(4)
    // lucide check path on every feature row (4 rows × 3 plans).
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(12)
    // Featured card keeps the primary variant; the others take outline.
    expect(flat).toContain('border-primary-500 shadow-lg ring-2 ring-primary-500/30')
    expect(flat).toContain('dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800')
  })

  it('renders the testimonials with three quotes and star ratings', () => {
    expect(flat).toContain('aria-label="Testimonials"')
    expect(flat).toContain('>Feedback from Customers</h2>')
    for (const author of ['Mark Alviro Wiens', 'Lina Watson', 'Andy Smith']) {
      expect(flat).toContain(`>${author}</span>`)
    }
    expect(flat.match(/aria-label="5 out of 5 stars"/g)).toHaveLength(3)
    // lucide quote glyph (two paths) + the filled star path.
    expect(flat).toContain('d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1')
    expect(flat).toContain(
      'd="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756',
    )
    expect(flat.match(/fill="currentColor"/g)?.length).toBeGreaterThanOrEqual(15)
  })

  it('renders the impress band with the demo CTA and seeded wash', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>Got Impressed to our features?</h2>')
    expect(flat).toContain('>Request Free Demo</a>')
    expect(flat).toContain("url('https://picsum.photos/seed/synapse-impress/1600/700')")
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-white px-10 py-3.5 text-primary-600 hover:bg-primary-50',
    )
  })

  it('renders the footer with columns, socials, copyright and credit', () => {
    expect(flat).toContain('>Product</h3>')
    expect(flat).toContain('>Company</h3>')
    expect(flat).toContain('>Support</h3>')
    expect(flat).toContain('aria-label="Product"')
    expect(flat.match(/© \d{4} Synapse\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three socials in the footer.
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
  })

  it('ships exactly one React island (Navbar — client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
  })

  it('generates the synapse tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Blue primary ramp (design keys on it — the app redeclares it after
    // the shared tokens.css, so later @theme wins).
    expect(css).toContain('#3bacf0')
    expect(css).toContain('#62ddff')
    expect(css).toContain('#4dabff')
    expect(css).toContain('#2e92d4')
    // Yellow accent + ink / paper surfaces (lightningcss shortens
    // `#222222` → `#222`; the prefix matches both forms).
    expect(css).toContain('#f8b600')
    expect(css).toContain('#222')
    expect(css).toContain('#f9f9ff')
    // Shared indigo must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#4f46e5')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Heebo')
    expect(css).toContain('Roboto')
  })
})
