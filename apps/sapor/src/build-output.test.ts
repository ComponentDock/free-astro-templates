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
 * Every assertion below was measured against the real `dist/` output with
 * scratch census scripts before this file was written.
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

/** lightningcss shortens repeated-triplet hex (#999999 → #999) in some
 *  contexts — accept either form when asserting a token. */
function hasHex(css: string, hex: string) {
  const short =
    hex.length === 7 &&
    hex[1] === hex[3] &&
    hex[3] === hex[5] &&
    hex[2] === hex[4] &&
    hex[4] === hex[6]
      ? `#${hex.slice(1, 3)}`
      : null
  return css.includes(hex) || (short !== null && css.includes(short))
}

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose assertions */
  let flat = ''
  /** flat with `> ` / ` <` collapsed — for `>text</tag>` assertions
   *  (the .astro bands author their text on its own source line) */
  let tight = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a light static page with the template title, description and landmarks', () => {
    // Light theme, smooth scrolling — no dark class ships (this design
    // has no dark mode).
    expect(html).toContain('<html lang="en" class="scroll-smooth">')
    expect(html).toContain('<title>Sapor — Restaurant Template</title>')
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'an authentic Italian restaurant template')).toBe(1)
    // The meta description carries the raw apostrophe (attribute context).
    expect(count(html, "Chef's selections")).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, about, menu, testimonials, gallery (static) + reservations
    // (island) — the footer is a <footer>, not a <section>.
    expect(html.match(/<section/g)).toHaveLength(6)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // about, menu, testimonials, gallery (static) + reservations (island).
    expect(html.match(/<h2/g)).toHaveLength(5)
    // menu dishes 4 + footer columns 3.
    expect(html.match(/<h3/g)).toHaveLength(7)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The Navbar island only (the footer columns are plain h3s + uls).
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // footer contact list + Quick Links + Hours.
    expect(html.match(/<ul/g)).toHaveLength(3)
    // contact 3 + quick links 5 + hours 7.
    expect(html.match(/<li[ >]/g)).toHaveLength(15)
    // The two testimonial figures.
    expect(html.match(/<figure/g)).toHaveLength(2)
    expect(html.match(/<blockquote/g)).toHaveLength(2)
    // One Inter + Playfair Display stylesheet + both preconnects; the href
    // keeps its raw `&family=` / `&display=swap` separators.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, '&family=')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(
      count(
        html,
        'family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap',
      ),
    ).toBe(1)
  })

  it('ships the seeded lazy images of the reference (no preloads)', () => {
    expect(html.match(/<img/g)).toHaveLength(15)
    expect(count(html, 'src="https://picsum.photos/')).toBe(15)
    // The hero image sets no loading attribute, exactly like the reference.
    expect(count(html, 'loading="lazy"')).toBe(14)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, '/seed/sapor-1/1920/1080')).toBe(1)
    // 4 dish cards + 8 gallery tiles.
    expect(count(html, '/800/600')).toBe(12)
    // 2 testimonial avatars.
    expect(count(html, '/100/100')).toBe(2)
  })

  it('ships exactly three client:load islands in their empty SSR states', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    // No confirmation states ship: the reservation form and the
    // newsletter form are both SSR'd empty.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    // Navbar island SSR: transparent over the hero, closed hamburger.
    expect(count(html, 'data-variant="transparent"')).toBe(1)
    expect(count(html, 'data-variant="solid"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    // Closed hamburger ships the Menu geometry, never the X.
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // The always-present drawer ships hidden (twMerge keeps both classes).
    expect(
      count(
        html,
        'id="mobile-menu" class="border-t border-gray-100 bg-white px-4 py-4 lg:hidden hidden"',
      ),
    ).toBe(1)
    // React 19 SSR writes the form attribute camel-cased.
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'novalidate')).toBe(0)
  })

  it('renders the hero, about and menu bands with their content', () => {
    expect(count(tight, '>Welcome to Sapor</')).toBe(1)
    expect(count(tight, '>Authentic Italian Cuisine</h1>')).toBe(1)
    expect(count(flat, 'since 1985')).toBe(2) // hero sub + about paragraph
    // navbar island ×2 (desktop + drawer) + hero primary.
    expect(count(tight, '>Reserve a Table</a>')).toBe(3)
    expect(count(flat, 'Reserve a Table')).toBe(3)
    expect(count(tight, '>View Our Menu</a>')).toBe(1)
    expect(count(html, 'aria-label="Scroll down"')).toBe(1)
    // About
    expect(count(tight, '>A Family Tradition of Excellence</h2>')).toBe(1)
    expect(count(flat, 'Rossi family in 1985')).toBe(1)
    expect(count(flat, 'Years of Excellence')).toBe(1)
    expect(count(flat, 'Happy Guests')).toBe(1)
    expect(count(tight, '>4.9</span>')).toBe(1)
    // Menu — eyebrow, heading, four dishes, prices, featured badge
    expect(count(tight, '>Our Menu</')).toBe(1) // the eyebrow span (the
    // other "Our Menu" flat hit is the hero CTA's "View Our Menu")
    expect(count(tight, ">Chef's Selections</h2>")).toBe(1)
    expect(count(flat, 'Burrata')).toBe(2) // name + alt text
    expect(count(flat, 'Spaghetti alla Carbonara')).toBe(1)
    expect(count(flat, 'Branzino al Forno')).toBe(1)
    expect(count(flat, 'Tiramisu')).toBe(2) // name + alt text
    expect(count(flat, '>Chef&#39;s Pick<') + count(flat, ">Chef's Pick<")).toBe(1)
    expect(count(flat, '$18')).toBe(1)
    expect(count(flat, '$24')).toBe(1)
    expect(count(flat, '$38')).toBe(1)
    expect(count(flat, '$12')).toBe(1)
  })

  it('renders the testimonials with the star rows', () => {
    expect(count(html, 'Reviews &amp; Testimonials')).toBe(1)
    expect(count(flat, 'Sarah M.')).toBe(1)
    expect(count(flat, 'Michael R.')).toBe(1)
    expect(count(html, 'aria-label="5 out of 5 stars"')).toBe(2)
    // 5 stars × 2 figures.
    expect(count(html, 'M11.525 2.295a.53.53 0 0 1 .95 0')).toBe(10)
    expect(count(html, 'fill-current')).toBe(10)
    expect(count(html, '“')).toBe(2)
    expect(count(html, '”')).toBe(2)
  })

  it('renders the reservation island form with every field and no errors', () => {
    expect(count(tight, '>Make a Reservation</h2>')).toBe(1)
    expect(count(flat, 'Request Reservation')).toBe(1)
    // 7 reservation labels + the newsletter's sr-only label.
    expect(html.match(/<label/g)).toHaveLength(8)
    expect(html.match(/<input/g)).toHaveLength(5) // name/email/date/phone + newsletter
    expect(html.match(/<select/g)).toHaveLength(2)
    expect(html.match(/<textarea/g)).toHaveLength(1)
    // time (1 placeholder + 5) + guests (1 placeholder + 8).
    expect(html.match(/<option/g)).toHaveLength(15)
    expect(count(flat, 'Select a time')).toBe(1)
    expect(count(flat, 'Select guests')).toBe(1)
    expect(count(flat, 'placeholder="(555) 123-4567"')).toBe(1)
    expect(count(flat, 'Dietary restrictions, celebrations, seating preferences...')).toBe(1)
    // The island ships no validation errors (empty state).
    expect(count(flat, 'Please enter your name')).toBe(0)
  })

  it('renders the gallery grid with its eight alt-tagged tiles', () => {
    expect(count(tight, '>A Glimpse of Sapor</h2>')).toBe(1)
    for (const alt of [
      'Elegant dining room',
      'Fresh pasta dish',
      'Italian wine selection',
      'Restaurant interior',
      'Chef plating a dish',
      'Wood-fired pizza',
      'Candlelit table setting',
      'Espresso and dessert',
    ]) {
      expect(count(html, `alt="${alt}"`)).toBe(1)
    }
  })

  it('renders the footer columns, hours, newsletter and Component Dock credit', () => {
    expect(count(flat, 'Authentic Italian cuisine crafted with love')).toBe(1)
    expect(count(flat, 'reservations@sapor.com')).toBe(2) // href + text
    expect(count(flat, '(555) 123-4567')).toBe(2) // href + text
    expect(count(flat, '123 Main Street, San Francisco, CA 94102')).toBe(1)
    expect(count(flat, '>Quick Links</h3>')).toBe(1)
    expect(count(flat, '>Hours</h3>')).toBe(1)
    expect(count(flat, '>Newsletter</h3>')).toBe(1)
    expect(count(flat, '5:00 PM – 10:00 PM')).toBe(4)
    expect(count(flat, '12:00 PM – 11:00 PM')).toBe(1)
    expect(count(flat, '12:00 PM – 9:00 PM')).toBe(1)
    expect(count(flat, '© 2026 Sapor. All rights reserved.')).toBe(1)
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    // The credit line ships its space: "More templates at <a …>".
    expect(count(flat, 'More templates at <a')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(flat, 'Component Dock')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    // Three socials → #home, each with its brand geometry.
    expect(count(html, 'aria-label="Facebook"')).toBe(1)
    expect(count(html, 'aria-label="Instagram"')).toBe(1)
    expect(count(html, 'aria-label="YouTube"')).toBe(1)
    expect(count(html, 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136')).toBe(1)
    expect(count(html, 'aria-label="Subscribe"')).toBe(1)
  })

  it('keeps the anchor map of the reference', () => {
    expect(count(html, 'href="#home"')).toBe(10)
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'href="#menu"')).toBe(4)
    expect(count(html, 'href="#about"')).toBe(4)
    expect(count(html, 'href="#gallery"')).toBe(3)
    expect(count(html, 'href="#reservations"')).toBe(6)
    expect(count(html, 'id="reservations"')).toBe(1)
    // No skip link, no decorative "#" anchors, no external links.
    expect(count(html, 'href="#main"')).toBe(0)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('ships the resolved shared-component class sets verbatim', () => {
    // Navbar island SSR (React runs the repo's real tailwind-merge).
    expect(
      count(
        html,
        'items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 text-sm hidden h-auto px-5 py-2.5 lg:inline-flex',
      ),
    ).toBe(1) // desktop "Reserve a Table"
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-full',
      ),
    ).toBe(1) // drawer CTA
    // Static anchors + the Badge pill (resolved with the repo's real
    // tailwind-merge before authoring — same strings the React SSR emits).
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-auto w-full px-8 py-4 text-base sm:w-auto',
      ),
    ).toBe(1) // hero primary
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-auto w-full border-2 border-white/60 bg-transparent px-8 py-4 text-base text-white hover:bg-white/10 sm:w-auto',
      ),
    ).toBe(1) // hero outline
    expect(
      count(
        html,
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium dark:bg-gray-800 dark:text-gray-300 absolute left-4 top-4 bg-primary-600 text-white',
      ),
    ).toBe(1) // "Chef's Pick"
    // Island submit buttons (React SSR, Button adds the disabled classes).
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-12 px-6 text-base w-full shadow-lg shadow-primary-600/25',
      ),
    ).toBe(1) // "Request Reservation"
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 text-sm h-auto px-4 py-2.5',
      ),
    ).toBe(1) // newsletter Subscribe
  })

  it('ships the lucide geometry counts of the reference', () => {
    // UtensilsCrossed tile: navbar island + footer brand (4 paths each).
    expect(count(html, 'm16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8')).toBe(2)
    expect(count(html, 'm19 5-7 7')).toBe(2)
    // ArrowDown scroll link (2 paths).
    expect(count(html, 'd="M12 5v14"')).toBe(1)
    expect(count(html, 'm19 12-7 7-7-7')).toBe(1)
    // Footer contact glyphs: Phone path, Mail path + rect, MapPin path +
    // circle, Clock circle + path — one each.
    expect(count(html, 'M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    expect(count(html, 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(count(html, 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
    expect(count(html, 'd="M12 6v6l4 2"')).toBe(1)
    // Send glyph (newsletter island button).
    expect(count(html, 'M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1)
  })

  it('ships the sapor tokens, fonts and light-only rules in the built CSS', () => {
    // Full red primary ramp (50 → 900).
    for (const hex of [
      '#fef2f2',
      '#fee2e2',
      '#fecaca',
      '#fca5a5',
      '#f87171',
      '#ef4444',
      '#dc2626',
      '#b91c1c',
      '#991b1b',
      '#7f1d1d',
    ]) {
      expect(hasHex(css, hex), `${hex} should ship`).toBe(true)
    }
    // The shared indigo primary scale is fully overridden → absent.
    for (const hex of ['#6366f1', '#4f46e5', '#4338ca', '#eef2ff', '#e0e7ff']) {
      expect(hasHex(css, hex), `${hex} should be absent`).toBe(false)
    }
    // Both families + the serif utility.
    expect(css).toContain('Playfair Display')
    expect(css).toContain('Inter')
    expect(css).toContain('.font-serif')
    // Smooth scrolling and the (inert) class-based dark variant.
    expect(css).toContain('.scroll-smooth')
    expect(css).toContain('.dark\\:bg-gray-800')
    expect(css).toContain('.dark\\:text-gray-300')
  })
})
