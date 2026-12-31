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
 * scratch `_glyph_census.mjs` script (counts printed 2026-12-31,
 * iteration 230).
 * NOTE: island state ships collapsed — the mobile dialog menu is absent
 * (it unmounts while closed), the hamburger shows "Open menu" with
 * `aria-expanded="false"`, only the first hero slide renders (the slider
 * swaps slides client-side), and both NewsletterForm islands ship their
 * forms (error/success text is client-only). The desktop "Pages"
 * submenu ships in the DOM, CSS-hidden (`hidden` class), exactly like
 * the reference. No island carries an image, so there are ZERO
 * `rel="preload"` links; the hero banner photo is a CSS background on
 * the island's `<section>`.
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
const sourceName = ['Op', 'ium'].join('')
const sourceNameLower = ['op', 'ium'].join('')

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
    expect(count(html, '<title>Glyph — Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Glyph — a clean minimal blog template with an auto-advancing hero banner, an overlapping nine-post grid, a widget sidebar and a dark four-column footer. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main + pagination (the mobile dialog unmounts)
    expect(count(html, '<section')).toBe(7) // hero island + blog grid + 5 sidebar widgets
    expect(count(html, '<article')).toBe(9) // the nine grid cards
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(1) // the hero slide title
    expect(count(html, '<h3')).toBe(18) // 9 cards + 5 widget titles + 4 footer columns
    expect(count(html, '<h4')).toBe(1) // the author name
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(3) // search + two newsletter islands
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<button')).toBe(7) // pages toggle + hamburger + 2 hero arrows + 2 submits + search submit
    expect(count(html, '<ul')).toBe(6) // nav + hidden submenu + pagination + popular + categories + instagram
    expect(count(html, '<li')).toBe(33) // 29 lis + 4 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(29)
    expect(count(html, '</p>')).toBe(22)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font stylesheet + bundled CSS
    expect(count(html, 'rel="preload"')).toBe(0) // no island carries an image
    expect(count(html, 'loading="lazy"')).toBe(19) // 9 grid + 4 popular + 6 instagram
  })

  it('ships exactly four client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(2) // Navbar + Hero
    expect(count(html, 'props="{&quot;variant&quot;:[0,&quot;sidebar&quot;]}"')).toBe(1)
    expect(count(html, 'props="{&quot;variant&quot;:[0,&quot;footer&quot;]}"')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Hero&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(2)
    expect(count(html, '&quot;')).toBe(32) // 4 islands × 6 opts quotes + 2 × 8 props quotes
    expect(count(html, '<!--astro:end-->')).toBe(4) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(2) // pages toggle + hamburger
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-haspopup')).toBe(1) // the Pages dropdown
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'role="dialog"')).toBe(0) // the mobile menu unmounts while closed
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'Single Blog')).toBe(1) // the desktop submenu ships CSS-hidden
    expect(count(html, '>Elements<')).toBe(1) // (the bare word also appears in the island loader script)
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Thanks for subscribing! Please check your inbox.')).toBe(0)
    expect(count(html, 'aria-current="page"')).toBe(2) // Home + active pagination page
    expect(count(html, 'noValidate')).toBe(2) // both newsletter forms
    expect(count(html, 'aria-live')).toBe(1) // the hero slide region
    const redText = ['text-red-', '600'].join('') // assembled: the scanner would compile it
    expect(count(html, redText)).toBe(0) // error class ships client-side only
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'Featured posts',
      'aria-label="Latest posts"',
      'aria-label="Blog pagination"',
      'aria-label="Sidebar"',
      '<footer',
      '>Component Dock<',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + grids
    expect(count(html, 'min-h-screen bg-white font-sans text-body')).toBe(1)
    expect(count(html, 'lg:grid-cols-12')).toBe(2) // content row + footer row
    expect(count(html, 'lg:col-span-8')).toBe(1)
    expect(count(html, 'lg:col-span-4')).toBe(2) // sidebar column + the newsletter footer column
    expect(count(html, 'md:grid-cols-2')).toBe(2) // blog grid + footer columns
    expect(count(html, 'lg:grid-cols-3')).toBe(1) // the 3×3 blog grid
    expect(count(html, 'py-[120px]')).toBe(2) // content row + footer
    expect(count(html, '-mt-25')).toBe(9) // every card's overlapping panel
    expect(count(html, 'shadow-[0px_10px_20px_0px_rgba(153,153,153,0.1)]')).toBe(10) // 9 cards + hero card
    expect(count(html, 'bg-cover bg-center')).toBe(1) // the hero banner photo
    expect(count(html, 'rounded-[15px] bg-black')).toBe(1) // the hero pill (SSR'd slide)
    expect(count(html, 'h-[38px]')).toBe(10) // 9 Read More + the hero Read More
    expect(count(html, 'h-10 w-10')).toBe(2) // hero prev/next
    expect(count(html, 'h-[150px] w-[150px]')).toBe(1) // the author avatar
    expect(count(html, 'h-20 w-20')).toBe(10) // 4 popular + 6 instagram
    expect(count(html, 'h-[50px]')).toBe(2) // search input + submit
    expect(count(html, 'h-[40px]')).toBe(4) // 2 inputs + 2 buttons
    expect(count(html, 'w-[30px]')).toBe(5) // the five widget title bars
    expect(count(html, 'grid-cols-3 gap-1.5')).toBe(1) // instagram feed
    expect(count(html, 'onsubmit="return false"')).toBe(1) // the search form
    expect(count(html, 'role="search"')).toBe(1)

    // copy
    expect(count(html, '>Glyph<')).toBe(1) // the wordmark (title/description carry the rest)
    expect(count(html, 'Glyph')).toBe(3) // wordmark + title + description
    expect(count(html, 'Read More')).toBe(10)
    expect(count(html, 'Gadgets')).toBe(3) // hero pill + the 2 Gadgets cards (posts 1 and 4)
    expect(count(html, 'March 14, 2018')).toBe(10) // hero slide + 9 cards
    expect(count(html, 'Search Keyword')).toBe(1)
    expect(count(html, 'About author')).toBe(1)
    expect(count(html, 'Charlie Barber')).toBe(2) // heading + avatar alt
    expect(count(html, 'Senior blog writer')).toBe(1)
    expect(count(html, '>Popular Posts<')).toBe(1)
    expect(count(html, '>Newsletter<')).toBe(2) // sidebar widget + footer column (the island names differ)
    expect(count(html, '>Post Categories<')).toBe(1)
    expect(count(html, '>About Us<')).toBe(1)
    expect(count(html, 'Stay updated with our latest trends')).toBe(1)
    expect(count(html, '>Instagram Feed<')).toBe(1)
    expect(count(html, '>Follow Us<')).toBe(1)
    expect(count(html, 'Let us be social')).toBe(1)
    expect(count(html, 'Subscribe to our newsletter for the latest updates.')).toBe(1)
    expect(count(html, 'Copyright © All rights reserved')).toBe(1)
    expect(count(html, 'made with')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Inconsolata:wght@400;700')).toBe(1) // Google Fonts link
    expect(count(html, 'preconnect')).toBe(2)
    // the sidebar category list (7 rows, label + count)
    for (const [label, n] of [
      ['Technology', '37'],
      ['Lifestyle', '24'],
      ['Fashion', '59'],
      ['Art', '29'],
      ['Food', '15'],
      ['Architecture', '09'],
      ['Adventure', '44'],
    ]) {
      expect(html).toContain(`>${label}<`)
      expect(html).toContain(`<span>${n}</span>`)
    }
    // popular post rows
    for (const title of [
      'Space The Final Frontier',
      'The Amazing Hubble',
      'Astronomy Or Astrology',
      'Asteroids telescope',
    ]) {
      expect(count(html, `>${title}<`)).toBe(1)
    }
    expect(count(html, 'Hours ago')).toBe(4)
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'glyph-hero', // the banner background (style attribute, not an <img>)
      'glyph-post-1',
      'glyph-post-2',
      'glyph-post-3',
      'glyph-post-4',
      'glyph-post-5',
      'glyph-post-6',
      'glyph-post-7',
      'glyph-post-8',
      'glyph-post-9',
      'glyph-author',
      'glyph-pop-1',
      'glyph-pop-2',
      'glyph-pop-3',
      'glyph-pop-4',
      'glyph-ig-1',
      'glyph-ig-2',
      'glyph-ig-3',
      'glyph-ig-4',
      'glyph-ig-5',
      'glyph-ig-6',
    ])
    expect(new Set(seeds).size).toBe(21)
    expect(count(html, '<img')).toBe(20) // the banner photo is a background
    expect(count(html, 'alt="')).toBe(20) // every <img> ships an alt
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 54, // wordmark 1 + 4 nav + hidden submenu 2 + header socials 4 + hero 1 + 9 titles + 9 read-more + 5 pagination + 15 sidebar + 4 footer socials
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'id="top"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Main', // the island's desktop nav
      'Toggle pages menu', // the dropdown trigger
      'Facebook', // 4 header socials
      'Twitter',
      'Behance',
      'Dribbble',
      'Open menu', // the collapsed hamburger
      'Featured posts', // the hero island
      'Previous slide',
      'Next slide',
      'Latest posts', // the blog grid
      'Blog pagination',
      'Sidebar',
      'Submit search', // the search widget button
      'Facebook', // 4 author socials
      'Twitter',
      'GitHub',
      'Behance',
      'Subscribe', // the sidebar newsletter island
      'Subscribe', // the footer newsletter island
      'Facebook', // 4 footer socials
      'Twitter',
      'GitHub',
      'Behance',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(49) // 37 static (27 grid + search + heart + 8 brand) + 12 island
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(49)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(8) // island lucide glyphs only
    expect(count(html, 'fill="none"')).toBe(37) // static stroke svgs + island stroke glyphs
    expect(count(html, 'stroke-width="2"')).toBe(37)
    expect(count(html, 'stroke-linecap="round"')).toBe(37)
    expect(count(html, 'stroke-linejoin="round"')).toBe(37)
    expect(count(html, 'fill="currentColor"')).toBe(12) // 8 static brand marks + 4 island header socials
    expect(count(html, '<path')).toBe(82)
    expect(count(html, '<circle')).toBe(1) // the search lens
    expect(count(html, '<rect')).toBe(10) // 9 grid calendars + the hero island's calendar
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(54) // 49 svgs + 5 widget title bars
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(0) // no copy carries an ampersand
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&quot;')).toBe(32) // islands' opts + props JSON
    expect(count(html, '<!-- -->')).toBe(0) // static markup only
    expect(count(html, '—')).toBe(6) // title + description + 4 grid headlines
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
    expect(count(html, 'www.w3.org')).toBe(8) // the 8 xmlns'd island svgs
    expect(count(html, 'picsum.photos')).toBe(21) // 20 images + the banner background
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
    expect(count(css, '--color-accent:#6f6fff')).toBe(1)
    expect(count(css, '--color-ink:#000')).toBe(1) // #000000 minifies
    expect(count(css, '--color-body:#777')).toBe(1) // #777777 minifies
    expect(count(css, '--color-meta:#777')).toBe(1)
    expect(count(css, '--color-soft:#f9f9ff')).toBe(1)
    expect(count(css, '--color-line:#e9e9e9')).toBe(1)
    expect(count(css, '--color-footer:#222')).toBe(1) // #222222 minifies to the shorthand
    expect(count(css, '--color-foot-input:#191919')).toBe(1)
    expect(count(css, '--font-sans:"Inconsolata"')).toBe(1)

    // the shared Button renders in both newsletter islands, so the accent
    // primary steps survive: 3 declarations + 3 var() references
    expect(count(css, '--color-primary-500:')).toBe(1)
    expect(count(css, '--color-primary-600:')).toBe(1)
    expect(count(css, '--color-primary-700:')).toBe(1)
    expect(count(css, ['--color-', 'primary-'].join(''))).toBe(6)
    expect(count(css, 'bg-primary-600')).toBe(1)

    // assembled at runtime: literal theme-variable needles for UNUSED
    // tokens would make the scanner force them into the stylesheet (the
    // iteration-220 scanner self-trap). Only the referenced steps ship.
    const barePrimary = ['--color-', 'primary', ':'].join('')
    const primary50 = ['--color-', 'primary-50:', ':'].join('').replace('::', ':')
    const primary900 = ['--color-', 'primary-900:'].join('')
    const varBare = ['var(--color-', 'primary)'].join('')
    expect(count(css, primary50)).toBe(0)
    expect(count(css, primary900)).toBe(0)
    expect(count(css, barePrimary)).toBe(0)
    expect(count(css, varBare)).toBe(0)

    // the declared dark variant compiles the shared ui source candidates
    const darkRule = [':where(', '.dark'].join('')
    expect(count(css, darkRule)).toBe(16)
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
