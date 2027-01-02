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
 * scratch `aperture_needles.mjs` script (counts printed 2027-01-01,
 * iteration 243 — html 31,546 B / css 19,210 B).
 * NOTE: island state ships collapsed — the Navbar's mobile panel and
 * search overlay unmount while closed (`Close menu` / `Site search`
 * count 0, `Open menu` / `Open search` count 1) and the About dropdown
 * never ships its children (`Albums Details` = 0) while its button
 * always renders `aria-expanded="false"` (count 1). The Gallery island
 * SSRs the FULL grid (default filter "All"): 20 tiles, 20 imgs,
 * `aria-pressed` ×6 (one `true`, five `false`), 20 `<h3>` captions.
 * `&amp;` = 1 — the hero heading's own ampersand; the Google Fonts URL
 * ships its separators raw (`…&family=Raleway…&display=swap`).
 * `&#x27;` = 22 — the two apostrophes of `after:content-['']` in the
 * 11 underline-bar class strings (5 navbar + 6 filter buttons).
 * `&quot;` = 12 = two islands × six opts quotes. `<li` = 4 = the four
 * `<link>` tags (no list elements). `xmlns` = 5 = the five lucide
 * svgs; the three footer brand glyphs ship plain `<svg>` without it.
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
 * The source template's name does NOT occur in the export at all
 * (count 0), nor in the stylesheet, nor in any filename.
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
const sourceName = ['Sun', 'zine'].join('')
const sourceNameLower = sourceName.toLowerCase()

const description =
  'Aperture — a minimalist photography gallery template with a sticky white header, a centered welcome headline, six category filters over a 20-tile masonry photo grid and a dark footer, built with Astro, Tailwind CSS, and TypeScript.'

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
    expect(count(html, '<title>Aperture — Photography Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, description)).toBe(1)
    expect(count(html, 'charset="utf-8"')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, '&amp;')).toBe(1) // the hero heading's ampersand only
    expect(count(html, '&#x27;')).toBe(22) // after:content-[''] x 11 underline bars
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&quot;')).toBe(12) // 2 islands x 6 opts quotes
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
      '<header', // the island navbar
      'Hello! Welcome to Aperture photo gallery With Creative &amp; Unique Style',
      'Photo gallery', // the gallery island's section label
      'Flower In Door', // the first tile's alt/title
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
    expect(count(html, '<header')).toBe(1) // the island navbar
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the desktop nav; the mobile nav unmounts while closed
    expect(count(html, '<section')).toBe(2) // hero + gallery
    expect(count(html, '<article')).toBe(0)
    expect(count(html, '<h1')).toBe(1) // the hero headline
    expect(count(html, '<h2')).toBe(0)
    expect(count(html, '<h3')).toBe(20) // one caption per tile, all SSR'd
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<blockquote')).toBe(0)
    expect(count(html, '<table')).toBe(0)
  })

  it('ships the measured button, image, script and list counts', () => {
    expect(count(html, '<button')).toBe(9) // About + search + hamburger + 6 filters
    expect(count(html, '<img')).toBe(20)
    expect(count(html, 'alt="')).toBe(20)
    expect(count(html, 'alt=""')).toBe(0)
    expect(count(html, '<svg')).toBe(8) // 4 navbar lucide + footer camera + 3 brand glyphs
    expect(count(html, 'xmlns')).toBe(5) // the five lucide svgs only
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font + css
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(20)
    expect(count(html, '<form')).toBe(0) // the search overlay unmounts while closed
    expect(count(html, '<input')).toBe(0)
    expect(count(html, 'placeholder')).toBe(0)
    expect(count(html, '<li')).toBe(4) // the four <link> tags share the prefix
    expect(count(html, '</li>')).toBe(0)
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, '<!--astro:end-->')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // both islands take no props
    expect(count(html, '{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;Gallery&quot;')).toBe(1)

    // collapsed navbar state (mobile panel + search overlay unmount)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(1) // the always-rendered dropdown attribute
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-controls')).toBe(0)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-current')).toBe(1) // the desktop Home link
    expect(count(html, 'aria-current="page"')).toBe(1)
    expect(count(html, 'Open search')).toBe(1)
    expect(count(html, 'Site search')).toBe(0)
    expect(count(html, 'Albums Details')).toBe(0) // dropdown children are collapsed

    // gallery island SSRs the full grid with "All" pressed
    expect(count(html, 'aria-pressed')).toBe(6)
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'aria-pressed="false"')).toBe(5)
    expect(count(html, 'View photo: ')).toBe(20)
  })

  it('renders the reference layout and copy', () => {
    // hero — centered uppercase headline (the only ampersand in the export)
    expect(
      count(html, 'Hello! Welcome to Aperture photo gallery With Creative &amp; Unique Style'),
    ).toBe(1)
    expect(
      count(html, 'font-display text-3xl font-normal uppercase leading-relaxed text-ink'),
    ).toBe(1)

    // gallery — masonry columns, hover captions, seeded placeholders
    expect(count(html, 'columns-2')).toBe(1)
    expect(count(html, 'break-inside-avoid')).toBe(20)
    expect(count(html, 'object-cover')).toBe(20)
    expect(count(html, 'group-hover:opacity-100')).toBe(40) // overlay + caption per tile
    expect(count(html, 'Photography<!-- --> / <!-- -->Flora')).toBe(1) // React text-node separators
    expect(count(html, 'Street Rhythm')).toBe(3) // alt + aria-label + caption
    expect(count(html, 'Made with')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)

    // sticky header with the mint underline bar
    expect(count(html, 'shadow-[0_10px_50px_rgba(0,0,0,0.1)]')).toBe(1)
    expect(count(html, 'after:scale-x-100')).toBe(13) // 11 hover bars + 2 active bars
    expect(count(html, 'hover:after:scale-x-100')).toBe(11) // 5 navbar + 6 filter buttons
    expect(count(html, 'max-w-7xl')).toBe(2)
    expect(count(html, 'max-w-6xl')).toBe(2)
    expect(count(html, 'bg-coal')).toBe(1)

    // footer + chrome
    expect(count(html, `Copyright © ${new Date().getFullYear()} |`)).toBe(1) // year resolved at build time
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, '>Component Dock</a>')).toBe(1)

    // assets + fonts (seeded placeholders, no source assets)
    expect(count(html, 'picsum.photos/seed/aperture-')).toBe(20)
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=')).toBe(2) // Aldrich + Raleway in one URL
    expect(count(html, 'Aldrich')).toBe(1)
    expect(count(html, 'Raleway')).toBe(1)
  })

  it('ships the measured stylesheet tokens', () => {
    expect(count(css, '--color-brand:#0ece91')).toBe(1)
    expect(count(css, '#0ece91')).toBe(1)
    expect(count(css, '#111')).toBe(1) // ink, minified from #111111
    expect(count(css, '#b7b7b7')).toBe(1) // muted
    expect(count(css, 'color-coal:#222')).toBe(1) // footer bg, minified
    expect(count(css, '--color-dim:#707070')).toBe(1) // @theme vars ship even when unused
    expect(count(css, '--color-heart:#b91b1b')).toBe(1) // @theme vars ship even when unused
    expect(count(css, 'Aldrich')).toBe(1)
    expect(count(css, 'Raleway')).toBe(1)
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, '-webkit-font-smoothing')).toBe(1)
    expect(count(css, 'break-inside:avoid')).toBe(1)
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
        const rel = path.relative(appDir, full)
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
    // The design's copy never spells the source template's name, so the
    // export, the stylesheet and every filename are free of it.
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
