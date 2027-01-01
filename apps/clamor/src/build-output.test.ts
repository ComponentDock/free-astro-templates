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
 * scratch `_clamor_census*.mjs` scripts (counts printed 2027-01-01,
 * iteration 240).
 * NOTE: island state ships collapsed — the off-canvas panel and the
 * newsletter error/success states are absent (they mount on
 * interaction), so `Off-canvas menu` / `Single Blog` / `Enter any key to
 * search...` / `Close menu` / `role="status"` / `role="alert"` count 0
 * and the hamburger ships `aria-expanded="false"` ×1 with the
 * `aria-controls` target element unmounted. The export carries ONE
 * `&amp;` (the intro headline — the font URL's `&family=` ships
 * UNESCAPED), TWO `&#x27;` (the one slide title's two straight
 * apostrophes; island SSR text uses `&#x27;`) and TWO `&#39;` (the
 * static `.astro` surfaces — the blog heading and the latest-post
 * title — encode apostrophes as `&#39;`). `&quot;` = 18 (three islands
 * × six opts quotes).
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md
 * sweep), and the sweep covers filenames AND file contents.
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
const sourceName = ['Sho', 'ut'].join('')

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
    expect(count(html, '<title>Clamor — Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Clamor — a personal blog and creative-agency template with a pink intro panel, a five-slide featured carousel, a multi-variant blog card grid, an Instagram strip, a slide-in off-canvas menu, and a white three-column footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, '&amp;')).toBe(1) // the intro headline; the font URL ships unescaped
    expect(count(html, '&#x27;')).toBe(2) // the slide title's two straight apostrophes (island SSR)
    expect(count(html, '&#39;')).toBe(2) // static .astro: blog heading + latest-post title
    expect(count(html, '&quot;')).toBe(18) // 3 islands x 6 opts quotes
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, `© ${new Date().getFullYear()} Clamor. All rights reserved.`)).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'Skip to main content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1) // the skip link only
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      '<header', // the island header
      'Featured posts', // the featured section's aria-label
      'We Are Functional &amp; Creative Agency', // the static pink intro panel
      'Make website from scratch', // the first slide title
      'Most popular post', // the static blog section
      'What&#39;s hot',
      'How to become a fashionist?', // the first card title
      'Instagram feed', // the static Instagram section's aria-label
      'Vanessa Morgan', // the footer About Me column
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
    expect(count(html, '<header')).toBe(1) // the island header
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(0) // the off-canvas nav unmounts while closed
    expect(count(html, '<section')).toBe(3) // featured flex + blog grid + instagram strip
    expect(count(html, '<article')).toBe(9) // the nine blog cards
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(1) // the intro headline
    expect(count(html, '<h2')).toBe(10) // 5 slides + blog heading + instagram + 3 footer
    expect(count(html, '<h3')).toBe(12) // 8 card titles (the quote card has none) + 4 latest rows
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(1) // the newsletter island (the off-canvas search unmounts)
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(5) // hamburger + 2 slider arrows + video play + subscribe
    expect(count(html, '<ul')).toBe(2) // instagram strip + footer latest
    expect(count(html, '</li>')).toBe(12) // 8 tiles + 4 latest rows
    expect(count(html, '<li')).toBe(21) // 12 lis + 9 <link> tags share the prefix
    expect(count(html, '</p>')).toBe(30) // 1 intro + 15 cards + 9 footer + 5 slide meta
    expect(count(html, '<img')).toBe(26) // 5 slides + 8 blog + 8 instagram + 5 footer
    expect(count(html, 'alt="')).toBe(26)
    expect(count(html, 'alt=""')).toBe(17) // 5 slides + 5 image + 1 video + 2 gallery + 4 latest
    expect(count(html, '<svg')).toBe(31) // 27 lucide (24 static + 3 island) + 4 footer brand
    expect(count(html, 'www.w3.org')).toBe(27) // the lucide glyphs ship xmlns; Astro svgs do not
    expect(count(html, 'xmlns')).toBe(27)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(9) // 2 preconnects + font + css + 5 island image preloads
    expect(count(html, 'rel="preload"')).toBe(5) // the five slider images
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'onsubmit')).toBe(0)
    expect(count(html, 'role="search"')).toBe(0) // the off-canvas search unmounts
    expect(count(html, 'type="email"')).toBe(1)
    expect(count(html, 'required')).toBe(0)
    expect(count(html, 'novalidate')).toBe(0) // React's noValidate ships camelCase
    expect(count(html, 'noValidate')).toBe(1)
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, '<!--astro:end-->')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // all three islands take no props
    expect(count(html, '{&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;FeaturedSlider&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(1) // the hamburger only
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // the label flips only when open
    expect(count(html, 'Off-canvas menu')).toBe(0) // the panel unmounts
    expect(count(html, 'clamor-off-canvas')).toBe(1) // aria-controls target (element unmounted)
    expect(count(html, 'id="clamor-off-canvas"')).toBe(0)
    expect(count(html, 'aria-controls')).toBe(1)
    expect(count(html, 'Enter any key to search...')).toBe(0)
    expect(count(html, 'Single Blog')).toBe(0) // menu links unmount
    expect(count(html, 'aria-current')).toBe(0) // the off-canvas Blog link unmounts
    expect(count(html, 'data-active="true"')).toBe(1) // the first slide
    expect(count(html, 'data-active="false"')).toBe(4)
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0) // no form has been submitted
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    // featured flex — 30% pink panel + 70% slider, 600px slides
    expect(count(html, 'md:w-[30%]')).toBe(1)
    expect(count(html, 'md:w-[70%]')).toBe(1)
    expect(count(html, 'bg-black/30')).toBe(5) // the five slide overlays
    expect(count(html, 'bottom-16')).toBe(5)
    expect(count(html, 'transition-opacity duration-500')).toBe(5)
    expect(count(html, 'backdrop-blur-sm')).toBe(2) // the two chevron buttons
    expect(count(html, 'html5 blog template')).toBe(1)
    expect(count(html, 'Featured posts')).toBe(1)
    expect(count(html, 'Feb 08, 2018 | Web Design | 4')).toBe(5)

    // blog grid
    expect(count(html, 'Most popular post')).toBe(1)
    expect(count(html, 'What&#39;s hot')).toBe(1)
    expect(count(html, 'Read More')).toBe(9)
    expect(count(html, 'group-hover:scale-110')).toBe(5) // the five image posts
    expect(count(html, 'rounded-[2px]')).toBe(10) // 9 cards + the hamburger
    expect(count(html, 'Play video')).toBe(1)
    expect(count(html, 'shadow-[0_14px_30px_-15px_rgba(0,0,0,0.7)]')).toBe(1)
    expect(count(html, 'Audio post player')).toBe(1)
    expect(count(html, 'h-[180px]')).toBe(1)
    expect(count(html, '— John Doe')).toBe(1)
    expect(count(html, 'bg-surface')).toBe(2) // the quote block + the newsletter input
    expect(count(html, 'Feb 07, 2018 | Web Design | 4')).toBe(9)

    // instagram strip
    expect(count(html, 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-8')).toBe(1)
    expect(count(html, 'h-[200px]')).toBe(8)

    // footer
    expect(count(html, 'Vanessa Morgan')).toBe(2) // alt + author name
    expect(count(html, 'Latest Blog')).toBe(1)
    expect(count(html, 'February 9, 2018')).toBe(4)
    expect(count(html, 'Newsletter')).toBe(3) // footer heading + island opts + component-url
    expect(count(html, 'Enter Email address')).toBe(2) // label + placeholder

    // assets + fonts (seeded placeholders, no source assets)
    expect(count(html, 'picsum.photos/seed/')).toBe(31) // 26 img src + 5 island preloads
    expect(count(html, 'Tenor+Sans')).toBe(1)
    expect(count(html, 'Open+Sans')).toBe(1)
    expect(count(html, 'family=')).toBe(2)
  })

  it('ships the measured stylesheet tokens', () => {
    expect(count(css, '#ff63b5')).toBe(5)
    expect(count(css, '#ff7dc1')).toBe(1)
    expect(count(css, 'whitesmoke')).toBe(1)
    expect(count(css, 'Tenor Sans')).toBe(1)
    expect(count(css, 'Open Sans')).toBe(1)
    expect(count(css, ':where(.dark')).toBe(0) // no dark-mode utilities in this app
  })
})

describe('provenance sweep', () => {
  it('carries no source-site or source-template string anywhere under the app', () => {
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
        const haystack = rel.toLowerCase()
        const site = sourceSite.toLowerCase()
        const name = sourceName.toLowerCase()
        if (haystack.includes(site) || haystack.includes(name)) {
          offenders.push(`filename: ${rel}`)
        }
        const content = readFileSync(full, 'utf8').toLowerCase()
        if (content.includes(site) || content.includes(name)) {
          offenders.push(`content: ${rel}`)
        }
      }
    }

    walk(appDir)
    expect(offenders).toEqual([])
  })

  it('credits Component Dock in the exported footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, '>Component Dock</a>')).toBe(1)
  })
})
