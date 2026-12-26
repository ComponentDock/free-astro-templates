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
 * the scratch census script `drapely-census.mjs` before this file was
 * written.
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
  /** `<body …>`…`</body>` markup slice — for tag-count assertions */
  let bodyHtml = ''
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    bodyHtml = html.slice(html.indexOf('<body'), html.indexOf('</body>'))
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&ldquo;/g, '"')
      .replace(/&rdquo;/g, '"')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports the document shell with the title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(count(html, '<title>Drapely — Fashion Store Template</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Drapely — a free fashion and footwear store landing template with a split hero, category collage, popular products, a most-rated carousel, and a newsletter footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // One Google Fonts request: Inter only (raw `&` in the URL).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;900&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, 'Barlow')).toBe(0)

    expect(count(html, '<body class="min-h-screen bg-white font-sans">')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // Two navs: the island's Primary menu and the footer's Quick Links —
    // the mobile drawer ships absent (closed), not hidden.
    expect(count(html, '<nav')).toBe(2)
    expect(
      [...flat.matchAll(/aria-label="(Primary|Mobile|Quick Links)"/g)].map((m) => m[1]),
    ).toEqual(['Primary', 'Quick Links'])
    expect(count(html, 'id="drapely-mobile-menu"')).toBe(0)

    // 3 inline scripts (Astro's island runtime only) + 1 <style> (the
    // astro-island display:contents rule); no external script tags.
    expect(count(html, '<script')).toBe(3)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)

    // Five section bands in reference order; the footer carries #contact.
    expect(count(html, '<section')).toBe(5)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'collections',
      'popular',
      'most-rated',
      'new-shoes',
    ])
    expect(count(html, 'id="contact"')).toBe(1)

    expect(count(bodyHtml, '<h1')).toBe(2)
    expect(count(bodyHtml, '<h2')).toBe(9)
    expect(count(bodyHtml, '<h3')).toBe(9)
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual(['Arrivals Sales', 'New Shoes'])
  })

  it('ships exactly three SSR-default islands', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, '</astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(1) // Navbar only
    expect(count(html, 'client="visible"')).toBe(2) // MostRated + Subscribe
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'props="{}"')).toBe(3) // no island takes props
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual([
      '{&quot;name&quot;:&quot;Navbar&quot;',
      '{&quot;name&quot;:&quot;MostRated&quot;',
      '{&quot;name&quot;:&quot;Subscribe&quot;',
    ])
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/MostRated.')).toBe(1)
    expect(count(html, '/_astro/Subscribe.')).toBe(1)

    // Navbar SSR default: both toggles closed, no drawer, no search field.
    expect(count(html, 'aria-expanded="false"')).toBe(2) // search + menu
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open search"')).toBe(1)
    expect(count(html, 'aria-label="Close search"')).toBe(0)
    expect(count(html, 'aria-label="Toggle menu"')).toBe(1)
    expect(count(html, 'aria-label="Search products"')).toBe(0)

    // MostRated SSR default: the first window of three rated cards with
    // prev/next controls.
    expect(count(html, 'aria-label="Most Rated"')).toBe(1)
    expect(count(html, 'aria-label="Previous rated products"')).toBe(1)
    expect(count(html, 'aria-label="Next rated products"')).toBe(1)
    expect(count(html, 'aria-label="Rated 5 out of 5"')).toBe(4) // 3 SSR + 1 popular card

    // Subscribe SSR default: the untouched form, no confirmation state.
    expect(count(html, '<form')).toBe(1)
    expect(count(bodyHtml, 'required=""')).toBe(1)
    expect(count(html, 'placeholder="Email"')).toBe(1)
    expect(count(html, '>Send<')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
  })

  it('lays the bands out in the reference order with the reference copy', () => {
    const markers = [
      'Drapely',
      'Home',
      'Shop',
      'Catalog',
      'New Arrivals',
      'Contact',
      '#New Summer Collection 2019',
      'Arrivals Sales',
      'Shop Now',
      'Discover',
      'The Collections',
      'Women',
      'Men',
      'Shoes',
      'Popular Products',
      'Fog Runner',
      'Cobalt Heels',
      'Washed Denim Jacket',
      'Olive Leather Tote',
      'Stone Linen Shirt',
      'Amber Puffer',
      'Most Rated',
      'New Shoes',
      'Promo',
      'Finding Your Perfect Shirts This Summer',
      'Promo from July 15 — 25, 2019',
      'Quick Links',
      'Store builder',
      'Software',
      'Contact Info',
      '203 Fake St. Mountain View, San Francisco, California, USA',
      '+2 392 3929 210',
      'hello@drapely.store',
      'Subscribe',
      'Send',
      'Component Dock',
    ]
    // Document order, measured in the tag-stripped body text.
    let previous = -1
    for (const marker of markers) {
      const position = text.indexOf(marker)
      expect(position, `marker "${marker}" should appear after the previous one`).toBeGreaterThan(
        previous,
      )
      previous = position
    }

    // The full aria-label profile, in document order.
    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Primary',
      'Open search',
      'Wishlist',
      'Shopping bag',
      'Toggle menu',
      'Rated 5 out of 5',
      'Most Rated',
      'Rated 5 out of 5',
      'Rated 5 out of 5',
      'Rated 5 out of 5',
      'Previous rated products',
      'Next rated products',
      'Quick Links',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'Drapely')).toBe(2) // wordmark + copyright
    expect(count(text, 'Shop Now')).toBe(2) // both hero bands
    expect(count(text, '25 items')).toBe(3)
    expect(count(text, '$28.00')).toBe(7) // 4 popular + 3 SSR rated cards
    expect(count(text, '$46.00')).toBe(7)
    expect(count(text, '$20.00')).toBe(1)
    expect(count(text, '$58.00')).toBe(1)
    expect(count(text, 'All rights reserved')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)

    // Photos: 15 <img>, all lazy seeded placeholders, no local assets.
    expect(count(bodyHtml, '<img')).toBe(15)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(15)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/drapely-[a-z0-9-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/drapely-hero-arrivals/900/1000',
      'picsum.photos/seed/drapely-collections-women/800/900',
      'picsum.photos/seed/drapely-collections-men/600/400',
      'picsum.photos/seed/drapely-collections-shoes/600/400',
      'picsum.photos/seed/drapely-fog-runner/600/600',
      'picsum.photos/seed/drapely-cobalt-heels/600/600',
      'picsum.photos/seed/drapely-denim-jacket/600/600',
      'picsum.photos/seed/drapely-leather-tote/600/600',
      'picsum.photos/seed/drapely-linen-shirt/600/600',
      'picsum.photos/seed/drapely-amber-puffer/600/600',
      'picsum.photos/seed/drapely-linen-shirt/600/600',
      'picsum.photos/seed/drapely-cobalt-heels/600/600',
      'picsum.photos/seed/drapely-denim-jacket/600/600',
      'picsum.photos/seed/drapely-hero-shoes/900/1000',
      'picsum.photos/seed/drapely-promo-shirt/600/400',
    ])

    // Anchors: every internal link points at a section id or a product
    // tile; the only external hrefs are the fonts and the credit.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;900&display=swap': 1,
      '#home': 2, // logo + desktop Home (the mobile drawer ships absent)
      '#collections': 1, // desktop Catalog
      '#new-shoes': 1, // desktop New Arrivals
      '#contact': 1, // desktop Contact
      '#popular': 37, // nav Shop + wishlist + bag + card tiles + CTAs + footer links
      'tel:23923929210': 1,
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit.
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    // No provenance in the shipped page: every external host the document
    // references is a font host, the seeded photo CDN or the marketplace
    // footer (the source-site sweep itself runs over app files outside
    // this test — no literal source-site name may appear anywhere under
    // apps/drapely/, test files included).
    const hosts = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map((m) => m[1])
    expect([...new Set(hosts)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 27 svgs: island Navbar 5 (chevron-down, search, heart, shopping-bag,
    // menu) + static popular-product stars 5 + island MostRated 17
    // (3 cards × 5 stars + 2 carousel chevrons).
    expect(count(bodyHtml, '<svg')).toBe(27)
    expect(count(html, '<svg xmlns')).toBe(27) // all lucide stroke geometry
    expect(count(bodyHtml, '<path')).toBe(31)
    expect(count(bodyHtml, '<circle')).toBe(1) // the search lens
    expect(count(bodyHtml, '<rect')).toBe(0)
    expect(count(bodyHtml, 'fill="currentColor"')).toBe(0) // no fill glyphs
    expect(count(bodyHtml, 'aria-hidden="true"')).toBe(28) // 27 icons + the ♥ span
    expect(count(bodyHtml, '<del')).toBe(7) // 4 discounted popular + 3 rated
    expect(count(bodyHtml, '<article')).toBe(9) // 6 popular + 3 rated window

    expect(count(html, '&amp;')).toBe(0) // no ampersand in title, description or copy
    expect(count(html, '&quot;')).toBe(18) // three islands' opts JSON (6 each)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(15_000)
    expect(count(css, '#ee4266')).toBeGreaterThanOrEqual(1) // brand pink
    expect(count(css, '#25262a')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#8c92a0')).toBeGreaterThanOrEqual(1) // body gray
    expect(count(css, '#f9f9f9')).toBeGreaterThanOrEqual(1) // hero + tile surface
    expect(count(css, '#edf0f5')).toBeGreaterThanOrEqual(1) // rules
    expect(count(css, '#b3b3b3')).toBeGreaterThanOrEqual(1) // struck price
    expect(count(css, '#ffc107')).toBeGreaterThanOrEqual(1) // stars
    expect(count(css, '#ced4da')).toBeGreaterThanOrEqual(1) // pill count gray
    expect(count(css, '--color-primary-600')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-brand')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-star')).toBeGreaterThanOrEqual(1)
    // One Google Fonts family fills --font-sans; no shared indigo.
    expect(count(css, '--font-sans:"Inter"')).toBe(1)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, 'Barlow')).toBe(0)
    expect(count(css, 'line-height:1.7')).toBeGreaterThanOrEqual(1)
  })
})
