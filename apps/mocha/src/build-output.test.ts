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
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Mocha — Astro Template</title>')
    expect(
      count(
        flat,
        'Mocha — a free coffee shop landing template with a hero, drink menu, story, roasting process, shop, testimonials, newsletter, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, menu, story, process, shop, testimonials, newsletter.
    expect(html.match(/<section/g)).toHaveLength(7)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // menu, story, process, shop, testimonials, newsletter.
    expect(html.match(/<h2/g)).toHaveLength(6)
    // menu categories 3 + process steps 4 + shop products 3 + footer
    // columns 3.
    expect(html.match(/<h3/g)).toHaveLength(13)
    // menu drink names 9 + footer Hours/Contact/Flagship Location 3.
    expect(html.match(/<h4/g)).toHaveLength(12)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's three link-column navs (the
    // reference ships no mobile menu).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Menu', 'Shop', 'Company']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // Three testimonial figures, each with a blockquote.
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // Menu category lists 3 + footer column lists 3 + footer Hours /
    // Contact / Flagship Location lists 3.
    expect(html.match(/<ul/g)).toHaveLength(9)
    // 9 drinks + 12 column links + 2 hours + 2 contact + 2 location.
    expect(count(tight, '<li>')).toBe(27)
    // One hero photo + three product photos (seeded picsum, none lazy —
    // the reference ships no loading attributes).
    expect(html.match(/<img/g)).toHaveLength(4)
    expect(count(html, 'src="https://picsum.photos/')).toBe(4)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(flat, 'seed/mocha-hero/640/640')).toBe(1)
    for (const seed of ['mocha-shop-1', 'mocha-shop-2', 'mocha-shop-3']) {
      expect(count(html, `seed/${seed}/400/300`)).toBe(1)
    }
    // Two Google families in one stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(
      count(
        html,
        'family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Playfair+Display:ital,wght@0,400..900;1,400..900',
      ),
    ).toBe(1)
    // Section ids from the reference's anchor map — the hero and the
    // testimonials band carry no id, and there is no #home at all.
    for (const id of ['menu', 'story', 'process', 'shop', 'join']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'id="home"')).toBe(0)
    // Anchor census (no mobile menu, no #home): navbar wordmark +
    // navbar Menu + hero primary + shop "Shop All Coffee" + 12 footer
    // column links + Privacy/Terms + 3 socials = 21; navbar Our Story +
    // footer Company link; navbar Process + Story "Learn More About
    // Us"; navbar Shop; navbar CTA + hero outline.
    expect(count(html, 'href="#menu"')).toBe(21)
    expect(count(html, 'href="#story"')).toBe(1)
    expect(count(html, 'href="#process"')).toBe(2)
    expect(count(html, 'href="#shop"')).toBe(1)
    expect(count(html, 'href="#join"')).toBe(2)
    expect(count(html, 'href="#home"')).toBe(0)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships (the {' '} expression before <a>).
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
  })

  it('renders the navbar island with the wordmark, links and closed dark toggle', () => {
    // Header wordmark (text directly in the anchor) + footer wordmark
    // (inside a <p>).
    expect(count(tight, '>Mocha</a>')).toBe(1)
    expect(count(tight, '>Mocha</p>')).toBe(1)
    // Desktop navbar links (no mobile menu ships). "Our Story" also
    // occurs in the footer's Company column; the other three navbar
    // labels are unique as anchors (the footer's "Menu"/"Shop" are h3
    // column titles and its links are drink/product names).
    expect(count(tight, '>Menu</a>')).toBe(1)
    expect(count(tight, '>Our Story</a>')).toBe(2)
    expect(count(tight, '>Process</a>')).toBe(1)
    expect(count(tight, '>Shop</a>')).toBe(1)
    // Navbar CTA + hero outline CTA.
    expect(count(tight, '>Order Online</a>')).toBe(2)
    // The island SSR starts in light mode (toggle offers the dark
    // switch) and ships the Moon glyph; the Sun never ships.
    expect(count(html, 'aria-label="Switch to dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Switch to light mode"')).toBe(0)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    // No hamburger and no mobile menu in this design.
    expect(count(html, 'aria-label="Open menu"')).toBe(0)
    // The Coffee tile geometry ships 3× (navbar + process Cupping +
    // footer brand).
    expect(
      count(
        html,
        'd="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"',
      ),
    ).toBe(3)
    expect(count(html, 'd="M10 2v2"')).toBe(3)
    // The Order Online CTA ships the ButtonLink class set resolved
    // with the real tailwind-merge (size sm, rounded-full).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-8 text-sm rounded-full px-5',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the h1, both CTAs, the photo and the scroll cue', () => {
    expect(count(flat, 'Specialty Coffee Roasters')).toBe(1)
    // The h1 keeps the reference's span split: the italic "Precision"
    // starts on the same source line, so the escaped ampersand is
    // followed by exactly one space.
    expect(count(flat, 'Crafted with Passion &amp; <span')).toBe(1)
    expect(
      count(
        flat,
        'From bean to cup, we obsess over every detail. Experience specialty coffee the way it was meant to be — fresh-roasted, expertly brewed, and served with care.',
      ),
    ).toBe(1)
    expect(count(tight, '>View Our Menu</a>')).toBe(1)
    // The two resolved static ButtonLink class sets (primary ×1,
    // outline ×1).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 rounded-full px-8 py-4 text-base',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border bg-transparent h-10 rounded-full border-primary-600 px-8 py-4 text-base text-primary-700 hover:bg-primary-100 hover:text-primary-800 dark:border-primary-400 dark:text-primary-300 dark:hover:bg-gray-800 dark:hover:text-primary-200',
      ),
    ).toBe(1)
    // Blur discs behind the circular photo + the Scroll cue with the
    // lucide ArrowDown geometry.
    expect(count(html, 'rounded-full bg-amber-300/60 blur-2xl')).toBe(1)
    expect(count(html, 'rounded-full bg-primary-100 blur-3xl')).toBe(1)
    expect(count(tight, '>Scroll</span>')).toBe(1)
    expect(count(html, 'd="M12 5v14"')).toBe(1)
    expect(count(html, 'd="m19 12-7 7-7-7"')).toBe(1)
  })

  it('renders the menu band with three categories, nine priced drinks and the Popular badges', () => {
    expect(count(tight, '>Our Menu</h2>')).toBe(1)
    expect(count(flat, 'Handcrafted drinks and fresh-baked goods, made with love')).toBe(1)
    for (const category of ['Espresso Drinks', 'Pour Overs', 'Cold Drinks']) {
      // Category heading (h3) + the matching footer column link.
      expect(count(flat, category)).toBe(2)
      expect(count(tight, `>${category}</a>`)).toBe(1)
    }
    for (const note of [
      'Crafted with our signature house blend',
      'Single-origin beans, brewed to order',
      'Refreshing and smooth',
    ]) {
      expect(count(flat, note)).toBe(1)
    }
    const drinks: [string, string][] = [
      ['Espresso', '$3.50'],
      ['Cortado', '$4.50'],
      ['Cappuccino', '$5.00'],
      ['Ethiopian Yirgacheffe', '$6.00'],
      ['Colombian Huila', '$5.50'],
      ['Guatemalan Antigua', '$5.50'],
      ['Cold Brew', '$5.00'],
      ['Iced Latte', '$5.50'],
      ['Nitro Cold Brew', '$6.00'],
    ]
    for (const [name, price] of drinks) {
      expect(count(tight, `>${name}</h4>`)).toBe(1)
      expect(count(flat, price)).toBeGreaterThanOrEqual(1)
    }
    expect(count(flat, '$6.00')).toBe(2)
    // Three popular drinks carry the badge (rendered as plain markup —
    // the shared Badge is a React component and this band is static).
    expect(count(tight, '>Popular</span>')).toBe(3)
    // Tasting-note rows join their tags with the middot separator.
    expect(count(flat, 'Bergamot · Jasmine · Lemon')).toBe(1)
    expect(count(flat, 'Caramel · Apple · Chocolate')).toBe(1)
    expect(count(flat, 'Cocoa · Smoke · Spice')).toBe(1)
  })

  it('renders the story band with the stats and the process link', () => {
    expect(count(flat, 'From Portland, With Love')).toBe(1)
    const stats: [string, string][] = [
      ['15+', 'Years Roasting'],
      ['12', 'Origin Countries'],
      ['3', 'Portland Locations'],
      ['50k+', 'Happy Customers'],
    ]
    for (const [value, label] of stats) {
      expect(count(tight, `>${value}</p>`)).toBe(1)
      expect(count(flat, label)).toBe(1)
    }
    expect(count(tight, '>3</p>')).toBe(1)
    expect(
      count(
        flat,
        'What started as a small cart at the Saturday Market has grown into three beloved locations across Portland.',
      ),
    ).toBe(1)
    expect(count(tight, '>Learn More About Us</a>')).toBe(1)
  })

  it('renders the process band with four steps and their lucide geometries', () => {
    expect(count(flat, 'From Origin to Cup')).toBe(1)
    expect(count(flat, 'Our commitment to quality at every step')).toBe(1)
    for (const step of ['Sourcing', 'Roasting', 'Cupping', 'Serving']) {
      expect(count(tight, `>${step}</h3>`)).toBe(1)
    }
    for (const n of ['Step 1', 'Step 2', 'Step 3', 'Step 4']) {
      expect(count(tight, `>${n}</p>`)).toBe(1)
    }
    // Sprout / Flame / HeartHandshake paths (Coffee is asserted above).
    expect(
      count(
        html,
        'd="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'd="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"',
      ),
    ).toBe(1)
    expect(
      count(html, 'd="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676'),
    ).toBe(1)
    // Four icon discs fill the brand brown (the newsletter disc is
    // indented with mx-auto, so it does not match the anchored class).
    expect(
      count(html, '"flex h-12 w-12 items-center justify-center rounded-full bg-primary-600'),
    ).toBe(4)
  })

  it('renders the shop band with three products and the resolved Add to Cart buttons', () => {
    expect(count(tight, '>Take It Home</h2>')).toBe(1)
    expect(count(flat, 'Fresh-roasted beans delivered to your door')).toBe(1)
    for (const name of ['House Blend', 'Single Origin - Ethiopia', 'Decaf Blend']) {
      // Product heading + the matching photo's alt attribute.
      expect(count(flat, name)).toBe(2)
    }
    for (const price of ['$18.00', '$22.00', '$19.00']) {
      expect(count(flat, price)).toBe(1)
    }
    expect(count(tight, '>Bestseller</span>')).toBe(1)
    expect(count(tight, '>Add to Cart</button>')).toBe(3)
    expect(count(flat, '/ 12oz bag')).toBe(3)
    // Button's resolved class set (its base carries the disabled:
    // modifiers ButtonLink's does not) — three times.
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-8 px-3 text-sm rounded-full bg-amber-400 text-gray-900 hover:bg-amber-300',
      ),
    ).toBe(3)
    expect(count(tight, '>Shop All Coffee')).toBe(1)
    expect(count(html, 'd="M5 12h14"')).toBe(1)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(1)
  })

  it('renders the testimonials band with three attributed quotes and the star ratings', () => {
    expect(count(flat, 'What People Are Saying')).toBe(1)
    expect(count(flat, 'Join thousands of happy coffee lovers')).toBe(1)
    const voices: [string, string][] = [
      ['Michael Chen', 'Coffee Enthusiast'],
      ['Sarah Williams', 'Food Blogger'],
      ['David Park', 'Home Barista'],
    ]
    for (const [name, role] of voices) {
      expect(count(flat, name)).toBe(1)
      expect(count(flat, role)).toBe(1)
    }
    // Five filled stars per quote (the lucide Star path ships 15×).
    expect(count(html, 'd="M11.525 2.295a.53.53 0 0 1 .95 0')).toBe(15)
    expect(count(html, 'aria-label="5 out of 5 stars"')).toBe(3)
    expect(count(html, 'fill-amber-400')).toBe(15)
    // Curly-quoted blockquotes + initial avatars.
    expect(count(flat, '“')).toBe(3)
    expect(count(flat, '”')).toBe(3)
    expect(count(html, 'bg-primary-600 font-display text-lg font-bold')).toBe(3)
  })

  it('renders the newsletter island with the form and the empty state', () => {
    expect(count(tight, '>Join the Club</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Get exclusive offers, brewing tips, and first access to new roasts. Plus, 10% off your first order.',
      ),
    ).toBe(1)
    expect(count(html, 'aria-label="Newsletter signup"')).toBe(1)
    expect(html.match(/<input/g)).toHaveLength(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    expect(count(flat, 'Join 5,000+ coffee lovers. Unsubscribe anytime.')).toBe(1)
    // Empty state: no success panel in the SSR output (the submitted
    // copy lives in the island chunk and is covered by the island
    // tests).
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(flat, "You're on the list")).toBe(0)
    // The lucide Mail geometry (path + rect) in the brand disc.
    expect(count(html, 'd="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    // The submit button ships Button's resolved class set.
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full px-8',
      ),
    ).toBe(1)
  })

  it('renders the footer columns, details, socials and Component Dock credit', () => {
    expect(
      count(
        flat,
        'Artisan coffee roasters dedicated to sourcing, roasting, and serving the finest specialty coffees from around the world.',
      ),
    ).toBe(1)
    // Twelve column links (all → #menu): Menu / Shop / Company.
    for (const link of [
      'Espresso Drinks',
      'Pour Overs',
      'Cold Drinks',
      'Pastries',
      'Coffee Beans',
      'Subscriptions',
      'Merchandise',
      'Gift Cards',
      'Locations',
      'Careers',
      'Contact',
    ]) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // "Our Story" also occurs in the navbar.
    expect(count(tight, '>Our Story</a>')).toBe(2)
    // Hours / Contact / Flagship Location details.
    expect(count(tight, '>Hours</h4>')).toBe(1)
    expect(count(tight, '>Contact</h4>')).toBe(1)
    expect(count(tight, '>Flagship Location</h4>')).toBe(1)
    expect(count(flat, 'Mon-Fri: 7am - 7pm')).toBe(1)
    expect(count(flat, 'Sat-Sun: 8am - 6pm')).toBe(1)
    expect(count(flat, 'hello@mochacoffee.com')).toBe(1)
    expect(count(flat, '(555) 234-5678')).toBe(1)
    expect(count(flat, '123 Roastery Lane')).toBe(1)
    expect(count(flat, 'Portland, OR 97201')).toBe(1)
    // Copyright bar + bottom links.
    expect(count(tight, '>© 2026 Mocha. All rights reserved.</')).toBe(1)
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    // Three socials with the inline filled brand paths (one each).
    for (const label of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
  })

  it('ships exactly two React islands', () => {
    // Navbar (dark flip) and Newsletter (subscribe form) are the only
    // client:load islands; every other band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'ssr client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Newsletter.')).toBe(1)
  })

  it('generates the Mocha brown tokens, Playfair/DM Sans stacks and dark variants', () => {
    expect(css).not.toBe('')
    // Brown primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#fdf8f6')).toBe(true)
    expect(hasHex(css, '#f2e8e5')).toBe(true)
    expect(hasHex(css, '#eaddd7')).toBe(true)
    expect(hasHex(css, '#d2bab0')).toBe(true)
    expect(hasHex(css, '#846358')).toBe(true)
    expect(hasHex(css, '#6f574d')).toBe(true)
    expect(hasHex(css, '#4a3b34')).toBe(true)
    expect(hasHex(css, '#362b26')).toBe(true)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typefaces (lightningcss normalises the quotes
    // to double); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"?DM Sans/)
    expect(css).toMatch(/--font-display:\s*"?Playfair Display/)
    expect(css).not.toMatch(/--font-sans:\s*"?Inter/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
