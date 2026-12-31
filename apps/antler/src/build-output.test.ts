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
 * scratch `_antler_census.mjs` script (counts printed 2026-12-31,
 * iteration 227).
 * NOTE: island state ships collapsed — the mobile link list is absent
 * (the reference unmounts it while closed), the burger shows "Open menu"
 * with `aria-expanded="false"`, and the Newsletter island ships its form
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
const sourceName = ['Moo', 'se'].join('')
const sourceNameLower = ['moo', 'se'].join('')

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
    expect(count(html, '<title>Antler — Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Antler — a minimalist personal blog template with a giant outlined wordmark, six alternating article rows, a newsletter band and a dark footer. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the island's desktop nav (the mobile list ships collapsed)
    expect(count(html, '<section')).toBe(3) // hero, article rows, newsletter
    expect(count(html, '<article')).toBe(6) // the six blog rows
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(1) // the giant wordmark
    expect(count(html, '<h2')).toBe(11) // hero headline + 6 titles + newsletter + 3 footer
    expect(count(html, '<h3')).toBe(7) // hero author + 6 row authors
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(2) // Menu burger + Subscribe
    expect(count(html, '<ul')).toBe(3) // desktop nav + Info + contact
    expect(count(html, '<li')).toBe(15) // 11 lis + 4 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(11)
    expect(count(html, '</p>')).toBe(10) // 2 hero + 6 meta + blurb + copyright
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font stylesheet + bundled CSS
    expect(count(html, '<noscript')).toBe(0)
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Newsletter&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(12) // two islands × 6 quoted keys
    expect(count(html, '<!--astro:end-->')).toBe(2) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(1) // the Menu burger
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the list unmounts while closed
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Thanks for subscribing! Please check your inbox.')).toBe(0)
    expect(count(html, 'aria-current="page"')).toBe(1) // Home
    expect(count(html, 'noValidate')).toBe(1) // the newsletter form
    expect(count(html, 'text-red-600')).toBe(0) // error class ships client-side only
    expect(count(html, 'rel="preload"')).toBe(0) // neither island carries an image
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'aria-label="Intro"',
      'aria-label="Articles"',
      'aria-labelledby="newsletter-heading"',
      '</main>',
      '<footer',
      'Copyright ©',
      'made with',
      'Component Dock',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + bands
    expect(count(html, 'min-h-screen bg-white font-sans text-[#212529]')).toBe(1)
    expect(count(html, '16vw')).toBe(1) // the giant wordmark
    expect(count(html, 'text-stroke-ink')).toBe(1) // the hollow mid-word span
    expect(count(html, 'md:grid-cols-2')).toBe(6) // every article row
    expect(count(html, 'md:order-last')).toBe(3) // the dark rows flip the image
    expect(count(html, 'bg-ink')).toBe(3) // dark row backgrounds
    expect(count(html, 'bg-soft')).toBe(1) // newsletter band
    expect(count(html, 'bg-footer')).toBe(1)
    expect(count(html, 'bg-black py-5')).toBe(1) // copyright bar
    expect(count(html, 'lg:bg-transparent')).toBe(1) // desktop navbar
    expect(count(html, 'border-l')).toBe(4) // hairline nav separators
    expect(count(html, 'text-white/50')).toBe(3) // dark-row muted text
    expect(count(html, 'text-white/90')).toBe(6) // footer blurb + Info links + contact
    expect(count(html, 'text-[#212529]')).toBe(6) // body wrapper + hero copy + light rows
    expect(count(html, 'rounded-l-[5px]')).toBe(1) // fused input
    expect(count(html, 'rounded-r-[5px]')).toBe(1) // fused button
    expect(count(html, 'border-ink')).toBe(1)
    expect(count(html, 'h-[50px]')).toBe(2) // input + button
    expect(count(html, 'h-[70px]')).toBe(1) // hero avatar
    expect(count(html, 'h-[60px]')).toBe(6) // row avatars
    expect(count(html, 'md:text-[45px]')).toBe(6) // row titles

    // copy
    expect(count(html, 'Avery Antler')).toBe(3) // h3 + img alt + headline
    expect(count(html, 'Mara Quinn')).toBe(6) // rows 1 + 5 (meta + h3 + alt)
    expect(count(html, 'Sept. 27, 2020')).toBe(6)
    expect(count(html, 'View all articles')).toBe(1)
    expect(count(html, 'Subscribe to our Newsletter')).toBe(1)
    expect(count(html, 'Enter email address')).toBe(1)
    expect(count(html, 'Have a Questions?')).toBe(1)
    expect(count(html, '>Home<')).toBe(1) // desktop nav (mobile list collapsed)
    expect(count(html, '>Articles<')).toBe(1)
    expect(count(html, '>Contact<')).toBe(1)
    expect(count(html, '>Team<')).toBe(2) // the Info column repeats Team
    expect(count(html, 'Copyright ©')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, 'made with')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Poppins:wght')).toBe(1) // the Google Fonts link
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'aria-label="Intro"')).toBe(1)
    expect(count(html, 'aria-label="Articles"')).toBe(1)
    expect(count(html, 'aria-labelledby="newsletter-heading"')).toBe(1)
    expect(count(html, 'newsletter-email')).toBe(2) // label + input id
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'antler-hero-avatar',
      'antler-1',
      'antler-a1',
      'antler-2',
      'antler-a2',
      'antler-3',
      'antler-a3',
      'antler-5',
      'antler-a4',
      'antler-6',
      'antler-a1',
      'antler-7',
      'antler-a2',
    ])
    expect(new Set(seeds).size).toBe(11) // 6 covers + 4 avatars + hero avatar
    expect(count(html, '<img')).toBe(13)
    expect(count(html, 'alt="')).toBe(13)
    expect(count(html, 'alt=""')).toBe(0)
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) {
      if (anchor.startsWith('/_astro/')) continue // hashed asset link, asserted via <link count
      tally[anchor] = (tally[anchor] || 0) + 1
    }
    expect(tally).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500;600;700;800;900&display=swap': 1,
      '#top': 19, // brand + 4 nav + 6 titles + view-all + 3 socials + 4 Info
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)

    // every target id exists
    expect(count(html, 'id="top"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Main', // the island's desktop nav
      'Open menu', // the burger (collapsed)
      'Intro', // hero section
      'Articles', // blog list section
      'Twitter', // footer socials
      'Facebook',
      'Instagram',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(31) // 30 static + the island's Menu glyph
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(31)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(1) // the island lucide glyph only
    expect(count(html, 'fill="none"')).toBe(35) // 28 stroke svgs + 7 explicit circle fills
    expect(count(html, 'stroke-width="2"')).toBe(28) // 27 static stroke svgs + the island glyph
    expect(count(html, 'stroke-linecap="round"')).toBe(28)
    expect(count(html, 'stroke-linejoin="round"')).toBe(28)
    expect(count(html, 'fill="currentColor"')).toBe(3) // the footer brand marks
    expect(count(html, '<path')).toBe(45) // 42 static + 3 island menu bars
    expect(count(html, '<circle')).toBe(7) // 6 row avatars' user glyph + map-pin
    expect(count(html, '<rect')).toBe(7) // 6 calendars + the mail envelope
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(31) // one per svg
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(0) // the description carries no ampersand
    expect(count(html, '&#39;')).toBe(1) // the hero headline's apostrophe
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
    expect(count(html, 'www.w3.org')).toBe(1) // the island glyph's xmlns
    expect(count(html, 'picsum.photos')).toBe(13) // 13 images, no island preloads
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
    expect(count(css, '--color-accent:#588da8')).toBe(1)
    expect(count(css, '--color-ink:#313b44')).toBe(1)
    expect(count(css, '--color-soft:#f8f9fa')).toBe(1)
    expect(count(css, '--color-footer:#141b25')).toBe(1)
    expect(count(css, '--font-sans:"Poppins"')).toBe(1)
    // the ink scale pulls in exactly three primary steps (Button base,
    // hover and focus ring from packages/ui)
    expect(count(css, '--color-primary-500:#4a5a66')).toBe(1)
    expect(count(css, '--color-primary-600:#313b44')).toBe(1)
    expect(count(css, '--color-primary-700:#262d34')).toBe(1)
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
    // the hollow-wordmark utility survives into the export
    expect(count(css, 'text-stroke-ink')).toBe(1)
    expect(count(css, '-webkit-text-stroke')).toBe(1)
    // assembled: a literal here would make the scanner generate the
    // utility into the stylesheet
    const pulse = ['animate', '-pulse'].join('')
    expect(count(css, pulse)).toBe(0)
  })
})
