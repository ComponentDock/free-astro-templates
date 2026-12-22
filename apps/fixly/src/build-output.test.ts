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
 *
 * Every assertion below was measured against the real `dist/` output with a
 * scratch census script (`fixly-census.mjs`) before this file was written.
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

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose assertions */
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a light-first document with the template title, description and landmarks', () => {
    // Light is the DEFAULT: the exported HTML ships no `dark` class, and the
    // reference persists nothing — so NO inline theme script and no
    // localStorage reference ship at all.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Fixly — Auto Repair Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free auto repair shop template')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the drawer (with its #mobile-menu) is client-only.
    expect(count(html, '<nav')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
  })

  it('ships exactly two client:load islands — Navbar and Hero', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Navbar&quot;,&quot;value&quot;:true}"')).toBe(
      1,
    )
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Hero&quot;,&quot;value&quot;:true}"')).toBe(1)
    expect(count(html, 'component-url="/_astro/Navbar.')).toBe(1)
    expect(count(html, 'component-url="/_astro/Hero.')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(2)
    // Two inline scripts: the island loader + the island runtime polyfill.
    // No head theme script (the reference persists nothing).
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('composes ten sections with the reference ids in document order', () => {
    expect(count(html, '<section')).toBe(10)
    const ids = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    // Steps, Stats and Mechanics carry NO id in the reference.
    expect(ids).toEqual([
      'home',
      'about',
      'gallery',
      'appointment',
      'services',
      'testimonials',
      'blog',
    ])
    expect(count(html, 'id="testimonials"')).toBe(1)
    // The footer carries #contact.
    expect(count(html, '<footer id="contact"')).toBe(1)
  })

  it('ships the reference heading structure', () => {
    expect(count(html, '<h1')).toBe(1)
    expect(flat).toContain('Looking for the Right Vehicle Repair Service?')
    expect(count(html, '<h2')).toBe(14)
    expect(count(html, '<h3')).toBe(24)
    const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h2s).toEqual([
      'Contact Details',
      'Your Trusted Auto Repair &amp; Maintenance Experts',
      'Why Choose Us?',
      'Schedule Your Appointment Today!',
      'This is our some of the many auto repair services we offer',
      'Get Car Repair In Easy Steps',
      'Technical Statistics',
      'Expert Mechanics',
      'Happy Customers',
      'Recent From Blog',
      'Fixly Auto Repair Shop',
      'Services',
      'Recent Posts',
      'Have a Questions?',
    ])
  })

  it('ships the top bar, hero copy, stats values and section copy', () => {
    // Top bar
    expect(flat).toContain('Monday - Friday 8:00AM-8:00PM')
    expect(flat).toContain('Call Us: +2 392 3929 210')
    expect(flat).toContain('href="tel:+239****9210"')
    expect(count(html, 'tel:')).toBe(1)
    expect(count(html, 'mailto:')).toBe(0)
    // Hero (first slide ships; slide 2 is client-rendered state)
    expect(flat).toContain('Welcome to Fixly Auto Repair Shop')
    expect(flat).not.toContain('Best Auto Repair Shop and Maintenance Services')
    expect(flat).toContain('Make An Appointment')
    expect(flat).toContain('See Services')
    // Intro / why us / appointment / services / steps
    expect(flat).toContain('Contact Details')
    expect(flat).toContain('Your Trusted Auto Repair')
    expect(flat).toContain('Why Choose Us?')
    expect(flat).toContain('Expert Mechanics')
    expect(flat).toContain('Convenient Place')
    expect(flat).toContain('Modern Equipments')
    expect(flat).toContain('Schedule Your Appointment Today!')
    expect(flat).toContain('This is our some of the many auto repair services we offer')
    expect(flat).toContain('General Auto Repair &amp; Maintenance')
    expect(flat).toContain('Brake Repair and Replacement')
    expect(flat).toContain('Oil Change')
    expect(flat).toContain('Computer Diagnostic Testing')
    expect(flat).toContain('Get Car Repair In Easy Steps')
    expect(flat).toContain('Get A Free Quote')
    expect(flat).toContain('Book Car Inspection')
    expect(flat).toContain('Get Your Car Fixed')
    // Stats: final values ship pre-formatted (3200 → "3,200+")
    expect(flat).toContain('Technical Statistics')
    expect(count(html, '>20</p>')).toBe(1)
    expect(count(html, '>3,200+</p>')).toBe(1)
    expect(count(html, '>98%</p>')).toBe(1)
    expect(count(html, '>100%</p>')).toBe(1)
    // Mechanics / testimonials / blog
    expect(flat).toContain('Expert Mechanics')
    expect(flat).toContain('Jason Smith')
    expect(flat).toContain('Jeffrey Rockenson')
    expect(flat).toContain('Happy Customers')
    expect(flat).toContain('Roger Scott')
    expect(count(html, 'aria-label="5 out of 5 stars"')).toBe(3)
    expect(flat).toContain('Recent From Blog')
    expect(flat).toContain('Aug. 5, 2026')
    expect(flat).toContain('Tips on How to Maintain Your Brand New Car')
    expect(flat).toContain('Read more')
    // Footer
    expect(flat).toContain('Fixly Auto Repair Shop')
    expect(flat).toContain('Have a Questions?')
    expect(flat).toContain('info@yourdomain.com')
    expect(flat).toContain('203 Fake St. Mountain View')
    expect(flat).toContain('© 2026 Fixly. All rights reserved.')
  })

  it('ships the reference anchor map and no dead-end links', () => {
    const anchors: Record<string, number> = {}
    for (const m of html.matchAll(/href="(#[^"]+)"/g)) {
      const href = m[1]!
      anchors[href] = (anchors[href] ?? 0) + 1
    }
    expect(anchors).toEqual({
      '#home': 2,
      '#about': 2,
      '#services': 9,
      '#gallery': 1,
      '#blog': 13,
      '#contact': 5,
      '#appointment': 3,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'id="footer"')).toBe(0)
  })

  it('ships the reference SSR interaction states', () => {
    // Dark toggle is text-only and starts on "Dark mode" (light default).
    expect(count(html, '>Dark mode<')).toBe(1)
    expect(count(html, '>Light mode<')).toBe(0)
    // Hamburger present, X + drawer live only after a click (client-side).
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    expect(count(html, 'Mobile menu')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(0)
    // Hero carousel: prev/next buttons server-render with slide 1.
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    // No forms anywhere in this design.
    expect(count(html, '<form')).toBe(0)
    expect(count(html, '<input')).toBe(0)
    expect(count(html, '<select')).toBe(0)
    expect(count(html, '<textarea')).toBe(0)
  })

  it('ships seeded photography as CSS backgrounds only — zero <img>', () => {
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(12)
    expect(count(html, 'src="https://picsum.photos/')).toBe(0)
    // 11 static CSS backgrounds + the island's SSR'd hero style attribute.
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([^'")\s]+)/g)].map((m) => m[1])
    expect(new Set(seeds)).toEqual(
      new Set([
        'fixly-hero-1/1920/1080&#x27;',
        'fixly-band/1920/600',
        'fixly-stats/1920/600',
        'fixly-mech-1/400/400',
        'fixly-mech-2/400/400',
        'fixly-person-1/200/200',
        'fixly-person-2/200/200',
        'fixly-person-3/200/200',
        'fixly-blog-1/600/400',
        'fixly-blog-2/600/400',
        'fixly-blog-3/600/400',
        'fixly-footer/1920/800',
      ]),
    )
  })

  it('ships the reference icon geometry and glyph states', () => {
    expect(count(html, '<svg')).toBe(61)
    expect(count(html, '<path')).toBe(102)
    expect(count(html, '<circle')).toBe(19)
    expect(count(html, '<rect')).toBe(5)
    expect(count(html, 'fill="none"')).toBe(77)
    expect(count(html, 'fill="currentColor"')).toBe(3) // the three footer brand marks
    expect(count(html, 'fill-accent')).toBe(15) // 3 cards × 5 stars
    expect(count(html, 'aria-hidden="true"')).toBeGreaterThan(0)
  })

  it('ships the reference entity profile', () => {
    expect(count(html, '&amp;')).toBe(5)
    expect(count(html, '&#x27;')).toBe(2) // the island's url('…') hero style attr
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    // The credit keeps its single space: "More templates at <a href=…".
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(count(flat, 'Component Dock')).toBe(1)
  })

  it('ships the merged static CTA class strings byte-identical to the reference', () => {
    // Shared ButtonLink base merged with the reference's overrides (the
    // repo's own cn() results — see the frontmatter of Intro / Steps /
    // AppointmentBand).
    const primary =
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 px-4 text-sm bg-brand text-white hover:bg-brand-dark'
    const outline =
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 px-4 text-sm'
    const bandWhite =
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-12 shrink-0 bg-white px-6 text-base text-brand hover:bg-white/90'
    expect(count(html, primary)).toBe(2) // Intro + Steps primary links
    expect(count(html, outline)).toBe(3) // Intro ×2 + Steps outline links
    expect(count(html, bandWhite)).toBe(1) // the appointment band override
    // The Hero island's shared Button (size lg) with the same brand override.
    expect(
      count(
        html,
        `${primary.slice(0, primary.indexOf('h-10 px-4'))}h-12 px-6 text-base bg-brand text-white hover:bg-brand-dark`,
      ),
    ).toBe(1)
    // The Hero island's outline ButtonLink keeps its white border override
    // (twMerge drops the gray border/text/bg in favor of the override).
    expect(
      count(
        html,
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border bg-transparent dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-12 border-white/40 px-6 text-base text-white hover:bg-white/10',
      ),
    ).toBe(1)
  })

  it('ships the app palette in the built stylesheet without the shared indigo', () => {
    expect(css).toContain('#e02f33') // brand red
    expect(css).toContain('#b81f23') // brand-dark
    expect(css).toContain('#1a508b') // navy accent
    expect(css).toContain('#212529') // ink
    expect(css).toContain('#6c757d') // mist
    expect(css).toContain('#f8f9fa') // paper
    expect(css).toContain('#111111') // coal
    // The shared indigo primary scale is redeclared away by the red scale.
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#4338ca')
    // Roboto replaces the shared Inter default.
    expect(css).toContain('Roboto')
    expect(css).not.toContain('Inter')
    expect(count(css, ':where(.dark')).toBe(18)
  })
})
