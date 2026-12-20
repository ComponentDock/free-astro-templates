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
    expect(html).toContain('<title>Moda — Fashion &amp; Lifestyle</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'a modern fashion &amp; lifestyle e-commerce landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to main content')).toBe(1)
    // 8 <section> tags; only five carry ids (hero, trust bar and the
    // newsletter band have none, exactly like the reference).
    expect(html.match(/<section[ >]/g)).toHaveLength(8)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'featured',
      'categories',
      'new-arrivals',
      'sale',
      'about',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Elevate Your Everyday Style'])
    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Featured Products',
      'Shop by Category',
      'Just Dropped',
      'Season Sale',
      'What Our Customers Say',
      'Get 20% Off Your First Order',
    ])
    // 4 trust bar + 8 products + 6 categories + 4 arrivals + 4 sale +
    // Join Our Newsletter + 3 footer columns = 30.
    expect(html.match(/<h3[ >]/g)).toHaveLength(30)
  })

  it('ships exactly six client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(6)
    expect(count(html, 'client="load"')).toBe(6)
    expect(count(html, 'props="{}"')).toBe(6) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(6)
    // One named chunk per island (plus the shared React runtime chunk).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Countdown.')).toBe(1)
    expect(count(html, '/_astro/Newsletter.')).toBe(1)
    expect(count(html, '/_astro/FooterSignup.')).toBe(1)
    expect(count(html, '/_astro/CookieBanner.')).toBe(1)
    expect(count(html, '/_astro/BackToTop.')).toBe(1)
    // Six island opts/props JSONs × 6 quotes each = 36 (no authored entity
    // inside an island's props).
    expect(count(html, '&quot;')).toBe(36)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'You&#39;re on the list')).toBe(0)
    expect(count(flat, 'Thanks for subscribing')).toBe(0)
    expect(count(flat, 'Back to top')).toBe(0) // appears past scrollY > 400
    // The hamburger ships closed; light mode ships; Moon ships (no Sun).
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(0) // no Sun circle
    // The drawer ships in the DOM (hidden), exactly like the reference.
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(flat, 'My Account')).toBe(1)
    // Cookie consent ships visible (localStorage guarded during prerender).
    expect(count(flat, 'role="region"')).toBe(1)
    expect(count(flat, 'aria-label="Cookie consent"')).toBe(1)
    expect(count(flat, '>Decline<')).toBe(1)
    expect(count(flat, '>Accept All<')).toBe(1)
    // Both newsletter forms ship their unvalidated shells.
    expect(count(html, 'noValidate')).toBe(2)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'id="footer-email"')).toBe(1)
    expect(count(html, '>Subscribe<')).toBe(2)
    // The countdown island ships its prerendered rolling window
    // (02:14:36:47 — the reference's 02:14:36:48 window floored by the
    // build-to-render delta; the browser recomputes the same window from
    // its own module anchor, disclosed in PIPELINE.md).
    expect(count(html, 'id="sale-countdown"')).toBe(1)
    expect(count(html, 'tabular-nums text-white">02</span>')).toBe(1)
    expect(count(html, 'tabular-nums text-white">14</span>')).toBe(1)
    expect(count(html, 'tabular-nums text-white">36</span>')).toBe(1)
    expect(count(html, 'tabular-nums text-white">47</span>')).toBe(1)
    expect(count(flat, '>Days<')).toBe(1)
    expect(count(flat, '>Hours<')).toBe(1)
    expect(count(flat, '>Minutes<')).toBe(1)
    expect(count(flat, '>Seconds<')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Announcement bar
    expect(count(flat, 'Free shipping on orders over $100')).toBe(1)
    expect(count(html, '<strong>LUXE20</strong>')).toBe(1)
    // Navbar island
    expect(count(flat, 'Moda home')).toBe(2) // navbar + footer brand
    expect(count(html, '>Moda<')).toBe(2)
    // Hero (static)
    expect(count(flat, 'Spring/Summer 2032 Collection')).toBe(1)
    expect(count(flat, 'Shop Collection')).toBe(1)
    expect(count(flat, 'Browse Categories')).toBe(1)
    expect(count(flat, 'Happy Customers')).toBe(1)
    expect(count(flat, 'Average Rating')).toBe(1)
    expect(count(flat, 'Premium Products')).toBe(1)
    expect(count(flat, 'Free Shipping')).toBe(2) // hero chip + trust bar
    expect(count(flat, 'Secure Checkout')).toBe(1)
    expect(count(flat, '>Scroll<')).toBe(1)
    // Featured products
    expect(count(flat, 'View All Products')).toBe(1)
    expect(count(flat, 'Minimal Leather Jacket')).toBe(4) // 2× featured + 2× sale
    expect(count(flat, 'Diamond Pendant Necklace')).toBe(2) // name + alt
    expect(count(flat, 'Performance Running Sneakers')).toBe(2)
    expect(count(flat, '>Add to Cart<')).toBe(8)
    expect(count(flat, 'aria-label="rating:')).toBe(8)
    expect(count(html, 'data-swatch="true"')).toBe(24) // 8 products × 3
    // Categories
    expect(count(flat, 'Shop by Category')).toBe(1)
    expect(count(flat, '>Shop Now<')).toBe(6)
    // New arrivals
    expect(count(flat, 'Just Dropped')).toBe(1)
    expect(count(flat, 'See All New')).toBe(1)
    expect(count(flat, '>New<')).toBe(7) // 4 arrival badges + 3 featured
    // Season sale
    expect(count(flat, 'Limited Time Offer')).toBe(1)
    expect(count(flat, 'Up to 50% off on selected items')).toBe(1)
    expect(count(flat, 'Shop All Sale')).toBe(1)
    expect(count(flat, 'Leather Crossbody Bag')).toBe(2) // name + alt
    expect(count(flat, 'Relaxed Linen Blazer')).toBe(2)
    // Testimonials
    expect(count(flat, 'What Our Customers Say')).toBe(1)
    expect(count(html, 'aria-label="5 out of 5 stars"')).toBe(3)
    expect(count(flat, '>Verified<')).toBe(3)
    expect(count(flat, 'Alexandra Chen')).toBe(2) // name + alt
    expect(count(flat, 'Marcus Johnson')).toBe(2)
    expect(count(flat, 'Sophie Williams')).toBe(2)
    expect(count(flat, 'Trustpilot')).toBe(1)
    expect(count(flat, 'SSL Secured')).toBe(1)
    expect(count(flat, 'Verified Reviews')).toBe(1)
    // Newsletter island
    expect(count(flat, 'Exclusive Offers')).toBe(1)
    expect(count(flat, 'By subscribing, you agree to our Privacy Policy')).toBe(1)
    // Footer
    expect(count(flat, 'Join Our Newsletter')).toBe(1)
    expect(count(flat, 'Get 15% off your first order')).toBe(1)
    expect(count(flat, 'Discover curated collections of premium fashion, accessories')).toBe(1)
    expect(count(flat, 'Moda. All rights reserved.')).toBe(1)
    expect(count(flat, '>VISA<')).toBe(1)
    expect(count(flat, '>AMEX<')).toBe(1)
    expect(count(flat, '>Mastercard<')).toBe(1)
  })

  it('ships the reference photography, anchors and entity profile', () => {
    // 26 photos: hero (eager, no loading attribute — as the reference
    // authors it) + 8 products + 6 categories + 4 arrivals + 4 sale +
    // 3 testimonial avatars = 25 lazy + 1 hero.
    expect(count(html, '<img')).toBe(26)
    expect(count(html, 'picsum.photos')).toBe(26)
    expect(count(html, 'loading="lazy"')).toBe(25)
    expect(count(html, 'seed/moda-hero/1920/1080')).toBe(1)
    // Dead anchors exactly as the reference generates them: the drawer
    // duplicates the five nav links in the DOM (hidden), the footer
    // column links + legal links are all `#`.
    expect(count(html, 'href="#"')).toBe(26)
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
      home: 2, // navbar brand + footer brand
      featured: 3, // nav + drawer + hero CTA
      categories: 3, // nav + drawer + hero CTA
      'new-arrivals': 2, // nav + drawer
      sale: 2, // nav + drawer
      about: 2, // nav + drawer
      account: 1, // drawer My Account
    })
    // Entity profile: the title, the meta description and the footer's
    // "Shipping & Returns" link (Astro-escaped) are the three ampersands.
    expect(count(html, '&amp;')).toBe(3)
    // The static testimonials author their own entities (no island SSR).
    expect(count(html, '&ldquo;')).toBe(3)
    expect(count(html, '&rdquo;')).toBe(3)
    expect(count(flat, '“')).toBe(0)
    expect(count(flat, '”')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(flat, "'")).toBe(0)
    // Two family params in the fonts URL (Inter + Outfit) — the raw &
    // between them is the first param separator.
    expect(count(html, '&family=')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(tight, '>More templates at <a')).toBe(1)
  })

  it('ships the reference scroll reveal on the static bands', () => {
    // 11 Reveal.astro blocks (featured 2 + categories 2 + arrivals 2 +
    // sale 2 + testimonials 3) + the selector inside the page script.
    expect(count(html, 'data-reveal')).toBe(12)
    // 11 static blocks + the Newsletter island's React Reveal wrapper
    // (the page script is minified without comments, so no prose ships).
    expect(count(flat, 'translate-y-6 opacity-0')).toBe(12)
    expect(count(flat, 'translate-y-0 opacity-100')).toBe(0)
    // The six authored static delays (blocks with delay 0 render no
    // style); the page script is minified and carries no delay prose.
    expect(count(flat, 'transition-delay:')).toBe(6)
    expect(count(flat, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The fuchsia ramp is declared `static`, so it survives Tailwind's
    // pruning even where no class references it.
    expect(count(css, '#c026d3')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#a21caf')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#86198f')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#701a75')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#4a044e')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fdf4ff')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#e879f9')).toBeGreaterThanOrEqual(1)
    // The orange discount-accent ramp ships too.
    expect(count(css, '#f97316')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fb923c')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fed7aa')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#7c2d12')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Outfit')
    expect(css).toContain('Inter')
    expect(
      count(
        html,
        'family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap',
      ),
    ).toBe(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // Geometry census: 64 inline svgs (product + testimonial stars fill
    // the amber rows), 103 paths, 29 circles, 3 rect bodies (hero chip
    // Lock, trust-bar Lock, newsletter Gift).
    expect(count(html, '<svg')).toBe(64)
    expect(count(html, '<path')).toBe(103)
    expect(count(html, '<circle')).toBe(29)
    expect(count(html, '<rect')).toBe(3)
    expect(count(flat, 'fill-amber-400')).toBe(23) // 8 product + 15 testimonial stars
  })
})
