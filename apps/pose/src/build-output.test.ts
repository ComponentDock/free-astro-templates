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
 * the scratch census scripts `pose-census.mjs` + `pose-markers.mjs` +
 * `pose-dbg.mjs` before this file was written.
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
    expect(count(html, '<title>Pose — Model Agency</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Pose — a free model agency template with a dark cinematic hero, featured models, services, top models grid, blog, testimonials, appointment info, a quote band, and a footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // One Google Fonts request: Vidaloka + Poppins (raw `&` in the URL).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Vidaloka&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(
      count(
        html,
        '<body class="flex min-h-screen flex-col bg-white transition-colors dark:bg-gray-950">',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // Four navs: the island's Primary + Mobile drawer and the footer's
    // Recent blog posts + Site links.
    expect(count(html, '<nav')).toBe(4)

    // 2 inline scripts (Astro's island runtime + polyfill only) + 1
    // <style> (the astro-island display:contents rule); no external
    // script tags, no storage read in the export.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)

    // Nine section bands in reference order; no element carries #contact
    // (the reference's own no-target quirk, kept).
    expect(count(html, '<section')).toBe(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'models',
      'about',
      'services',
      'top-models',
      'blog',
      'testimony',
      'appointment',
      'quote',
    ])
    expect(count(html, 'id="contact"')).toBe(0)

    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(8)
    expect(count(bodyHtml, '<h3')).toBe(28)
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual(['Pose'])
  })

  it('ships exactly one SSR-default island', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, '</astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'client="visible"')).toBe(0)
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'props="{}"')).toBe(1) // no island takes props
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual(['{&quot;name&quot;:&quot;Navbar&quot;'])
    expect(count(html, '/_astro/Navbar.')).toBe(1)

    // Navbar SSR default: light, drawer closed but present (the reference
    // always renders the drawer with the `hidden` class), no form.
    expect(count(html, 'id="pose-mobile-menu"')).toBe(1)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(1)
    expect(count(html, '<form')).toBe(0)
    expect(count(html, 'required')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
  })

  it('lays the bands out in the reference order with the reference copy', () => {
    const markers = [
      'MODEL AGENCY',
      'Welcome to',
      'A Professional Model Agency',
      'Become A Model',
      'Andrea Smith',
      'Nicole Wall',
      'Cindy Smith',
      'Jannah Doe',
      'Hello! Pose',
      'What We Do',
      'Fashion Shows',
      'Corporate Events',
      'Commercial Photo Shots',
      'Exhibitions/Trade Shows',
      'Our Talents',
      "Our Tops Model's",
      'Cassy',
      'Ozawa',
      'Maine',
      'Journal',
      'Recent Blog',
      "Asia's Next Top Model",
      'Read More',
      'Backstage Moments',
      'Runway Trends 2019',
      'Mike Lewis',
      'Architect',
      'Get In Touch',
      'Contact Us',
      'Agency Details',
      'Website',
      'Model Courses',
      'Request a Quote',
      'Know more',
      'Site Links',
      'Have a Questions?',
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
      'Pose',
      'Primary',
      'Toggle dark mode',
      'Open menu',
      'Mobile',
      'Pose on facebook',
      'Pose on twitter',
      'Pose on instagram',
      'Recent blog posts',
      'Site links',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'Pose')).toBe(5) // wordmark + h1 + Hello! Pose + footer + parity
    expect(count(text, 'MODEL AGENCY')).toBe(1)
    expect(count(text, 'Height')).toBe(4) // one measurement table per featured card
    expect(count(text, 'Become A Model')).toBe(3) // hero CTA + appointment h3 + quote copy
    expect(count(text, 'Read More')).toBe(3)
    expect(count(text, 'Know more')).toBe(2) // quote note + CTA
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, 'built with Astro, Tailwind CSS, and TypeScript.')).toBe(1)

    // Photos: 18 <img>, none lazy (the reference ships none), plus the
    // two CSS background photos (hero + testimony) = 20 seeded refs.
    expect(count(bodyHtml, '<img')).toBe(18)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/pose-[a-z0-9-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/pose-hero/1600/900',
      'picsum.photos/seed/pose-featured-1/400/520',
      'picsum.photos/seed/pose-featured-2/400/520',
      'picsum.photos/seed/pose-featured-3/400/520',
      'picsum.photos/seed/pose-featured-4/400/520',
      'picsum.photos/seed/pose-about/640/560',
      'picsum.photos/seed/pose-top-1/300/360',
      'picsum.photos/seed/pose-top-2/300/360',
      'picsum.photos/seed/pose-top-3/300/360',
      'picsum.photos/seed/pose-top-4/300/360',
      'picsum.photos/seed/pose-top-5/300/360',
      'picsum.photos/seed/pose-top-6/300/360',
      'picsum.photos/seed/pose-top-7/300/360',
      'picsum.photos/seed/pose-top-8/300/360',
      'picsum.photos/seed/pose-top-9/300/360',
      'picsum.photos/seed/pose-top-10/300/360',
      'picsum.photos/seed/pose-blog-1/400/260',
      'picsum.photos/seed/pose-blog-2/400/260',
      'picsum.photos/seed/pose-blog-3/400/260',
      'picsum.photos/seed/pose-testimony/1600/700',
    ])
    expect([...html.matchAll(/background-image: url\('([^']+)'\)/g)].map((m) => m[1])).toEqual([
      'https://picsum.photos/seed/pose-hero/1600/900',
      'https://picsum.photos/seed/pose-testimony/1600/700',
    ])

    // Anchors: every internal link points at a section id (or the
    // reference's own dangling #contact); the only external hrefs are the
    // fonts and the credit.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Vidaloka&display=swap': 1,
      '#home': 7, // logo + desktop Home + mobile Home + 3 socials + Site Links
      '#models': 3, // desktop + mobile + Site Links
      '#services': 3,
      '#blog': 9, // desktop + mobile + 3 recent posts + Site Links + 3 Read More
      '#contact': 3, // desktop + mobile + Site Links (dangling — the reference's quirk)
      '#appointment': 2, // hero CTA + quote CTA
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit — with its space intact.
    expect(count(html, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(count(text, 'Component Dock')).toBe(1)

    // No provenance in the shipped page: every external host the document
    // references is a font host, the seeded photo CDN or the marketplace
    // footer (the source-site sweep itself runs over app files outside
    // this test — no literal source-site name may appear anywhere under
    // apps/pose/, test files included).
    const hosts = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map((m) => m[1])
    expect([...new Set(hosts)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 19 svgs: island 3 (sparkles, moon, menu) + services 4 + appointment
    // 6 + footer contact rows 3 + the three fill brand marks.
    expect(count(bodyHtml, '<svg')).toBe(19)
    expect(count(html, '<svg xmlns')).toBe(16) // the brand marks ship no xmlns
    expect(count(bodyHtml, '<path')).toBe(38)
    expect(count(bodyHtml, '<circle')).toBe(7) // sparkles + camera + users + 2 map-pins + globe + user-plus
    expect(count(bodyHtml, '<rect')).toBe(2) // the two mail envelopes
    expect(count(bodyHtml, 'fill="currentColor"')).toBe(3) // brand marks only
    expect(count(bodyHtml, 'aria-hidden="true"')).toBe(28) // 16 lucide + 3 brand marks + 2 hero overlays + 1 testimony backdrop + 6 blog meta spans
    expect(count(bodyHtml, '<article')).toBe(7) // 4 featured + 3 blog
    expect(count(bodyHtml, '<dl')).toBe(4) // one measurement table per featured card
    expect(count(bodyHtml, '<blockquote')).toBe(1)

    expect(count(html, '&amp;')).toBe(0) // no ampersand in title, description or copy
    expect(count(html, '&quot;')).toBe(1 * 6) // one island's opts JSON (6)
    expect(count(html, '&#39;')).toBe(2) // "Asia's" in the blog card + footer recent post
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0) // the blockquote ships raw “ ”
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(flat, '“Far far away')).toBe(1)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(15_000)
    expect(count(css, '#f34573')).toBeGreaterThanOrEqual(1) // brand pink
    expect(count(css, '#212529')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#191919')).toBeGreaterThanOrEqual(1) // appointment band
    expect(count(css, '#343a40')).toBeGreaterThanOrEqual(1) // services + quote bands
    expect(count(css, '#6c757d')).toBeGreaterThanOrEqual(1) // body gray
    expect(count(css, '#f8f9fa')).toBeGreaterThanOrEqual(1) // blog band + tiles
    expect(count(css, '--color-brand')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-ink')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-primary-600')).toBeGreaterThanOrEqual(1)
    // Vidaloka fills --font-display, Poppins fills --font-sans.
    expect(count(css, '--font-display:"Vidaloka"')).toBe(1)
    expect(count(css, '--font-sans:"Poppins"')).toBe(1)
    expect(count(css, '#6366f1')).toBe(0) // no shared indigo
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1)
  })
})
