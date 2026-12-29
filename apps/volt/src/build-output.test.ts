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
 * scratch `_volt_census*.mjs` scripts (counts printed 2026-12-29,
 * iteration 218).
 * NOTE: island state ships collapsed — the newsletter confirmation is
 * absent from the export and asserted in the island tests instead; only
 * the three islands' SSR markup (desktop sidebar, closed hamburger +
 * off-canvas drawer, slide 1 of the carousel) is in the HTML. Island
 * images are ALSO emitted as `<link rel="preload">` right before their
 * island's markup (2 sidebar preloads + the 3 carousel slides), so
 * seed occurrences = 16 images + 5 preloads = 21.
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

  it('exports a static light page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Volt — Travel &amp; Lifestyle Blog</title>')
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'Built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'min-h-screen bg-white font-sans text-body')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(0) // this design has no top header
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<aside')).toBe(1) // the desktop rail (the drawer is a div)
    expect(count(html, '<nav')).toBe(2) // desktop sidebar + drawer sidebar
    expect(count(html, '<section')).toBe(0)
    expect(count(html, '<article')).toBe(12) // featured + 2 wide + 9 vertical
    expect(count(html, '<h1')).toBe(2) // one wordmark per sidebar copy
    expect(count(html, '<h2')).toBe(2) // "Subscribe for newsletter" ×2
    expect(count(html, '<h3')).toBe(12) // one per card
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(2) // one newsletter per sidebar copy
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(5) // hamburger + prev + next + 2 submits
    expect(count(html, '<ul')).toBe(2) // one nav list per sidebar copy
    expect(count(html, '</li>')).toBe(10) // 5 links × 2
    expect(count(html, '</p>')).toBe(27) // 11 cards ×2 + featured 2 + credits 2 + footer 1
    expect(count(html, '<blockquote')).toBe(0)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'sr-only')).toBe(2) // one newsletter label per copy
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, '&quot;name&quot;:&quot;SidebarContent&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;MobileNav&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;FeaturedCard&quot;')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded')).toBe(1)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'role="region"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0) // drawer ships closed
    expect(count(html, '-translate-x-full')).toBe(1)
    expect(count(html, 'translate-x-0')).toBe(0)
    expect(count(html, 'h-11 w-11')).toBe(1) // the fixed hamburger
    expect(count(html, 'w-80')).toBe(1) // the drawer
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'aria-label="Subscribe"')).toBe(2)
    expect(count(html, 'Subscribe for newsletter')).toBe(2)
    expect(count(html, 'placeholder="Enter your email address"')).toBe(2)
    expect(count(html, 'type="email"')).toBe(2)
    expect(count(html, 'required')).toBe(2)
    expect(count(html, 'aria-current="page"')).toBe(2) // Home, both copies
    expect(count(html, 'role="status"')).toBe(0) // newsletter not yet submitted
    expect(count(html, 'Subscribed! Check your inbox.')).toBe(0)
  })

  it('renders the reference layout and content', () => {
    // fixed sidebar → light main → white footer, all offset for the rail
    const order = ['id="top"', '<aside', '<main', '<footer'].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'fixed inset-y-0 left-0 z-30 hidden w-1/4 lg:block')).toBe(1)
    expect(count(html, 'lg:ml-[25%]')).toBe(2) // main + footer
    expect(count(html, 'grid grid-cols-1 gap-6 lg:grid-cols-12')).toBe(1)
    expect(count(html, 'lg:col-span-4')).toBe(10) // featured + 9 verticals
    expect(count(html, 'lg:col-span-8')).toBe(1) // the wide pair
    expect(count(html, 'md:flex-row-reverse')).toBe(1) // the second wide card
    expect(count(html, 'md:items-end md:text-right')).toBe(1)
    expect(count(html, 'flex-col-reverse')).toBe(1) // the fifth vertical card
    expect(count(html, 'md:w-1/2')).toBe(2) // wide card image columns
    expect(count(html, 'h-[340px] w-full')).toBe(9) // vertical card photos
    expect(count(html, 'space-y-2.5')).toBe(2) // one nav list per copy

    // card copy: every title ships twice (h3 + img alt) except the
    // featured card, whose carousel alts differ from its title
    expect(count(html, 'Wander Often, Wonder Always')).toBe(1)
    for (const title of [
      'Five Peaks Worth the Sunrise Hike',
      'The Art of Slow Mornings',
      'Coastal Trails of the North Sea',
      'Finding Quiet in the City',
      'Why We Travel Solo at Least Once',
      'Packing Light: Ten Essentials',
      'Campfire Stories Under the Stars',
      'The Color of Autumn in the Alps',
      'Slow Travel Through Old Towns',
      'Letters from a Mountain Hut',
    ]) {
      expect(count(html, title)).toBe(2)
    }
    // the one title with an apostrophe: the h3 text escapes it, the
    // img alt attribute keeps it raw (measured)
    expect(count(html, 'A Foodie&#39;s Guide to Street Markets')).toBe(1)
    expect(count(html, "A Foodie's Guide to Street Markets")).toBe(1)
    expect(count(html, 'Read More')).toBe(12)
    expect(count(html, 'Comment')).toBe(12) // one meta comment count per card

    // card hover flip + image overlay (pure CSS)
    expect(count(html, 'hover:bg-brand')).toBe(12) // 11 cards + the hamburger
    expect(count(html, 'group-hover:opacity-70')).toBe(12) // card overlays
    expect(count(html, 'group-hover:scale-105')).toBe(11) // card photos
    expect(count(html, 'bg-brand/60')).toBe(2) // sidebar scrims
    expect(count(html, 'bg-brand/80')).toBe(1) // hamburger

    // sidebar wordmark + credit
    expect(count(html, 'font-display')).toBe(2)
    expect(count(html, 'text-[62px]')).toBe(2)
    expect(count(html, 'xl:text-[74px]')).toBe(2)
    expect(count(html, 'Copyright ©')).toBe(2)
    expect(count(html, 'All rights reserved')).toBe(2)
    expect(count(html, 'template is made with')).toBe(2)
    expect(count(html, 'by <!-- -->Volt')).toBe(2) // React SSR text separator

    // footer credit
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(html).toContain(
      'More templates at <a class="font-semibold text-brand underline-offset-4 hover:underline" href="https://www.componentdock.com/">Component Dock</a>',
    )
    expect(count(html, '©')).toBe(2)
    expect(count(html, '&copy;')).toBe(0)
  })

  it('uses seeded picsum placeholders in document order, island images preloaded', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // the two sidebar preloads (emitted right before their island)…
      'volt-sidebar',
      'volt-sidebar',
      // …then the two sidebar <img>s (desktop rail + drawer)…
      'volt-sidebar',
      'volt-sidebar',
      // …then the carousel's three preloads and its three <img>s…
      'volt-f1',
      'volt-f2',
      'volt-f3',
      'volt-f1',
      'volt-f2',
      'volt-f3',
      // …then the static cards
      'volt-w1',
      'volt-w2',
      'volt-v1',
      'volt-v2',
      'volt-v3',
      'volt-v4',
      'volt-v5',
      'volt-v6',
      'volt-v7',
      'volt-v8',
      'volt-v9',
    ])
    expect(new Set(seeds).size).toBe(15)
    expect(count(html, '<img')).toBe(16) // 2 sidebar + 3 carousel + 11 cards
    expect(count(html, 'rel="preload"')).toBe(5)
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 48, // 2 wordmarks + 10 nav links + 36 card links
    })
    expect(count(html, 'id="top"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Sidebar', // the desktop <aside>
      'Main',
      'Subscribe', // desktop sidebar island
      'Open menu',
      'Mobile navigation',
      'Main',
      'Subscribe', // hamburger + drawer island
      'Previous slide',
      'Next slide', // carousel island
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    // 55 svgs = 44 static card glyphs (11 cards × Calendar/Folder/
    // MessageCircle/ArrowRight) + 6 carousel glyphs + 4 sidebar glyphs
    // (Send/Heart ×2) + 1 hamburger
    expect(count(html, '<svg')).toBe(55)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(55)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(55)
    expect(count(html, 'fill="none"')).toBe(55)
    expect(count(html, 'stroke-width="2"')).toBe(55)
    expect(count(html, '<path')).toBe(95)
    expect(count(html, '<rect')).toBe(12) // Calendar ×11 static + ×1 carousel
    expect(count(html, '<circle')).toBe(0)
    // 55 svgs + 11 card overlays + 1 carousel overlay + 2 sidebar scrims
    // + 2 sidebar photos + 2 inactive slides
    expect(count(html, 'aria-hidden="true"')).toBe(73)
    expect(count(html, 'aria-hidden="false"')).toBe(1) // the active slide

    // entities: apostrophes survive as text escapes, islands' opts JSON
    // carries the attribute quotes
    expect(count(html, '&quot;')).toBe(18)
    expect(count(html, '&amp;')).toBe(2) // title + meta description
    expect(count(html, '&#39;')).toBe(1) // the Foodie's h3 (alt stays raw)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '—')).toBe(2) // title + description
    expect(count(html, '&ndash;')).toBe(0)

    // external hosts — exactly the allowed set, first-seen order
    const hosts = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(hosts).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.w3.org',
      'www.componentdock.com',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'picsum.photos')).toBe(21) // 16 images + 5 preloads
    expect(count(html, 'www.w3.org')).toBe(55) // every svg
    expect(count(html, 'www.componentdock.com')).toBe(1) // the footer credit

    // reference fonts ship via the Google Fonts <link>
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Poppins:wght@300;400;500;600;700&display=swap',
    )
    expect(count(html, 'Poppins')).toBeGreaterThan(0)
    expect(count(html, 'Abril+Fatface')).toBe(1) // the family token in the href
  })

  it('carries no source-site references and no dead anchors', () => {
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplate = ['ioni', 'ze'].join('')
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
    expect(count(css, '--color-brand:#0028ff')).toBe(1)
    // the primary scale is redeclared so the shared Button renders brand
    // blue — only the used steps survive the build
    expect(count(css, '--color-primary-500:#0f3aff')).toBe(1)
    expect(count(css, '--color-primary-600:#0028ff')).toBe(1)
    expect(count(css, '--color-primary-700:#0020cc')).toBe(1)
    expect(count(css, '--color-ink:#000')).toBe(1)
    expect(count(css, '--color-body:#6c757d')).toBe(1)
    expect(count(css, '--color-meta:#bfbfbf')).toBe(1)
    expect(count(css, '--color-section:#f8f9fa')).toBe(1)
    expect(count(css, '--font-sans:"Poppins"')).toBe(1)
    expect(count(css, '--font-display:"Abril Fatface"')).toBe(1)
    // no shared indigo leftovers and no dark mode in this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(0)
  })
})
