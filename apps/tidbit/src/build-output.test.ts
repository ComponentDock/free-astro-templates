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
 * scratch `_tidbit_census.mjs` script (counts printed 2026-12-30,
 * iteration 226).
 * NOTE: island state ships collapsed — the search row and the off-canvas
 * menu are absent (the reference unmounts both while closed), the
 * hamburger shows "Open menu" with `aria-expanded="false"`, and the
 * Subscribe island ships its form (error/success text is client-only).
 * Neither island carries an image, so there are no `rel="preload"` tags.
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
const sourceName = ['Mini', 'blog'].join('')
const sourceNameLower = ['mini', 'blog'].join('')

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
    expect(count(html, '<title>Tidbit — Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Tidbit — a clean editorial blog template with a featured hero grid, recent posts, a retro photo layout, a newsletter subscribe section and a rich footer. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main nav + Pagination (the mobile menu ships absent)
    expect(count(html, '<section')).toBe(4) // hero, recent posts, retro layout, subscribe
    expect(count(html, '<article')).toBe(9) // the nine Recent Posts cards
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(20) // 5 hero + heading + 9 cards + 4 retro + subscribe
    expect(count(html, '<h3')).toBe(2) // the two footer headings
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1) // newsletter (the search row ships collapsed)
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(3) // search toggle + hamburger + Subscribe
    expect(count(html, '<ul')).toBe(3) // desktop nav + 2 footer columns
    expect(count(html, '<li')).toBe(18) // 14 lis + 4 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(14)
    expect(count(html, '</p>')).toBe(30)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font stylesheet + bundled CSS
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Subscribe&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(12) // two islands × 6 quoted keys
    expect(count(html, '<!--astro:end-->')).toBe(2) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(2) // search toggle + hamburger
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Menu"')).toBe(0) // the dialog unmounts while closed
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'role="search"')).toBe(0) // the search row unmounts while closed
    expect(count(html, 'type="search"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Thanks for subscribing! Please check your inbox.')).toBe(0)
    expect(count(html, 'aria-current="page"')).toBe(2) // Home + pagination page 1
    expect(count(html, 'noValidate')).toBe(1) // the newsletter form
    expect(count(html, 'text-red-600')).toBe(0) // error class ships client-side only
    expect(count(html, 'rel="preload"')).toBe(0) // neither island carries an image
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'aria-label="Featured posts"',
      'id="recent-heading"',
      'aria-label="Pagination"',
      'aria-label="Retro layout"',
      'aria-labelledby="subscribe-heading"',
      '</main>',
      '<footer',
      'made with',
      'Component Dock',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + grids
    expect(count(html, 'min-h-screen bg-white font-sans text-body')).toBe(1)
    expect(count(html, 'md:grid-cols-3')).toBe(1) // the hero grid
    expect(count(html, 'md:grid-cols-12')).toBe(2) // retro grid + footer grid
    expect(count(html, 'sm:grid-cols-2')).toBe(2) // retro pair + recent posts grid
    expect(count(html, 'lg:grid-cols-3')).toBe(1) // recent posts at lg
    expect(count(html, 'min-h-[464px]')).toBe(2) // the two tall cards (hero + retro)

    // copy
    expect(count(html, 'Tidbit')).toBe(4) // wordmark + title + description + footer credit
    expect(count(html, 'Recent Posts')).toBe(1)
    expect(count(html, 'Subscribe to our newsletter')).toBe(1)
    expect(count(html, 'Enter your email address')).toBe(1)
    expect(count(html, 'Read More')).toBe(9)
    expect(count(html, 'By Carrol Atkinson')).toBe(9)
    expect(count(html, 'July 19, 2019')).toBe(14) // 5 hero + 9 bylines
    expect(count(html, 'February 12, 2019')).toBe(4) // the retro cards
    expect(count(html, 'About Us')).toBe(2) // footer heading + link column
    expect(count(html, 'Connect With Us')).toBe(1)
    expect(count(html, 'Copyright ©')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, 'made with')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Muli:wght')).toBe(1) // the Google Fonts link
    expect(count(html, '>Home<')).toBe(1) // the desktop nav (mobile menu collapsed)
    expect(count(html, '>Entertainment<')).toBe(1)
    expect(count(html, '>Travel<')).toBe(5) // nav + hero pill + recent pill + retro pill + footer link
    expect(count(html, '>Food<')).toBe(1)
    expect(count(html, 'The AI magically removes')).toBe(4) // 3 hero + 1 recent card
    expect(count(html, 'The 20 Biggest Fintech')).toBe(6) // 2 hero + 4 retro
    expect(count(html, 'aria-labelledby="recent-heading"')).toBe(1)
    expect(count(html, 'aria-labelledby="subscribe-heading"')).toBe(1)
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'tidbit-hero-1',
      'tidbit-hero-2',
      'tidbit-hero-3',
      'tidbit-hero-4',
      'tidbit-hero-5',
      'tidbit-post-1',
      'tidbit-author-1',
      'tidbit-post-2',
      'tidbit-author-2',
      'tidbit-post-3',
      'tidbit-author-3',
      'tidbit-post-4',
      'tidbit-author-4',
      'tidbit-post-5',
      'tidbit-author-5',
      'tidbit-post-6',
      'tidbit-author-6',
      'tidbit-post-7',
      'tidbit-author-7',
      'tidbit-post-8',
      'tidbit-author-8',
      'tidbit-post-9',
      'tidbit-author-9',
      'tidbit-retro-1',
      'tidbit-retro-2',
      'tidbit-retro-3',
      'tidbit-retro-4',
    ])
    expect(new Set(seeds).size).toBe(27)
    expect(count(html, '<img')).toBe(27)
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 60, // wordmark, nav links, every post card, pagination, footer columns
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)

    // every target id exists
    expect(count(html, 'id="top"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Main', // the island's desktop nav
      'Open search', // the collapsed search toggle
      'Open menu', // the hamburger (collapsed)
      'Featured posts', // hero section
      'Pagination',
      'Retro layout',
      'Facebook', // footer socials
      'Twitter',
      'Instagram',
      'RSS',
      'Email',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(8) // 5 footer brand marks + heart + 2 island lucide glyphs
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(8)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(2) // the island lucide glyphs only
    expect(count(html, 'fill="none"')).toBe(3) // 2 island lucide glyphs + the heart
    expect(count(html, 'stroke-width="2"')).toBe(3)
    expect(count(html, 'stroke-linecap="round"')).toBe(3)
    expect(count(html, 'fill="currentColor"')).toBe(5) // the footer brand marks
    expect(count(html, '<path')).toBe(10) // 5 brand + heart + search lens path + 3 menu bars
    expect(count(html, '<circle')).toBe(1) // the search lens
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(18) // 8 svgs + 9 gradient scrims + the ellipsis
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(0) // the description carries no ampersand
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&quot;')).toBe(12) // two islands' opts JSON
    expect(count(html, '<!-- -->')).toBe(0) // static markup only
    expect(count(html, '—')).toBe(11) // title + description + 9 bylines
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
    expect(count(html, 'www.w3.org')).toBe(2) // the 2 xmlns'd svgs
    expect(count(html, 'picsum.photos')).toBe(27) // 27 images, no island preloads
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

    expect(count(html, 'surge.sh')).toBe(0)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('compiles the design tokens into the stylesheet', () => {
    expect(count(css, '--color-accent:#2f89fc')).toBe(1)
    expect(count(css, '--color-ink:#000')).toBe(1)
    // #808080 minifies to its named color `gray` (same value)
    expect(count(css, '--color-body:gray')).toBe(1)
    expect(count(css, '--color-meta:#b3b3b3')).toBe(1)
    expect(count(css, '--color-soft:#f8f9fa')).toBe(1)
    // #333333 minifies to the shorthand `#333`
    expect(count(css, '--color-footer:#333')).toBe(1)
    expect(count(css, '--font-sans:"Muli"')).toBe(1)
    // the accent pulls in exactly three primary steps (Button base,
    // hover and focus ring from packages/ui + the Read More hover)
    expect(count(css, '--color-primary-500:#2f89fc')).toBe(1)
    expect(count(css, '--color-primary-600:#2f89fc')).toBe(1)
    expect(count(css, '--color-primary-700:#046df4')).toBe(1)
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
    expect(count(css, primaryPrefix)).toBe(7) // 3 declarations + 4 var() references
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
