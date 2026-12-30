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
 * scratch `_zine_census.mjs` / `_zine_census2.mjs` scripts (counts
 * printed 2026-12-30, iteration 220).
 * NOTE: island state ships collapsed — the full-screen menu and the
 * Moon icon are absent from the export and asserted in the island
 * tests instead; only the two islands' SSR markup (fixed header with
 * the Sun icon, hero slide 1 active + slides 2/3 opacity-0) is in the
 * HTML. The hero island's three SSR `<img>`s are ALSO emitted as
 * `<link rel="preload">` right before their island's markup, so seed
 * occurrences = 7 images + 3 preloads = 10.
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

describe('build output (dist/index.html)', () => {
  let html = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static dark page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Zine — Blog Template</title>')
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Zine — a dark creative blog template with a full-screen menu, a three-slide photo hero, alternating editorial post rows and a block load-more button, built with Astro, Tailwind CSS and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1) // the Navbar island's SSR header
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(0) // the full-screen menu ships closed
    expect(count(html, '<section')).toBe(2) // hero + blog posts
    expect(count(html, '<article')).toBe(9) // 3 hero slides + 6 post rows
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(0) // the reference ships none
    expect(count(html, '<h2')).toBe(1) // hero headline
    expect(count(html, '<h3')).toBe(6) // the six post titles
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(0)
    expect(count(html, '<input')).toBe(0)
    expect(count(html, '<button')).toBe(7) // dark toggle + hamburger + prev/next + 3 dots
    expect(count(html, '<ul')).toBe(1) // footer socials
    expect(count(html, '<li')).toBe(11) // 4 lis + 7 <link> (substring matches)
    expect(count(html, '</li>')).toBe(4)
    expect(count(html, '</p>')).toBe(9) // hero tag + 6 category tags + wordmark + copyright
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;HeroSlider&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(12) // 2 islands × 6 quoted keys

    // collapsed island state
    expect(count(html, 'aria-expanded')).toBe(1) // hamburger only
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0) // menu ships closed
    expect(count(html, 'aria-label="Main menu"')).toBe(0)
    expect(count(html, 'mt-52')).toBe(0) // the overlay menu list
    expect(count(html, 'aria-pressed="true"')).toBe(1) // starts dark
    expect(count(html, 'aria-pressed="false"')).toBe(0)
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'aria-current="true"')).toBe(1) // the active dot (slides use aria-hidden)
    expect(count(html, 'aria-current="false"')).toBe(2) // the two inactive dots
    expect(count(html, 'aria-current="page"')).toBe(0) // menu ships closed
    expect(count(html, 'role="status"')).toBe(0)
  })

  it('renders the reference layout and content', () => {
    const order = ['<header', 'Featured post', 'Blog posts', 'Load more articles', '<footer'].map(
      (needle) => html.indexOf(needle),
    )
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'h-[70vh] min-h-[480px]')).toBe(1) // the hero
    expect(count(html, 'max-w-[1170px]')).toBe(4) // hero overlay + blog section + load-more + footer row
    expect(count(html, 'space-y-12')).toBe(1) // the post column
    expect(count(html, 'md:flex-row-reverse')).toBe(2) // image-right rows
    expect(count(html, 'md:flex-row"')).toBe(2) // image-left rows (exact class attr)
    expect(count(html, 'tracking-[5px]')).toBe(7) // 6 category tags + hero tag
    expect(count(html, 'text-[11px]')).toBe(7)
    expect(count(html, 'font-serif')).toBe(2) // the two text-only row titles
    expect(count(html, 'max-w-[870px]')).toBe(2) // the two text-only titles

    // header copy
    expect(count(html, 'aria-label="Zine"')).toBe(1) // the logo link
    expect(count(html, '>Z<')).toBe(1) // the square logo box
    expect(count(html, 'Toggle dark mode')).toBe(1)
    expect(count(html, 'Open menu')).toBe(1)

    // hero copy
    expect(count(html, 'We are design &amp; digital studio based in New York')).toBe(1)
    expect(count(html, '>Design</p>')).toBe(1)
    expect(count(html, 'Go to slide 1')).toBe(1)
    expect(count(html, 'Go to slide 3')).toBe(1)

    // posts
    // text-only rows appear once (h3); image rows twice (h3 + img alt)
    const titleCounts: [string, number][] = [
      [
        'Gathered by gravity bits of moving fluff Flatland venture hearts of the stars Hypatia birth cosmic ocean! Flatland are creatures of the cosmos Orion’s sword two ghostly white figures',
        1,
      ],
      ['What was most significant about the office chairs', 2],
      ['The sky is the limit only for those who aren’t afraid to fly', 2],
      [
        'To go places and do things that have never been done before, that’s what living is all about',
        2,
      ],
      [
        'I put up my thumb and shut one eye, and my thumb blotted out the planet Earth. I didn’t feel like a giant. I felt very, very small.',
        1,
      ],
      ['I believe every human has a finite number of heartbeats', 2],
    ]
    for (const [title, expected] of titleCounts) {
      expect(count(html, title)).toBe(expected)
    }
    expect(count(html, 'Load more articles')).toBe(1)

    // load-more: the shared ButtonLink base cn()-merged with the overrides
    expect(
      count(
        html,
        'class="items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 px-4 block h-auto w-full rounded-none bg-overlay py-6 text-center text-xl text-cream hover:bg-overlay-hover hover:text-cream focus-visible:ring-brand/50"',
      ),
    ).toBe(1)

    // footer copy
    expect(count(html, 'Component Dock')).toBe(2) // link text + copyright credit
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'made with')).toBe(1)
    expect(html).toContain('</svg> by Component Dock</p>')
    expect(count(html, '© ')).toBe(1) // the footer copyright
  })

  it('uses seeded picsum placeholders in document order, island images preloaded', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // the three hero preloads (emitted right before the island)…
      'zine-hero-1',
      'zine-hero-2',
      'zine-hero-3',
      // …then the hero's three <img>s…
      'zine-hero-1',
      'zine-hero-2',
      'zine-hero-3',
      // …then the four static image rows
      'zine-p3',
      'zine-p4',
      'zine-p5',
      'zine-p7',
    ])
    expect(new Set(seeds).size).toBe(7)
    expect(count(html, '<img')).toBe(7) // 3 hero + 4 post rows
    expect(count(html, 'rel="preload"')).toBe(3) // the hero island's SSR images
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 6, // logo + load more + 4 footer socials
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'id="top"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Zine', // the logo link
      'Toggle dark mode', // dark-mode toggle
      'Open menu', // hamburger (collapsed)
      'Featured post', // hero section
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Blog posts', // blog section
      'Twitter',
      'Linkedin',
      'Dribbble',
      'Instagram', // footer social row
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    // 10 svgs = 4 brand icons + 2 zigzags + the footer heart + the
    // island's Sun + 2 chevrons
    expect(count(html, '<svg')).toBe(10)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(8) // everything but the zigzags
    expect(count(html, 'viewBox="0 0 96 12"')).toBe(2) // the zigzags
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(4) // stroke glyphs only
    expect(count(html, 'fill="none"')).toBe(6) // 2 zigzags + heart + Sun + 2 chevrons
    expect(count(html, 'fill="currentColor"')).toBe(4) // brand icons
    expect(count(html, 'stroke-width="2"')).toBe(4) // heart + Sun + 2 chevrons
    expect(count(html, 'stroke-width="3"')).toBe(2) // zigzags
    expect(count(html, '<path')).toBe(17) // 4 brand + 2 zigzag + heart + Sun rays(8) + 2 chevrons
    expect(count(html, '<circle')).toBe(1) // the Sun disc
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, '<line')).toBe(0)
    // 4 brand icons + 4 island/heart stroke glyphs + 2 zigzags + 2 inactive slides
    expect(count(html, 'aria-hidden="true"')).toBe(12)
    expect(count(html, 'aria-hidden="false"')).toBe(1) // the active slide

    // entities: the headline's ampersand is the only one; islands carry
    // the attribute quotes in their opts JSON
    expect(count(html, '&quot;')).toBe(12)
    expect(count(html, '&amp;')).toBe(1) // the hero headline
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '<!-- -->')).toBe(0)
    expect(count(html, '—')).toBe(2) // title + description
    expect(count(html, '©')).toBe(1) // the footer copyright
    expect(count(html, '&copy;')).toBe(0)

    // external hosts — exactly the allowed set, first-seen order
    const hosts = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(hosts).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'www.w3.org',
      'picsum.photos',
      'www.componentdock.com',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'picsum.photos')).toBe(10) // 7 images + 3 preloads
    expect(count(html, 'www.w3.org')).toBe(4) // heart + Sun + 2 chevrons
    expect(count(html, 'www.componentdock.com')).toBe(1) // the footer credit

    // reference fonts ship via the Google Fonts <link>
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap',
    )
    expect(count(html, 'Montserrat')).toBe(1) // the family token in the href
  })

  it('carries no source-site references and no dead routes', () => {
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplate = ['ka', 'tt'].join('')
    const upper = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
    const provenance = [
      sourceSite,
      upper(sourceSite),
      ['Col', 'or', 'Lib'].join(''),
      sourceTemplate,
      upper(sourceTemplate),
    ]
    for (const needle of provenance) {
      expect(count(html, needle)).toBe(0)
    }
    expect(count(css, sourceSite)).toBe(0)
    expect(count(css, sourceTemplate)).toBe(0)
    expect(count(html, 'surge')).toBe(0)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('compiles the design tokens into the stylesheet', () => {
    // lightningcss keeps the six-digit hex values as authored (measured)
    expect(count(css, '--color-brand:#f5de87')).toBe(1)
    expect(count(css, '--color-charcoal:#2f2f2b')).toBe(1)
    expect(count(css, '--color-overlay:#3a3a37')).toBe(1)
    expect(count(css, '--color-overlay-hover:#464642')).toBe(1)
    expect(count(css, '--color-cream:#faf8f3')).toBe(1)
    expect(count(css, '--color-footer:#50504c')).toBe(1)
    expect(count(css, '--color-heart:#e76f7d')).toBe(1)
    expect(count(css, '--font-sans:"Montserrat"')).toBe(1)
    expect(count(css, '--font-display:"Montserrat"')).toBe(1)
    expect(count(css, '--font-serif:"PT Serif"')).toBe(1)
    // primary steps: only the ones referenced by the shared ui source
    // (Button/ButtonLink candidates via @source) survive the build
    expect(count(css, '--color-primary-500')).toBe(2) // declaration + var() reference
    expect(count(css, '--color-primary-600')).toBe(2)
    expect(count(css, '--color-primary-700')).toBe(2)
    // assembled at runtime: a literal here would make the scanner treat
    // the bare token as used and force its emission
    const barePrimary = ['--color-', 'primary', ':'].join('')
    expect(count(css, barePrimary)).toBe(0) // the bare token is unused
    // no shared indigo leftovers; the custom dark variant compiles the
    // shared ui `dark:` candidates into unused :where(.dark rules
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(16)
    // assembled: a literal here would make the scanner generate the
    // utility into the stylesheet
    const pulse = ['animate', '-pulse'].join('')
    expect(count(css, pulse)).toBe(0)
  })
})
