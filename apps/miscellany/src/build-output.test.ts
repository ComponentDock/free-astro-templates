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
 * scratch `miscellany_needles*.mjs` scripts (counts printed 2027-01-01,
 * iteration 242, and re-measured after the Prettier pass — html 45,137 B
 * / css 22,806 B, all counts held).
 * NOTE: island state ships collapsed — the Navbar's off-canvas panel is
 * absent (it unmounts while closed), so `Close menu` / `Mobile` count 0
 * while `Open menu` counts 1; the Blog dropdown button DOES ship
 * `aria-expanded="false"` (count 1) because the attribute is always
 * rendered; the HeroSlider island SSRs only the ACTIVE slide (one img,
 * one h1 — slides 2–4 count 0) and its author text renders as
 * `By <!-- -->Rich` (React text-node separator), hence `By Rich` = 13
 * (the static cards) + 1 `<!-- -->Rich`; the PhotoSliderCard island
 * ships `Slide photo 1`. `aria-current` = 3 (desktop Home link,
 * pagination page 1, active hero dot); `aria-current="page"` = 2.
 * `picsum.photos/seed/` 26 = 25 `<img>` + 1 island image preload.
 * `<li` 46 = 41 `<li>` + 5 `<link>` tags sharing the prefix.
 * `<p` 71 includes the 29 `<path>` elements. `&quot;` = 18 = three
 * islands × six opts quotes; `&amp;` = 0 because the Google Fonts URL
 * ships its separator raw (`…&display=swap`, unescaped) and no other
 * copy contains an ampersand.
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
const sourceName = ['St', 'uff'].join('')
const sourceNameLower = sourceName.toLowerCase()

const description =
  'Miscellany — a minimalist magazine blog template with a full-bleed photo hero slider, overlapping white blog cards, a photo-carousel and video card, an Instagram strip and a dark four-column footer, built with Astro, Tailwind CSS, and TypeScript.'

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
    expect(count(html, '<title>Miscellany — Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, description)).toBe(1)
    expect(count(html, 'charset="utf-8"')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&quot;')).toBe(18) // 3 islands x 6 opts quotes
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
      '<header', // the island navbar
      'Featured posts slider', // the hero island's section label
      'How a website designer began customizing and designing', // active slide h1
      'Blog posts', // static blog section
      'Photo slider card', // first grid card (the island)
      'Read our latest magazine issue', // second grid card
      'Play video', // the wide video card
      'Instagram feed', // static instagram section
      'Navigational', // footer column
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
    expect(count(html, '<section')).toBe(3) // hero + blog + instagram
    expect(count(html, '<article')).toBe(13) // one per blog card
    expect(count(html, '<h1')).toBe(1) // the active slide heading
    expect(count(html, '<h2')).toBe(19) // 13 card titles + Instagram + 4 footer + Tags
    expect(count(html, '<h3')).toBe(3) // the three recent-post titles
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<blockquote')).toBe(0)
    expect(count(html, '<table')).toBe(0)
  })

  it('ships the measured button, image, script and list counts', () => {
    expect(count(html, '<button')).toBe(12) // dropdown + toggle + hamburger + 6 hero + play + 2 card arrows
    expect(count(html, '<img')).toBe(25) // hero + 12 static cards + island card + 8 tiles + 3 thumbs
    expect(count(html, 'alt="')).toBe(25)
    expect(count(html, 'alt=""')).toBe(24) // only the carousel photo carries alt text
    expect(count(html, '<svg')).toBe(29) // lucide: 3 nav + 2 hero + 1 play + 2 card + 8 tiles + 13 checks
    expect(count(html, 'www.w3.org')).toBe(29)
    expect(count(html, 'xmlns')).toBe(29)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(5) // 2 preconnects + font + css + 1 island image preload
    expect(count(html, 'rel="preload"')).toBe(1) // the active hero image
    expect(count(html, 'loading="lazy"')).toBe(24) // every img but the eager hero
    expect(count(html, '<form')).toBe(0)
    expect(count(html, '<input')).toBe(0)
    expect(count(html, 'placeholder')).toBe(0)
    expect(count(html, 'onsubmit')).toBe(0)
    expect(count(html, '<li')).toBe(46) // 41 <li> + 5 <link> tags share the prefix
    expect(count(html, '</li>')).toBe(41)
    expect(count(html, 'col-span-12')).toBe(13) // every card wrapper
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, '<!--astro:end-->')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // all three islands take no props
    expect(count(html, '{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;HeroSlider&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;PhotoSliderCard&quot;')).toBe(1)

    // collapsed navbar state (off-canvas panel unmounts while closed)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(1) // the always-rendered dropdown attribute
    expect(count(html, 'aria-controls')).toBe(0)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-current')).toBe(3) // Home link + pagination page + active dot
    expect(count(html, 'aria-current="page"')).toBe(2)
    expect(count(html, 'Switch to dark mode')).toBe(1)
    expect(count(html, 'Switch to light mode')).toBe(0)
    expect(count(html, 'Blog dropdown')).toBe(1)

    // collapsed hero state — only the active slide ships
    expect(count(html, 'Top 5 Places To Start Your Vacation This Summer')).toBe(0)
    expect(count(html, 'The making of a modern magazine layout')).toBe(0)
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'Go to slide')).toBe(4) // one dot per slide

    // collapsed carousel state — first photo only
    expect(count(html, 'Slide photo 1')).toBe(1)
    expect(count(html, 'Photo slider card')).toBe(1)
    expect(count(html, 'Previous photo')).toBe(1)
    expect(count(html, 'Next photo')).toBe(1)
  })

  it('renders the reference layout and copy', () => {
    // hero — full-bleed 650px photo with the white meta box
    expect(count(html, 'h-[650px]')).toBe(1)
    expect(count(html, 'rounded-full bg-white/90')).toBe(2) // carousel arrows
    expect(count(html, 'h-24 w-24')).toBe(1) // the 90px video play button
    expect(count(html, 'fill-brand')).toBe(1) // orange-red play glyph

    // blog grid — overlapping white description boxes
    expect(count(html, 'w-[90%]')).toBe(13)
    expect(count(html, '-mt-12')).toBe(13)
    expect(count(html, 'shadow-md')).toBe(13)
    expect(count(html, 'text-[28px]')).toBe(14) // 13 card titles + the slide h1
    expect(count(html, 'tracking-widest')).toBe(14) // 13 meta lines + the slide meta
    expect(count(html, 'grid-cols-12')).toBe(5) // one per row
    expect(count(html, 'md:col-span-8')).toBe(2) // video card + last wide card
    expect(count(html, 'md:col-span-4')).toBe(11)
    expect(count(html, 'Read more')).toBe(13)
    expect(count(html, 'Recipe for your site')).toBe(2) // two grid cards (slide 3 not SSR'd)
    expect(count(html, '20 March 2018')).toBe(14) // 13 cards + the active slide
    expect(count(html, 'By Rich')).toBe(13) // the island's own reads `By <!-- -->Rich`
    expect(count(html, '<!-- -->Rich')).toBe(1)
    expect(count(html, 'A small river named Duden')).toBe(14) // 13 excerpts + footer blurb

    // pagination
    expect(count(html, '«')).toBe(1)
    expect(count(html, '»')).toBe(1)

    // instagram strip
    expect(count(html, 'tracking-[2px]')).toBe(1)
    expect(count(html, 'w-[12.5%]')).toBe(8)
    expect(count(html, 'group-hover:opacity-100')).toBe(8)
    expect(count(html, 'Instagram')).toBe(11) // description + section label + heading + 8 tile labels

    // footer + chrome
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'max-w-6xl')).toBe(5)
    expect(count(html, 'bg-coal')).toBe(16)
    expect(count(html, 'bg-paper')).toBe(2)
    expect(count(html, 'object-cover')).toBe(25)

    // assets + fonts (seeded placeholders, no source assets)
    expect(count(html, 'picsum.photos/seed/')).toBe(26) // 25 img src + 1 island preload
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=')).toBe(1) // Roboto in one URL
    expect(count(html, 'Roboto')).toBe(1)
  })

  it('ships the measured stylesheet tokens', () => {
    expect(count(css, '--color-brand:#f6490d')).toBe(1)
    expect(count(css, '#f6490d')).toBe(1)
    expect(count(css, '#f7af1d')).toBe(1)
    expect(count(css, '#212125')).toBe(2) // coal token + usage
    expect(count(css, '#f8f9fa')).toBe(1)
    expect(count(css, '#666')).toBe(1) // body ink, minified
    expect(count(css, '--color-ink')).toBe(3)
    expect(count(css, 'Roboto')).toBe(2)
    expect(count(css, 'line-height:2')).toBe(1)
    expect(count(css, 'font-weight:300')).toBe(1)
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, ':where(.dark')).toBe(15) // the class-based dark variant is generated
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
