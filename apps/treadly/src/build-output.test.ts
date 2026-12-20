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
    expect(html).toContain('<title>Treadly — Sneaker Store</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        flat,
        'a free sneaker store landing template with a promo bar, category grid, featured products, testimonials, and newsletter',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> + the footer's three column <nav>s.
    expect(html.match(/<nav[ >]/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // The reference ships no skip link.
    expect(count(flat, 'Skip to main content')).toBe(0)
    // 8 <section> tags; six carry ids (the service bar and the app CTA
    // carry none — the service bar is labelled, exactly like the reference).
    expect(html.match(/<section[ >]/g)).toHaveLength(8)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'shop',
      'featured',
      'new-arrivals',
      'testimonials',
      'newsletter',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Step Into Your Best'])
    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Shop by Category',
      'Featured Collection',
      'New Arrivals',
      'What Our Customers Say',
      'Ready to Step Up Your Game?',
      'Join the Treadly Club',
    ])
    // 6 categories + 11 products + 4 services + 3 footer columns = 24.
    expect(html.match(/<h3[ >]/g)).toHaveLength(24)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Running',
      'Sneakers',
      'Basketball',
      'Casual',
      'Boots',
      'Sandals',
      'Velocity Runner Pro',
      'Streetwise Classic',
      'Court Dominator X',
      'Trail Blazer GTX',
      'Marathon Elite',
      'Cloud 9 Recovery',
      'Court Legacy Low',
      'Free Shipping',
      '60-Day Returns',
      'Size Guarantee',
      'Secure Checkout',
      'Court Dominator X',
      'Summer Slide Sport',
      'Marathon Elite',
      'Cloud 9 Recovery',
      'Shop',
      'Help',
      'About',
    ])
  })

  it('ships exactly two client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime chunks).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Newsletter.')).toBe(1)
    // Two island opts/props JSONs × 6 quotes each = 12 (no authored
    // entity inside an island's props).
    expect(count(html, '&quot;')).toBe(12)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    // The hamburger ships closed, the drawer ships hidden in the DOM, and
    // light mode ships with the Moon icon (no Sun).
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, 'M12 2v2')).toBe(0) // no Sun in light mode
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'M4 16v-2.38')).toBe(2) // footprints: navbar + footer
    // The newsletter form ships its unvalidated shell; no errors yet.
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'newsletter-email')).toBe(2) // label + input
    expect(count(flat, 'you@example.com')).toBe(1)
    expect(count(flat, '>Subscribe<')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Promo bar
    expect(count(flat, 'Free shipping on orders over $75')).toBe(1)
    expect(count(flat, 'TREAD20')).toBe(1)
    // Navbar island + footer brand
    expect(count(flat, 'Treadly home')).toBe(2)
    expect(count(flat, '>Treadly<')).toBe(2)
    expect(count(flat, 'My Account')).toBe(2) // desktop + drawer
    expect(count(flat, 'Wishlist')).toBe(1)
    expect(count(flat, 'Cart, 2 items')).toBe(1)
    // Hero
    expect(count(flat, 'Up to 40% Off')).toBe(1)
    expect(count(flat, '4.9 Average Rating')).toBe(1)
    expect(count(flat, 'Free Shipping over $75')).toBe(1)
    expect(count(flat, '60-Day Easy Returns')).toBe(1)
    expect(count(flat, 'Shop Now')).toBe(7) // hero CTA + 6 category cards
    expect(count(flat, 'Browse Categories')).toBe(1)
    // Category grid
    expect(count(flat, 'Shop by Category')).toBe(1)
    expect(count(flat, 'Find the perfect pair for every occasion')).toBe(1)
    expect(count(flat, 'products')).toBe(7) // six count pills + the description's "featured products"
    // Featured collection
    expect(count(flat, 'Featured Collection')).toBe(1)
    expect(count(flat, 'Our most popular styles handpicked for you')).toBe(1)
    expect(count(flat, 'View All Featured')).toBe(1)
    expect(count(flat, 'Best Seller')).toBe(1)
    expect(count(flat, 'Add to Cart')).toBe(11)
    expect(count(flat, 'aria-label="Add ')).toBe(11)
    // Service bar
    expect(count(flat, '60-Day Returns')).toBe(1)
    expect(count(flat, 'Size Guarantee')).toBe(1)
    expect(count(flat, 'Secure Checkout')).toBe(1)
    expect(count(flat, '256-bit encrypted payments')).toBe(1)
    // New arrivals
    expect(count(flat, 'Fresh drops, straight from the design studio')).toBe(1)
    expect(count(flat, '>New<')).toBe(4)
    // Testimonials
    expect(count(flat, 'What Our Customers Say')).toBe(1)
    expect(count(flat, 'Marcus Chen')).toBe(2) // name + avatar alt
    expect(count(flat, 'Emily Rodriguez')).toBe(2)
    expect(count(flat, 'David Kim')).toBe(2)
    expect(count(flat, 'Happy Customers')).toBe(1)
    expect(count(flat, '5-Star Reviews')).toBe(1)
    expect(count(flat, 'Would Recommend')).toBe(1)
    // App CTA
    expect(count(flat, 'Ready to Step Up Your Game?')).toBe(1)
    expect(count(flat, 'Get 15% Off')).toBe(1)
    expect(count(flat, 'Google Play')).toBe(1)
    // Newsletter island
    expect(count(flat, 'Join the Treadly Club')).toBe(1)
    expect(count(flat, 'Newsletter')).toBe(3) // badge + 2 island chunk refs
    // Footer
    expect(count(flat, 'Track Order')).toBe(1)
    expect(count(flat, 'Store Locator')).toBe(1)
    expect(count(flat, '© 2026 Treadly. All rights reserved.')).toBe(1)
    expect(count(flat, '>Privacy Policy<')).toBe(1)
    expect(count(flat, '>Terms of Service<')).toBe(1)
    expect(count(flat, 'Facebook')).toBe(1)
    expect(count(flat, 'LinkedIn')).toBe(1)
  })

  it('ships the reference photography, anchors and entity profile', () => {
    // 22 seeded photos: hero + 6 categories + 11 products + 3 avatars +
    // 1 app screenshot. The reference authors no lazy loading.
    expect(count(html, '<img')).toBe(22)
    expect(count(html, 'picsum.photos')).toBe(22)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'seed/treadly-hero/800/800')).toBe(1)
    expect(count(html, 'seed/treadly-app/360/720')).toBe(1)
    expect(count(html, 'seed/treadly-marcus/96/96')).toBe(1)
    // No dead `#` hrefs (the reference anchors every link at a section id)
    // and no external links besides the fonts + the Component Dock credit.
    expect(count(html, 'href="#"')).toBe(0)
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
      home: 24, // 2 brand + 4 socials + 16 column links + 2 legal
      shop: 13, // 2+2 nav + My Account + 6 cards + View All + hero CTA
      'new-arrivals': 3, // 2 nav + section link
      featured: 7, // Sale + wishlist + cart + drawer My Account + hero +
      // View All Featured
      testimonials: 2, // desktop + drawer About
      newsletter: 2, // both app-CTA buttons
    })
    // Entity profile: the single authored ampersand (footer "Shipping &
    // Returns"); the fonts URL's `&display=swap` ships raw, exactly as
    // authored.
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    // The testimonial quotes' curly quotes ship as authored entities in
    // the static bands (Astro keeps markup entities intact).
    expect(count(html, '&ldquo;')).toBe(3)
    expect(count(html, '&rdquo;')).toBe(3)
    // No apostrophe entity ships: the newsletter confirmation (the only
    // authored apostrophe) is client-only state.
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, "'")).toBe(0)
    // Two families in the fonts URL (Inter + Outfit), two preconnects.
    expect(
      count(html, 'family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800'),
    ).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(tight, '>More templates at <a')).toBe(1)
  })

  it('ships the reference scroll reveal on the static bands', () => {
    // 33 Reveal.astro blocks (hero 2 + categories 7 + featured 8 +
    // services 4 + arrivals 5 + testimonials 5 + app cta 2) + the
    // selector inside the page script.
    expect(count(html, 'data-reveal')).toBe(34)
    // 33 static blocks + the Newsletter island's SSR'd React Reveal
    // wrapper (island internals carry no data-reveal — the page script
    // never touches hydrated DOM).
    expect(count(flat, 'translate-y-6 opacity-0')).toBe(34)
    expect(count(flat, 'translate-y-0 opacity-100')).toBe(0)
    // 21 authored static delays (categories 5, featured 5, services 3,
    // arrivals 3, testimonials 3, hero 1, app cta 1); blocks with
    // delay 0 render no style.
    expect(count(flat, 'transition-delay:')).toBe(21)
    expect(count(flat, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The orange ramp is declared `static`, so it survives Tailwind's
    // pruning even where no class references it.
    expect(count(css, '#ea580c')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#f97316')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fff7ed')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#431407')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fb923c')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Outfit')
    expect(css).toContain('Inter')
    expect(count(css, '--font-display')).toBeGreaterThanOrEqual(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // Geometry census: 116 inline svgs, 151 paths, 32 circles (product +
    // testimonial star rows and icon tiles), 3 rect bodies (smartphone,
    // mail, instagram). Every product star fills — the smallest rating
    // (4.5) rounds up to 5 — so no gray star ships.
    expect(count(html, '<svg')).toBe(116)
    expect(count(html, '<path')).toBe(151)
    expect(count(html, '<circle')).toBe(32)
    expect(count(html, '<rect')).toBe(3)
    expect(count(flat, 'fill-amber-400')).toBe(70) // 11 products + 3 quotes × 5
    expect(count(flat, 'fill-gray-200')).toBe(0)
  })
})
