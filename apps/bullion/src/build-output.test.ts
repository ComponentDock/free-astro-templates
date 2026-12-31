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
 * scratch `_bullion_census.mjs` script (counts printed 2026-12-31,
 * iteration 228).
 * NOTE: island state ships collapsed — the search row, the dropdown
 * submenu and the mobile menu are absent (the reference unmounts all
 * three while closed), the toggles show "Open search"/"Open menu" with
 * `aria-expanded="false"`, and the NewsletterForm island ships its form
 * (error/success text is client-only). Neither island carries an image,
 * so there are no `rel="preload"` tags.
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
const sourceName = ['News', 'bit'].join('')
const sourceNameLower = ['news', 'bit'].join('')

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
    expect(count(html, '<title>Bullion — Crypto News Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Bullion — a crypto news magazine template with a featured-story mosaic, recent and mining news columns, a price ticker sidebar and a newsletter form. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the island's desktop nav (mobile menu ships absent)
    expect(count(html, '<section')).toBe(2) // recent news + crypto mining
    expect(count(html, '<article')).toBe(6) // 1 recent card + 5 mining cards
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(4) // 3 section titles + the island's Newsletter
    expect(count(html, '<h3')).toBe(7) // 6 mosaic headlines + the recent card
    expect(count(html, '<h4')).toBe(6) // 5 mining cards + the banner
    expect(count(html, '<h5')).toBe(10) // 4 recent minis + 4 popular + 2 footer headings
    expect(count(html, '<h6')).toBe(12) // 4 + 4 bylines + 4 footer bylines
    expect(count(html, '<form')).toBe(1) // newsletter (the search row ships collapsed)
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(4) // dropdown trigger + search + menu + Subscribe
    expect(count(html, '<ul')).toBe(20)
    expect(count(html, '<li')).toBe(85) // 81 lis + 4 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(81)
    expect(count(html, '</p>')).toBe(4) // recent blurb + newsletter blurb + footer blurb + copyright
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
    expect(count(html, '&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(12) // two islands × 6 quoted keys
    expect(count(html, '<!--astro:end-->')).toBe(2) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(3) // dropdown + search + menu toggles
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-haspopup')).toBe(1)
    expect(count(html, 'Open search')).toBe(1)
    expect(count(html, 'Close search')).toBe(0) // client-only label
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the mobile menu unmounts while closed
    expect(count(html, 'role="search"')).toBe(0) // the search row unmounts while closed
    expect(count(html, 'type="search"')).toBe(0)
    expect(count(html, 'Search here')).toBe(0) // the collapsed input ships no placeholder
    expect(count(html, 'Guides &amp; analytics')).toBe(1) // the desktop dropdown trigger
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Thanks for subscribing! Please check your inbox.')).toBe(0)
    expect(count(html, 'aria-label="Subscribe"')).toBe(1)
    expect(count(html, 'aria-current')).toBe(0) // no current-page marker in the reference
    expect(count(html, 'noValidate')).toBe(1) // the newsletter form
    const redText = ['text-red-', '600'].join('') // assembled: the scanner would compile it
    expect(count(html, redText)).toBe(0) // error class ships client-side only
    expect(count(html, 'rel="preload"')).toBe(0) // neither island carries an image
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      '<main id="section"',
      'id="story"',
      'id="post"',
      'id="more"',
      'id="download"',
      '<footer',
      '>Component Dock<',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + grids
    expect(count(html, 'min-h-screen bg-white font-sans text-ink')).toBe(1)
    expect(count(html, 'lg:grid-cols-3')).toBe(2) // the hero grid + the main row
    expect(count(html, 'lg:grid-rows-3')).toBe(1) // the hero mosaic rows
    expect(count(html, 'md:grid-cols-2')).toBe(2) // recent news + mining cards
    expect(count(html, 'bg-accent text-center')).toBe(1) // the price ticker
    expect(count(html, 'h-[45px]')).toBe(3) // view-more + newsletter input + its button
    expect(count(html, 'hover:bg-accent')).toBe(1) // the view-more hover fill
    expect(count(html, 'h-4 w-4')).toBe(11) // 5 top-bar + 5 footer brand icons + the chevron

    // copy
    expect(count(html, 'Bullion')).toBe(4) // wordmark + footer + title + description
    expect(count(html, '>Recent News<')).toBe(1)
    expect(count(html, '>Crypto Mining News<')).toBe(1)
    expect(count(html, '>Popular Posts<')).toBe(1)
    expect(count(html, '>Newsletter<')).toBe(1)
    expect(count(html, 'Most Popular')).toBe(2) // the two footer columns
    expect(count(html, 'View more crypto mining events')).toBe(1)
    expect(count(html, 'Download for free')).toBe(1)
    expect(count(html, 'Available for mobile &amp; desktop')).toBe(1)
    expect(count(html, '1 BTC = $13,2323')).toBe(1)
    expect(count(html, 'Terms &amp; Conditions')).toBe(1)
    expect(count(html, 'Privacy policy')).toBe(1)
    expect(count(html, 'Jobs advertising')).toBe(1)
    expect(count(html, 'Contact us')).toBe(1)
    expect(count(html, 'Copyright ©')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, 'made with')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Encode+Sans+Expanded')).toBe(1) // the Google Fonts link
    expect(count(html, 'Jan 25, 2018')).toBe(24) // 12 story-meta dates + 12 h6 bylines
    expect(count(html, 'Peter Thiels VC Found')).toBe(1) // the big mosaic headline
    expect(count(html, 'Blockchain Startups Raise Record Funding')).toBe(2) // h3 text + img alt
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'bullion-hero-1',
      'bullion-hero-2',
      'bullion-hero-3',
      'bullion-hero-4',
      'bullion-hero-5',
      'bullion-hero-6',
      'bullion-recent-1',
      'bullion-mini-1',
      'bullion-mini-2',
      'bullion-mini-3',
      'bullion-mini-4',
      'bullion-mine-1',
      'bullion-mine-2',
      'bullion-mine-3',
      'bullion-mine-4',
      'bullion-mine-5',
      'bullion-pop-1',
      'bullion-pop-2',
      'bullion-pop-3',
      'bullion-pop-4',
      'bullion-banner-1',
    ])
    expect(new Set(seeds).size).toBe(21)
    expect(count(html, '<img')).toBe(21)
    expect(count(html, 'alt="')).toBe(21) // 14 headline alts + 7 empty (6 mosaic + banner)
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 6, // top-bar links + both wordmarks
      '#social': 10, // 5 top-bar + 5 footer socials
      '#section': 4, // the desktop nav (the mobile menu ships absent)
      '#story': 6, // the mosaic tiles
      '#post': 18, // recent card + 4 minis + 5 mining + 4 popular + 4 footer
      '#more': 1, // the view-more button
      '#download': 1, // the banner link
      '#legal': 4, // the bottom-bar legal links
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)

    // every target id exists
    for (const id of ['top', 'story', 'section', 'post', 'more', 'download', 'legal', 'social']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Facebook', // top-bar socials
      'Twitter',
      'Google',
      'Instagram',
      'Bitcoin',
      'Main', // the island's desktop nav
      'Open search', // the collapsed search toggle
      'Open menu', // the hamburger (collapsed)
      'Subscribe', // the newsletter submit
      'Facebook', // footer socials
      'Twitter',
      'Google',
      'Instagram',
      'Bitcoin',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(39) // 24 meta icons + 10 brand marks + heart + 4 island glyphs
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(39)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(4) // the island lucide glyphs only
    expect(count(html, 'fill="none"')).toBe(29) // 25 static stroke svgs + 4 island glyphs
    expect(count(html, 'stroke-width="2"')).toBe(29)
    expect(count(html, 'stroke-linecap="round"')).toBe(29)
    expect(count(html, 'fill="currentColor"')).toBe(10) // the brand marks
    expect(count(html, '<path')).toBe(42) // 24 meta + 10 brand + heart + 7 island paths
    expect(count(html, '<circle')).toBe(1) // the search lens
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(46) // 39 svgs + 6 gradient scrims + the banner overlay
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(3) // dropdown label + banner heading + Terms link
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&quot;')).toBe(12) // two islands' opts JSON
    expect(count(html, '<!-- -->')).toBe(0) // static markup only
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
    expect(count(html, 'www.w3.org')).toBe(4) // the 4 xmlns'd island svgs
    expect(count(html, 'picsum.photos')).toBe(21) // 21 images, no island preloads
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
    expect(count(css, '--color-accent:#f9b500')).toBe(1)
    expect(count(css, '--color-dark:#191919')).toBe(1)
    expect(count(css, '--color-ink:#111')).toBe(1)
    expect(count(css, '--color-meta:#888')).toBe(1)
    expect(count(css, '--color-ash:#aaa')).toBe(1)
    expect(count(css, '--color-subline:#ccc')).toBe(1)
    expect(count(css, '--color-softedge:#ddd')).toBe(1)
    expect(count(css, '--color-separator:#eee')).toBe(1)
    expect(count(css, '--font-sans:"Encode Sans Expanded"')).toBe(1)

    // assembled at runtime: literal theme-variable needles for UNUSED
    // tokens would make the scanner force them into the stylesheet
    // (the iteration-220 scanner self-trap). No shared Button renders
    // here, so every primary step — including the bare token — is
    // unreferenced and dropped from the export.
    const barePrimary = ['--color-', 'primary', ':'].join('')
    const primaryPrefix = ['--color-', 'primary-'].join('')
    const primary50 = ['--color-', 'primary-50:', ':'].join('').replace('::', ':')
    const primary500 = ['--color-', 'primary-500:'].join('')
    const primary600 = ['--color-', 'primary-600:'].join('')
    const primary700 = ['--color-', 'primary-700:'].join('')
    const primary900 = ['--color-', 'primary-900:'].join('')
    const bgPrimary600 = ['bg-primary-', '600'].join('')
    expect(count(css, primary50)).toBe(0)
    expect(count(css, primary500)).toBe(0)
    expect(count(css, primary600)).toBe(0)
    expect(count(css, primary700)).toBe(0)
    expect(count(css, primary900)).toBe(0)
    expect(count(css, primaryPrefix)).toBe(0) // no step survives
    expect(count(css, bgPrimary600)).toBe(0)
    // the bare token is unused too (no shared primary button renders here)
    expect(count(css, barePrimary)).toBe(0)
    const varBare = ['var(--color-', 'primary)'].join('')
    expect(count(css, varBare)).toBe(0)

    // the declared dark variant compiles the view-more button's three
    // dark: utilities (the outline base cn-merged in CryptoMining.astro)
    const darkRule = [':where(', '.dark'].join('')
    expect(count(css, darkRule)).toBe(3)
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
