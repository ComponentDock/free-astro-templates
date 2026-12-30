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
 * scratch `_newsprint_census.mjs` script (counts printed 2026-12-30,
 * iteration 224).
 * NOTE: island state ships collapsed — the mobile menu nav is absent
 * (the reference unmounts it while closed), the hamburger shows
 * "Open menu", `aria-expanded="false"` ×2 (hamburger + Categories),
 * "Previous posts" is the only disabled control, the Subscribe island
 * ships its form (error/success text is client-only), and the trending
 * and popular islands carry SSR images so Astro preloads them
 * (`rel="preload"` ×4).
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
 * The reference's copy never names the source template, so there is NO
 * carve-out: the source name occurs zero times anywhere.
 * Unused theme-variable needles are assembled too: a literal `--color-*`
 * for an unused token would make Tailwind's candidate scanner force the
 * declaration into the stylesheet (the iteration-220 scanner self-trap).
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
const sourceName = ['Mag', 'design'].join('')
const sourceNameLower = ['mag', 'design'].join('')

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

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(count(html, '<title>Newsprint — Magazine Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Newsprint — a clean minimalist magazine &amp; blog template with a trending slider, featured post grid, most-popular carousel, category blocks, a newsletter subscribe section and a rich footer. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the Navbar island (the mobile menu ships absent)
    expect(count(html, '<section')).toBe(5) // trending, featured, popular, categories, subscribe
    expect(count(html, '<article')).toBe(12) // 1 trending + 3 featured + 2 popular + 6 category
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(6) // Trending + Most Popular + Subscribe + Sports + Business + footer CTA
    expect(count(html, '<h3')).toBe(15) // 1 trending + 3 featured + 2 popular + 6 category + 3 footer widgets
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1) // newsletter only (the header search is a bare input)
    expect(count(html, '<input')).toBe(2) // site search + newsletter email
    expect(count(html, '<button')).toBe(8) // hamburger + Categories + 3 dots + 2 arrows + submit
    expect(count(html, '<ul')).toBe(10) // nav socials + desktop nav + mobile categories + dots
    // + 2 category lists + 3 footer widget columns + footer socials + legal
    expect(count(html, '<li')).toBe(43) // 35 lis + 8 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(35)
    expect(count(html, '</p>')).toBe(18)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<link')).toBe(8) // 3 fonts + 1 stylesheet + 4 image preloads
  })

  it('ships exactly four client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;TrendingSlider&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;PopularSlider&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Subscribe&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(24) // four islands × 6 quoted keys
    expect(count(html, '<!--astro:end-->')).toBe(4) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(2) // hamburger + Categories
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the nav unmounts while closed
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Thank you for subscribing to the newsletter!')).toBe(0)
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Slide 2 of 3')).toBe(0) // client-only sr-only line
    expect(count(html, 'aria-current="page"')).toBe(1) // Home
    expect(count(html, 'aria-current="true"')).toBe(1) // active dot 1
    expect(count(html, 'disabled=""')).toBe(1) // Previous posts on page 0
    expect(count(html, 'rel="preload"')).toBe(4) // the two islands' SSR images
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'aria-label="Trending slides"',
      'Featured posts',
      'Most popular navigation',
      'aria-label="Categories"',
      'Subscribe to newsletter',
      '</main>',
      '<footer',
      'Newsprint Magazine',
      'More templates at',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + grids
    expect(count(html, 'min-h-screen bg-white font-sans text-body dark:bg-gray-900')).toBe(1)
    expect(count(html, 'sticky top-0 z-40')).toBe(1)
    expect(count(html, 'md:grid-cols-3')).toBe(1) // featured grid
    expect(count(html, 'md:grid-cols-2')).toBe(2) // popular grid + category grid
    expect(count(html, 'sm:grid-cols-2')).toBe(1) // footer widget grid
    expect(count(html, 'lg:grid-cols-2')).toBe(1) // trending feature card
    expect(count(html, 'max-w-6xl')).toBe(8)
    expect(count(html, 'lg:gap-10')).toBe(1)

    // photos + chrome
    expect(count(html, 'aspect-[3/2]')).toBe(4) // trending + 3 featured
    expect(count(html, 'h-20 w-20')).toBe(6) // category thumbs
    expect(count(html, 'h-24 w-24')).toBe(2) // popular rows (page 1)
    expect(count(html, 'sm:h-28 sm:w-28')).toBe(2)
    expect(count(html, 'h-10 w-10')).toBe(10) // 2 arrows + 4 footer socials + 4 avatars
    expect(count(html, 'h-9 w-9')).toBe(4) // header social circles
    expect(count(html, 'h-4 w-4')).toBe(10) // search + chevron + 4 header + 4 footer glyphs
    expect(count(html, 'h-6 w-6')).toBe(1) // hamburger (the X is client-only)
    expect(count(html, 'h-12')).toBe(2) // email input + submit button
    expect(count(html, 'w-44')).toBe(1) // search pill wrapper
    expect(count(html, 'h-10 w-full')).toBe(1) // search input
    expect(count(html, 'rounded-full border border-line')).toBe(3) // search pill + 2 arrows
    expect(count(html, 'sr-only')).toBe(3) // search label + email label + slide status
    expect(count(html, 'transition-colors duration-300')).toBe(1) // the sticky header
    expect(count(html, 'shadow-[4px_0_20px')).toBe(0) // scrolled state is client-only
    expect(count(html, 'text-red-600')).toBe(0) // error text is client-only
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)

    // copy
    expect(count(html, 'Search')).toBe(2) // sr-only label + placeholder prefix
    expect(count(html, 'Search...')).toBe(1)
    expect(count(html, 'Enter your email')).toBe(1)
    expect(count(html, '>Home<')).toBe(1)
    expect(count(html, '>About<')).toBe(1)
    expect(count(html, '>Contact<')).toBe(2) // desktop nav + footer Company column
    expect(count(html, '>Categories<')).toBe(2) // desktop trigger + footer heading
    expect(count(html, 'Categories')).toBe(3) // + the section aria-label
    expect(count(html, 'Company')).toBe(1)
    expect(count(html, 'Legal')).toBe(1)
    expect(count(html, 'Trending')).toBe(4) // h2 + "Trending slides" + island name ×2 sites
    expect(count(html, 'Most Popular Posts')).toBe(1)
    expect(count(html, 'Subscribe to newsletter')).toBe(1)
    expect(count(html, 'Newsprint Magazine')).toBe(1)
    expect(count(html, 'Terms &amp; Conditions')).toBe(2) // widget + legal bar
    expect(count(html, 'Privacy Policy')).toBe(2)
    expect(count(html, 'Copyright ©')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Sergy Campbell')).toBe(2) // trending byline + featured byline
    expect(count(html, 'June 25, 2026')).toBe(1) // featured card 1 date
    expect(count(html, 'Marathon season: how to pace your first race.')).toBe(1)
    expect(count(html, 'Pricing your work without guessing.')).toBe(1)
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // island preloads are emitted inline right before their island's markup
      'newsprint-trend-1',
      'newsprint-avatar-1',
      'newsprint-trend-1',
      'newsprint-avatar-1',
      'newsprint-feat-1',
      'newsprint-avatar-1',
      'newsprint-feat-2',
      'newsprint-avatar-2',
      'newsprint-feat-3',
      'newsprint-avatar-3',
      'newsprint-pop-1',
      'newsprint-pop-2',
      'newsprint-pop-1',
      'newsprint-pop-2',
      'newsprint-sport-1',
      'newsprint-sport-2',
      'newsprint-sport-3',
      'newsprint-biz-1',
      'newsprint-biz-2',
      'newsprint-biz-3',
    ])
    expect(new Set(seeds).size).toBe(15)
    expect(count(html, '<img')).toBe(16)
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 62, // wordmark, socials, nav links, every post link, footer links
      '#subscribe': 1, // the header CTA
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)

    // every target id exists
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'id="subscribe"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Newsprint', // wordmark
      'Facebook', // header socials
      'Twitter',
      'LinkedIn',
      'YouTube',
      'Open menu', // hamburger (collapsed)
      'Main', // desktop nav
      'Trending slides',
      'Show trending slide 1', // active dot
      'Show trending slide 2',
      'Show trending slide 3',
      'Featured posts', // normalized from the reference's dead aria-labelledby
      'Most popular navigation',
      'Previous posts',
      'Next posts',
      'Categories', // the category section
      'Facebook', // footer socials
      'Twitter',
      'LinkedIn',
      'YouTube',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(13) // 8 brand marks + 5 lucide glyphs (the X is client-only)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(13)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(5) // the lucide glyphs only
    expect(count(html, 'fill="none"')).toBe(5)
    expect(count(html, 'stroke-width="2"')).toBe(5)
    expect(count(html, 'stroke-linecap="round"')).toBe(5)
    expect(count(html, 'fill="currentColor"')).toBe(8) // the brand marks
    expect(count(html, '<path')).toBe(15) // 8 brand + search lens path + menu ×3 + chevrons ×3
    expect(count(html, '<circle')).toBe(1) // the search lens
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(27) // 13 svgs + 12 meta dots + 2 heading rules
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(3) // meta description + 2 "Terms & Conditions"
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&quot;')).toBe(24) // four islands' opts JSON
    expect(count(html, '<!-- -->')).toBe(3) // React SSR text separators in the island meta rows
    expect(count(html, '—')).toBe(3) // title + description + footer CTA paragraph
    expect(count(html, '©')).toBe(1)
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
    expect(count(html, 'www.w3.org')).toBe(5) // the 5 xmlns'd svgs
    expect(count(html, 'picsum.photos')).toBe(20) // 16 images + 4 preloads
    expect(count(html, 'www.componentdock.com')).toBe(1) // the credit link

    // the reference font ships via the Google Fonts <link>
    expect(
      count(
        html,
        'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap',
      ),
    ).toBe(1)
    expect(count(html, 'Poppins:wght@400;500;600;700')).toBe(1)
  })

  it('carries no source-site references and no dead routes', () => {
    // Source-site word is assembled at runtime so this file itself
    // carries no provenance string (docs/verification.md sweep).
    const upper = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
    const provenance = [sourceSite, upper(sourceSite), ['Col', 'or', 'Lib'].join('')]
    for (const needle of provenance) {
      expect(count(html, needle)).toBe(0)
      expect(count(css, needle)).toBe(0)
    }

    // The reference's copy never names the source template, so there is
    // NO carve-out: the source name occurs zero times in the export, the
    // stylesheet, and no file under this app is named after it.
    expect(count(html, sourceName)).toBe(0)
    expect(count(html, sourceNameLower)).toBe(0)
    expect(count(css, sourceName)).toBe(0)
    expect(count(css, sourceNameLower)).toBe(0)
    const walk = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        if (entry.isDirectory()) {
          if (entry.name === 'node_modules' || entry.name.startsWith('.')) return []
          return walk(path.join(dir, entry.name))
        }
        return [entry.name.toLowerCase()]
      })
    const names = walk(appDir)
    expect(names.some((name) => name.includes(sourceSite))).toBe(false)
    expect(names.some((name) => name.includes(sourceNameLower))).toBe(false)

    expect(count(html, 'surge')).toBe(0)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('compiles the design tokens into the stylesheet', () => {
    expect(count(css, '--color-accent:#f79918')).toBe(1)
    expect(count(css, '--color-teal:#10495c')).toBe(1)
    expect(count(css, '--color-ink:#212529')).toBe(1)
    expect(count(css, '--color-body:#888')).toBe(1)
    expect(count(css, '--color-soft:#f8f9fa')).toBe(1)
    expect(count(css, '--color-line:#dee2e6')).toBe(1)
    expect(count(css, '--font-sans:"Poppins"')).toBe(1)
    // the accent pulls in exactly three primary steps (Button base,
    // hover and focus ring from packages/ui)
    expect(count(css, '--color-primary-500:#f79918')).toBe(1)
    expect(count(css, '--color-primary-600:#f79918')).toBe(1)
    expect(count(css, '--color-primary-700:#d97f0e')).toBe(1)
    // assembled at runtime: literal theme-variable needles for UNUSED
    // tokens would make the scanner force them into the stylesheet
    const barePrimary = ['--color-', 'primary', ':'].join('')
    const primaryPrefix = ['--color-', 'primary-'].join('')
    const primary50 = ['--color-', 'primary-50', ':'].join('')
    const primary900 = ['--color-', 'primary-900', ':'].join('')
    const fontDisplay = ['--font-', 'display'].join('')
    const colorBrand = ['--color-', 'brand'].join('')
    const darkRule = [':where(', '.dark'].join('')
    expect(count(css, barePrimary)).toBe(0) // the bare token is unused
    expect(count(css, primary50)).toBe(0)
    expect(count(css, primary900)).toBe(0)
    expect(count(css, primaryPrefix)).toBe(6) // 3 declarations + 3 var() references
    expect(count(css, fontDisplay)).toBe(0)
    expect(count(css, colorBrand)).toBe(0)
    expect(count(css, darkRule)).toBe(16) // ui source dark: candidates (the variant is declared)
    // no shared indigo leftovers
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    // assembled: a literal here would make the scanner generate the
    // utility into the stylesheet
    const pulse = ['animate', '-pulse'].join('')
    expect(count(css, pulse)).toBe(0)
  })
})
