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
    // The design ships light by default (the reference is a light theme
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en" class="scroll-smooth">')
    expect(html).not.toContain('class="scroll-smooth dark"')
    expect(html).toContain('<title>Keyhaven — Real Estate Template</title>')
    expect(
      count(
        flat,
        'Keyhaven — a luxury real estate website template. Featured properties, expert agents, client testimonials and a property search.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main id="main">')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats, featured, why-choose, agents, testimonials, cta —
    // the footer is a <footer>, not a <section>.
    expect(html.match(/<section/g)).toHaveLength(7)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // featured, why-choose, agents, testimonials, cta.
    expect(html.match(/<h2/g)).toHaveLength(5)
    // property cards 4 + feature cards 4 + agent cards 3.
    expect(html.match(/<h3/g)).toHaveLength(11)
    // The footer's three column titles.
    expect(html.match(/<h4/g)).toHaveLength(3)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The navbar's single <nav> — the mobile menu and footer lists are divs/uls.
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // footer quick links + neighborhoods.
    expect(html.match(/<ul/g)).toHaveLength(2)
    expect(html.match(/<li[ >]/g)).toHaveLength(12)
    // The three testimonial cards are figures with blockquotes.
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // hero 1 + properties 4 + agents 3 + testimonial avatars 3.
    expect(html.match(/<img/g)).toHaveLength(11)
    expect(count(html, 'src="https://picsum.photos/')).toBe(11)
    expect(count(html, 'loading="lazy"')).toBe(10)
    expect(count(html, 'loading="eager"')).toBe(0)
    // The Hero island's photo is the only hoisted image preload.
    expect(count(html, 'rel="preload" as="image"')).toBe(1)
    expect(
      count(html, 'rel="preload" as="image" href="https://picsum.photos/seed/keyhaven-hero'),
    ).toBe(1)
    // Two families in one stylesheet + both preconnects (raw &family=).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Inter:wght@400;500;600;700')).toBe(1)
    expect(count(html, 'family=Playfair+Display:wght@400;500;600;700')).toBe(1)
    expect(count(html, '&family=Playfair+Display')).toBe(1)
    // Skip link + main landmark.
    expect(count(tight, 'Skip to main content')).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'sr-only focus:not-sr-only')).toBe(1)
    expect(count(html, 'focus:bg-primary-600')).toBe(1)
    // Section ids the reference defines — including `#home`, which the
    // hero section DOES define here (navbar + footer wordmarks link it).
    for (const id of [
      'main',
      'home',
      'properties',
      'why-choose',
      'agents',
      'contact',
      'mobile-menu',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census: nav links ×2 (desktop + mobile) plus CTA/card/footer
    // links; footer social + neighborhood + legal links are decorative `#`.
    expect(count(html, 'href="#home"')).toBe(2)
    expect(count(html, 'href="#properties"')).toBe(13)
    expect(count(html, 'href="#agents"')).toBe(4)
    expect(count(html, 'href="#why-choose"')).toBe(3)
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#"')).toBe(13)
    // Agent tel/mailto links + the footer contact block; no external socials.
    expect(count(html, 'href="tel:')).toBe(4)
    expect(count(html, 'href="mailto:')).toBe(4)
    expect(count(html, 'target="_blank"')).toBe(0)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships.
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    // The body wrapper and fixed header class sets.
    expect(
      count(
        html,
        'min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100',
      ),
    ).toBe(1)
    expect(count(html, 'fixed left-0 right-0 top-0 z-50 bg-white/95')).toBe(1)
  })

  it('renders the navbar island with the wordmark, four links and the closed dark toggle', () => {
    // Both wordmarks sit inside a <span> (header + footer brand block).
    expect(count(tight, '>Keyhaven</span>')).toBe(2)
    expect(count(html, 'aria-label="Keyhaven home"')).toBe(2)
    // Each nav label ships twice in the navbar (desktop + mobile) and the
    // footer repeats all four in Quick Links.
    for (const label of ['Properties', 'Agents', 'About', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBe(3)
    }
    // "List Your Property": navbar desktop + mobile.
    expect(count(tight, '>List Your Property</a>')).toBe(2)
    expect(count(flat, 'List Your Property')).toBe(2)
    // The island SSR starts in light mode (toggle offers the dark switch)
    // and ships the Moon glyph; the Sun never ships.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // The hamburger ships closed: Menu geometry, no X geometry, the
    // always-present hidden mobile menu.
    expect(count(html, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'd="m6 6 12 12"')).toBe(0)
    expect(
      count(
        html,
        'id="mobile-menu" class="border-t border-gray-200 bg-white px-4 py-6 dark:border-gray-800 dark:bg-gray-950 lg:hidden hidden"',
      ),
    ).toBe(1)
    // The Building2 tile geometry ships 3× (navbar + hero Property Type
    // label + footer brand).
    expect(count(html, 'd="M10 12h4"')).toBe(3)
    expect(count(html, 'd="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"')).toBe(3)
    // Desktop link row + the two shared ButtonLink class sets.
    expect(count(html, 'hidden items-center gap-7 lg:flex')).toBe(1)
    expect(
      count(
        html,
        'items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 hidden h-auto px-5 py-2.5 text-sm font-semibold lg:inline-flex',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'inline-flex items-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm mt-2 w-full justify-center',
      ),
    ).toBe(1)
  })

  it('renders the hero island with the headline, search card and quick stats', () => {
    expect(count(html, 'Find Your <span')).toBe(1)
    expect(count(tight, '>Dream Home</span>')).toBe(1)
    expect(count(html, 'Dream Home</span>')).toBe(1)
    expect(
      count(
        flat,
        'Discover luxury properties in the most prestigious neighborhoods with our expert guidance.',
      ),
    ).toBe(1)
    // Dark gradient overlay + the single seeded hero photo (preloaded).
    expect(count(html, 'from-gray-900 via-gray-900/50 to-transparent')).toBe(1)
    expect(count(html, 'opacity-40')).toBe(1)
    expect(count(html, 'min-h-[85vh]')).toBe(2)
    expect(count(html, 'src="https://picsum.photos/seed/keyhaven-hero/1920/1080"')).toBe(1)
    expect(count(html, 'alt="Luxury home"')).toBe(1)
    // Tabs: Buy ships pressed; Rent/Sell do not.
    expect(count(tight, '>Buy</button>')).toBe(1)
    expect(count(tight, '>Rent</button>')).toBe(1)
    expect(count(tight, '>Sell</button>')).toBe(1)
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'aria-pressed="false"')).toBe(2)
    // Hidden status input ships the active tab's value.
    expect(count(html, 'name="status"')).toBe(1)
    expect(count(html, 'value="for-sale"')).toBe(1)
    expect(count(html, 'type="hidden"')).toBe(1)
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'aria-label="Property search"')).toBe(1)
    // Three labelled selects (20 options) + the Search submit.
    expect(html.match(/<select/g)).toHaveLength(3)
    expect(html.match(/<option/g)).toHaveLength(20)
    expect(count(flat, 'Any Location')).toBe(1)
    expect(count(flat, 'Any Type')).toBe(1)
    expect(count(flat, 'Any Price')).toBe(1)
    expect(count(tight, '>Manhattan</option>')).toBe(1)
    expect(count(tight, '>Search</button>')).toBe(1)
    // The shared Button's resolved class set on the submit.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 text-sm h-auto w-full rounded-xl px-6 py-3.5 font-bold shadow-lg shadow-primary-600/30 hover:shadow-xl',
      ),
    ).toBe(1)
    // Quick stats: the hero ships500+ / $2B+ / 15+ with their labels.
    expect(
      count(html, '>500+</div><div class="text-sm text-gray-400">Properties Listed</div>'),
    ).toBe(1)
    expect(count(flat, 'Sales Volume')).toBe(2) // hero quick stats + stats strip "Total Sales Volume"
    expect(count(html, '>Sales Volume</div>')).toBe(1) // the hero's own label
    expect(count(flat, 'Years Experience')).toBe(2) // hero quick stats + stats strip
    // The hero's three label icons (MapPin / Building2 / DollarSign line).
    expect(
      count(
        html,
        'd="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"',
      ),
    ).toBe(5) // hero Location label + four property cards
    expect(count(html, '<line x1="12" y1="2" x2="12" y2="22"')).toBe(1)
    expect(count(html, 'd="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"')).toBe(1)
    expect(count(html, 'd="m21 21-4.34-4.34"')).toBe(1)
    expect(count(html, '<circle cx="11" cy="11" r="8"')).toBe(1)
  })

  it('renders the static stats strip with four green statistics', () => {
    expect(count(html, 'border-b border-gray-200 bg-white py-12')).toBe(1)
    expect(count(html, 'grid grid-cols-2 gap-8 sm:grid-cols-4')).toBe(1)
    expect(count(html, 'text-primary-600 lg:text-4xl')).toBe(4)
    expect(count(flat, 'Total Sales Volume')).toBe(1)
    expect(count(flat, 'Properties Sold')).toBe(1)
    expect(count(flat, 'Client Satisfaction')).toBe(1)
  })

  it('renders the static featured properties grid with four cards', () => {
    expect(count(tight, '>Featured Properties</h2>')).toBe(1)
    expect(count(flat, 'Handpicked luxury properties in the most sought-after locations.')).toBe(1)
    expect(count(flat, 'View All Properties')).toBe(1)
    expect(count(html, 'View All Properties<svg')).toBe(1)
    // Four cards: name in img alt + h3 each.
    for (const name of [
      'Luxury Manhattan Penthouse',
      'Modern Brooklyn Townhouse',
      'Waterfront Hamptons Estate',
      'Tribeca Industrial Loft',
    ]) {
      expect(count(flat, name)).toBe(2)
    }
    for (const price of ['$8.5M', '$3.2M', '$24.5M', '$4.8M']) {
      expect(count(flat, price)).toBe(1)
    }
    // "For Sale" on every card; the "New" badge only on the first.
    expect(count(tight, '>For Sale</span>')).toBe(4)
    expect(count(tight, '>New</span>')).toBe(1)
    // The first card is horizontal on lg (image + content split).
    expect(
      count(
        html,
        'class="group block overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:shadow-xl dark:bg-gray-800 lg:flex"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'class="group block overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:shadow-xl dark:bg-gray-800"',
      ),
    ).toBe(3)
    expect(count(html, 'lg:w-1/2')).toBe(2)
    expect(count(html, 'aspect-[4/3]')).toBe(4)
    expect(count(html, 'group-hover:scale-110')).toBe(4)
    // Seeded photos 800×600, one per card.
    for (const seed of ['keyhaven-1', 'keyhaven-2', 'keyhaven-3', 'keyhaven-4']) {
      expect(count(html, `seed/${seed}/800/600`)).toBe(1)
    }
    // Feature rows: beds / baths / sqft icons ship once per card.
    expect(count(html, 'd="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"')).toBe(4)
    expect(count(html, 'd="M10 4 8 6"')).toBe(4)
    expect(
      count(
        html,
        'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"',
      ),
    ).toBe(4)
    // The shared Badge's resolved class sets (measured with the real
    // tailwind-merge): "For Sale" ×4, "New" ×1.
    expect(
      count(
        html,
        'inline-flex items-center rounded-full dark:bg-gray-800 dark:text-gray-300 bg-primary-600 px-3 py-1 text-xs font-semibold text-white',
      ),
    ).toBe(4)
    expect(
      count(
        html,
        'inline-flex items-center rounded-full dark:bg-gray-800 dark:text-gray-300 bg-gray-900 px-3 py-1 text-xs font-semibold text-white',
      ),
    ).toBe(1)
  })

  it('renders the static why-choose band with four icon cards', () => {
    expect(count(tight, '>Why Choose Keyhaven</h2>')).toBe(1)
    expect(
      count(flat, 'We bring decades of experience and a personalized approach to every client.'),
    ).toBe(1)
    for (const title of [
      'Trusted Expertise',
      'Exclusive Listings',
      'Personal Service',
      'Best Value',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(count(html, 'dark:bg-primary-900/30')).toBe(4)
    // ShieldCheck / KeyRound dot / UserCheck / BadgeDollarSign geometries.
    expect(
      count(
        html,
        'd="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"',
      ),
    ).toBe(1)
    expect(count(html, '<circle cx="16.5" cy="7.5" r="0.5"')).toBe(1)
    expect(count(html, '<circle cx="9" cy="7" r="4"')).toBe(1)
    expect(
      count(
        html,
        'd="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"',
      ),
    ).toBe(1)
  })

  it('renders the static agents band with three cards', () => {
    expect(count(tight, '>Meet Our Agents</h2>')).toBe(1)
    expect(
      count(flat, 'Our experienced team is dedicated to helping you find your perfect property.'),
    ).toBe(1)
    for (const name of ['Sarah Mitchell', 'Michael Chen', 'Jennifer Ross']) {
      expect(count(flat, name)).toBe(2) // img alt + h3
    }
    expect(count(flat, 'Senior Partner')).toBe(1)
    expect(count(flat, '$500M+ in sales')).toBe(1)
    expect(count(flat, 'View All Agents')).toBe(1)
    expect(count(html, 'View All Agents<svg')).toBe(1)
    // Round portraits seeded per agent.
    for (const seed of [
      'keyhaven-sarah-mitchell',
      'keyhaven-michael-chen',
      'keyhaven-jennifer-ross',
    ]) {
      expect(count(html, `seed/${seed}/400/400`)).toBe(1)
    }
    // Call (Phone) + Email (Mail rect) links per agent.
    expect(count(html, 'href="tel:+155****010')).toBe(3)
    expect(count(html, 'href="mailto:sarah@keyhaven.example"')).toBe(1)
    expect(
      count(
        html,
        'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
      ),
    ).toBe(3)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(3)
  })

  it('renders the static testimonials band with three figures', () => {
    expect(count(tight, '>What Our Clients Say</h2>')).toBe(1)
    expect(count(flat, 'Hear from homeowners who found their perfect property with us.')).toBe(1)
    // First figure is white/shadowed; the other two are gray.
    expect(count(html, 'bg-white shadow-md dark:bg-gray-800')).toBe(1)
    expect(count(html, 'bg-gray-50 dark:bg-gray-900')).toBe(2)
    // React escapes the ampersand in the author name — so does Astro's
    // HTML output (`&amp;` ships, the raw `&` form does not).
    expect(count(flat, 'David &amp; Emma Thompson')).toBe(2) // avatar alt + name
    expect(count(flat, 'David & Emma Thompson')).toBe(0)
    expect(count(flat, 'Robert Chen')).toBe(2)
    expect(count(flat, 'Sofia Martinez')).toBe(2)
    expect(count(flat, 'Multiple Properties')).toBe(1)
    expect(count(flat, 'Brooklyn Condo')).toBe(1)
    // Avatars seeded per author (non-alphanumeric runs collapse to `-`).
    expect(count(html, 'seed/keyhaven-david-emma-thompson/100/100')).toBe(1)
    expect(count(html, 'seed/keyhaven-robert-chen/100/100')).toBe(1)
    expect(count(html, 'seed/keyhaven-sofia-martinez/100/100')).toBe(1)
    // The Quote glyph ships once per card.
    expect(
      count(
        html,
        'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
      ),
    ).toBe(3)
  })

  it('renders the static CTA banner with the grid overlay and two buttons', () => {
    expect(count(html, 'bg-primary-700 py-20 lg:py-28')).toBe(1)
    // The 20px grid-pattern overlay ships as an inline style.
    expect(count(html, 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)')).toBe(1)
    expect(count(html, 'background-size: 20px 20px')).toBe(1)
    expect(count(tight, '>Ready to Find Your Dream Home?</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Our team of experts is ready to help you navigate the market and find the perfect property.',
      ),
    ).toBe(1)
    // "Browse Properties" text is followed directly by the ArrowRight svg
    // (the reference's JSX strips the newline the same way).
    expect(count(flat, 'Browse Properties')).toBe(1)
    expect(count(html, 'Browse Properties<svg')).toBe(1)
    expect(count(tight, '>Contact Us</a>')).toBe(1)
    // The two shared ButtonLink class sets (resolved with the real
    // tailwind-merge): white fill + white outline.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-auto rounded-lg bg-white px-8 py-4 text-base font-semibold text-primary-700 hover:bg-primary-50',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-auto rounded-lg border-2 border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/10',
      ),
    ).toBe(1)
    // ArrowRight tail geometry ships from the three text links
    // (View All Properties / View All Agents / Browse Properties).
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(3)
    expect(count(html, 'd="M5 12h14"')).toBe(3)
  })

  it('renders the footer with four columns, legal links and the credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(
      count(
        flat,
        'Find your dream home with our curated selection of luxury properties and expert guidance.',
      ),
    ).toBe(1)
    // Four social icon buttons → `#` with their aria-labels and paths.
    for (const label of ['Facebook', 'Instagram', 'LinkedIn', 'YouTube']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.447 20.452h-3.554v-5.569')).toBe(1)
    expect(count(html, 'd="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136')).toBe(1)
    // Three column titles.
    expect(count(tight, '>Quick Links</h4>')).toBe(1)
    expect(count(tight, '>Neighborhoods</h4>')).toBe(1)
    expect(count(tight, '>Contact Us</h4>')).toBe(1)
    // Quick links (6) + neighborhoods (6) = twelve <li>.
    expect(count(tight, '>Properties for Sale</a>')).toBe(1)
    expect(count(tight, '>Properties for Rent</a>')).toBe(1)
    for (const hood of [
      'Manhattan',
      'Brooklyn',
      'Queens',
      'The Hamptons',
      'Westchester',
      'Greenwich',
    ]) {
      expect(count(tight, `>${hood}</a>`)).toBe(1)
    }
    // Contact block in an address element.
    expect(count(html, '<address')).toBe(1)
    expect(count(html, 'not-italic')).toBe(1)
    expect(count(flat, '100 Park Avenue, Suite 500')).toBe(1)
    expect(count(flat, 'New York, NY 10017')).toBe(1)
    expect(count(flat, '(555) 234-5678')).toBe(1)
    expect(count(flat, 'info@keyhaven.example')).toBe(2) // mailto href + text
    expect(count(html, 'href="tel:+155****5678"')).toBe(1)
    // Copyright + legal links.
    expect(count(flat, '© 2026 Keyhaven. All rights reserved.')).toBe(1)
    for (const legal of ['Privacy Policy', 'Terms of Service', 'Fair Housing']) {
      expect(count(tight, `>${legal}</a>`)).toBe(1)
    }
  })

  it('ships exactly two React islands across two components', () => {
    // Navbar (dark flip + mobile menu) and Hero (search tabs) — every
    // other band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'ssr client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    for (const name of ['Navbar', 'Hero']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Both islands share the Astro client runtime chunk.
    expect(count(html, '/_astro/client.')).toBe(2)
  })

  it('generates the green tokens, Inter/Playfair stacks and dark variants', () => {
    expect(css).not.toBe('')
    // The full Tailwind green primary ramp (redeclared over the shared indigo).
    for (const hex of [
      '#f0fdf4',
      '#dcfce7',
      '#bbf7d0',
      '#86efac',
      '#4ade80',
      '#22c55e',
      '#16a34a',
      '#15803d',
      '#166534',
      '#14532d',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The shared indigo scale must NOT ship — this design's primary IS
    // green (the app @theme overrides every shared primary key).
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Both typefaces (lightningcss normalises the quotes).
    expect(css).toMatch(/--font-sans:\s*"?Inter/)
    expect(css).toMatch(/--font-serif:\s*"?Playfair/)
    // The class-based dark variants exist for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
