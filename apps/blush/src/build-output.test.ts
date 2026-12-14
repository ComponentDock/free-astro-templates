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
    expect(html).toContain('<title>Blush — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Poppins')
    expect(html).toContain('family=Open+Sans')
    expect(html).toContain(
      'a free app landing template with a hero, a mobile-ready split, an FAQ accordion, stats, feature cards, pricing plans, and a footer, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, five anchors, pill, toggle)', () => {
    expect(flat).toContain('>Blush</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#about', '#features', '#pricing', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About', 'Features', 'Pricing', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Get the App</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
    // ButtonLink pill merged at SSR with the real tailwind-merge
    // (base inline-flex loses to `hidden`; sm:inline-flex re-enables it).
    expect(flat).toContain(
      'focus-visible:ring-primary-500/40 h-10 hidden rounded-full bg-primary-400 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-500 sm:inline-flex',
    )
  })

  it('renders the hero with headline, store buttons and device image', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Blush <span class="block text-primary-400">The App</span>')
    expect(flat).toContain('available on Google Store')
    expect(flat).toContain('available on Apple Store')
    expect(flat).toContain('https://picsum.photos/seed/blush-hero/560/640')
    // lucide Play (solid) + Apple geometry on the two pills.
    expect(flat).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
    expect(flat).toContain('d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472')
  })

  it('renders the about split with heading, four feature icons and images', () => {
    expect(flat).toContain('aria-label="About the app"')
    expect(flat).toContain('>Mobile ready</h2>')
    for (const label of ['Fast Setup', 'Secure', 'Smart Sync', 'Lovable Design']) {
      expect(flat).toContain(`>${label}</span>`)
    }
    expect(flat.match(/https:\/\/picsum\.photos\/seed\/blush-slide-\d\/360\/420/g)).toHaveLength(4)
    // lucide Rocket / Shield / Smartphone / Heart geometry.
    expect(flat).toContain(
      'd="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"',
    )
    expect(flat).toContain(
      'd="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"',
    )
    expect(flat).toContain('<rect x="6" y="2" width="12" height="20" rx="2" ry="2"')
    expect(flat).toContain(
      'd="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"',
    )
  })

  it('renders the FAQ with heading, accordion island and the map card', () => {
    expect(flat).toContain('aria-label="Frequently asked questions"')
    expect(flat).toContain('An app for Each &amp; Everyone')
    for (const question of [
      'How do I get started?',
      'Is Blush available on mobile?',
      'Can I cancel anytime?',
    ]) {
      expect(flat).toContain(`>${question}<`)
    }
    // Accordion island SSRs collapsed state.
    expect(flat.match(/aria-expanded="false"/g)).toHaveLength(3)
    expect(flat).toContain('m6 9 6 6 6-6')
    // Map card: dotted background + four MapPin markers.
    expect(flat).toContain(
      'background-image: radial-gradient(circle, #fa91b9 1.5px, transparent 1.5px)',
    )
    expect(flat).toContain('aria-label="Used worldwide"')
    expect(flat).toContain('>Used worldwide</h3>')
    for (const city of ['New York', 'London', 'Dubai', 'Singapore']) {
      expect(flat).toContain(`>${city}</span>`)
    }
    expect(
      flat.match(
        /d="M20 10c0 4\.993-5\.539 10\.193-7\.399 11\.799a1 1 0 0 1-1\.202 0C9\.539 20\.193 4 14\.993 4 10a8 8 0 0 1 16 0"/g,
      ),
    ).toHaveLength(4)
  })

  it('renders the stats band with five counters', () => {
    expect(flat).toContain('aria-label="Stats"')
    for (const label of [
      'Years of Experience',
      'Happy Clients',
      'Followers on FB',
      'Finished Projects',
      'Coffees a day',
    ]) {
      expect(flat).toContain(`>${label}</div>`)
    }
    for (const value of ['10', '+500', '17k', '132', '3']) {
      expect(flat).toContain(`font-bold text-accent-400">${value}</div>`)
    }
  })

  it('renders the features section with six cards and lucide geometry', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('>All the best features</h2>')
    for (const title of [
      'No1 in Sales!',
      'Online Marketing',
      'Modern Design',
      'Documented',
      'Easy to use',
      'Google Font',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // Award circle, Palette dots (filled), Zap + PenTool geometry.
    expect(flat).toContain('<circle cx="12" cy="8" r="6"')
    expect(flat.match(/fill="currentColor"><\/circle>/g)).toHaveLength(4)
    expect(flat).toContain('d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9')
    expect(flat).toContain('<circle cx="11" cy="11" r="2"')
  })

  it('renders the pricing section with three plans and Check rows', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Purchase App</h2>')
    expect(flat).toContain('font-bold text-primary-400">Free</span>')
    expect(flat).toContain('>$29</span>')
    expect(flat).toContain('>$59</span>')
    for (const tag of ['Beginner', 'Recommended', 'Always']) {
      expect(flat).toContain(`>${tag}</span>`)
    }
    expect(flat.match(/>Buy Now<\/a>/g)).toHaveLength(3)
    // lucide Check geometry: 4 + 5 + 5 rows across the three plans.
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(14)
    // Pricing ButtonLink set (twMerge-resolved: h-10 mt-9 w-full survive).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-9 w-full rounded-full bg-primary-400 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-500',
    )
  })

  it('renders the footer with store buttons, socials, copyright and credit', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('available on Google Store')
    expect(flat).toContain('available on Apple Store')
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    expect(flat).toContain('href="https://github.com"')
    expect(flat).toContain('href="https://x.com"')
    expect(flat).toContain('href="https://linkedin.com"')
    expect(flat.match(/© \d{4} Blush\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
  })

  it('ships exactly two React islands (Navbar, FaqAccordion, client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // Navbar island initial state: lucide Moon geometry.
    expect(flat).toContain(
      'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
    )
  })

  it('generates the blush tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Pink primary ramp (brand #ff4c8b), lime accent, muted text, ink.
    expect(css).toContain('#ff4c8b')
    expect(css).toContain('#fb397d')
    expect(css).toContain('#fa91b9')
    expect(css).toContain('#ccfa87')
    expect(css).toContain('#9597a6')
    expect(css).toContain('#292d4f')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Poppins')
    expect(css).toContain('Open Sans')
  })
})
