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
 * scratch census scripts (`roamly-census.mjs`, `roamly-probe.mjs`,
 * `roamly-needles.mjs`) before this file was written.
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
    // Light is the DEFAULT: the exported HTML ships no `dark` class (the
    // inline head script only ADDS it in the browser, from localStorage).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Roamly — Travel Agency</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free travel agency landing template with destination guides')).toBe(1)
    expect(count(html, 'family=Inter:wght@300;400;500;600;700;800')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    // The prevent-flash head script ships inline (one reference to the key).
    expect(count(html, "localStorage.getItem('theme')")).toBe(1)
    // The cookie consent key lives only in the island's JS chunk.
    expect(count(html, 'roamly-cookie-consent')).toBe(0)
    // Four inline scripts (head prevent-flash + island bootstrap + reveal),
    // no classic external script tags.
    expect(html.match(/<script(?![^>]*\bsrc=)[^>]*>/g) ?? []).toHaveLength(4)
    expect(html.match(/<script[^>]*\bsrc=/g) ?? []).toHaveLength(0)
  })

  it('ships exactly five client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(5)
    expect(count(html, 'client="load"')).toBe(5)
    expect(count(html, 'props="{}"')).toBe(5) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(5)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'SearchWidget', 'Newsletter', 'CookieConsent', 'BackToTop']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Five island opts/props JSONs × 6 quotes each = 30.
    expect(count(html, '&quot;')).toBe(30)
    // SSR states: the cookie dialog ships; the confirmation panels and the
    // validation errors have not run (they are client-only state).
    expect(count(flat, 'role="dialog"')).toBe(1) // the cookie consent bar
    expect(count(flat, 'aria-expanded="false"')).toBe(1) // the closed menu button
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'aria-invalid="false"')).toBe(2) // search + newsletter shells
    expect(count(flat, 'aria-invalid="true"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(0) // this design has no carousel
    expect(count(flat, 'aria-live')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(flat, 'aria-label="Back to top"')).toBe(1)
    expect(count(flat, 'aria-label="Roamly home"')).toBe(2) // navbar + footer
    expect(count(html, 'pointer-events-none translate-y-4 opacity-0')).toBe(1)
    // Light default: the Moon glyph ships, the Sun does not; the hamburger
    // lines ship, the X does not; the mountain mark ships in navbar + footer.
    const glyphs = readFileSync(path.join(appDir, 'src', 'components', 'glyphs.ts'), 'utf8')
    const needle = (name: string) =>
      new RegExp(`export const ${name}Paths = \\[\\s*'([^']+)'`).exec(glyphs)?.[1] ?? 'MISSING'
    expect(count(html, needle('moon'))).toBe(1)
    expect(count(html, needle('sun'))).toBe(0)
    expect(count(html, needle('menu'))).toBe(1)
    expect(count(html, needle('x'))).toBe(0)
    expect(count(html, needle('mountain'))).toBe(2) // navbar + footer
    expect(count(html, needle('chevronDown'))).toBe(1)
    // Both island forms ship their unvalidated shells (React SSR emits the
    // camel-cased `noValidate=""`) with their fields.
    expect(count(html, 'noValidate=""')).toBe(2)
    expect(count(html, 'type="date"')).toBe(2)
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<option')).toBe(4)
    expect(count(html, 'selected=""')).toBe(1) // the select's default traveler
    for (const id of [
      'roamly-destination',
      'roamly-checkin',
      'roamly-checkout',
      'roamly-travelers',
      'roamly-newsletter-email',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'placeholder="Where to?"')).toBe(1)
    expect(count(html, 'placeholder="Enter your email"')).toBe(1)
    // No client-only state in the exported HTML.
    expect(count(flat, 'Please enter a destination')).toBe(0)
    expect(count(flat, 'Thanks! We will find the perfect tours for you.')).toBe(0)
    expect(count(flat, 'Please enter a valid email address.')).toBe(0)
    expect(count(flat, 'Thanks for subscribing!')).toBe(0)
  })

  it('contains every section of the reference in order with its content', () => {
    // Six <section> tags, ids in the reference's document order.
    expect(html.match(/<section[ >]/g)).toHaveLength(6)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'destinations',
      'tours',
      'about',
      'testimonials',
      'contact',
    ])
    expect(count(html, 'aria-label="Traveler testimonials"')).toBe(1)
    // One h1 with the gradient accent word.
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Discover Your Next Adventure'])
    expect(count(html, 'Discover Your Next ')).toBe(1)
    expect(count(html, '>Adventure</span>')).toBe(1)
    // The five h2s, in the reference's section order.
    expect(html.match(/<h2[ >]/g)).toHaveLength(5)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Explore the World',
      'Unforgettable Experiences',
      'Travel with Confidence',
      'What Our Travelers Say',
      'Ready for Your Next Adventure?',
    ])
    // 6 destination + 4 tour + 6 feature + 4 footer column headings.
    expect(html.match(/<h3[ >]/g)).toHaveLength(20)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Bali, Indonesia',
      'Santorini, Greece',
      'Machu Picchu, Peru',
      'Tokyo, Japan',
      'Maldives',
      'Swiss Alps',
      'Bali Cultural Journey',
      'Greek Island Hopping',
      'Peru Discovery',
      'Japan Explorer',
      'Safe &amp; Secure Travel',
      'Expert Local Guides',
      'Curated Experiences',
      'Best Price Guarantee',
      'Flexible Booking',
      '24/7 Support',
      'Destinations',
      'Company',
      'Support',
      'Travel Inspiration',
    ])

    // Section markers in document order.
    const markers = [
      'Top-Rated Travel Agency 2025',
      'Discover Your Next ',
      'Explore the World',
      'Featured Tours',
      'Unforgettable Experiences',
      'Travel with Confidence',
      'What Our Travelers Say',
      'Ready for Your Next Adventure?',
      '© 2026 Roamly. All rights reserved.',
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)

    // Hero.
    expect(count(flat, 'Explore breathtaking destinations around the world')).toBe(1)
    expect(count(flat, 'Explore Tours')).toBe(1)
    expect(count(flat, 'Watch Our Story')).toBe(1)
    for (const stat of ['50+', '200+', '15k+', '98%']) {
      expect(count(flat, stat)).toBe(1)
    }
    for (const label of ['Destinations', 'Tour Packages', 'Happy Travelers', 'Satisfaction Rate']) {
      expect(count(flat, `> ${label} <`) + count(flat, `>${label}<`)).toBeGreaterThanOrEqual(1)
    }
    // Destinations: six rating lines exactly as authored.
    for (const rating of [
      '4.9 • 24 tours',
      '4.8 • 18 tours',
      '4.9 • 12 tours',
      '4.7 • 32 tours',
      '4.9 • 15 tours',
      '4.8 • 20 tours',
    ]) {
      expect(count(flat, rating)).toBe(1)
    }
    expect(count(flat, 'View all destinations')).toBe(1)
    expect(count(flat, 'Handpicked destinations loved by our travelers')).toBe(1)
    // Tours: prices, review counts, tags.
    for (const price of ['$1299', '$1599', '$2199', '$2499', '$1899', '$3499', '$3999']) {
      expect(count(flat, price)).toBe(1)
    }
    expect(count(flat, 'line-through')).toBe(3) // three discounted originals
    for (const reviews of ['(128)', '(96)', '(74)', '(156)']) {
      expect(count(html, `>${reviews}<`)).toBe(1)
    }
    for (const days of ['7 days', '10 days', '8 days', '12 days']) {
      expect(count(flat, days)).toBe(1)
    }
    expect(count(flat, 'Temple visits')).toBe(1)
    expect(count(flat, 'Kyoto temples')).toBe(1)
    expect(count(flat, 'Featured Tours')).toBe(1)
    expect(count(flat, 'Handpicked tours designed to immerse you')).toBe(1)
    // Features.
    expect(count(flat, 'Safe &amp; Secure Travel')).toBe(1)
    expect(count(flat, 'Your safety and satisfaction')).toBe(1)
    expect(count(flat, 'free cancellation up to 30 days')).toBe(1)
    expect(count(flat, '24/7 Support')).toBe(1)
    expect(count(flat, '24/7')).toBe(2) // feature title + insurance blurb
    // Testimonials.
    expect(count(flat, 'Real stories from adventurers')).toBe(1)
    expect(count(flat, 'Sarah Mitchell')).toBe(1)
    expect(count(flat, 'James Carter')).toBe(1)
    expect(count(flat, 'Elena Rodriguez')).toBe(1)
    expect(count(flat, 'Adventure Traveler')).toBe(1)
    expect(count(flat, 'Traveled to Bali, Indonesia')).toBe(1)
    expect(count(flat, 'Traveled to Santorini, Greece')).toBe(1)
    expect(count(flat, 'Traveled to Machu Picchu, Peru')).toBe(1)
    expect(count(flat, 'aria-label="5 out of 5 stars"')).toBe(3)
    // CTA band.
    expect(count(flat, 'Join thousands of travelers')).toBe(1)
    expect(count(html, 'href="mailto:hello@roamly.example"')).toBe(2) // CTA + footer
    // Footer.
    expect(count(flat, 'Discover extraordinary destinations')).toBe(1)
    expect(count(flat, 'Subscribe for exclusive deals')).toBe(1)
    expect(count(flat, 'Our travel experts are always just a call away')).toBe(2) // intro + support
    expect(count(flat, '(555) 123-4567')).toBe(1)
    expect(count(html, 'href="tel:+155****4567"')).toBe(1)
    expect(count(flat, '123 Explorer Avenue, Springfield')).toBe(1)
    expect(count(flat, '© 2026 Roamly. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
  })

  it('carries the scroll reveal, the Component Dock credit and no provenance', () => {
    // The testimonials band ships hidden and the page script selects it.
    expect(count(html, 'data-reveal')).toBe(2) // the Reveal div + the script's selector
    expect(count(html, 'translate-y-6 opacity-0')).toBe(1)
    expect(count(html, 'translate-y-0 opacity-100')).toBe(0)
    expect(count(html, '[data-reveal]')).toBe(1)
    expect(count(html, 'transition-delay:')).toBe(0) // no block authors a delay
    // Component Dock credit (AGENTS.md rule 5), with the reference's space
    // between the text and the anchor.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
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
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(15) // inert placeholders, as in the reference
  })

  it('ships the brand ramps, the Inter font and seeded photos in the assets', () => {
    // Brand tokens from the spec, all present in the built stylesheet.
    for (const token of [
      '#0d9488', // primary-600 (buttons, logo)
      '#14b8a6', // primary-500
      '#0f766e', // primary-700 (hover)
      '#2dd4bf', // primary-400 (dark-mode accents)
      '#ccfbf1', // primary-100 (tour tag pills)
      '#f0fdfa', // primary-50
      '#042f2e', // primary-950
      '#facc15', // accent-400
      '#eab308', // accent-500 (headline gradient end, glow blobs)
      '#ca8a04', // accent-600
    ]) {
      expect(css).toContain(token)
    }
    expect(css).toMatch(/font-sans:"Inter"/)
    // The shared indigo primary is fully re-declared away by the teal ramp.
    for (const shared of ['#6366f1', '#4f46e5', '#4338ca']) {
      expect(css).not.toContain(shared)
    }
    // Class-based dark variant + the reveal utilities are compiled in.
    expect(css).toContain(':where(.dark')
    expect(css).toContain('.translate-y-6')

    // Twelve seeded photos (hero + 6 destinations + 4 tours + CTA), none
    // lazily loaded (the reference authors no `loading` attribute).
    expect(count(html, '<img')).toBe(12)
    expect(count(html, 'picsum.photos')).toBe(12)
    expect(count(html, 'loading="lazy"')).toBe(0)
    for (const seed of [
      'roamly-hero/1920/1080',
      'roamly-dest-1/800/600',
      'roamly-dest-6/800/600',
      'roamly-tour-1/800/600',
      'roamly-tour-4/800/600',
      'roamly-cta/1920/600',
    ]) {
      expect(count(html, `picsum.photos/seed/${seed}`)).toBe(1)
    }
    expect(count(html, 'Alpine lake with a wooden rowboat at sunrise')).toBe(1)
    expect(count(html, 'Beach at golden hour')).toBe(1)
  })

  it('ships the reference entity profile and geometry census', () => {
    // Entities: one authored ampersand (the "Safe & Secure Travel" heading),
    // the raw fonts query, three pairs of curly quotes in the testimonials,
    // and one Astro-escaped apostrophe (the price-match blurb).
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '“')).toBe(3)
    expect(count(html, '”')).toBe(3)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#39;')).toBe(1)
    expect(count(html, '&#x27;')).toBe(0)
    // Six raw apostrophes: the head script's four literals + the reveal
    // script's `'[data-reveal]'` pair.
    expect(count(html, "'")).toBe(6)
    // Geometry: 52 inline SVGs (43 static Icon renders + 9 island Glyph
    // renders), 80 paths, 6 circles (map pins ×3, users, compass,
    // sparkles), 8 rects (search calendars ×2, tour calendars ×4, the
    // feature calendar-check, the footer mail).
    expect(count(html, '<svg')).toBe(52)
    expect(count(html, '<path')).toBe(80)
    expect(count(html, '<circle')).toBe(6)
    expect(count(html, '<rect')).toBe(8)
    expect(count(html, 'fill-amber-400')).toBe(10) // 6 destination + 4 tour stars
    expect(count(html, 'fill-current')).toBe(15) // 3 × 5 testimonial stars
    // The tour/destination calendar icons ship their rect bodies.
    expect(count(html, '<rect width="18" height="18" x="3" y="3" rx="2">')).toBe(7)
    expect(count(html, '<rect width="20" height="16" x="2" y="4" rx="2">')).toBe(1)
  })
})
