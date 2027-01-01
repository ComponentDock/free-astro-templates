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
 * the scratch census script `wedlock-census.mjs` before this file was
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
      .replace(/<!--/g, '')
      .replace(/-->/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&ldquo;/g, '"')
      .replace(/&rdquo;/g, '"')
      .replace(/&copy;/g, '©')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports the document shell with the title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(count(html, '<title>Wedlock — Wedding &amp; Event Planner</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Wedlock — an elegant wedding &amp; event planner template with a photo hero, services, gallery, preparation strip, testimonials, wedding stories, and newsletter, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // ONE Google Fonts request: DM Sans + Playfair Display (raw `&` in the URL).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(count(html, '<body class="min-h-screen bg-white font-sans text-ink-900">')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main + the footer's Site links (drawer is client-only)

    // Light-first export: NO `dark` class, NO head theme script, NO storage
    // read — nothing in this design toggles a dark theme.
    expect(count(html, '<html lang="en" class="dark">')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    // 2 inline scripts (Astro's island runtime + polyfill only) + 1
    // <style> (the astro-island display:contents rule); no external script
    // tags.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)

    // Seven section bands; five carry ids (the reference's anchor map:
    // #home, #story, #photos, #when-where, #events — the testimonials and
    // newsletter bands ship id-less).
    expect(count(html, '<section')).toBe(7)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'story',
      'photos',
      'when-where',
      'events',
    ])

    // Six level-1 headings (hero, services, gallery, get ready,
    // testimonials, stories), 14 level-2 (4 services + 6 get-ready items +
    // 3 story titles + the newsletter heading), 3 level-3 (the services
    // kicker + the footer's Links / Newsletter columns).
    expect(count(bodyHtml, '<h1')).toBe(6)
    expect(count(bodyHtml, '<h2')).toBe(14)
    expect(count(bodyHtml, '<h3')).toBe(3)
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual([
      'We believe that love is a celebration to be cherished, and we are honored to create your dream wedding.',
      'We arrange the perfect weddings',
      'Your memories',
      'Get ready with us',
      'Feedback from our happy couples',
      'Wedding stories',
    ])
    expect([...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1])).toEqual([
      'Wedding Planning',
      'Event Styling',
      'Photography',
      'Music &amp; Dance',
      'The Dress',
      'The Venue',
      'The Cake',
      'Photography',
      'Music',
      'Honeymoon',
      'A lakeside ceremony in Tuscany',
      'Vintage glamour in the city',
      'Barefoot vows by the ocean',
      'Subscribe for the updates!',
    ])
    expect([...flat.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((m) => m[1])).toEqual([
      'We make any idea and wish come true',
      'Links',
      'Newsletter',
    ])

    // Content landmarks: 3 testimonial figures/blockquotes, the footer
    // address, 3 story articles, 11 list items (6 get-ready + 5 footer
    // links).
    expect(count(bodyHtml, '<figure')).toBe(3)
    expect(count(bodyHtml, '<blockquote')).toBe(3)
    expect(count(bodyHtml, '<address')).toBe(1)
    expect(count(bodyHtml, '<article')).toBe(3)
    expect(count(bodyHtml, '<li')).toBe(11)
  })

  it('ships exactly two SSR-default islands', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, '</astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'client="visible"')).toBe(0)
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'props="{}"')).toBe(2) // no island takes props
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual(['{&quot;name&quot;:&quot;Navbar&quot;', '{&quot;name&quot;:&quot;Newsletter&quot;'])
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Newsletter.')).toBe(1)

    // SSR defaults: the header ships transparent with both menus closed
    // (two aria-expanded="false" — the Pages button and the hamburger),
    // no mobile drawer, no dropdown panel, the untouched newsletter form
    // and no status/alert region anywhere.
    expect(count(html, 'aria-expanded')).toBe(2)
    expect([...html.matchAll(/aria-expanded="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'false',
      'false',
    ])
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    expect(count(html, 'aria-haspopup')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(bodyHtml, '<form')).toBe(2) // the island's newsletter + the inert footer widget
    expect(count(bodyHtml, '<input')).toBe(2)
  })

  it('lays the bands out in the reference order with the reference copy', () => {
    const markers = [
      '+1 840 841 25 69', // the contact row precedes the wordmark
      'hello@wedlock.example',
      'Wedlock', // navbar wordmark (also the footer wordmark + the © line)
      'Our story',
      'Photos',
      'When & Where',
      'Events',
      'Pages',
      'Creative director',
      'We believe that love is a celebration',
      'About Us',
      'View More',
      'We make any idea and wish come true',
      'We arrange the perfect weddings',
      'Wedding Planning',
      'Event Styling',
      'Music & Dance',
      'Your memories',
      'Get ready with us',
      'The Dress',
      'The Venue',
      'The Cake',
      'Honeymoon',
      'Feedback from our happy couples',
      'Emma & James',
      'Mia & Oliver',
      'Wedding stories',
      'A lakeside ceremony in Tuscany',
      'Barefoot vows by the ocean',
      'Subscribe for the updates!',
      'Germany — 785 15h Street',
      'Links',
      'Newsletter',
      'All rights reserved',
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

    // The full aria-label profile, in document order (the drawer and the
    // Play label are the only other labelled elements; "Play the wedding
    // film" is an attribute, so it is asserted here rather than as text).
    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Main',
      'Wedlock home',
      'Toggle mobile menu',
      'Play the wedding film',
      'Wedlock home',
      'Site links',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'Creative director')).toBe(1)
    expect(count(text, 'We arrange the perfect weddings')).toBe(1)
    expect(count(text, 'We make any idea and wish come true')).toBe(1)
    expect(count(text, 'Your memories')).toBe(1)
    expect(count(text, 'Get ready with us')).toBe(1)
    expect(count(text, 'Feedback from our happy couples')).toBe(1)
    expect(count(text, 'Wedding stories')).toBe(1)
    expect(count(text, 'Subscribe for the updates!')).toBe(1)
    expect(count(text, '+1 840 841 25 69')).toBe(2) // contact row + footer
    expect(count(text, 'hello@wedlock.example')).toBe(2) // contact row + footer
    expect(count(text, 'Wedlock')).toBe(4) // navbar, testimonial quote, footer, © line
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, 'Play the wedding film')).toBe(0) // aria-label only, never text
    expect(count(text, 'Thank you for subscribing')).toBe(0) // client-only success state

    // Photos: 10 <img> (hero + 6 gallery + 3 stories), all with real alt
    // text, 9 lazy (the reference lazy-loads everything but the hero), no
    // local assets, no preloads.
    expect(count(bodyHtml, '<img')).toBe(10)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(9)
    expect(count(bodyHtml, 'alt=""')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/wedlock-[\w-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/wedlock-1/1920/1080',
      'picsum.photos/seed/wedlock-2/800/600',
      'picsum.photos/seed/wedlock-3/800/600',
      'picsum.photos/seed/wedlock-4/800/600',
      'picsum.photos/seed/wedlock-5/800/600',
      'picsum.photos/seed/wedlock-6/800/600',
      'picsum.photos/seed/wedlock-7/800/600',
      'picsum.photos/seed/wedlock-8/800/500',
      'picsum.photos/seed/wedlock-9/800/500',
      'picsum.photos/seed/wedlock-10/800/500',
    ])

    // Anchors: every internal link points at a section id; the external
    // hrefs are the fonts, the phone/email pairs and the credit.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap': 1,
      'tel:+184****2569': 2, // contact row + footer
      'mailto:hello@wedlock.example': 2, // contact row + footer
      '#home': 7, // navbar wordmark + footer wordmark + the 5 footer links
      '#story': 2, // navbar anchor + hero "About Us"
      '#photos': 8, // navbar anchor + hero "View More" + the 6 gallery tiles
      '#when-where': 1, // navbar anchor
      '#events': 4, // navbar anchor + the 3 "Read more" links
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit — with its space intact.
    expect(count(html, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(count(text, `© ${new Date().getFullYear()} Wedlock. All rights reserved.`)).toBe(1)

    // Every external https host the document references.
    const hosts = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map((m) => m[1])
    expect([...new Set(hosts)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 25 svgs: static bands 20 (hero play + 4 services + 6 get-ready +
    // 3 testimonials + 3 stories + 3 footer) + the islands 5 (Navbar
    // phone/mail/chevron/menu + Newsletter send — the drawer's X is
    // client-only).
    expect(count(bodyHtml, '<svg')).toBe(25)
    expect(count(bodyHtml, '<path')).toBe(51)
    expect(count(bodyHtml, '<circle')).toBe(8) // sparkles + camera + music ×2 (services) + camera + music ×2 (get-ready) + map-pin
    expect(count(bodyHtml, '<rect')).toBe(2) // the mail envelope in the contact row + the footer
    expect(count(bodyHtml, 'xmlns="http://www.w3.org/2000/svg"')).toBe(25)
    expect(count(bodyHtml, 'fill="currentColor"')).toBe(0) // this design fills nothing via attribute
    expect(count(html, 'fill-current')).toBe(1) // the hero Play glyph is filled via CSS
    expect(count(html, 'aria-hidden="true"')).toBe(26) // 25 svgs + the hero overlay
    expect(count(bodyHtml, 'alt=""')).toBe(0) // every photo carries alt text

    // Entities: `&amp;` ships seven times (title, description, the Music &
    // Dance h2, When & Where, …); the two islands' opts JSON carries 6
    // `&quot;` each; the testimonial quotes ship as `&ldquo;`/`&rdquo;`
    // entities; the © ships as a raw character.
    expect(count(html, '&amp;')).toBe(7)
    expect(count(html, '&quot;')).toBe(12)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(3)
    expect(count(html, '&rdquo;')).toBe(3)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#e74923')).toBeGreaterThanOrEqual(1) // accent (brand)
    expect(count(css, '#d60058')).toBeGreaterThanOrEqual(1) // magenta (secondary)
    expect(count(css, '#040817')).toBeGreaterThanOrEqual(1) // night-900 band
    expect(count(css, '#000912')).toBeGreaterThanOrEqual(1) // night-800 band
    expect(count(css, '#f3ebe3')).toBeGreaterThanOrEqual(1) // cream
    expect(count(css, '#ece6ea')).toBeGreaterThanOrEqual(1) // mauve
    expect(count(css, '#0e0d0e')).toBeGreaterThanOrEqual(1) // ink-900
    expect(count(css, '#3c3b3b')).toBeGreaterThanOrEqual(1) // ink-700
    expect(count(css, '--color-accent-500')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-magenta-500')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-night-900')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-primary-500')).toBeGreaterThanOrEqual(1) // accent mirrored as primary
    expect(count(css, '#6366f1')).toBe(0) // the shared indigo scale is replaced
    expect(count(css, '--font-sans:"DM Sans"')).toBe(1)
    expect(count(css, '--font-serif:"Playfair Display"')).toBe(1)
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1) // the declared dark variant
  })
})
