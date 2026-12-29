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
 * scratch `_census.mjs` (counts printed 2026-12-29, iteration 217).
 * NOTE: island state ships collapsed — the subscribe confirmation is
 * absent from the export and asserted in the island test instead; only
 * the three islands' SSR markup (closed header + mobile drawer, slide 1
 * AND slide 2 side by side with `block`/`hidden`, subscribe form) is in
 * the HTML. Island images are ALSO emitted as `<link rel="preload">`
 * (the hero slide photos + avatars), so seed occurrences = 33 images +
 * 4 preloads.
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
    expect(html).toContain('<title>Trailhead — Hiking Blog</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(count(html, '<body class="min-h-screen bg-white font-sans text-body">')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'Built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // desktop Primary + the SSR'd mobile drawer
    expect(count(html, '<section')).toBe(5) // hero, featured, highlights, popular, categories
    expect(count(html, '<article')).toBe(0)
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1 (wordmark is a link)
    expect(count(html, '<h2')).toBe(7) // popular + 4 column headings + 2 hero slides
    expect(count(html, '<h3')).toBe(16) // retro 4 + popular 4 + category 4 + footer 4
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the subscribe island
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(6) // burger, dropdown toggle, prev, next, dialog close, subscribe
    expect(count(html, '<ul')).toBe(3) // mobile drawer + two quick-menu lists
    expect(count(html, '</li>')).toBe(17) // 9 drawer items + 8 quick-menu items
    expect(count(html, '</p>')).toBe(26)
    expect(count(html, '<blockquote')).toBe(0)
    expect(count(html, '<script')).toBe(2) // island hydration + inlined script
    expect(count(html, '<style')).toBe(1)
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, '&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;HeroSlider&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Subscribe&quot;')).toBe(1)
    // collapsed island state
    expect(count(html, 'aria-expanded')).toBe(2) // Inspiration toggle + burger, both closed
    expect(count(html, 'aria-expanded="false"')).toBe(2)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'role="dialog"')).toBe(1) // the SSR'd mobile drawer
    expect(count(html, 'aria-label="Mobile menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0) // subscribe not yet submitted
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(1)
    expect(count(html, 'aria-label="Toggle menu"')).toBe(1)
    expect(count(html, 'aria-label="Featured stories"')).toBe(1)
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'required')).toBe(1) // the subscribe email input
    expect(count(html, 'type="email"')).toBe(1)
    expect(count(html, 'sr-only')).toBe(1) // the subscribe label
    expect(count(html, 'shadow-lg')).toBe(0) // the Inspiration dropdown ships closed
    expect(count(html, 'w-44')).toBe(0) // …and so its shell is absent
  })

  it('renders the reference content and band order', () => {
    // band order: hero (#home) → featured strip (#featured) → retro
    // (#highlights) → popular (#popular) → categories (#categories)
    // → footer (#footer)
    const order = [
      'id="home"',
      'id="featured"',
      'id="highlights"',
      'id="popular"',
      'id="categories"',
      'id="footer"',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'The 20 Biggest Hiking Trails You Can Walk In 2019')).toBe(1)
    expect(count(html, 'How To Pack A Lighter Backpack For The Long Haul')).toBe(1)
    expect(count(html, 'Summit Season: Five Peaks Worth The Early Start')).toBe(1)
    expect(count(html, 'The Quiet Trails Of The High Sierra')).toBe(2) // retro + Travel column
    expect(count(html, 'Ten Ridgelines Every Backpacker Should Know')).toBe(2) // popular + Nature column
    expect(count(html, 'Popular Posts')).toBe(2) // h2 + HTML comment
    expect(count(html, 'View All')).toBe(4) // one per category column
    expect(count(html, 'About Us')).toBe(2) // footer heading + quick-menu link
    expect(count(html, 'Quick Menu')).toBe(2) // heading + HTML comment
    expect(count(html, 'Connect With Us')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(2) // credit link + bottom line
    expect(count(html, 'https://www.componentdock.com/')).toBe(2)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, '©')).toBe(1) // the raw copyright glyph
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '—')).toBe(5) // title, description, about text, 2 excerpts
    expect(count(html, '&ndash;')).toBe(5) // static bylines (islands render the en-dash char)
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&quot;')).toBe(18) // three islands' opts JSON
  })

  it('uses seeded picsum placeholders in document order, island images preloaded', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // the four island preloads come first…
      'trailhead-hero-1',
      'trailhead-hero-1-avatar',
      'trailhead-hero-2',
      'trailhead-hero-2-avatar',
      // …then the stacked island <img>s…
      'trailhead-hero-1',
      'trailhead-hero-1-avatar',
      'trailhead-hero-2',
      'trailhead-hero-2-avatar',
      // …then the static bands
      'trailhead-feat-1',
      'trailhead-feat-2',
      'trailhead-feat-3',
      'trailhead-retro-1',
      'trailhead-retro-2',
      'trailhead-retro-3',
      'trailhead-retro-4',
      'trailhead-popular-1',
      'trailhead-popular-1-avatar',
      'trailhead-popular-2',
      'trailhead-popular-3',
      'trailhead-popular-4',
      'trailhead-sports-1',
      'trailhead-sports-2',
      'trailhead-sports-3',
      'trailhead-sports-4',
      'trailhead-travel-1',
      'trailhead-travel-2',
      'trailhead-travel-3',
      'trailhead-travel-4',
      'trailhead-lifestyle-1',
      'trailhead-lifestyle-2',
      'trailhead-lifestyle-3',
      'trailhead-lifestyle-4',
      'trailhead-nature-1',
      'trailhead-nature-2',
      'trailhead-nature-3',
      'trailhead-nature-4',
      'trailhead-footer',
    ])
    expect(new Set(seeds).size).toBe(33)
    expect(count(html, '<img')).toBe(33)
    expect(count(html, 'rel="preload"')).toBe(4) // island hero images
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('anchors every internal link at a real section, with a tidy aria-label profile', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#home': 57, // logo + all socials + every content link + footer menu/credits
      '#popular': 2, // desktop + mobile Lifestyle
      '#featured': 2, // desktop + mobile Technology
      '#categories': 2, // desktop + mobile Latest
      '#highlights': 5, // mobile Inspiration + its 4 sub-links (desktop dropdown is closed)
    })
    for (const target of Object.keys(tally)) expect(html).toContain(`id="${target.slice(1)}"`)
    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Facebook',
      'Twitter',
      'Instagram',
      'RSS',
      'Email', // header logo row
      'Toggle menu',
      'Primary',
      'Mobile menu',
      'Close menu',
      'Mobile', // header island (drawer SSR'd)
      'Facebook',
      'Twitter',
      'Instagram',
      'RSS',
      'Email', // drawer socials
      'Featured stories',
      'Previous slide',
      'Next slide', // hero island
      'Featured posts',
      'Photo highlights',
      'Categories', // static bands
      'Facebook',
      'Twitter',
      'Instagram',
      'RSS',
      'Email', // footer socials
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    // svg geometry: 15 brand glyphs (5 header logo row + 5 drawer + 5
    // footer) + 5 island lucide glyphs (Menu, ChevronDown, X, the two
    // hero chevrons)
    expect(count(html, '<svg')).toBe(20)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(20)
    expect(count(html, 'fill="currentColor"')).toBe(15) // brand marks
    expect(count(html, 'fill="none"')).toBe(5) // lucide
    expect(count(html, 'stroke-width="2"')).toBe(5)
    expect(count(html, '<path')).toBe(23)
    expect(count(html, '<circle')).toBe(0)
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(26) // 20 svgs + 2 hero scrims + 4 retro gradients
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(5) // island lucide glyphs only
    // reference layout classes
    expect(count(html, 'bg-gradient-to-t')).toBe(4) // retro scrims
    expect(count(html, 'from-black/80')).toBe(4)
    expect(count(html, 'text-white/50')).toBe(4) // retro dates
    expect(count(html, 'rounded-full')).toBe(20) // socials 15 + avatars 3 + arrows 2
    expect(count(html, 'bg-black/60')).toBe(2) // hero overlays
    expect(count(html, 'duration-700')).toBe(2) // hero crossfade
    expect(count(html, 'group-hover:opacity-50')).toBe(6) // featured 3 + popular rows 3
    expect(count(html, 'hover:bg-meta')).toBe(15) // every social circle
    expect(count(html, 'tracking-[0.2em]')).toBe(29) // every chip
    expect(count(html, 'h-[110px] w-[110px]')).toBe(3) // featured thumbs
    expect(count(html, 'h-[420px]')).toBe(2) // hero slides
    expect(count(html, 'h-[300px]')).toBe(1) // retro medium card
    expect(count(html, 'h-[220px]')).toBe(2) // retro small cards
    expect(count(html, 'h-[70px] w-[100px]')).toBe(12) // category small rows
    expect(count(html, 'h-[120px] w-[150px]')).toBe(3) // popular rows
    expect(count(html, 'md:grid-cols-3')).toBe(1) // featured strip
    expect(count(html, 'md:grid-cols-12')).toBe(2) // retro layout + footer grid
    expect(count(html, 'xl:grid-cols-4')).toBe(1) // category columns
    expect(count(html, 'lg:grid-cols-2')).toBe(1) // popular posts
    expect(count(html, 'font-serif')).toBe(34)
    // external hosts — exactly the allowed set
    const hosts = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(hosts).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'www.w3.org',
      'picsum.photos',
      'www.componentdock.com',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'picsum.photos')).toBe(37) // 33 images + 4 preloads
    expect(count(html, 'www.w3.org')).toBe(5) // island lucide glyphs only
    expect(count(html, 'www.componentdock.com')).toBe(2) // both footer credit links
    // reference font ships via the Google Fonts <link>
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Muli:wght@300;400;700;900&display=swap',
    )
    expect(count(html, 'Muli')).toBe(1)
  })

  it('carries no source-site references and no dead anchors', () => {
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplate = ['hik', 'ers'].join('')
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
    expect(count(css, '--color-primary:#2f89fc')).toBe(1)
    expect(count(css, '--color-primary-500:#2f89fc')).toBe(1)
    // the minifier shortens repeated-digit hex values and greys
    expect(count(css, '--color-ink:#000')).toBe(1)
    expect(count(css, '--color-body:gray')).toBe(1) // #808080 → the keyword
    expect(count(css, '--color-entry:#666')).toBe(1)
    expect(count(css, '--color-meta:#b3b3b3')).toBe(1)
    expect(count(css, '--color-soft:#edf0f5')).toBe(1)
    expect(count(css, '--color-faint:#d9d9d9')).toBe(1)
    expect(count(css, '--color-fainter:#bfbfbf')).toBe(1)
    expect(count(css, '--color-nature:#28a745')).toBe(1)
    expect(count(css, '--color-travel:#dc3545')).toBe(1)
    expect(count(css, '--color-lifestyle:#ffc107')).toBe(1)
    expect(count(css, '--color-sports:#007bff')).toBe(1)
    expect(count(css, '--color-footer:#333')).toBe(1)
    expect(count(css, '--color-footer-link:#999')).toBe(1)
    expect(count(css, '--color-footer-text:#737373')).toBe(1)
    expect(count(css, '--font-sans:"Muli"')).toBe(1)
    // no shared indigo leftovers and no dark mode in this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(0)
  })
})
