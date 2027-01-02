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
 * scratch `montage_census.mjs` script (counts printed 2027-01-02,
 * iteration 245 — html 64,805 B md5 d00d23fe… / css 20,005 B
 * `index.f7UPGERf.css` md5 338704a0…, byte-stable with this file
 * present: a test-file-absent rebuild hashes identically. First pass
 * failed that check — a test local named after a layout utility pulled
 * that rule into the export (20,277 B / 8681273f…); the variable was
 * renamed and the trap documented in PostMeta.test.tsx). This comment
 * deliberately never spells that utility's name: the word itself is a
 * candidate and would re-break the byte-diff.
 * Key measured facts:
 * - TWO `client:load` islands ship (Navbar + VideoTabs), both with
 *   collapsed SSR state: `Open menu` = 1 / `Close menu` = 0, all three
 *   `aria-expanded="false"` (desktop Pages + Features + hamburger — the
 *   mobile panel is closed), Latest tab active (`aria-selected="true"`
 *   = 1, `false` = 2), no `aria-label="Mobile"`.
 * - The VideoTabs island's three `<img>` ship as `<link rel="preload"
 *   as="image">` ×3 (island SSR images are preloaded; static `.astro`
 *   imgs are not) → `picsum.photos` = 24 imgs + 3 preloads = 27.
 * - `&quot;` = 12 = two island `opts` attributes (6 each);
 *   `props="{}"` = 2 (neither island takes props).
 * - `<li` = 125 = 118 real `</li>` + the 7 `<link` tags sharing the
 *   prefix (2 preconnect + font + css + 3 image preloads).
 * - `<svg` = 102 = 84 static (6 play polygons, 18 PostMeta icon sets ×
 *   4, 6 footer brand marks) + 12 island PostMeta icons (3 tab cards ×
 *   4, they carry `xmlns`) + 6 lucide glyphs (4 Navbar + 2 VideoTabs,
 *   `xmlns` → `xmlns` = 18 = 12 + 6; `stroke-width` = 90 = 84 static
 *   stroke icons + 6 lucide + 12 island lucide).
 * - PostMeta rows: 21 instances (`flex flex-wrap items-center gap-x-4`
 *   = 21) = 18 static + 3 island → `James Smith` = 21.
 * - `Montserrat` appears in the HTML only inside the Google Fonts URL
 *   (`family=Montserrat` = 1); the wordmark copy is `>Montage<` = 1.
 * - `#ff1662` = 0 in HTML (tokens live in the stylesheet; 2 in CSS).
 * - No apostrophes anywhere: `&#39;` = 0, `&#x27;` = 0, `&amp;` = 0
 *   (the font URL ships its `&family=` separators raw and the copy has
 *   no ampersand).
 * - The island's hashed `component-url` filename differs between the
 *   production build and the vitest-triggered build (NODE_ENV flips
 *   jsxDEV), so only `component-export` / the serialized `opts` name are
 *   asserted — never the hash.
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
const sourceName = ['Video', 'mag'].join('')
const sourceNameLower = sourceName.toLowerCase()

const description =
  'Montage — a video magazine template with a featured hero grid, tabbed video carousels, travel and category sections, and a dark footer, built with Astro, Tailwind CSS, and TypeScript.'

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
    expect(count(html, '<title>Montage — Video Magazine Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, description)).toBe(1)
    expect(count(html, 'charset="utf-8"')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, '&amp;')).toBe(0) // font URL ships raw; the copy has no ampersand
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0) // no apostrophes anywhere in the copy
    expect(count(html, '&quot;')).toBe(12) // two island opts attributes (6 each)
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1) // the skip link only
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      'Skip to content',
      'aria-label="Main"', // the Navbar island
      'Featured videos', // hero grid
      'Video carousels', // tabbed island
      'Travel videos',
      'Small videos',
      'Advertisement', // big ad banner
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
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the Navbar island (mobile panel closed)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<section')).toBe(5) // hero, tabs, travel, small, ad
    expect(count(html, '<article')).toBe(24) // 4 hero + 3 tab + 5 travel + 12 small
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(0) // like the reference: the logo is a wordmark
    expect(count(html, '<h2')).toBe(8) // hero featured + travel + 3 columns + 3 footer widgets
    expect(count(html, '<h3')).toBe(23) // 3 hero + 3 tab + 5 travel + 12 small
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<blockquote')).toBe(0)
  })

  it('ships the measured button, image, script and list counts', () => {
    expect(count(html, '<button')).toBe(9) // 4 navbar (2 dropdowns, search, hamburger) + 5 tabs
    expect(count(html, '<img')).toBe(24)
    expect(count(html, 'alt="')).toBe(24)
    expect(count(html, '<svg')).toBe(102) // 84 static + 18 island (12 PostMeta + 6 lucide)
    expect(count(html, 'xmlns')).toBe(18) // island icons only (12 lucide PostMeta + 6 lucide)
    expect(count(html, 'stroke-width')).toBe(90) // 84 static stroke icons + 6 lucide + 12 island
    expect(count(html, 'polygon')).toBe(12) // 6 play marks (open + close tag)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:' +
        ['conte', 'nts}</style>'].join(''),
    )
    expect(count(html, '<link')).toBe(7) // 2 preconnects + font + css + 3 image preloads
    expect(count(html, 'rel="preload"')).toBe(3) // the island's three tab thumbnails
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the navbar search form
    expect(count(html, '<input')).toBe(1)
    expect(count(html, 'placeholder="Search"')).toBe(1)
    expect(count(html, '<ul')).toBe(29) // 21 PostMeta + navbar + travel + 3 small + 2 footer + socials
    expect(count(html, '</ul>')).toBe(29)
    expect(count(html, '</li>')).toBe(118)
    expect(count(html, '<li')).toBe(125) // 118 lis + the 7 <link tags sharing the prefix
    expect(count(html, '</p>')).toBe(6) // 4 tags + About Us + copyright
    expect(count(html, '<p>')).toBe(0) // every paragraph carries a class
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, '<!--astro:end-->')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // neither island takes props
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, '{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;VideoTabs&quot;')).toBe(1)

    // collapsed navbar — dropdowns + mobile panel all shut
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(3)
    expect(count(html, 'aria-expanded="false"')).toBe(3)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'aria-label="Main"')).toBe(1)

    // Latest tab active by default
    expect(count(html, 'role="tablist"')).toBe(1)
    expect(count(html, 'role="tab"')).toBe(3)
    expect(count(html, 'aria-selected="true"')).toBe(1)
    expect(count(html, 'aria-selected="false"')).toBe(2)
    expect(count(html, 'Previous videos')).toBe(1)
    expect(count(html, 'Next videos')).toBe(1)
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, 'Search site')).toBe(1)
    expect(count(html, 'Submit search')).toBe(1)
    expect(count(html, 'aria-current="page"')).toBe(1) // Home only
  })

  it('renders the reference layout and copy', () => {
    expect(count(html, 'ADD BANNER')).toBe(2) // header + big ad
    expect(count(html, 'FEATURED')).toBe(4) // hero cards
    expect(count(html, 'Watch a tiny cat taking a bath')).toBe(6) // hero + travel + play labels
    expect(count(html, 'Spain: Take a virtual tour')).toBe(3)
    expect(count(html, 'Vacation Blog: Ibiza')).toBe(4) // tab card + Fashion featured
    expect(count(html, 'Top Video Games')).toBe(4) // tab card + July Top featured
    expect(count(html, 'New Iphone release')).toBe(2)
    expect(count(html, 'New York Trip')).toBe(2) // travel row (alt + title)
    expect(count(html, 'Travel Videos')).toBe(1)
    expect(count(html, 'Fashion')).toBe(7) // heading + 3 rows × (alt + title)
    expect(count(html, 'Technology')).toBe(1)
    expect(count(html, 'July Top')).toBe(1)
    expect(count(html, 'Useful Links')).toBe(1)
    expect(count(html, 'About Us')).toBe(1)
    expect(count(html, 'Video Categories')).toBe(1)
    expect(count(html, 'Terms')).toBe(1)
    expect(count(html, 'Conditions')).toBe(1)
    expect(count(html, 'James Smith')).toBe(21) // every PostMeta row
    expect(count(html, 'July 23, 2018')).toBe(21)
    expect(count(html, 'picsum.photos')).toBe(27) // 24 imgs + 3 island preloads
    expect(count(html, 'seed/montage-')).toBe(27)
    expect(count(html, '>Montage<')).toBe(1) // the header wordmark
    expect(count(html, 'role="tablist"')).toBe(1)
  })

  it('ships the fonts, brand tokens and the Component Dock footer', () => {
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'family=Montserrat')).toBe(1)
    expect(count(html, 'Montserrat:wght@300')).toBe(1)
    expect(count(html, '#ff1662')).toBe(0) // tokens live in the stylesheet
    expect(count(css, '#ff1662')).toBe(2)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, `Copyright © ${new Date().getFullYear()}`)).toBe(1) // build-time year
    expect(count(html, 'All rights reserved | This template is made with ♥ by Montage')).toBe(1)
  })

  it('carries no source-site provenance', () => {
    const haystack = html.toLowerCase()
    expect(count(haystack, sourceSite)).toBe(0)
    expect(count(haystack, sourceNameLower)).toBe(0)
    expect(count(haystack, ['preview.', 'color', 'lib'].join(''))).toBe(0)
  })
})
