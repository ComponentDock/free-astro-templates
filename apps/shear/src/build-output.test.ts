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
 * scratch census script (`shear-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Shear — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a photo hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the drawer (aria-label "Mobile") is client-only (closed on load).
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0)

    // Two inline scripts: the island loader + the island runtime polyfill.
    // No head theme script (the reference persists nothing).
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly two client:load islands — Navbar and NewsletterForm', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime).
    for (const name of ['Navbar', 'NewsletterForm']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the closed drawer and the untouched newsletter shell ship;
    // no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(html, '>☾<')).toBe(1) // LIGHT default — no sun yet
    expect(count(html, '>☀<')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the newsletter shell
    expect(count(html, '<input')).toBe(1)
    expect(count(flat, '>Send<')).toBe(1)
    expect(count(html, 'noValidate')).toBe(0) // the reference wires none
    expect(count(html, 'aria-invalid')).toBe(0) // no validation in this design
    expect(count(flat, 'Please enter your email')).toBe(0)
  })

  it('composes the eight sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(8)
    // The CTA band carries NO id in the reference; the footer's `#contact`
    // lives on the <footer>.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'welcome',
      'services',
      'styles',
      'about',
      'testimonials',
      'blog',
    ])
    // Section markers in document order.
    const markers = [
      'More Than Just A Haircut',
      'Welcome To Shear!',
      'Services &amp; Pricing',
      'More Hair Styles',
      'More Services',
      'Our Top Client Says',
      'Our Blog',
      'Quality Haircut',
      'Copyright ©',
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure and content', () => {
    const texts = (tag: string) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) =>
        (match[1] ?? '')
          .replace(/<[^>]+>/g, '')
          .replace(/&#x27;/g, "'")
          .replace(/&amp;/g, '&')
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['More Than Just A Haircut'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    expect(texts('h2')).toEqual([
      'Welcome To Shear!',
      'Services & Pricing',
      'More Hair Styles',
      'More Services',
      'Our Top Client Says',
      'Our Blog',
      'Quality Haircut',
    ])

    // 3 plans + 3 styles + 6 services + 3 posts + 4 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(19)
    expect(texts('h3')).toEqual([
      'Haircut',
      'Hair Styling',
      'Hair Scalp Care',
      'Beard Shaving',
      'Crew Cut',
      'Beard Trim',
      'Hair Cut',
      'Facial & Body Care',
      'Massages',
      'Shaving',
      'Shampoo',
      'Hair Styling',
      '7 Best Haircuts for Summer',
      '4 Grooming Habits Every Man Should Own',
      'Why You Should Visit the Barbershop Today',
      'About Us',
      'Quick Links',
      'Newsletter',
      'Connect',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Learn More')).toBe(2) // hero + welcome pills
    expect(count(flat, 'Contact Us Now')).toBe(1)
    expect(count(flat, 'years in excellent service')).toBe(1)
    expect(count(flat, '$50.00 only')).toBe(3)
    for (const price of ['$29.00', '$10.00', '$32.00', '$23.00', '$54.00']) {
      expect(count(flat, price)).toBe(3) // one row per plan card
    }
    expect(count(flat, 'July 17, 2019 · Admin')).toBe(3)
    expect(count(flat, 'Services &amp; Pricing')).toBe(1)
    // Footer contact column.
    expect(count(flat, '34 Street Name, City Name Here, United States')).toBe(1)
    expect(count(flat, '+1 242 4942 290')).toBe(1)
    expect(count(flat, 'webmaster@free-templates.cc')).toBe(1)
    expect(count(flat, 'All rights reserved | Shear')).toBe(1)
    expect(count(flat, 'Copyright ©')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled).
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map: six #contact refs (CTA pill + navbar + footer brand + 3
    // socials… measured), no root links, no dead `#` anchors.
    expect(count(html, 'href="#contact"')).toBe(6)
    expect(count(html, 'href="#home"')).toBe(4)
    expect(count(html, 'href="#welcome"')).toBe(3)
    expect(count(html, 'href="#services"')).toBe(3)
    expect(count(html, 'href="#blog"')).toBe(2)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/shear/, test files included.)
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN or the marketplace footer — nothing else.
    const externals = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map(
      (match) => match[1],
    )
    expect([...new Set(externals)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the brand ramps, the fonts and seeded photos in the assets', () => {
    // Brand tokens from the spec, present in the built stylesheet.
    for (const token of ['#dc3545', '#b02a37', '#343a40', '#6c757d', '#f8f9fa']) {
      expect(css).toContain(token)
    }
    expect(css).toMatch(/--font-sans:"DM Sans"/)
    expect(css).toMatch(/--font-display:"DM Sans"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(css).toContain(':where(.dark')
    // Ten seeded photos (hero 1 + welcome 1 + styles 3 + services 1 + blog 3
    // + cta 1), never copied assets.
    expect(count(html, '<img')).toBe(10)
    expect(count(html, 'picsum.photos/seed/shear-')).toBe(10)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference authors none
    expect(count(html, 'rel="preload"')).toBe(0)
    // Geometry: 17 inline SVGs (16 static + the island hamburger), 6 circles
    // (Scissors ×2 cards, the MapPin dot, the Sparkles dot), 2 rects (the
    // SprayCan can, the Mail envelope); the three social marks are the only
    // filled roots.
    expect(count(html, '<svg')).toBe(17)
    expect(count(html, '<circle')).toBe(6)
    expect(count(html, '<rect')).toBe(2)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    // The three static CTA pills ship the shared ButtonLink primary/md
    // `cn()` merge result verbatim.
    expect(
      count(
        flat,
        'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full px-8 uppercase tracking-wide',
      ),
    ).toBe(3)
    // Entity profile: two authored ampersands (plan heading + service
    // title), three typographic apostrophes in the Haircut plan rows, one
    // raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(2)
    expect(count(html, '&#39;')).toBe(3)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
