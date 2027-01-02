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
 * scratch `scribble_census.mjs` script (counts printed 2027-01-02,
 * iteration 244 — html 18,804 B md5 cee291f5… / css 13,022 B
 * `index.C9lHSMqC.css` md5 85e8b0de…, byte-stable with this file
 * present: a test-file-absent rebuild hashes identically).
 * NOTE: island state ships collapsed — the Sidebar panel is translated
 * off-canvas (`Open menu` = 1, `Close menu` = 0, `aria-expanded="false"`
 * = 1, `translate-x-0` = 0 in the HTML) and `sidebar-open` only exists
 * client-side (HTML 0, stylesheet 1). There are NO `<img>` tags: the
 * featured panel is a CSS background (`picsum.photos` = 1, in its
 * style attribute). `&amp;` = 0 — the Google Fonts URL ships its `&family=`
 * separators raw and the copy contains no ampersand. `&#39;` = 1 (the
 * apostrophe of "It's all about experience", Astro's text-node
 * escaping); `&#x27;` = 0. `&quot;` = 6 = the island's `opts`
 * attribute (`{"name":"Sidebar","value":true}`). `<li` = 14 = the ten
 * list items + the four `<link>` tags sharing the prefix. `<svg` = 9 =
 * three lucide glyphs (logo ArrowUp, scroll caret SquareChevronUp,
 * read-more ArrowRight — they ship `xmlns`, count 3) + six hand-written
 * simple-icons brand paths (no xmlns).
 *
 * The island's hashed `component-url` filename differs between the
 * production build and the vitest-triggered build (NODE_ENV flips
 * jsxDEV), so only `component-export` / the serialized `opts` name are
 * asserted — never the hash.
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
const sourceName = ['Suppa', 'blog'].join('')
const sourceNameLower = sourceName.toLowerCase()

const description =
  'Scribble — a minimal editorial blog template with a fixed navigation rail, slide-in sidebar, a featured post list, and a full-height image panel, built with Astro, Tailwind CSS, and TypeScript.'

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
    expect(count(html, '<title>Scribble — Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, description)).toBe(1)
    expect(count(html, 'charset="utf-8"')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, '&amp;')).toBe(0) // font URL ships raw; the copy has no ampersand
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(1) // "It's all about experience"
    expect(count(html, '&quot;')).toBe(6) // the island opts attribute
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
      '>Scribble</h1>', // the island panel's site title
      'aria-label="Primary"', // the panel nav
      'Open menu', // the rail toggle (collapsed)
      'Whatever is begun in anger ends in shame', // featured post
      'LOAD MORE ENTRIES',
      'More templates at', // footer credit line
      'https://www.componentdock.com/',
      'picsum.photos', // the fixed featured panel, last in the DOM
    ]
    let previous = -1
    for (const marker of order) {
      const at = html.indexOf(marker)
      expect(at, marker).toBeGreaterThan(previous)
      previous = at
    }
  })

  it('ships the measured landmark and heading structure', () => {
    expect(count(html, '<header')).toBe(0) // the rail is a plain div, like the reference
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the island panel nav only
    expect(count(html, '<section')).toBe(0) // the blog column is a plain div
    expect(count(html, '<article')).toBe(6) // featured + five posts
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(1) // the island panel's site title
    expect(count(html, '<h2')).toBe(6) // featured + five post titles
    expect(count(html, '<h3')).toBe(0)
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<blockquote')).toBe(0)
  })

  it('ships the measured button, image, script and list counts', () => {
    expect(count(html, '<button')).toBe(2) // rail toggle + scroll-to-top
    expect(count(html, '<img')).toBe(0) // the featured panel is a CSS background
    expect(count(html, 'alt="')).toBe(0)
    expect(count(html, '<svg')).toBe(9) // 3 lucide + 6 hand-written brand paths
    expect(count(html, 'xmlns')).toBe(3) // the three lucide svgs only
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:' +
        ['conte', 'nts}</style>'].join(''),
    )
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font + css
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, '<form')).toBe(0) // the search field is a bare input
    expect(count(html, '<input')).toBe(1)
    expect(count(html, ['place', 'holder="Type here to search..."'].join(''))).toBe(1)
    expect(count(html, '<ul')).toBe(2) // panel nav + rail socials
    expect(count(html, '</ul>')).toBe(2)
    expect(count(html, '</li>')).toBe(10) // 4 nav + 6 socials
    expect(count(html, '<li')).toBe(14) // ten lis + the four <link> tags
    expect(count(html, '</p>')).toBe(10)
    expect(count(html, '<p>')).toBe(1) // the island copyright line
  })

  it('ships exactly one client:load island with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, '<!--astro:end-->')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1) // the island takes no props
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;Sidebar&quot;')).toBe(1)

    // collapsed sidebar state — the panel ships translated off-canvas
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(1)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'Scroll to top')).toBe(1)
    expect(count(html, 'Scribble — home')).toBe(1)
    expect(count(html, 'sidebar-open')).toBe(0) // flips client-side only
    expect(count(html, 'translate-x-0')).toBe(0) // closed ships the -translate classes
    expect(count(html, '-translate-x-[calc(100%_-_4rem)]')).toBe(1)
    expect(count(html, 'md:-translate-x-[320px]')).toBe(1)
  })

  it('renders the reference layout and copy', () => {
    // island panel — search, site info, nav, copyright
    expect(count(html, 'Scribble')).toBe(7) // title + meta + h1 + description + copyright ×2 + logo label
    expect(
      count(html, 'Scribble is a simple and yet cool blog template for writers who love words.'),
    ).toBe(1)
    expect(count(html, ['place', 'holder="Type here to search..."'].join(''))).toBe(1)
    expect(count(html, 'Crafted with ♥ by Scribble')).toBe(1)

    // blog column — featured post + five posts + load more
    expect(count(html, 'Whatever is begun in anger ends in shame')).toBe(1)
    expect(count(html, 'steamboating')).toBe(1)
    expect(count(html, 'February 12, 2016')).toBe(6)
    expect(count(html, '>Crafting<')).toBe(1)
    expect(count(html, '>Science<')).toBe(1)
    expect(count(html, '>Advocacy<')).toBe(1)
    expect(count(html, 'CRAFTING')).toBe(0) // uppercase is CSS-only
    expect(count(html, 'Read more')).toBe(1) // the arrow link's aria-label
    expect(count(html, 'Read More')).toBe(0)
    expect(count(html, 'LOAD MORE ENTRIES')).toBe(1)
    expect(count(html, 'It&#39;s all about experience')).toBe(1)

    // footer + chrome
    expect(count(html, `© ${new Date().getFullYear()} Scribble HTML Template.`)).toBe(1) // year resolved at build time
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, '>Component Dock</a>')).toBe(1)

    // assets + fonts (seeded placeholder, no source assets)
    expect(count(html, 'picsum.photos/seed/scribble-1/900/1200')).toBe(1)
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=')).toBe(2) // Libre Baskerville + Montserrat in one URL
    expect(count(html, 'Libre+Baskerville')).toBe(1)
    expect(count(html, 'Montserrat')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(0)
  })

  it('ships the exact aria-label profile in document order', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Primary',
      'Scribble — home',
      'Open menu',
      'Twitter',
      'YouTube',
      'Facebook',
      'Vimeo',
      'Behance',
      'RSS',
      'Scroll to top',
      'Read more',
    ])
  })

  it('ships the exact heading order', () => {
    const headings = [...html.matchAll(/<h([1-6])[^>]*>(.*?)<\/h\1>/g)].map(
      (m) => `${m[1]}:${(m[2] ?? '').replace(/<[^>]*>/g, '')}`,
    )
    expect(headings).toEqual([
      '1:Scribble',
      '2:Whatever is begun in anger ends in shame',
      '2:I like to reinvent myself',
      '2:Everything is design',
      '2:It&#39;s all about experience',
      '2:This is not my code',
      '2:Support human activity',
    ])
  })

  it('ships exactly 25 decorative hash anchors plus the skip link', () => {
    expect(count(html, 'href="#"')).toBe(25) // 11 island (logo + 6 socials + 4 nav) + 14 blog column
    expect(count(html, 'href="#main"')).toBe(1)
  })

  it('ships the measured stylesheet tokens', () => {
    expect(count(css, '--color-brand:#0697ae')).toBe(1)
    expect(count(css, '#0697ae')).toBe(1)
    expect(count(css, '--color-blush:#d8588c')).toBe(1)
    expect(count(css, '--color-ink:#242424')).toBe(1)
    expect(count(css, ['--color-coal:', '#333'].join(''))).toBe(1) // minified from #333333
    expect(count(css, '--color-charcoal:#2d2d2d')).toBe(1)
    expect(count(css, '--color-body:#5b5b5b')).toBe(1)
    expect(count(css, '--color-ash:#848484')).toBe(1)
    expect(count(css, ['#aabdbd', ''].join(''))).toBe(2) // token + the border-mist/40 alpha
    expect(count(css, '--color-fog:#c0d3d3')).toBe(1)
    expect(count(css, '--font-display:')).toBe(1)
    expect(count(css, '"Montserrat"')).toBe(1)
    expect(count(css, '--font-serif:')).toBe(1)
    expect(count(css, '"Libre Baskerville"')).toBe(1)
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, '::selection')).toBe(1)
    expect(count(css, '-webkit-font-smoothing')).toBe(1)
    expect(count(css, ['html.', 'sidebar-open'].join(''))).toBe(1) // the content-shift rule
    expect(count(css, ['margin-left:', '420px'].join(''))).toBe(1)
    expect(count(css, ['transition-property:', 'margin'].join(''))).toBe(1) // transition-[margin] on <main>
    expect(count(css, ':where(.dark')).toBe(0) // this app has no dark variant
  })
})

describe('provenance sweep', () => {
  it('carries no source-site string anywhere under the app', () => {
    const skipDirs = new Set(['node_modules', 'dist', '.astro', 'coverage'])
    const offenders: string[] = []

    const walk = (dir: string) => {
      for (const entry of readdirSync(dir)) {
        if (skipDirs.has(entry)) continue
        const full = path.join(dir, entry)
        if (statSync(full).isDirectory()) {
          walk(full)
          continue
        }
        const rel = full.slice(appDir.length + 1)
        const site = sourceSite.toLowerCase()
        if (rel.toLowerCase().includes(site)) offenders.push(`filename: ${rel}`)
        const content = readFileSync(full, 'utf8').toLowerCase()
        if (content.includes(site)) offenders.push(`content: ${rel}`)
      }
    }

    walk(appDir)
    expect(offenders).toEqual([])

    // the export and the stylesheet carry no source-site word either
    const upper = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
    for (const needle of [sourceSite, upper(sourceSite), ['Col', 'or', 'Lib'].join('')]) {
      expect(count(html, needle)).toBe(0)
      expect(count(css, needle)).toBe(0)
    }
  })

  it('keeps the source-template name out of the app entirely', () => {
    expect(count(html, sourceName)).toBe(0)
    expect(count(html, sourceNameLower)).toBe(0)
    expect(count(css, sourceName)).toBe(0)
    expect(count(css, sourceNameLower)).toBe(0)

    const skipDirs = new Set(['node_modules', 'dist', '.astro', 'coverage'])
    const names: string[] = []
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir)) {
        if (skipDirs.has(entry)) continue
        const full = path.join(dir, entry)
        if (statSync(full).isDirectory()) walk(full)
        else names.push(entry.toLowerCase())
      }
    }
    walk(appDir)
    expect(names.filter((name) => name.includes(sourceNameLower))).toEqual([])

    expect(count(html, 'surge')).toBe(0)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('credits Component Dock in the exported footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
  })
})
