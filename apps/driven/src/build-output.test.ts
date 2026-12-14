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
    expect(html).toContain('<title>Driven — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Poppins')
    expect(html).toContain('family=Roboto')
    expect(html).toContain(
      'a free app landing template with a hero, feature tiles, who-can-use cards, pricing plans, a call to action, and a newsletter, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, four anchors, pill, toggle)', () => {
    expect(flat).toContain('>Driven</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#features', '#pricing', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'Pricing', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Get started</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb, CTAs and banner image', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Drive More Customers')
    expect(flat).toContain('>Through Digital</span>')
    expect(flat).toContain('>Get Started</a>')
    expect(flat).toContain('>Sign up for free</a>')
    expect(flat).toContain('https://picsum.photos/seed/driven-hero/560/640')
    // Hand-merged ButtonLink class sets (real twMerge resolution keeps
    // h-10 text-sm; base rounded-lg / px-4 / font-medium drop).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-md bg-white px-9 py-3.5 font-semibold text-primary-400 shadow-lg transition-colors hover:bg-gray-100',
    )
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-md border border-white bg-transparent px-9 py-3.5 font-semibold text-white transition-colors hover:bg-white/10',
    )
  })

  it('renders the feature tiles with three volunteer tiles and the featured stats', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('bg-mist py-20')
    expect(flat.match(/>A Volunteer<\/h3>/g)).toHaveLength(6) // 3 tiles + 3 who-can-use cards
    expect(flat).toContain('>Featured</h2>')
    expect(flat).toContain('>50k</p>')
    expect(flat).toContain('>Total Volunteers</p>')
    expect(flat).toContain('>100k</p>')
    expect(flat).toContain('>Successful Missions</p>')
    expect(flat).toContain('>Learn More')
    // lucide HeartHandshake geometry (three tiles).
    expect(flat.match(/d="M19.414 14.414C21 12.828/g)).toHaveLength(3)
    // lucide ArrowRight geometry on the Learn More link.
    expect(flat).toContain('d="M5 12h14"')
    expect(flat).toContain('d="m12 5 7 7-7 7"')
  })

  it('renders the about split with heading, CTAs and image', () => {
    expect(flat).toContain('aria-label="About"')
    expect(flat).toContain('Right people at the')
    expect(flat).toContain('>Right time.</span>')
    expect(flat).toContain('>Get Started</a>')
    expect(flat).toContain('>Sign Up Free</a>')
    expect(flat).toContain('https://picsum.photos/seed/driven-about/560/420')
    // Gradient + outline ButtonLink sets (twMerge-resolved).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm rounded-md bg-gradient-to-r from-primary-500 to-accent-400 px-9 py-3.5 font-semibold text-white transition-opacity hover:opacity-90',
    )
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm rounded-md border border-gray-300 bg-white px-9 py-3.5 font-semibold text-ink transition-colors hover:border-primary-400 hover:text-primary-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100',
    )
  })

  it('renders the who-can-use section with three icon cards', () => {
    expect(flat).toContain('aria-label="Who can use"')
    expect(flat).toContain('>Who can use Driven?</h2>')
    // lucide Users / Briefcase / GraduationCap geometry.
    expect(flat).toContain('d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"')
    expect(flat).toContain('<circle cx="9" cy="7" r="4"')
    expect(flat).toContain('d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"')
    expect(flat).toContain('<rect x="2" y="6" width="20" height="14" rx="2"')
    expect(flat).toContain(
      'd="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"',
    )
  })

  it('renders the mobile split with heading, CTAs and image', () => {
    expect(flat).toContain('aria-label="Mobile application"')
    expect(flat).toContain('Easy to Use')
    expect(flat).toContain('>Mobile Application</span>')
    expect(flat).toContain('>Get Started</a>')
    expect(flat).toContain('>Sign Up Free</a>')
    expect(flat).toContain('https://picsum.photos/seed/driven-mobile/560/420')
  })

  it('renders the pricing section with three plans and Check rows', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Simple Pricing</h2>')
    expect(flat.match(/>Business<\/h3>/g)).toHaveLength(3)
    for (const price of ['$50.00', '$60.00', '$80.00']) {
      expect(flat).toContain(`>${price}</span>`)
    }
    expect(flat.match(/>Choose Plan<\/a>/g)).toHaveLength(3)
    expect(flat.match(/24\/7 Support/g)).toHaveLength(3)
    // lucide Check geometry (18 rows across the three plans).
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(18)
    // Pricing ButtonLink set (twMerge-resolved: h-10 mt-9 w-full survive).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 mt-9 w-full rounded-md bg-gradient-to-r from-primary-500 to-accent-400 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90',
    )
  })

  it('renders the CTA section with heading and buttons on the lavender band', () => {
    expect(flat).toContain('aria-label="Call to action"')
    expect(flat).toContain('>Very Useful &amp; Friendly</h2>')
    expect(flat).toContain('>Get Started</a>')
    expect(flat).toContain('>Sign up for free</a>')
    expect(flat).toContain('bg-lavender py-20')
  })

  it('renders the footer with columns, socials, copyright and credit', () => {
    expect(flat).toContain('id="contact"')
    for (const heading of ['About Us', 'Contact Info', 'Important Link', 'Newsletter']) {
      expect(flat).toContain(`>${heading}</h2>`)
    }
    expect(flat).toContain('Your address goes here, your demo address. Bangladesh.')
    expect(flat).toContain('href="tel:+888****8899"')
    expect(flat).toContain('href="mailto:info@driven.dev"')
    expect(flat).toContain('placeholder="Email Address"')
    expect(flat.match(/>Subscribe<\/button>/)).not.toBeNull()
    expect(flat.match(/© \d{4} Driven\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three socials in the footer (inline brand SVG paths).
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    expect(flat).toContain('href="https://github.com"')
    expect(flat).toContain('href="https://x.com"')
    expect(flat).toContain('href="https://linkedin.com"')
    // lucide MapPin / Phone / Mail geometry in Contact Info.
    expect(flat).toContain(
      'd="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"',
    )
    expect(flat).toContain('<circle cx="12" cy="10" r="3"')
    expect(flat).toContain(
      'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
    )
    expect(flat).toContain('d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
  })

  it('ships exactly two React islands (Navbar, NewsletterForm, client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // Newsletter island: lucide Send geometry ships with the SSR'd island.
    expect(flat).toContain(
      'd="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"',
    )
    // Navbar island initial state: lucide Moon geometry.
    expect(flat).toContain(
      'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
    )
  })

  it('generates the driven tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Blue primary ramp (brand #0ab6ff), accent gradient end, light
    // section backgrounds, muted text and ink.
    expect(css).toContain('#0ab6ff')
    expect(css).toContain('#0e4968')
    expect(css).toContain('#57ddff')
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('#f0e9ff')
    expect(css).toContain('#7f7f7f')
    expect(css).toContain('#1a1a1a')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Poppins')
    expect(css).toContain('Roboto')
  })
})
