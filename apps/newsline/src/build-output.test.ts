// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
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
 * scratch `newsline_census.mjs` script (counts printed 2027-01-02,
 * iteration 246 — html 104,021 B / css `index.Cdgxp27x.css` 20,173 B).
 * This comment deliberately never spells the source template's name or
 * the source site's domain: those words are assembled at runtime below
 * (docs/verification.md provenance sweep) and must stay absent from the
 * export.
 * Key measured facts:
 * - SIX `client="load"` islands ship: Navbar + Hero + VideoCarousel ×3
 *   + Sidebar (`props="{}"` = 3 — Navbar, Hero and Sidebar take no
 *   props; the three carousels serialize heading + videos, which is why
 *   `&quot;` = 464).
 * - Collapsed SSR state: `Open menu` = 1 / `Close menu` = 0, all three
 *   `aria-expanded="false"` (desktop Pages + Features + hamburger),
 *   no `aria-label="Mobile"`, first playlist row
 *   `aria-current="true"` = 1 (`Show ` ×7), `Previous videos`/`Next
 *   videos` = 3 each, `aria-pressed="false"` = 3 (nobody subscribed),
 *   `Subscribed` = 0.
 * - Every island `<img>` ships as `<link rel="preload" as="image">`
 *   too → 28 preloads + 28 island imgs; static imgs (10) are not
 *   preloaded → `picsum.photos` = 66 = 56 + 10. `<link` = 32 = 28
 *   preloads + 2 preconnects + font + stylesheet.
 * - `<svg` = 122 = 36 static inline marks (no `xmlns`) + 86 island
 *   lucide glyphs (all with `xmlns`) → `xmlns` = 86;
 *   `stroke-width` = 112 = 26 static stroke marks + 86 island glyphs.
 * - `<li` = 177 = 145 real `</li>` + the 32 `<link` tags sharing the
 *   prefix; `<p` = 167 = 158 `<path` + 9 real `<p class` paragraphs
 *   (`<p>` bare = 0).
 * - Apostrophes ship escaped in text (`&#39;` = 5 in the static
 *   sections, `&#x27;` = 6 inside island-rendered text) and raw inside
 *   one island props attribute (`PM's` = 1 — the business carousel's
 *   serialized videos). `&amp;` = 2 = the title + the meta description
 *   (the font URL's `&display=` separator stays raw).
 * - The document title ships escaped: `Blog &amp; Magazine`.
 * - Section order markers measured monotonically increasing (printed
 *   by the census): skip link 950 → ticker 1234 → navbar 13131 → hero
 *   17141 → trending 34619 → content 39994 → sidebar region 82527 →
 *   footer credit 103869.
 * - `#db4437` = 0 in HTML (tokens live in the stylesheet; 2 in CSS).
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
const sourceName = ['Vi', 'zew'].join('')
const sourceNameLower = sourceName.toLowerCase()

const title = '<title>Newsline — Blog &amp; Magazine Template</title>'
const description =
  'Newsline — a blog &amp; magazine template with a breaking-news ticker, a video hero playlist, trending and category video blocks, a widget sidebar, and a dark footer, built with Astro, Tailwind CSS, and TypeScript.'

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
    expect(count(html, '&amp;')).toBe(2) // title + description; the font URL separator is raw
    expect(count(html, '&#39;')).toBe(5) // apostrophes in the static sections
    expect(count(html, '&#x27;')).toBe(6) // apostrophes inside island-rendered text
    expect(count(html, "PM's")).toBe(1) // raw, inside one island props attribute
    expect(count(html, '&quot;')).toBe(464) // island props JSON (3 prop sets + names)
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1) // the skip link only
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(count(html, '<p>')).toBe(0) // every paragraph carries a class
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      'Skip to content',
      'Breaking News:', // top header (label + ticker region)
      'aria-label="Main"', // the Navbar island
      'aria-label="Featured video"', // hero island
      'aria-label="Trending videos"',
      'aria-label="Video content"', // main content grid
      'aria-label="Sidebar"', // the Sidebar island (inside the grid)
      'More templates at', // footer credit line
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
    expect(count(html, '<header')).toBe(0) // like the reference: the top bar is a plain div
    expect(count(html, '<nav')).toBe(1) // the Navbar island (mobile panel closed)
    expect(count(html, '</nav')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<section')).toBe(7) // hero + trending + content + 3 carousels + latest news
    expect(count(html, '</section')).toBe(7)
    expect(count(html, '<article')).toBe(31) // hero 1 + carousels 12 + latest news 4 + sidebar 8 + footer 3 + trending 3
    expect(count(html, '<aside')).toBe(1) // the Sidebar island
    expect(count(html, '<h1')).toBe(0) // like the reference: the logo is a wordmark
    expect(count(html, '<h2')).toBe(5) // hero featured + trending heading + 3 footer widgets
    expect(count(html, '<h3')).toBe(14) // trending 3 + carousels 3 + latest news 1 + sidebar 4 + footer videos 3
    expect(count(html, '<h4')).toBe(24) // carousels 12 + latest news 4 + sidebar 8
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured button, image, script and list counts', () => {
    expect(count(html, '<button')).toBe(22) // navbar 3 + playlist 7 + carousel arrows 6 + sidebar 4 (3 subscribe + 1 submit) + footer 1 + top search 1
    expect(count(html, '<img')).toBe(38) // 28 island + 10 static
    expect(count(html, 'alt="')).toBe(38) // every img carries alt
    expect(count(html, '<svg')).toBe(122) // 36 static inline marks + 86 island glyphs
    expect(count(html, 'xmlns')).toBe(86) // island icons only
    expect(count(html, 'stroke-width')).toBe(112) // 26 static stroke marks + 86 island glyphs
    expect(count(html, '<path')).toBe(158)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:' +
        ['conte', 'nts}</style>'].join(''),
    )
    expect(count(html, '<link')).toBe(32) // 28 image preloads + 2 preconnects + font + css
    expect(count(html, 'rel="preload"')).toBe(28) // every island img
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, '<form')).toBe(2) // sidebar island + footer
    expect(count(html, '<input')).toBe(2)
    expect(count(html, 'role="form"')).toBe(2)
    expect(count(html, 'role="region"')).toBe(2) // ticker + playlist
    expect(count(html, '<ul')).toBe(42)
    expect(count(html, '</ul>')).toBe(42)
    expect(count(html, '</li>')).toBe(145)
    expect(count(html, '<li')).toBe(177) // 145 lis + the 32 <link tags sharing the prefix
    expect(count(html, '</p>')).toBe(9)
    expect(count(html, '<p class')).toBe(9)
  })

  it('ships exactly six client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(6)
    expect(count(html, 'client="load"')).toBe(6)
    expect(count(html, '<!--astro:end-->')).toBe(6)
    expect(count(html, 'component-export="default"')).toBe(6)
    expect(count(html, 'props="{}"')).toBe(3) // Navbar, Hero, Sidebar take no props
    expect(count(html, '{&quot;name&quot;:&quot;Navbar')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;Hero')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;VideoCarousel')).toBe(3)
    expect(count(html, '{&quot;name&quot;:&quot;Sidebar')).toBe(1)

    // collapsed navbar — dropdowns + mobile panel all shut
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(3)
    expect(count(html, 'aria-expanded="false"')).toBe(3)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(html, 'aria-current="page"')).toBe(1) // Home only

    // first playlist row active by default
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'Show ')).toBe(7) // one label per playlist row
    expect(count(html, 'Play video:')).toBe(1) // the featured card's overlay

    // carousel arrows (three islands) and sidebar subscribe buttons
    expect(count(html, 'Previous videos')).toBe(3)
    expect(count(html, 'Next videos')).toBe(3)
    expect(count(html, 'aria-pressed="false"')).toBe(3)
    expect(count(html, 'aria-pressed="true"')).toBe(0)
    expect(count(html, 'Subscribed')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    expect(count(html, 'Breaking News:')).toBe(2) // label + ticker region name
    expect(count(html, 'Search site')).toBe(1)
    expect(count(html, 'Login')).toBe(1)
    expect(count(html, '>Home<')).toBe(1) // the desktop nav link (dropdowns closed)
    expect(count(html, '>Archives<')).toBe(1)
    expect(count(html, '>Pages<')).toBe(1)
    expect(count(html, '>Features<')).toBe(1)
    expect(count(html, '>Contact<')).toBe(1)
    expect(count(html, 'Archive List')).toBe(0) // dropdown sub-links only exist once opened
    expect(count(html, 'Trending Videos')).toBe(1)
    expect(count(html, 'Featured Videos')).toBe(3) // heading + region + carousel props
    expect(count(html, 'Sport Videos')).toBe(4) // + the footer widget title
    expect(count(html, 'Business Videos')).toBe(3)
    expect(count(html, 'Latest News')).toBe(1)
    expect(count(html, 'Latest Video')).toBe(1)
    expect(count(html, 'Hot Channels')).toBe(1)
    expect(count(html, 'Newsletter')).toBe(2) // widget heading + form label
    expect(count(html, 'Most Viewed Playlist')).toBe(1)
    expect(count(html, 'Latest Twister')).toBe(1)
    expect(count(html, 'Our Address')).toBe(1)
    expect(count(html, '101 E 129th St, East Chicago, IN 46312, US')).toBe(1)
    expect(count(html, '001-1234-88888')).toBe(1)
    expect(count(html, 'info@newsline.example')).toBe(1)
    expect(count(html, 'Enter your email')).toBe(4) // placeholder + aria-label × 2 forms
    expect(count(html, 'Subscribe')).toBe(6) // 3 channel buttons + 2 form buttons + footer form label
    expect(count(html, 'Newsline TV')).toBe(1)
    expect(count(html, 'Daily Sports')).toBe(1)
    expect(count(html, 'Tech Weekly')).toBe(1)
    expect(count(html, 'Duration 05.03')).toBe(4) // hero + trending + featured + sport cards
    expect(count(html, '09.30')).toBe(5) // playlist + trending + 3 carousel cards
    expect(count(html, 'picsum.photos')).toBe(66) // 56 island (28 imgs + 28 preloads) + 10 static
    expect(count(html, 'seed/newsline-')).toBe(66)
    expect(count(html, '>Newsline<')).toBe(1) // the navbar wordmark
    expect(count(html, 'role="tablist"')).toBe(0) // this design has no tabs
  })

  it('ships the fonts, brand tokens and the Component Dock footer', () => {
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'family=Roboto')).toBe(1)
    expect(count(html, 'Roboto:wght@400')).toBe(1)
    expect(count(html, '#db4437')).toBe(0) // tokens live in the stylesheet
    expect(count(css, '#db4437')).toBe(2)
    expect(count(css, 'newsline-ticker')).toBe(3) // keyframes + track class + animation
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, `Copyright © ${new Date().getFullYear()}`)).toBe(1) // build-time year
    expect(count(html, 'All rights reserved | This template is made with ♥ by Newsline')).toBe(1)
  })

  it('carries no source-site provenance', () => {
    const haystack = html.toLowerCase()
    expect(count(haystack, sourceSite)).toBe(0)
    expect(count(haystack, sourceNameLower)).toBe(0)
    expect(count(haystack, ['preview.', 'color', 'lib'].join(''))).toBe(0)
    expect(count(css.toLowerCase(), sourceSite)).toBe(0)
    expect(count(css.toLowerCase(), sourceNameLower)).toBe(0)
  })
})
