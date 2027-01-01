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
 * scratch census scripts (`couture-census.mjs`, `couture-probe2.mjs`,
 * `couture-probe3.mjs` and `couture-probe4.mjs`) before this file was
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

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The page ships the reference's default state: light. The Navbar island
    // flips `.dark` on the client with NO persistence, so there is no head
    // theme script and no storage read; the island loader + runtime polyfill
    // are the only inline scripts.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(count(html, '<title>Couture — Fashion Shop Template</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Couture — a fashion shop template with a black-and-pink navbar, a photo hero, trending and product grids, a summer sale band, a testimony quote, recent posts, a stats band, service cards, a newsletter form and a footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // One Google Fonts request: Roboto Condensed (display) + Lato (body),
    // raw `&`.
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@300;400;700&family=Lato:wght@300;400;700&display=swap"',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(3) // island Primary bar + the footer's Menu / Help
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // drawer closed in SSR

    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    expect(
      count(
        html,
        '<body class="min-h-screen bg-white font-sans text-ink transition-colors dark:bg-gray-950">',
      ),
    ).toBe(1)
  })

  it('ships exactly two client:load islands in their SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, '</astro-island>')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // no island takes props
    expect(count(html, 'component-export="default"')).toBe(2)
    for (const name of ['Navbar', 'Subscribe']) {
      expect(count(html, `opts="{&quot;name&quot;:&quot;${name}&quot;`)).toBe(1)
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }

    // Navbar SSR default: drawer closed, menu button label-only on toggle,
    // light mode label showing (the toggle starts false).
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, '>Dark mode<')).toBe(1)
    expect(count(html, 'Light mode')).toBe(0)

    // Subscribe SSR default: the untouched form, no success state.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'id="subscribe-email"')).toBe(1)
    expect(count(html, 'placeholder="Enter email address"')).toBe(1)
    expect(count(html, '>Email address<')).toBe(1) // the sr-only label
    expect(count(bodyHtml, 'required')).toBe(1)
    expect(count(html, 'noValidate')).toBe(0) // the reference relies on native `required`
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, '>Subscribe<')).toBe(1) // the submit button only
  })

  it('lays the bands out in the reference order with the reference section ids', () => {
    expect(count(html, '<section')).toBe(10)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'shop',
      'about',
      'blog',
    ])
    // The hero also carries an aria-label; the six id-less bands (products,
    // sale, testimony, counter, services, subscribe) match the reference.
    expect(count(html, '<section id="home"')).toBe(1)
    expect(count(html, '<section id="shop"')).toBe(1)

    const markers = [
      'Le Stylist',
      'Wear Your Dress',
      'Trending',
      'Couture Online Fashion Shop',
      'Our Products',
      'Summer Sale',
      'Testimony',
      'Roger Scott',
      'Recent Blog',
      '10000+',
      'We want you to express yourself',
      'Subscribe to our Newsletter',
      `Copyright © ${new Date().getFullYear()} Couture. All rights reserved.`,
      'More templates at',
    ]
    // Document order, measured in the tag-stripped body text (the intro
    // heading's span breaks the raw-HTML needle).
    let previous = -1
    for (const marker of markers) {
      const position = text.indexOf(marker)
      expect(position, `marker "${marker}" should appear after the previous one`).toBeGreaterThan(
        previous,
      )
      previous = position
    }

    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Primary',
      'Open menu',
      'Welcome',
      'Menu',
      'Help',
    ])

    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(9)
    expect(count(bodyHtml, '<h3')).toBe(19)
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual(['Le Stylist'])
  })

  it('ships the reference copy, seeded photos and the anchor map', () => {
    expect(count(text, 'Time to get dress')).toBe(1)
    expect(count(text, 'Since — 1985')).toBe(1)
    expect(count(text, 'Trending')).toBe(1)
    expect(count(text, 'Couture Online Fashion Shop')).toBe(1)
    expect(count(text, 'Our Products')).toBe(1)
    expect(count(text, 'Summer Sale')).toBe(1)
    expect(count(text, 'Testimony')).toBe(1)
    expect(count(text, 'Roger Scott')).toBe(1)
    expect(count(html, '>Customer<')).toBe(1) // the role under the quote
    expect(count(text, 'Recent Blog')).toBe(1)
    expect(count(text, 'Dec 6, 2018')).toBe(3)
    expect(count(text, '10000+')).toBe(1)
    expect(count(text, '1000+')).toBe(1)
    expect(count(text, 'We want you to express yourself')).toBe(1)
    expect(count(text, 'Refund Policy')).toBe(1)
    expect(count(text, 'Premium Packaging')).toBe(1)
    expect(count(text, 'Superior Quality')).toBe(1)
    expect(count(text, 'Subscribe to our Newsletter')).toBe(1)
    expect(count(text, 'Have a Questions?')).toBe(1)
    expect(count(text, 'info@yourdomain.com')).toBe(1)
    expect(count(text, '+2 392 3929 210')).toBe(1)
    expect(count(text, '203 Fake St. Mountain View, San Francisco, California, USA')).toBe(1)

    // Product grids: six trending + four products, two on sale.
    expect(count(text, 'Young Woman Wearing Dress')).toBe(10)
    expect(count(flat, 'Young Woman Wearing Dress')).toBe(20) // + the ten alt texts
    expect(count(text, 'Add to cart')).toBe(4)
    expect(count(text, '30%')).toBe(2)
    expect(count(flat, 'line-through')).toBe(2) // the two struck-through originals

    // Photos: 16 <img>, 16 seeded refs, none lazy (the reference ships no
    // loading attributes), no preloads, no local assets.
    expect(count(bodyHtml, '<img')).toBe(16)
    expect(count(html, 'picsum.photos/seed/couture-')).toBe(16)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/couture-[\d]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/couture-1/1600/900',
      'picsum.photos/seed/couture-2/600/750',
      'picsum.photos/seed/couture-3/600/750',
      'picsum.photos/seed/couture-4/600/750',
      'picsum.photos/seed/couture-5/600/750',
      'picsum.photos/seed/couture-6/600/750',
      'picsum.photos/seed/couture-7/600/750',
      'picsum.photos/seed/couture-10/600/750',
      'picsum.photos/seed/couture-11/600/750',
      'picsum.photos/seed/couture-12/600/750',
      'picsum.photos/seed/couture-13/600/750',
      'picsum.photos/seed/couture-7/1600/800',
      'picsum.photos/seed/couture-20/600/400',
      'picsum.photos/seed/couture-21/600/400',
      'picsum.photos/seed/couture-22/600/400',
      'picsum.photos/seed/couture-8/1600/600',
    ])
    expect(count(bodyHtml, 'loading="lazy"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'background-image')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local assets

    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@300;400;700&family=Lato:wght@300;400;700&display=swap': 1,
      '#home': 11,
      '#shop': 5,
      '#about': 1,
      '#blog': 1,
      '#contact': 1, // the navbar Contact link — the reference ships no #contact target
      'mailto:info@yourdomain.com': 1,
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit with the reference's space before the link.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 18 svgs: the island Navbar (ShoppingBag + Menu) + 3 services + 3×3 blog
    // meta + the testimony Quote + 3 footer contact rows. This design's
    // icons are stroke-only (lucide style) — no fill="currentColor".
    expect(count(bodyHtml, '<svg')).toBe(18)
    expect(count(bodyHtml, '<path')).toBe(34)
    expect(count(bodyHtml, '<circle')).toBe(4) // 3× User + the MapPin dot
    expect(count(bodyHtml, '<rect')).toBe(4) // 3× Calendar frame + the Mail envelope
    expect(count(bodyHtml, 'fill="currentColor"')).toBe(0)
    expect(count(bodyHtml, 'aria-hidden="true"')).toBe(22) // 18 icons + 4 decorative layers

    expect(count(html, '&amp;')).toBe(2) // "Returns & Exchange" + "Terms & Conditions"
    expect(count(html, '&quot;')).toBe(14) // two islands' opts JSON (6 each) + the Intro quote
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1) // the raw fonts URL
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#f1b8c4')).toBeGreaterThanOrEqual(1) // brand pink
    expect(count(css, '#d998a8')).toBeGreaterThanOrEqual(1) // deep pink
    expect(count(css, '#212529')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#6c757d')).toBeGreaterThanOrEqual(1) // body gray
    expect(count(css, '#f8f9fa')).toBeGreaterThanOrEqual(1) // light bands
    expect(count(css, '#e9ecef')).toBeGreaterThanOrEqual(1) // rule
    expect(count(css, '#fdf3f5')).toBeGreaterThanOrEqual(1) // primary-50
    expect(count(css, '#733644')).toBeGreaterThanOrEqual(1) // primary-900
    expect(count(css, '--color-primary-300')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-primary-600')).toBeGreaterThanOrEqual(2)
    // Roboto Condensed display + Lato body.
    expect(count(css, '--font-sans:"Lato"')).toBe(1)
    expect(count(css, '--font-display:"Roboto Condensed"')).toBe(1)
    // No shared indigo, no Inter.
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    // The class-based dark variant is compiled (the shared ui components
    // register `dark:` utilities) but nothing in the page toggles it.
    expect(count(css, ':where(.dark')).toBe(18)
  })
})
