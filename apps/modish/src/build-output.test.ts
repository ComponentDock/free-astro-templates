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
 * scratch census script (`modish-census.mjs`) before this file was written.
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
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped, entity-decoded body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The exported HTML ships no `dark` class: light is the default, and the
    // reference declares `dark:` classes but ships NO toggle (no localStorage,
    // no head script — measured `localStorage` = 0 below).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Modish — Fashion Store</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free fashion eCommerce template with a product spotlight hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Josefin+Sans:wght@300;400;500;600;700')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<footer id="contact"')).toBe(1) // the footer owns #contact
    // Three navs in the SSR output: the island's desktop nav plus the two
    // footer columns — the reference's `Mobile` nav is client-only.
    expect(count(html, '<nav')).toBe(3)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0) // client-only

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script: nothing flips `.dark` in this design.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly three client:load islands in their SSR default states', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // no island takes props
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Hero.')).toBe(1)
    expect(count(html, '/_astro/TopSelling.')).toBe(1)

    // Navbar SSR: the drawer ships closed, the search form ships in place.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened
    expect(count(flat, 'role="search"')).toBe(1)
    expect(count(flat, 'placeholder="Search on modish ...."')).toBe(1)
    expect(count(flat, 'aria-label="Search on modish"')).toBe(1)
    expect(count(flat, 'aria-label="Search"')).toBe(1)
    expect(count(text, 'Sign In or Create Account')).toBe(1)
    expect(count(text, 'Shopping Cart')).toBe(1)

    // Hero SSR: slide one, counter at 1 of 2, no second slide.
    expect(count(text, 'denim jackets')).toBe(1)
    expect(count(text, 'summer dresses')).toBe(0)
    expect(count(text, 'Hot Deal')).toBe(0)
    expect(count(flat, 'Offer: from $29')).toBe(1)
    expect(count(flat, 'Offer: from $45')).toBe(0)
    expect(count(flat, 'Slide 1 of 2')).toBe(1)
    expect(count(flat, 'Slide 2 of 2')).toBe(0)
    expect(count(flat, 'aria-live="polite"')).toBe(1)
    expect(count(flat, 'aria-label="Go to slide 1"')).toBe(1)
    expect(count(flat, 'aria-label="Go to slide 2"')).toBe(1)
    expect(count(flat, 'aria-current="true"')).toBe(1)
    expect(count(flat, 'aria-current="false"')).toBe(1)

    // TopSelling SSR: eight pills (none pressed), first eight products,
    // the Load More button, and only the tagged products among them.
    expect(count(flat, 'aria-pressed="false"')).toBe(8)
    expect(count(flat, 'aria-pressed="true"')).toBe(0)
    expect(count(text, 'Load More')).toBe(1)
    expect(count(text, 'Knit Jumper')).toBe(0)
    expect(count(text, 'Ribbed Leggings')).toBe(0)
    expect(count(text, 'Wool Blend Coat')).toBe(1)
  })

  it('composes five bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(5)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'features',
      'latest',
      'top-selling',
      'banner',
    ])
    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/. The navbar's own link
    // labels ("Women", "Men") share no text with band content, so only
    // band-unique markers appear here.
    const markers = [
      'New Arrivals', // hero eyebrow (also the banner eyebrow — first wins)
      'denim jackets', // h1
      'Discover', // hero pill
      'Fast Secure Payments', // feature strip
      'Latest Products', // product grid h2
      'Flamboyant Pink Top', // first card
      'Browse Top Selling Products', // filter h2
      'Striped Shirts', // banner h2
      'About', // footer
      'Latest Posts',
      'office@youremail.com',
      `© ${new Date().getFullYear()}`, // year resolved at build time
      'Component Dock',
    ]
    const positions = markers.map((marker) => text.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure and content', () => {
    const texts = (tag: string) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) =>
        (match[1] ?? '')
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&apos;/g, "'")
          .replace(/&#39;/g, "'")
          .replace(/&#x27;/g, "'")
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['denim jackets'])

    // Three feature titles + two grid headings + the banner + four footer
    // headings.
    expect(html.match(/<h2[ >]/g)).toHaveLength(10)
    expect(texts('h2')).toEqual([
      'Fast Secure Payments',
      'Premium Products',
      'Free & fast Delivery',
      'Latest Products',
      'Browse Top Selling Products',
      'Striped Shirts',
      'About',
      'Questions',
      'Latest Posts',
      'Contact',
    ])

    // Six latest-product cards + the eight top-selling cards the island
    // server-renders (Knit Jumper / Ribbed Leggings are client-only until
    // Load More).
    expect(html.match(/<h3[ >]/g)).toHaveLength(14)
    expect(texts('h3')).toEqual([
      'Flamboyant Pink Top',
      'Black and White Stripes Dress',
      'Ivory Lace Blouse',
      'Vintage Denim Skirt',
      'Cotton Poplin Top',
      'Floral Maxi Dress',
      'Cotton Poplin Top',
      'Satin Blouse',
      'Playsuit Jumpsuit',
      'Lace Lingerie Set',
      'Slim Fit Jeans',
      'Floral Maxi Dress',
      'Denim Pinafore Dress',
      'Wool Blend Coat',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(text, 'Modish')).toBe(3) // navbar + footer wordmarks, © bar
    expect(count(text, 'New Arrivals')).toBe(2) // hero eyebrow + banner eyebrow
    expect(count(text, 'New')).toBe(7) // 2 eyebrows + Jewelry tag + 3 product/banner tags
    expect(count(text, 'ON SALE')).toBe(2) // latest grid + top-selling grid
    expect(count(text, 'Latest Products')).toBe(1)
    expect(count(text, 'Browse Top Selling Products')).toBe(1)
    expect(count(text, 'Striped Shirts')).toBe(1)
    expect(count(text, 'Fast Secure Payments')).toBe(1)
    expect(count(text, 'Premium Products')).toBe(1)
    expect(count(text, 'Free & fast Delivery')).toBe(1)
    expect(count(text, 'Shop Now')).toBe(2) // hero badge + banner CTA
    expect(count(text, 'Load More')).toBe(1)
    expect(count(text, 'Read More')).toBe(2)
    expect(count(text, 'what shoes to wear')).toBe(1)
    expect(count(text, 'trends this year')).toBe(1)
    expect(count(text, 'Oct 21, 2018')).toBe(1)
    expect(count(text, 'Oct 10, 2018')).toBe(1)
    expect(count(text, 'Your Company Ltd')).toBe(1)
    expect(count(text, 'office@youremail.com')).toBe(1)
    expect(count(text, `© ${new Date().getFullYear()}`)).toBe(1) // year resolved at build time
    expect(count(text, 'Free Astro Template')).toBe(1)
    // Product prices: six latest + the eight server-rendered top sellers.
    expect(count(text, '$35.00')).toBe(2)
    expect(count(text, '$42.00')).toBe(1)
    expect(count(text, '$38.00')).toBe(1)
    expect(count(text, '$25.00')).toBe(1)
    expect(count(text, '$60.00')).toBe(1)
    expect(count(text, '$32.00')).toBe(0) // client-only until Load More
    expect(count(text, 'TOPS')).toBe(1)
    expect(count(text, 'LEGGINGS')).toBe(1)
    // Anchor map (measured): navbar wordmark + Home + account + 11 question
    // links + 4 post links + 7 socials → #home (25); navbar Women + Shoes +
    // hero Discover + banner Shop Now → #latest (4); navbar Men + Pages +
    // cart + hero Add to Cart → #top-selling (4); navbar Jewelry + Blog →
    // #banner (2). Nothing links to #features or #contact (the reference's
    // own shape, kept byte-identical).
    expect(count(html, 'href="#home"')).toBe(25)
    expect(count(html, 'href="#latest"')).toBe(4)
    expect(count(html, 'href="#top-selling"')).toBe(4)
    expect(count(html, 'href="#banner"')).toBe(2)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/modish/, test files included.)
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN or the marketplace footer.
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

  it('ships the brand tokens, the fonts and the sixteen photos', () => {
    // Tokens from the spec, present in the built stylesheet. `#111111`
    // ships minified as `#111` (asserted as measured).
    for (const token of ['#f51167', '#ec105a', '#f96790', '#414141', '#282828', '#f0f0f0']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-coal:#111')
    expect(css).toContain('--color-mist:#8f8f8f')
    expect(css).toContain('--color-primary-400:#f53e84')
    expect(css).toMatch(/--font-sans:"Josefin Sans"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (pink wins)
    // Class-based dark variant compiled in (declared for parity with the
    // reference's stylesheet; nothing flips it in this design).
    expect(count(css, ':where(.dark')).toBe(29)

    // Photography: sixteen photos — the hero slide (img + Astro's image
    // preload link), six latest-product cards, the eight server-rendered
    // top-selling cards (each also preloaded) and the banner. The second
    // hero slide and the last two products ship only inside island bundles.
    expect(count(html, '<img')).toBe(16)
    expect(count(html, 'rel="preload"')).toBe(9)
    expect(count(html, 'picsum.photos/seed/modish-')).toBe(25) // 16 imgs + 9 preloads
    expect([...html.matchAll(/seed\/(modish-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'modish-hero-1',
      'modish-hero-1',
      'modish-product-1',
      'modish-product-2',
      'modish-product-3',
      'modish-product-4',
      'modish-product-5',
      'modish-product-6',
      'modish-top-1',
      'modish-top-2',
      'modish-top-3',
      'modish-top-4',
      'modish-top-5',
      'modish-top-6',
      'modish-top-7',
      'modish-top-8',
      'modish-top-1',
      'modish-top-2',
      'modish-top-3',
      'modish-top-4',
      'modish-top-5',
      'modish-top-6',
      'modish-top-7',
      'modish-top-8',
      'modish-banner',
    ])
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
    expect(count(html, 'alt=""')).toBe(2) // hero + banner photos decorative
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: thirty inline SVGs (four island glyph sets — Menu, Search,
    // User, ShoppingBag; three feature icons; twelve product-card hover
    // actions; four footer payment marks; seven social marks) — 54 paths,
    // 4 circles (island Search + User, Truck wheels), 6 rects (Lock,
    // four CreditCards, Instagram), 3 lines + 1 polygon (the social
    // marks), 2 filled roots (Pinterest + Tumblr).
    expect(count(html, '<svg')).toBe(30)
    expect(count(html, '<path')).toBe(54)
    expect(count(html, '<circle')).toBe(4)
    expect(count(html, '<rect')).toBe(6)
    expect(count(html, '<line')).toBe(3)
    expect(count(html, '<polygon')).toBe(1)
    expect(count(html, 'fill="currentColor"')).toBe(2)

    // Entity profile: one raw `&amp;` ("Free & fast Delivery"), the island
    // opts JSON's `&quot;` (6 per island × 3), zero `&#39;` / `&apos;` /
    // `&#x27;` (the apostrophes ship raw), one raw `&display=swap` on the
    // fonts URL.
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, '&quot;')).toBe(18)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
