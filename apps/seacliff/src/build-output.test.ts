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
 * a scratch census script before this file was written.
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

  it('exports the static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Seacliff — Luxury Resort Hotel</title>')
    // Light by default: no dark class ships until the toggle flips it (the
    // inline head script only adds it in the browser, from localStorage).
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        flat,
        'a free luxury resort hotel landing template with hero booking widget, rooms &amp; suites',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> + the footer's three column <nav>s.
    expect(html.match(/<nav[ >]/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    // 9 <section> tags; seven carry ids (the stats band and the CTA band
    // carry none, as in the reference).
    expect(html.match(/<section[ >]/g)).toHaveLength(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'rooms',
      'amenities',
      'dining',
      'gallery',
      'testimonials',
      'faq',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    // The island's SSR text follows "Experience" + <br> (no whitespace
    // between the stripped nodes), exactly like the reference's textContent.
    expect(h1Texts).toEqual(['ExperienceUnforgettable Moments'])
    // The seven h2s, in the reference's section order.
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Rooms &amp; Suites',
      'World-Class Amenities',
      'Culinary Excellence',
      'A Glimpse of Paradise',
      'What Our Guests Say',
      'Frequently Asked Questions',
      'Make Your Stay Extraordinary',
    ])
    // 3 rooms + 6 amenities + 3 dining venues + 4 footer columns.
    expect(html.match(/<h3[ >]/g)).toHaveLength(16)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Deluxe Ocean Room',
      'Premium Suite',
      'Presidential Villa',
      'Infinity Pool',
      'Full-Service Spa',
      'Fine Dining',
      'Fitness Center',
      'Private Beach',
      'Concierge',
      'The Azure',
      'Coral Bar',
      'Sunrise Cafe',
      'Hotel',
      'Explore',
      'Guest Services',
      'Stay Updated',
    ])
  })

  it('ships exactly nine client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(9)
    expect(count(html, 'client="load"')).toBe(9)
    expect(count(html, 'props="{}"')).toBe(9) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(9)
    // One named chunk per island (plus the shared React runtime chunks).
    for (const name of [
      'Preloader',
      'Navbar',
      'RotatingWord',
      'StatsBand',
      'Testimonials',
      'Faq',
      'FooterSignup',
      'CookieConsent',
      'BackToTop',
    ]) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Nine island opts/props JSONs × 6 quotes each = 54 (no authored
    // entity inside an island's props).
    expect(count(html, '&quot;')).toBe(54)
    // SSR states: the preloader overlay and the cookie dialog ship; every
    // other stateful output has not run.
    expect(count(flat, 'role="status"')).toBe(1) // the Preloader
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'role="dialog"')).toBe(1) // the cookie consent bar
    expect(count(flat, 'aria-label="Loading"')).toBe(1)
    // The hamburger ships closed, the drawer ships hidden in the DOM, all
    // five FAQ panels ship collapsed, and no carousel dot exists.
    expect(count(flat, 'aria-expanded="false"')).toBe(6) // menu button + 5 closed FAQ panels
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(0)
    expect(count(flat, 'aria-live')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'M20.985 12.486')).toBe(1) // Moon ships
    expect(count(html, 'M12 2v2')).toBe(0) // no Sun in light mode
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(0) // no Sun circle either
    expect(count(html, 'M4 5h16')).toBe(1) // hamburger lines
    expect(count(html, 'M18 6 6 18')).toBe(0) // no X while closed
    // The booking widget ships its static shell (2 date inputs, the Guests
    // select with five options, the no-op submit).
    expect(count(html, 'type="date"')).toBe(2)
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<option')).toBe(5)
    expect(count(html, 'onsubmit="return false"')).toBe(1)
    // The newsletter island ships its unvalidated shell.
    expect(count(html, 'type="email"')).toBe(1)
    expect(count(html, 'footer-email')).toBe(2) // label + input
    expect(count(html, 'required')).toBe(1)
    expect(count(flat, 'Thanks for subscribing')).toBe(0) // client-only state
    // The counters SSR at zero (the interval never runs during prerender)
    // with React's text-node separators; the rating suffix is empty.
    expect(count(flat, '>0<!-- -->+<')).toBe(3)
    expect(count(flat, '>0.0<')).toBe(1)
    // The hero headline ships its first rotating word.
    expect(count(flat, 'Unforgettable Moments')).toBe(1)
    expect(count(flat, 'Pure Elegance')).toBe(0)
    // Testimonials ship page 1 of 5 only.
    expect(count(flat, 'Victoria Hartwell')).toBe(1)
    expect(count(flat, 'The Patels')).toBe(0)
    // The FAQ ships every panel collapsed (the reference starts closed).
    expect(count(html, 'id="faq-panel-0" class="px-5 pb-5"')).toBe(0)
    expect(count(html, 'id="faq-panel-1" class="px-5 hidden"')).toBe(1)
    expect(count(html, 'id="faq-panel-4" class="px-5 hidden"')).toBe(1)
    // The back-to-top button ships hidden and the prevent-flash head
    // script ships inline (one reference to the storage key).
    expect(count(html, 'pointer-events-none translate-y-4 opacity-0')).toBe(1)
    expect(count(html, "localStorage.getItem('seacliff-dark')")).toBe(1)
    expect(count(html, 'seacliff-dark')).toBe(1)
    expect(count(html, 'seacliff-cookie-consent')).toBe(0) // lives in the JS chunk
    expect(count(html, 'aria-label="5 out of 5 stars"')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island + footer brand
    expect(count(flat, 'Seacliff home')).toBe(2)
    expect(count(tight, '>Seacliff<')).toBe(2)
    expect(count(flat, 'Book Now')).toBe(2) // desktop pill + drawer CTA
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Toggle mobile menu')).toBe(1)
    // Hero
    expect(count(flat, 'Nestled along the pristine shores of Miami Beach')).toBe(1)
    expect(count(flat, 'Check Availability')).toBe(1)
    expect(count(html, 'id="checkin"')).toBe(1)
    expect(count(html, 'id="checkout"')).toBe(1)
    expect(count(html, 'id="guests"')).toBe(1)
    expect(count(flat, 'aria-label="Scroll down"')).toBe(1)
    expect(count(flat, 'Scroll')).toBe(2) // link text + "Scroll down" label
    // Stats band (counters SSR at 0; the labels ship)
    expect(count(flat, 'Guests Hosted')).toBe(1)
    expect(count(flat, 'Luxury Rooms')).toBe(1)
    expect(count(flat, 'Guest Rating')).toBe(1)
    expect(count(flat, 'Years of Service')).toBe(1)
    // Rooms
    expect(count(flat, 'Rooms &amp; Suites')).toBe(1)
    expect(count(flat, 'Book This Room')).toBe(3)
    for (const room of ['Deluxe Ocean Room', 'Premium Suite', 'Presidential Villa']) {
      expect(count(tight, `>${room}<`)).toBe(1) // the h3
      expect(count(flat, room)).toBe(2) // h3 + image alt
    }
    expect(count(flat, '$299')).toBe(1)
    expect(count(flat, '$499')).toBe(1)
    expect(count(flat, '$899')).toBe(1)
    // Amenities
    expect(count(flat, 'World-Class Amenities')).toBe(1)
    for (const name of ['Infinity Pool', 'Full-Service Spa', 'Fitness Center', 'Private Beach']) {
      expect(count(flat, name)).toBe(1)
    }
    expect(count(flat, 'Fine Dining')).toBe(2) // amenity card + the venue's cuisine line
    expect(count(flat, 'Concierge')).toBe(2) // amenity card + footer column link
    // Dining
    expect(count(flat, 'Culinary Excellence')).toBe(1)
    for (const venue of ['The Azure', 'Coral Bar', 'Sunrise Cafe']) {
      expect(count(flat, venue)).toBe(2) // h3 + image alt
    }
    expect(count(flat, 'Dinner 6:00 PM – 11:00 PM')).toBe(1)
    expect(count(flat, 'Breakfast 6:30 AM – 11:00 AM')).toBe(1)
    // Gallery
    expect(count(flat, 'A Glimpse of Paradise')).toBe(1)
    expect(count(flat, 'Resort infinity pool overlooking the ocean')).toBe(2) // caption + image alt
    // Testimonials
    expect(count(flat, 'What Our Guests Say')).toBe(1)
    expect(count(flat, 'Guest Reviews')).toBe(1)
    expect(count(flat, 'Previous testimonial')).toBe(1)
    expect(count(flat, 'Next testimonial')).toBe(1)
    expect(count(flat, 'Traveled with Family')).toBe(1)
    // FAQ
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'What are check-in and check-out times?')).toBe(1)
    expect(count(flat, 'Good to Know')).toBe(1)
    // CTA band
    expect(count(flat, 'Make Your Stay Extraordinary')).toBe(1)
    expect(count(flat, 'Book Your Stay')).toBe(1)
    expect(count(flat, 'View Offers')).toBe(1)
    // Footer
    expect(count(flat, '1 Ocean Drive, Miami Beach, FL 33139')).toBe(1)
    expect(count(flat, '(555) 456-7890')).toBe(1)
    expect(count(flat, 'reservations@seacliff.com')).toBe(2) // href + text
    expect(count(flat, 'Stay Updated')).toBe(1)
    expect(count(flat, '© 2026 Seacliff. All rights reserved.')).toBe(1)
    expect(count(tight, '>Privacy Policy<')).toBe(1)
    expect(count(tight, '>Terms of Service<')).toBe(1)
    expect(count(tight, '>Style Guide<')).toBe(1)
    for (const social of ['Facebook', 'Instagram', 'Twitter']) {
      expect(count(flat, `aria-label="${social}"`)).toBe(1)
    }
  })

  it('ships the reference photography, anchors and entity profile', () => {
    // 13 seeded photos: hero (eager) + 3 rooms + 3 dining + 6 gallery; the
    // reference authors no lazy loading anywhere.
    expect(count(html, '<img')).toBe(13)
    expect(count(html, 'picsum.photos')).toBe(13)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(0)
    for (const seed of [
      'seacliff-1/1920/1080',
      'seacliff-2/800/600',
      'seacliff-3/800/600',
      'seacliff-4/800/600',
      'seacliff-5/800/600',
      'seacliff-6/800/600',
      'seacliff-7/800/600',
      'seacliff-8/800/600',
      'seacliff-9/800/600',
      'seacliff-10/800/600',
      'seacliff-11/800/600',
      'seacliff-12/800/600',
      'seacliff-13/800/600',
    ]) {
      expect(count(html, `seed/${seed}`)).toBe(1)
    }
    // The reference keeps its dead `#` anchors (six navbar links × the
    // desktop + drawer copies) and no external links besides the fonts +
    // the Component Dock credit.
    expect(count(html, 'href="#"')).toBe(12)
    expect(count(html, 'target="_blank"')).toBe(0)
    const anchors = [...html.matchAll(/href="#([\w-]+)"/g)].reduce<Record<string, number>>(
      (acc, match) => {
        const key = match[1] ?? ''
        acc[key] = (acc[key] ?? 0) + 1
        return acc
      },
      {},
    )
    expect(anchors).toEqual({
      main: 1, // skip link
      home: 20, // navbar brand + footer brand + 3 socials + 12 column links + 3 legal
      rooms: 4, // navbar ×2 + hero scroll indicator + CTA "View Offers"
      amenities: 2, // navbar desktop + drawer
      dining: 2, // navbar desktop + drawer
      booking: 6, // navbar Book Now ×2 + 3 room cards + CTA "Book Your Stay"
    })
    expect(count(html, 'tel:')).toBe(1) // footer phone
    expect(count(html, 'mailto:')).toBe(1) // footer email
    // Entity profile: six authored ampersands ship — the meta description,
    // the Rooms & Suites h2, the two cuisine lines, the guests select's
    // escaped `[&>option]` class and the James & Olivia Chen name (the
    // island's React SSR escapes it).
    expect(count(html, '&amp;')).toBe(6)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    // The active testimonial's curly quotes ship as literal characters
    // (React SSR decodes the authored entities).
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(html, '“')).toBe(1)
    expect(count(html, '”')).toBe(1)
    // No authored apostrophe ships: the six raw quotes are the inline head
    // script (4) and the bundled reveal script (2).
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, "'")).toBe(6)
    // Two families in the fonts URL (Playfair Display + Plus Jakarta Sans),
    // two preconnects.
    expect(
      count(
        html,
        'family=Playfair+Display:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap',
      ),
    ).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    // The credit line ships with the reference's inline space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at <a')).toBe(1)
  })

  it('ships the reference scroll reveal on the static bands', () => {
    // 23 Reveal.astro blocks (rooms 4 + amenities 7 + dining 4 + gallery 7
    // - CTA 1) + the selector inside the page script.
    expect(count(html, 'data-reveal')).toBe(24)
    // 23 static blocks + the islands' 3 SSR'd React Reveal wrappers
    // (testimonials 2 + FAQ 1); island internals carry no data-reveal —
    // the page script never touches hydrated DOM.
    expect(count(flat, 'translate-y-6 opacity-0')).toBe(26)
    expect(count(flat, 'translate-y-0 opacity-100')).toBe(0)
    // 18 authored static delays (rooms 3 + amenities 6 + dining 3 +
    // gallery 6) + the testimonial card's React delay; blocks with delay
    // 0 render no style.
    expect(count(flat, 'transition-delay:')).toBe(19)
    expect(count(flat, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The navy and gold ramps ship `static`, so they survive Tailwind's
    // pruning even where no class references them.
    expect(count(css, '#1e40af')).toBeGreaterThanOrEqual(1) // primary 600
    expect(count(css, '#1e3a8a')).toBeGreaterThanOrEqual(1) // primary 700
    expect(count(css, '#0f172a')).toBeGreaterThanOrEqual(1) // primary 900
    expect(count(css, '#eff6ff')).toBeGreaterThanOrEqual(1) // primary 50
    expect(count(css, '#f59e0b')).toBeGreaterThanOrEqual(1) // accent 500
    expect(count(css, '#fbbf24')).toBeGreaterThanOrEqual(1) // accent 400
    expect(count(css, '#d97706')).toBeGreaterThanOrEqual(1) // accent 600
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    // Two families in the sheet, the shared Inter body font gone.
    expect(count(css, 'Playfair')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'Jakarta')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'Inter')).toBe(0)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // Geometry census: 46 inline svgs, 70 paths, 4 circles (3 dining Clock
    // bodies + the footer MapPin), 1 rect (the footer Mail body) and the
    // 3 brand-icon titles. Every lucide geometry comes from glyphs.ts.
    expect(count(html, '<svg')).toBe(46)
    expect(count(html, '<path')).toBe(70)
    expect(count(html, '<circle')).toBe(4)
    expect(count(html, '<rect')).toBe(1)
    // The five testimonial stars carry the gold fill class.
    expect(count(html, 'fill-accent-500')).toBe(5)
  })
})
