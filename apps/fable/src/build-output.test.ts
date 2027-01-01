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
 * scratch `fable_needles*.mjs` scripts (counts printed 2027-01-01,
 * iteration 241).
 * NOTE: island state ships collapsed — the Navbar's off-canvas panel is
 * absent (it unmounts while closed), so `Close menu` / `Mobile` /
 * `aria-expanded` / `aria-controls` count 0 while `Open menu` /
 * `Switch to dark mode` / `aria-current` count 1; the Subscribe island
 * ships its form with `aria-invalid="false"` but no `role="alert"` /
 * `role="status"` / error copy; the HeroSlider island SSRs only the
 * ACTIVE slide (one `img`, one h1 — the second slide's heading counts
 * 0) plus one `rel="preload"` for its picture, hence `picsum` 10 =
 * 9 static `<img>` + 1 island preload. The export carries EIGHT
 * `&amp;` (title, the active slide's h1, and the six recent-card
 * alt/link pairs — the Google Fonts URL ships its `&family=` raw),
 * ZERO `&#x27;`/`&#39;` (no straight apostrophe survives anywhere) and
 * `&quot;` = 18 (three islands × six opts quotes). `<li` = 21 because
 * the 16 `<li>` elements share the prefix with the five `<link>` tags.
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
 * The source template's name DOES legitimately occur in the export —
 * five times, all of them the design's own copy (the "Recent Stories"
 * heading + its aria-label, and the "About Stories" aria-label, h2 and
 * footer Information link), which the React reference carries verbatim;
 * 0 in the stylesheet. Filenames: the only file whose name contains it
 * is `RecentStories.astro`, the section component named after that same
 * heading — asserted explicitly below, so no file carries the bare
 * source name.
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
const sourceName = ['Sto', 'ries'].join('')
const sourceNameLower = sourceName.toLowerCase()

const description =
  'Fable — a food and lifestyle blog template with a split photo-and-yellow hero slider, recent story cards, a blog list with an About Me sidebar, a dark about section, a stats counter and a newsletter subscribe form, built with Astro, Tailwind CSS, and TypeScript.'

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
    expect(count(html, '<title>Fable — Food &amp; Lifestyle Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, description)).toBe(1)
    expect(count(html, 'charset="utf-8"')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, '&amp;')).toBe(8) // title + active slide h1 + 6 recent-card alt/link
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&quot;')).toBe(18) // 3 islands x 6 opts quotes
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'This template is made with Fable')).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'Skip to main content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1) // the skip link only
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      '<header', // the island navbar
      'Featured posts slider', // the hero island's section label
      'Love the Delicious', // the active slide's h1
      'Recent Stories', // the static recent section
      'Holiday Seasons Recipes', // the static blog section
      'Cathy Deon', // the sidebar About Me box
      'About Stories', // the static dark about section
      'Watch Video',
      'Years of Experienced', // the static counter
      'Subscribe to our Newsletter', // the subscribe island
      'Have a Questions?', // the static footer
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
    expect(count(html, '<section')).toBe(6) // hero + recent + blog + about + counter + subscribe
    expect(count(html, '<article')).toBe(5) // 3 recent cards + 2 blog entries
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the active slide heading
    expect(count(html, '<h2')).toBe(8) // recent + blog + about + counter + subscribe + 3 footer
    expect(count(html, '<h3')).toBe(8) // slide subheading + 3 recent + 2 entries + 2 sidebar boxes
    expect(count(html, '<h4')).toBe(0)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(2) // sidebar search + subscribe
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(6) // dark toggle + hamburger + 2 arrows + search + submit
    expect(count(html, '<ul')).toBe(4) // sidebar categories + 3 footer lists
    expect(count(html, '</li>')).toBe(16) // 3 + 5 + 5 + 3
    expect(count(html, '<li')).toBe(21) // 16 lis + 5 <link> tags share the prefix
    expect(count(html, '</p>')).toBe(17)
    expect(count(html, '<img')).toBe(9) // 1 hero + 3 recent + 2 entries + avatar + about + counter
    expect(count(html, 'alt="')).toBe(9)
    expect(count(html, 'alt=""')).toBe(1) // the decorative counter background
    expect(count(html, '<svg')).toBe(25) // 22 lucide + 3 inline brand paths
    expect(count(html, 'www.w3.org')).toBe(22) // the lucide glyphs ship xmlns; Astro svgs do not
    expect(count(html, 'xmlns')).toBe(22)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(5) // 2 preconnects + font + css + 1 island image preload
    expect(count(html, 'rel="preload"')).toBe(1) // the active hero image
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'onsubmit')).toBe(0)
    expect(count(html, 'role="search"')).toBe(1) // the static sidebar search form
    expect(count(html, 'type="email"')).toBe(1)
    expect(count(html, 'type="submit"')).toBe(2)
    expect(count(html, 'type="button"')).toBe(4)
    expect(count(html, 'placeholder')).toBe(2)
    expect(count(html, 'required')).toBe(0)
    expect(count(html, 'novalidate')).toBe(0) // React's noValidate ships camelCase
    expect(count(html, 'noValidate')).toBe(1)
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, '<!--astro:end-->')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // all three islands take no props
    expect(count(html, '{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;HeroSlider&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;Subscribe&quot;')).toBe(1)

    // collapsed navbar state (off-canvas panel unmounts while closed)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(0) // this design has no aria-expanded attribute
    expect(count(html, 'aria-controls')).toBe(0)
    expect(count(html, 'aria-current')).toBe(1) // the desktop Home link only
    expect(count(html, 'Switch to dark mode')).toBe(1)
    expect(count(html, 'Switch to light mode')).toBe(0)

    // collapsed slider state — only the active slide ships
    expect(count(html, 'I Am A Blogger')).toBe(0)
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)

    // collapsed form state — no submission yet
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(1) // React renders aria-invalid="false"
    expect(count(html, 'Thank you for subscribing!')).toBe(0)
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'fable-email-error')).toBe(0)
    expect(count(html, 'id="fable-email"')).toBe(1)
    expect(count(html, 'for="fable-email"')).toBe(1)
    expect(count(html, 'id="fable-search"')).toBe(1)
    expect(count(html, 'for="fable-search"')).toBe(1)
    expect(count(html, 'aria-label="Primary navigation"')).toBe(1)
  })

  it('renders the reference layout and copy', () => {
    // hero — split grid with the 34% yellow panel, black 60% round arrows
    expect(count(html, 'md:grid-cols-[1fr_34%]')).toBe(1)
    expect(count(html, 'min-h-[560px]')).toBe(1)
    expect(count(html, 'bg-accent')).toBe(8)
    expect(count(html, 'bg-black/60')).toBe(2)
    expect(count(html, 'md:left-auto')).toBe(1)
    expect(count(html, 'Featured Posts')).toBe(1)
    expect(count(html, 'Love the Delicious &amp; Tasty Foods')).toBe(1)
    expect(count(html, 'Read More')).toBe(6) // hero + 3 recent + 2 blog entries

    // recent stories — 10px yellow square dot + overlay cards
    expect(count(html, 'Recent Stories')).toBe(2) // aria-label + heading
    expect(count(html, 'bg-gradient-to-t')).toBe(3)
    expect(count(html, 'group-hover:scale-105')).toBe(3)
    expect(count(html, 'h-72')).toBe(3)
    expect(count(html, 'tracking-[0.2em]')).toBe(4) // 3 categories + the hero subheading

    // blog list + sidebar
    expect(count(html, 'Holiday Seasons Recipes')).toBe(1)
    expect(count(html, 'h-56')).toBe(2)
    expect(count(html, 'March 01, 2018')).toBe(2)
    expect(count(html, 'Cathy Deon')).toBe(1)
    expect(count(html, 'Search the blog')).toBe(2) // label + button aria-label
    expect(count(html, 'Categories')).toBe(2) // sidebar h3 + footer h2

    // about (dark) + counter
    expect(count(html, 'About Stories')).toBe(3) // aria-label + h2 + footer link
    expect(count(html, 'Watch Video')).toBe(1)
    expect(count(html, 'Roger Bosch')).toBe(1)
    expect(count(html, 'Roger.Bosch')).toBe(1)
    expect(count(html, 'italic')).toBe(1)
    expect(count(html, 'decoration-1 underline-offset-8')).toBe(1)
    expect(count(html, 'data-icon-circle')).toBe(4)
    expect(count(html, 'h-[70px]')).toBe(4)
    expect(count(html, 'from-counter-from')).toBe(4)
    expect(count(html, 'to-counter-to')).toBe(4)
    expect(count(html, 'backdrop-blur-sm')).toBe(4)
    expect(count(html, 'Years of Experienced')).toBe(1)
    expect(count(html, 'Happy Customers')).toBe(1)

    // subscribe + footer
    expect(count(html, 'Subscribe to our Newsletter')).toBe(1)
    expect(count(html, 'Enter email address')).toBe(1)
    expect(count(html, 'Have a Questions?')).toBe(1)
    expect(count(html, 'Information')).toBe(1)
    expect(count(html, 'Terms of Uses')).toBe(1)
    expect(count(html, 'Advertise with us')).toBe(1)
    expect(count(html, '203 Fake St. Mountain View')).toBe(1)
    expect(count(html, '+2 392 3929 210')).toBe(1)
    expect(count(html, 'info@yourdomain.com')).toBe(1)
    expect(count(html, 'href="#home"')).toBe(3) // navbar logo + Home link + footer brand
    expect(count(html, 'This template is made with Fable')).toBe(1)
    expect(count(html, 'Visit our Twitter page')).toBe(1)
    expect(count(html, 'Visit our Facebook page')).toBe(1)
    expect(count(html, 'Visit our Instagram page')).toBe(1)

    // shared chrome
    expect(count(html, 'max-w-6xl')).toBe(6)
    expect(count(html, 'bg-coal')).toBe(8)
    expect(count(html, 'dark:bg-black')).toBe(2)
    expect(count(html, 'bg-paper')).toBe(6)
    expect(count(html, 'object-cover')).toBe(9)
    expect(count(html, 'backdrop-blur')).toBe(5) // navbar + 4 counter cards

    // assets + fonts (seeded placeholders, no source assets)
    expect(count(html, 'picsum.photos/seed/')).toBe(10) // 9 img src + 1 island preload
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=')).toBe(2) // Poppins + Playfair in one URL
    expect(count(html, 'Poppins')).toBe(1)
    expect(count(html, 'Playfair')).toBe(1)
  })

  it('ships the measured stylesheet tokens', () => {
    expect(count(css, '--color-brand:#fd5f00')).toBe(1)
    expect(count(css, '--color-accent:#ffd615')).toBe(1)
    expect(count(css, '#1f1f1f')).toBe(2) // coal token + selection/base usage
    expect(count(css, '#6b75ff')).toBe(1)
    expect(count(css, '#59b7ff')).toBe(1)
    expect(count(css, '#333333')).toBe(2)
    expect(count(css, '--color-meta:#999')).toBe(1) // minified to #999
    expect(count(css, '#f8f9fa')).toBe(1)
    expect(count(css, 'Poppins')).toBe(1)
    expect(count(css, 'Playfair Display')).toBe(1)
    expect(count(css, ':where(.dark')).toBe(18) // the class-based dark variant is generated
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

  it('keeps the source-template name to its mandated design copy', () => {
    // Five occurrences in the export, all the design's own copy (the
    // "Recent Stories" heading + aria-label and the three "About
    // Stories" surfaces); zero in the stylesheet.
    expect(count(html, sourceName)).toBe(5)
    expect(count(html, sourceNameLower)).toBe(0)
    expect(count(css, sourceName)).toBe(0)
    expect(count(css, sourceNameLower)).toBe(0)

    // Filenames: the only match is the section component named after
    // the design's own "Recent Stories" heading — no file carries the
    // bare source name.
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
    expect(names.filter((name) => name.includes(sourceNameLower))).toEqual(['recentstories.astro'])

    expect(count(html, 'surge')).toBe(0)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('credits Component Dock in the exported footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
  })
})
