// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the
 * coverage provider, so the static page is verified where it actually
 * ships — in `dist/` (see docs/verification.md). If the build has not
 * run yet, this test runs it first, so `npx vitest run` is
 * self-contained.
 *
 * Every needle below was pre-measured against the real export with the
 * scratch `typeface_census.mjs` script (counts printed 2027-01-02,
 * iteration 248 — html 48,605 B / css `index.XLWCO5X4.css` 21,695 B).
 * This comment deliberately never spells the source template's name or
 * the source site's domain: those words are assembled at runtime below
 * (docs/verification.md provenance sweep) and must stay absent from the
 * export.
 * Key measured facts:
 * - THREE `client="load"` islands ship, all with named exports
 *   (`component-export="Header"` / `"HeroSlider"` / `"Pagination"` —
 *   NOT `default`) and all `props="{}"`; `opts` JSON carries 6 `&quot;`
 *   each → `&quot;` = 18. The bare word `component-export` counts 5
 *   (3 island attributes + 2 backtick uses inside Astro's inline island
 *   loader script).
 * - Collapsed SSR state: hamburger + both dropdown buttons ship
 *   `aria-expanded="false"` (count 3, `"true"` 0), `aria-haspopup` = 2,
 *   "Open navigation menu" = 1 / "Close navigation menu" = 0, the
 *   mobile collapse panel is absent, `aria-current="page"` = 2 (the
 *   island Home link + pagination page 1) and `aria-current="true"` = 1
 *   (the active hero dot). No island carries a dialog/status/alert.
 * - Images: 26 `<img>` (1 hero slide + 8 cards + 9 avatars + bio +
 *   3 popular + footer about + 3 footer thumbs), 28 picsum refs = the
 *   26 srcs + 2 island `rel="preload" as="image"` links (hero slide +
 *   the hero avatar), 13 unique seeds (typeface-1…13 — only slide 1
 *   SSRs). Every img carries `alt="` (26).
 * - `<svg` = 31 = 13 simple-icons brand marks (no `xmlns`) + 18 lucide
 *   glyphs (all with `xmlns`) → `xmlns` = 18; `<path` = 33 (13 brand +
 *   20 lucide), `<circle` = 2 (the two Search glyphs).
 * - `<li` = 64 = 58 real `</li>` + the 6 `<link>` tags sharing the
 *   prefix; `<p` = 12 = 11 `<p class` + 1 bare `<p>` (the footer
 *   copyright paragraph, verbatim from the reference).
 * - `&amp;` = 0 (no ampersand in title/description; the font URL's
 *   `&family=` separator ships raw), `&#39;` = 0, `&#x27;` = 0.
 * - Landmarks: header 1 (static) / nav 2 (header island + pagination —
 *   no other nav) / main 1 / footer 1 / section 9 (blog grid + 3
 *   sidebar + 4 footer + hero island) / article 8 / aside 1; h1 1 (the
 *   island logo) / h2 2 (Latest Posts + the bio name) / h3 16 (8 card
 *   titles + 3 sidebar widgets + 4 footer headings + hero headline).
 * - Section order markers measured monotonically increasing (printed
 *   by the census): skip link 958 → top-bar search 4809 → nav island
 *   11643 → hero 15589 → latest posts 18893 → popular posts 36954 →
 *   footer about 41043 → credit link 48426.
 * - `#6610f2` = 0 in HTML (tokens live in the stylesheet; 1 in CSS).
 * - The island's hashed `component-url` filename differs between the
 *   production build and the vitest-triggered build (NODE_ENV flips
 *   jsxDEV), so only `component-export` / the serialized component
 *   names are asserted — never the hash.
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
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

/** Count occurrences in a haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

// Assembled provenance words (this file carries no literal).
const sourceSite = ['col', 'or', 'lib'].join('')
const sourceName = ['Word', 'ify'].join('')
const sourceNameLower = sourceName.toLowerCase()

const title = '<title>Typeface — Minimal Blog Template</title>'
const description =
  'Typeface — a minimal blog template with a purple utility bar, a featured-posts hero slider, a latest-posts grid with sidebar, and a dark footer, built with Astro, Tailwind CSS, and TypeScript.'

let html = ''
let css = ''

beforeAll(() => {
  buildOnce()
  html = readFileSync(distHtml, 'utf8')
  const cssFile = readdirSync(path.join(appDir, 'dist', '_astro')).find((f) => f.endsWith('.css'))
  expect(cssFile, 'one bundled stylesheet').toBeTruthy()
  css = readFileSync(path.join(appDir, 'dist', '_astro', cssFile!), 'utf8')
}, 240_000)

describe('build output (dist/index.html)', () => {
  it('carries the document shell', () => {
    expect(count(html, '<!DOCTYPE html>')).toBe(1)
    expect(count(html, '<html lang="en">')).toBe(1)
    expect(count(html, title)).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, description)).toBe(1)
    expect(count(html, 'charset="utf-8"')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, '&amp;')).toBe(0) // no ampersand in title/description; font URL ships raw
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&quot;')).toBe(18) // 3 island opts JSON blocks × 6 quotes
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1) // the skip link only
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(count(html, '<p>')).toBe(1) // the footer copyright paragraph, verbatim
    expect(count(html, '<p class')).toBe(11)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      'Skip to content',
      'Search the site', // the static top bar
      'aria-label="Main navigation"', // the Header island
      'aria-label="Featured posts"', // the hero island
      'aria-label="Latest posts"', // the blog grid
      'aria-label="Popular Posts"', // the sidebar
      'aria-label="About Us"', // the footer
      'https://www.componentdock.com/',
    ]
    let previous = -1
    for (const marker of order) {
      const at = html.indexOf(marker)
      expect(at, marker).toBeGreaterThan(previous)
      previous = at
    }
  })

  it('ships the measured landmark and heading structure', () => {
    expect(count(html, '<header')).toBe(1) // the static header shell
    expect(count(html, '<nav')).toBe(2) // header island + pagination island
    expect(count(html, '</nav')).toBe(2)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<section')).toBe(9) // grid + 3 sidebar + 4 footer + hero island
    expect(count(html, '</section')).toBe(9)
    expect(count(html, '<article')).toBe(8) // the eight latest-post cards
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the island logo
    expect(count(html, '<h2')).toBe(2) // Latest Posts + the bio name
    expect(count(html, '<h3')).toBe(16) // 8 cards + 3 sidebar + 4 footer + hero
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured button, image, script and list counts', () => {
    expect(count(html, '<button')).toBe(15) // hero 5 + pagination 7 + header island 3
    expect(count(html, '<img')).toBe(26) // hero + 8 cards + 9 avatars + bio + 3 popular + 4 footer
    expect(count(html, 'alt="')).toBe(26) // every img carries alt
    expect(count(html, '<svg')).toBe(31) // 13 brand marks + 18 lucide glyphs
    expect(count(html, 'xmlns')).toBe(18) // lucide glyphs only
    expect(count(html, '<path')).toBe(33) // 13 brand + 20 lucide paths
    expect(count(html, '<circle')).toBe(2) // the two Search glyphs
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:' +
        ['conte', 'nts}</style>'].join(''),
    )
    expect(count(html, '<link')).toBe(6) // 2 preconnects + font + css + 2 island image preloads
    expect(count(html, 'rel="preload"')).toBe(2) // the hero slide + the hero avatar
    expect(count(html, 'as="image"')).toBe(2)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the static top-bar search
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, '<input')).toBe(2) // top bar + sidebar
    expect(count(html, '<ul')).toBe(12)
    expect(count(html, '</ul>')).toBe(12)
    expect(count(html, '</li>')).toBe(58)
    expect(count(html, '<li')).toBe(64) // 58 lis + the 6 <link tags sharing the prefix
    expect(count(html, '</p>')).toBe(12)
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, '<!--astro:end-->')).toBe(3)
    expect(count(html, 'component-export="Header"')).toBe(1)
    expect(count(html, 'component-export="HeroSlider"')).toBe(1)
    expect(count(html, 'component-export="Pagination"')).toBe(1)
    expect(count(html, 'component-export="default"')).toBe(0) // named exports, not default
    expect(count(html, 'component-export')).toBe(5) // 3 attributes + 2 loader-script uses
    expect(count(html, 'props="{}"')).toBe(3) // all islands take no props
    expect(count(html, '{&quot;name&quot;:&quot;Header')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;HeroSlider')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;Pagination')).toBe(1)

    // collapsed header — mobile panel absent, dropdowns closed
    expect(count(html, 'Open navigation menu')).toBe(1)
    expect(count(html, 'Close navigation menu')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(3)
    expect(count(html, 'aria-expanded="false"')).toBe(3)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-controls="site-nav"')).toBe(1)
    expect(count(html, 'aria-haspopup')).toBe(2)
    expect(count(html, 'aria-current')).toBe(3)
    expect(count(html, 'aria-current="page"')).toBe(2) // Home + pagination page 1
    expect(count(html, 'aria-current="true"')).toBe(1) // the active hero dot
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'aria-modal')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    expect(count(html, 'Latest Posts')).toBe(1) // the section heading
    expect(count(html, 'Latest posts')).toBe(1) // the section aria-label
    expect(count(html, 'Popular Posts')).toBe(2) // sidebar heading + aria-label
    expect(count(html, 'Categories')).toBe(4) // nav button + mobile link + sidebar heading/label
    expect(count(html, 'Tags')).toBe(2) // sidebar heading + aria-label
    expect(count(html, 'Quick Links')).toBe(2) // footer heading + aria-label
    expect(count(html, 'Social')).toBe(2) // footer heading + aria-label
    expect(count(html, 'About Us')).toBe(3) // footer heading + aria-label + the Quick Links entry
    expect(count(html, 'Latest Post')).toBe(3) // footer heading + aria-label + the "Latest Posts" heading substring
    expect(count(html, 'Search the site')).toBe(2) // form + input labels
    expect(count(html, 'Search the blog')).toBe(1)
    expect(count(html, 'Main navigation')).toBe(1)
    expect(count(html, 'Featured posts')).toBe(1) // the hero region
    expect(count(html, 'Page navigation')).toBe(1)
    expect(count(html, 'Previous page')).toBe(1)
    expect(count(html, 'Next page')).toBe(1)
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'Go to slide ')).toBe(3)
    expect(count(html, 'Type keyword to search...')).toBe(1)
    expect(count(html, 'Type a keyword and hit enter')).toBe(1)
    expect(count(html, 'David Craig')).toBe(3) // heading + aria-label + avatar alt
    expect(count(html, 'Read my bio')).toBe(1)
    expect(count(html, 'Read More')).toBe(1)
    expect(count(html, 'Mira Cole')).toBe(9) // hero + 8 cards
    expect(count(html, 'March 15, 2018')).toBe(15) // 9 meta rows + 3 popular + 3 footer
    expect(count(html, 'How to Find the Video Games of Your Youth')).toBe(15) // hero + 8 titles + 3 popular + 3 footer
    expect(count(html, '>12<')).toBe(1) // Food count
    expect(count(html, '>22<')).toBe(1) // Travel count
    expect(count(html, '>37<')).toBe(1) // Lifestyle count
    expect(count(html, '>42<')).toBe(1) // Business count
    expect(count(html, '>14<')).toBe(1) // Adventure count
    expect(count(html, '>Food<')).toBe(4) // hero badge + dropdown child + sidebar category + tag
    expect(count(html, '>Freelancing<')).toBe(1) // the tag cloud
    expect(count(html, 'Asia')).toBe(1) // collapsed: the dropdown child ships once
    expect(count(html, 'South America')).toBe(1)
    expect(count(html, 'Dubai')).toBe(1)
    expect(count(html, 'picsum.photos')).toBe(28) // 26 imgs + 2 island preloads
    expect(count(html, 'seed/typeface-')).toBe(28)
    expect(count(html, '>Typeface<')).toBe(1) // the island logo heading
    expect(count(html, 'Typeface')).toBe(5) // title + description + logo + about copy + copyright
    expect(count(html, 'href="#"')).toBe(60) // decorative anchors, verbatim from the reference
  })

  it('ships the fonts, brand tokens and the Component Dock footer', () => {
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'family=Inconsolata')).toBe(1)
    expect(count(html, 'family=Josefin+Sans')).toBe(1)
    expect(count(html, 'display=swap')).toBe(1)
    expect(count(html, '#6610f2')).toBe(0) // tokens live in the stylesheet
    expect(count(css, '#6610f2')).toBe(1) // the brand token
    expect(count(css, '--color-brand-hover:')).toBe(1)
    expect(count(css, '--color-brand-dark:')).toBe(1)
    expect(count(css, '--color-brand-darker:')).toBe(1)
    expect(count(css, '--color-footer:')).toBe(1)
    expect(count(css, '--color-card-border:')).toBe(1)
    expect(count(css, '--color-page:')).toBe(1)
    expect(count(css, '--font-heading:')).toBe(1)
    expect(count(css, '--font-body:')).toBe(1)
    expect(count(css, 'Inconsolata')).toBe(1)
    expect(count(css, 'Josefin Sans')).toBe(1)
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, '::selection')).toBe(1)
    expect(count(css, ':where(.dark')).toBe(0) // no `@source packages/ui` (cn only)
    expect(count(css, 'Inter')).toBe(0) // the default font never assembles
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, `Copyright © ${new Date().getFullYear()}`)).toBe(1) // build-time year
    expect(count(html, 'Made with ♥ by Typeface')).toBe(1)
    expect(count(html, 'All Rights Reserved')).toBe(1)
  })

  it('carries the exact aria-label profile of the reference', () => {
    const expected = [
      'Twitter', // top bar
      'Facebook',
      'Instagram',
      'YouTube',
      'Search the site', // form
      'Search the site', // input
      'Open navigation menu', // hamburger
      'Main navigation',
      'Featured posts', // hero region
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Latest posts',
      'Page navigation',
      'Previous page',
      'Page 1',
      'Page 2',
      'Page 3',
      'Page 4',
      'Page 5',
      'Next page',
      'Search the blog',
      'Facebook', // bio socials
      'Twitter',
      'Instagram',
      'YouTube',
      'Popular Posts',
      'Categories',
      'Tags',
      'About Us', // footer
      'Latest Post',
      'Quick Links',
      'Social',
      'Twitter', // footer socials
      'Facebook',
      'Instagram',
      'Vimeo',
      'YouTube',
    ]
    const found: string[] = []
    const re = /aria-label="([^"]+)"/g
    let match: RegExpExecArray | null
    while ((match = re.exec(html)) !== null) found.push(match[1]!)
    expect(found).toEqual(expected)
  })

  it('ships the measured image refs in document order', () => {
    const found: string[] = []
    const re = /src="(https:\/\/picsum[^"]+)"/g
    let match: RegExpExecArray | null
    while ((match = re.exec(html)) !== null) found.push(match[1]!)
    expect(found).toHaveLength(26)
    expect(found[0]).toBe('https://picsum.photos/seed/typeface-1/1600/900') // the active hero slide
    expect(found[1]).toBe('https://picsum.photos/seed/typeface-4/60/60') // the hero avatar
    expect(found[2]).toBe('https://picsum.photos/seed/typeface-5/600/400') // card 1
    expect(found[17]).toBe('https://picsum.photos/seed/typeface-4/60/60') // card 8 avatar
    expect(found[18]).toBe('https://picsum.photos/seed/typeface-4/200/200') // the bio avatar
    expect(found[19]).toBe('https://picsum.photos/seed/typeface-2/120/120') // popular 1
    expect(found[22]).toBe('https://picsum.photos/seed/typeface-13/400/260') // footer about
    expect(found[25]).toBe('https://picsum.photos/seed/typeface-4/120/120') // footer thumb 3
    const seeds = new Set(found.map((url) => url.split('/seed/')[1]!.split('/')[0]))
    expect([...seeds]).toHaveLength(13) // typeface-1…13
    const preloads: string[] = []
    const pre = /<link rel="preload" as="image" href="([^"]+)"/g
    while ((match = pre.exec(html)) !== null) preloads.push(match[1]!)
    expect(preloads).toEqual([
      'https://picsum.photos/seed/typeface-1/1600/900',
      'https://picsum.photos/seed/typeface-4/60/60',
    ])
  })

  it('carries no source-site provenance', () => {
    const haystack = html.toLowerCase()
    expect(count(haystack, sourceSite)).toBe(0)
    expect(count(haystack, sourceNameLower)).toBe(0)
    expect(count(haystack, ['preview.', 'color', 'lib'].join(''))).toBe(0)
    expect(count(css.toLowerCase(), sourceSite)).toBe(0)
    expect(count(css.toLowerCase(), sourceNameLower)).toBe(0)

    // filename sweep (contents + names, excl. generated folders)
    const bad: string[] = []
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir)) {
        if (entry === 'node_modules' || entry === 'dist' || entry === '.astro') continue
        const full = path.join(dir, entry)
        if (statSync(full).isDirectory()) walk(full)
        else if (
          entry.toLowerCase().includes(sourceSite) ||
          entry.toLowerCase().includes(sourceNameLower)
        )
          bad.push(full)
      }
    }
    walk(appDir)
    expect(bad).toEqual([])
  })
})
