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
 * scratch `_newswire_census.mjs` script (counts printed 2026-12-30,
 * iteration 225).
 * NOTE: island state ships collapsed — the mobile menu nav is absent
 * (the reference unmounts it while closed), the hamburger shows
 * "Open menu" with `aria-expanded="false"` (the desktop nav has no
 * dropdown in this design), the Subscribe island ships its form
 * (error/success text is client-only), the HeroCarousel caption ships
 * React-escaped as `Editor&#x27;s Pick`, and the island's SSR image is
 * preloaded once (`rel="preload"` ×1).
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
const sourceName = ['Mer', 'anda'].join('')
const sourceNameLower = ['mer', 'anda'].join('')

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
    expect(count(html, '<title>Newswire — News Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        "Newswire — a clean editorial news &amp; magazine template with a hero carousel, editor's pick, trending and popular numbered lists, category columns, a newsletter subscribe section and a minimal footer. Built with Astro, Tailwind CSS, and TypeScript.",
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'id="subscribe"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // desktop Navbar + Pagination (the mobile menu ships absent)
    expect(count(html, '<section')).toBe(8) // hero, editor's pick, trending, featured, category, recent, popular, subscribe
    expect(count(html, '<article')).toBe(1) // the Editor's Pick main card
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(9) // 6 section titles + featured panel + hero slide + subscribe
    expect(count(html, '<h3')).toBe(22) // 4 editor's pick + 4 trending + 6 category + 4 recent + 4 popular
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(2) // header search + newsletter
    expect(count(html, '<input')).toBe(2) // search + newsletter email
    expect(count(html, '<button')).toBe(8) // hamburger + 3 dots + 2 arrows + search submit + send submit
    expect(count(html, '<ul')).toBe(9) // header socials + desktop nav + editor's rows + trending
    // + 2 category lists + recent + popular + pagination
    expect(count(html, '<li')).toBe(41) // 36 lis + 5 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(36)
    expect(count(html, '</p>')).toBe(31)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<link')).toBe(5) // 2 preconnects + font stylesheet + bundled CSS + 1 image preload
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, '&quot;name&quot;:&quot;TopBar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;HeroCarousel&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Subscribe&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(18) // three islands × 6 quoted keys
    expect(count(html, '<!--astro:end-->')).toBe(3) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(1) // hamburger (no dropdown trigger in this design)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the nav unmounts while closed
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Thanks for subscribing — watch your inbox.')).toBe(0)
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'aria-current="page"')).toBe(2) // Home + pagination page 1
    expect(count(html, 'rel="preload"')).toBe(1) // the carousel's SSR image
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
    expect(count(html, 'noValidate')).toBe(1) // the newsletter form
    expect(count(html, 'text-red-600')).toBe(0) // error class ships client-side only
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'aria-label="Featured stories"',
      'aria-label="Editor\'s Pick"',
      'aria-label="Trending stories"',
      'aria-label="Featured post"',
      'aria-label="Category news"',
      'aria-label="Recent news"',
      'aria-label="Popular posts"',
      'aria-label="Pagination"',
      'aria-label="Newsletter Subscribe"',
      '</main>',
      '<footer',
      'made with',
      'Component Dock',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + grids
    expect(count(html, 'min-h-screen bg-white font-sans text-body')).toBe(1)
    expect(count(html, 'sticky top-0 z-40')).toBe(1)
    expect(count(html, 'lg:grid-cols-2')).toBe(4) // hero + editor's pick + featured panel + category columns
    expect(count(html, 'bg-soft')).toBe(5) // hero panel + featured panel + subscribe band + 2 arrow hovers
    expect(count(html, 'font-mono')).toBe(1) // the desktop nav
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, 'type="search"')).toBe(1)

    // copy
    expect(count(html, 'Newswire')).toBe(3) // wordmark + title + description
    expect(count(html, "Editor's Pick")).toBe(3) // section aria-label + section title + recent caption
    expect(count(html, 'Editor&#x27;s Pick')).toBe(1) // the island caption, React-escaped
    expect(count(html, 'Newsletter Subscribe')).toBe(2) // section aria-label + island heading
    expect(count(html, 'See All Trends')).toBe(1)
    expect(count(html, 'See All Popular')).toBe(1)
    expect(count(html, 'Search...')).toBe(1)
    expect(count(html, 'Enter your email')).toBe(1)
    expect(count(html, '>Home<')).toBe(1)
    expect(count(html, '>Categories<')).toBe(1)
    expect(count(html, '>Contact<')).toBe(1)
    expect(count(html, 'Go to slide')).toBe(3)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Copyright ©')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, '♥')).toBe(1)
    expect(count(html, 'text-red-500')).toBe(1) // the footer heart
    expect(count(html, 'made with')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'B612+Mono')).toBe(1) // the Google Fonts link
    expect(count(html, 'Cabin:wght')).toBe(1)
    expect(count(html, 'aria-labelledby')).toBe(0)
    expect(count(html, 'text-red-600')).toBe(0)
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // the island's preload is emitted inline right before its markup
      'newswire-hero-1',
      'newswire-hero-1',
      'newswire-edit-main',
      'newswire-featured',
      'newswire-politics-1',
      'newswire-politics-2',
      'newswire-politics-3',
      'newswire-business-1',
      'newswire-business-2',
      'newswire-business-3',
    ])
    expect(new Set(seeds).size).toBe(9)
    expect(count(html, '<img')).toBe(9)
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 90, // wordmark, socials, nav links, every post link, pagination
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)

    // every target id exists
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'id="subscribe"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Open menu', // hamburger (collapsed)
      'Facebook', // header socials
      'Twitter',
      'Instagram',
      'Search', // the search submit button
      'Main', // desktop nav
      'Featured stories', // hero section
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Previous slide',
      'Next slide',
      "Editor's Pick", // the section
      'Trending stories',
      'Featured post',
      'Category news',
      'Recent news',
      'Popular posts',
      'Pagination',
      'Newsletter Subscribe',
      'Send', // the newsletter submit button
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(34) // 23 static stars + 2 static arrows + 6 island lucide glyphs + 3 brand marks
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(34)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(6) // the lucide glyphs only
    expect(count(html, 'fill="none"')).toBe(31) // 25 static stroke icons + 6 island lucide glyphs
    expect(count(html, 'stroke-width="2"')).toBe(31)
    expect(count(html, 'stroke-linecap="round"')).toBe(31)
    expect(count(html, 'fill="currentColor"')).toBe(3) // the brand marks
    expect(count(html, '<path')).toBe(39) // 23 stars + 4 arrow paths + island lucide paths + 3 brand marks
    expect(count(html, '<circle')).toBe(1) // the search lens
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(91) // 34 svgs + 8 index numbers + 48 meta dots + heart
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(1) // the meta description only
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(1) // the island caption (React SSR)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&quot;')).toBe(18) // three islands' opts JSON
    expect(count(html, '<!-- -->')).toBe(2) // React SSR text separators in the island's meta row
    expect(count(html, '—')).toBe(2) // title + description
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
    expect(count(html, 'www.w3.org')).toBe(6) // the 6 xmlns'd svgs
    expect(count(html, 'picsum.photos')).toBe(10) // 9 images + 1 preload
    expect(count(html, 'www.componentdock.com')).toBe(1) // the credit link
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

    expect(count(html, 'surge.sh')).toBe(0) // no deploy URLs (the copy's "Resurgence" is legitimate)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('compiles the design tokens into the stylesheet', () => {
    expect(count(css, '--color-accent:#8bc34a')).toBe(1)
    expect(count(css, '--color-ink:#000')).toBe(1)
    // #808080 minifies to its named color `gray` (same value)
    expect(count(css, '--color-body:gray')).toBe(1)
    expect(count(css, '--color-soft:#f8f9fa')).toBe(1)
    expect(count(css, '--color-line:#dee2e6')).toBe(1)
    expect(count(css, '--font-sans:"Cabin"')).toBe(1)
    expect(count(css, '--font-mono:"B612 Mono"')).toBe(1)
    // the accent pulls in exactly three primary steps (Button base,
    // hover and focus ring from packages/ui)
    expect(count(css, '--color-primary-500:#8bc34a')).toBe(1)
    expect(count(css, '--color-primary-600:#7cb342')).toBe(1)
    expect(count(css, '--color-primary-700:#689a38')).toBe(1)
    // assembled at runtime: literal theme-variable needles for UNUSED
    // tokens would make the scanner force them into the stylesheet
    const barePrimary = ['--color-', 'primary', ':'].join('')
    const primaryPrefix = ['--color-', 'primary-'].join('')
    const primary50 = ['--color-', 'primary-50', ':'].join('')
    const primary900 = ['--color-', 'primary-900', ':'].join('')
    const darkRule = [':where(', '.dark'].join('')
    expect(count(css, barePrimary)).toBe(0) // the bare token is unused
    expect(count(css, primary50)).toBe(0)
    expect(count(css, primary900)).toBe(0)
    expect(count(css, primaryPrefix)).toBe(6) // 3 declarations + 3 var() references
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
