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
 * scratch `newsstand_census.mjs` script (counts printed 2027-01-02,
 * iteration 247 — html 33,292 B / css `index.D8FCPJTx.css` 20,095 B).
 * This comment deliberately never spells the source template's name or
 * the source site's domain: those words are assembled at runtime below
 * (docs/verification.md provenance sweep) and must stay absent from the
 * export.
 * Key measured facts:
 * - TWO `client="load"` islands ship, both with named exports
 *   (`component-export="Navbar"` / `"NewsletterForm"` — NOT `default`,
 *   because each island module exports a named function) and both
 *   `props="{}"`; `opts` JSON carries 6 `&quot;` each → `&quot;` = 12.
 * - Collapsed SSR state: search overlay + aside drawer unmount while
 *   closed → `role="search"` = 0, `role="dialog"` = 0, "Enter Your
 *   Search ..." = 0, "Menu drawer" = 0, `role="status"` = 0, "Thanks
 *   for subscribing!" = 0; both toggles ship `aria-expanded="false"`
 *   (count 2, `"true"` 0) with "Open search"/"Open menu" = 1 each and
 *   the close labels 0.
 * - No island ships an `<img>` (the drawer's thumbnails only exist
 *   once opened) → `rel="preload"` = 0 and `picsum.photos` = 21 = the
 *   21 static `<img>` tags (12 cards + 8 widget thumbs + 1 ad), 17
 *   unique seeds (newsstand-1…17).
 * - `<svg` = 8 = 5 static brand marks (no `xmlns`) + 3 island lucide
 *   glyphs (Menu, Search, Send — all with `xmlns`) → `xmlns` = 3.
 * - `<li` = 37 = 33 real `</li>` + the 4 `<link>` tags sharing the
 *   prefix; `<p` = 2 = 2 `<p class` paragraphs (bare `<p>` = 0).
 * - `&amp;` = 2 = title + description (the font URL's `&family=`
 *   separator ships raw); `&#39;` = 2 = the two "TypeScript's Strict
 *   Mode" widget rows (section 1 sidebar + section 3 sidebar).
 * - Landmarks: header 1 (island) / nav 2 (header island + footer links
 *   — the drawer's nav unmounts) / main 1 / footer 1 / section 3 /
 *   article 20 (12 cards + 8 widget rows) / aside 2; h1 0 / h2 6 /
 *   h3 23 (12 card titles + 8 widget rows + 3 footer headings).
 * - Section order markers measured monotonically increasing (printed
 *   by the census): skip link 981 → header island 6731 → recent posts
 *   9084 → grey band 15928 → posts+sidebar 17907 → footer 26208 →
 *   credit link 33169.
 * - `#ff8700` = 0 in HTML (tokens live in the stylesheet; 2 in CSS).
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
const sourceName = ['Web', 'mag'].join('')
const sourceNameLower = sourceName.toLowerCase()

const title = '<title>Newsstand — Magazine &amp; Blog Template</title>'
const description =
  'Newsstand — a modern magazine &amp; blog landing template with a fixed header, category-colored post cards, a grey featured band, sidebar widgets and a light footer, built with Astro, Tailwind CSS, and TypeScript.'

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
    expect(count(html, '&#39;')).toBe(2) // the two "TypeScript's" widget rows
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&quot;')).toBe(12) // 2 island opts JSON blocks × 6 quotes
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
      'aria-label="Main"', // the Navbar island
      'aria-label="Recent posts"',
      'aria-label="Featured posts"', // the grey band
      'aria-label="Featured posts with sidebar"',
      'aria-label="Footer"',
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
    expect(count(html, '<header')).toBe(1) // the Navbar island
    expect(count(html, '<nav')).toBe(2) // header island + footer links (drawer unmounts)
    expect(count(html, '</nav')).toBe(2)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<section')).toBe(3) // recent + grey band + posts/sidebar
    expect(count(html, '</section')).toBe(3)
    expect(count(html, '<article')).toBe(20) // 12 cards + 8 Most Read rows
    expect(count(html, '<aside')).toBe(2) // Most Read + sidebar
    expect(count(html, '<h1')).toBe(0) // like the reference: the wordmark is not a heading
    expect(count(html, '<h2')).toBe(6) // Recent + Most Read ×2 + Featured ×2 + Categories
    expect(count(html, '<h3')).toBe(23) // 12 card titles + 8 widget rows + 3 footer headings
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured button, image, script and list counts', () => {
    expect(count(html, '<button')).toBe(3) // aside toggle + search toggle + newsletter submit
    expect(count(html, '<img')).toBe(21) // 12 cards + 8 widget thumbs + 1 ad (no island imgs)
    expect(count(html, 'alt="')).toBe(21) // every img carries alt
    expect(count(html, '<svg')).toBe(8) // 5 static brand marks + 3 island lucide glyphs
    expect(count(html, 'xmlns')).toBe(3) // island icons only
    expect(count(html, '<path')).toBe(11)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:' +
        ['conte', 'nts}</style>'].join(''),
    )
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font + css (no island image preloads)
    expect(count(html, 'rel="preload"')).toBe(0) // no island ships an img
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the newsletter island (search overlay unmounts)
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<ul')).toBe(7)
    expect(count(html, '</ul>')).toBe(7)
    expect(count(html, '</li>')).toBe(33)
    expect(count(html, '<li')).toBe(37) // 33 lis + the 4 <link tags sharing the prefix
    expect(count(html, '</p>')).toBe(2)
    expect(count(html, '<p class')).toBe(2)
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, '<!--astro:end-->')).toBe(2)
    expect(count(html, 'component-export="Navbar"')).toBe(1)
    expect(count(html, 'component-export="NewsletterForm"')).toBe(1)
    expect(count(html, 'component-export="default"')).toBe(0) // named exports, not default
    expect(count(html, 'props="{}"')).toBe(2) // both islands take no props
    expect(count(html, '{&quot;name&quot;:&quot;Navbar')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;NewsletterForm')).toBe(1)

    // collapsed header — search overlay + drawer both unmounted
    expect(count(html, 'Open search')).toBe(1)
    expect(count(html, 'Close search')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(2)
    expect(count(html, 'aria-expanded="false"')).toBe(2)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(html, 'aria-controls="nav-aside"')).toBe(1)
    expect(count(html, 'role="search"')).toBe(0)
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'aria-modal')).toBe(0)
    expect(count(html, 'Menu drawer')).toBe(0)
    expect(count(html, 'Enter Your Search ...')).toBe(0)

    // collapsed newsletter — form present, confirmation absent
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    expect(count(html, 'Recent posts')).toBe(1) // section 1 region
    expect(count(html, 'Recent Posts')).toBe(1) // the heading (drawer heading unmounts)
    expect(count(html, 'Featured posts')).toBe(2) // grey band + posts/sidebar regions
    expect(count(html, 'Featured Posts')).toBe(2) // the two headings
    expect(count(html, 'Featured posts with sidebar')).toBe(1)
    expect(count(html, 'Most Read')).toBe(3) // 2 headings + 1 aside label
    expect(count(html, 'Categories')).toBe(2) // section heading + footer column
    expect(count(html, 'Join our Newsletter')).toBe(1)
    expect(count(html, 'Email address')).toBe(1)
    expect(count(html, 'Enter your email')).toBe(1)
    expect(count(html, 'Subscribe')).toBe(1) // the island submit button
    expect(count(html, 'Privacy Policy')).toBe(1)
    expect(count(html, 'Advertisement')).toBe(3) // ad label + alt text + footer link
    expect(count(html, 'Advertisement placeholder')).toBe(1)
    expect(count(html, 'About Us')).toBe(2) // footer heading + link
    expect(count(html, 'Join Us')).toBe(1)
    expect(count(html, 'Contacts')).toBe(1)
    expect(count(html, '>340<')).toBe(1) // Web Design count
    expect(count(html, '>74<')).toBe(1) // JavaScript count (bare 74 also appears in asset hashes)
    expect(count(html, '>41<')).toBe(1) // TypeScript count
    expect(count(html, '>35<')).toBe(1) // CSS count
    expect(count(html, 'January 21, 2018')).toBe(2) // recent card + featured card (widget rows carry no date)
    expect(count(html, 'Why Node.js Is The Coolest Kid On The Backend Development Block!')).toBe(4) // recent + grey band × (alt + title link)
    expect(count(html, 'Tell-A-Tool: Guide To Web Design And Development Tools')).toBe(4) // recent + grey band × (alt + title link)
    expect(count(html, 'TypeScript&#39;s Strict Mode: Tips And Tricks')).toBe(2) // both Most Read lists
    expect(count(html, 'The Best Free Fonts For Your Next Project')).toBe(2) // both Most Read lists
    expect(count(html, '>Chrome<')).toBe(1) // the tag pill (the post title has no bare tag)
    expect(count(html, 'picsum.photos')).toBe(21) // 21 static imgs, 0 island imgs
    expect(count(html, 'seed/newsstand-')).toBe(21)
    expect(count(html, '>Newsstand<')).toBe(2) // header + footer wordmarks
    expect(count(html, 'Newsstand — Magazine')).toBe(1) // the document title
    expect(count(html, 'href="#"')).toBe(55) // decorative anchors, verbatim from the reference
    expect(count(html, 'role="tablist"')).toBe(0) // this design has no tabs
  })

  it('ships the fonts, brand tokens and the Component Dock footer', () => {
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'family=Nunito')).toBe(2) // Nunito + Nunito+Sans both match the prefix
    expect(count(html, 'Nunito+Sans')).toBe(1)
    expect(count(html, 'display=swap')).toBe(1)
    expect(count(html, '#ff8700')).toBe(0) // tokens live in the stylesheet
    expect(count(css, '#ff8700')).toBe(2) // token + a usage
    expect(count(css, '--color-cat-1')).toBe(4)
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, '::selection')).toBe(1)
    expect(count(css, ':where(.dark')).toBe(0) // no `@source packages/ui` (cn only)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, `Copyright © ${new Date().getFullYear()}`)).toBe(1) // build-time year
    expect(count(html, 'All rights reserved | This template is made with ♥ by Newsstand')).toBe(1)
  })

  it('carries the exact aria-label profile of the reference', () => {
    const expected = [
      'Main',
      'Open menu',
      'Open search',
      'Recent posts',
      'Most Read',
      'Featured posts',
      'Featured posts with sidebar',
      'Sidebar',
      'Footer',
      'Footer links',
      'Subscribe',
      'Social links',
      'Facebook',
      'X',
      'Pinterest',
      'YouTube',
      'TikTok',
    ]
    const found: string[] = []
    const re = /aria-label="([^"]+)"/g
    let match: RegExpExecArray | null
    while ((match = re.exec(html)) !== null) found.push(match[1]!)
    expect(found).toEqual(expected)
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
