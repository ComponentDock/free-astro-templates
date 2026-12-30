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
 * scratch `_saffron_census.mjs` script (counts printed 2026-12-30,
 * iteration 219).
 * NOTE: island state ships collapsed — the newsletter confirmation and
 * the mobile panel / dropdown are absent from the export and asserted
 * in the island tests instead; only the four islands' SSR markup (full
 * header, hero slide 1+2 side by side, closed sidebar search, un-
 * submitted newsletter form) is in the HTML. The hero island's two
 * SSR'd `<img>`s are ALSO emitted as `<link rel="preload">` right
 * before their island's markup, so seed occurrences = 32 images + 2
 * preloads = 34.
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
    expect(html).toContain('<title>Saffron — Lifestyle Blog Template</title>')
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Saffron — a warm lifestyle blog template with a three-row header, a two-slide photo hero, a mixed-layout article list and a widget-rich sidebar, built with Astro, Tailwind CSS and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1) // the Navbar island's SSR header
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<aside')).toBe(1) // the sidebar column
    expect(count(html, '<nav')).toBe(1) // desktop nav only — the mobile panel ships closed
    expect(count(html, '<section')).toBe(11) // hero + blog + 8 sidebar + strip
    expect(count(html, '<article')).toBe(7) // 7 post cards
    expect(count(html, '<h1')).toBe(1) // the sr-only page heading
    expect(count(html, '<h2')).toBe(10) // hero×2 + author + newsletter + 5 widget titles + strip
    expect(count(html, '<h3')).toBe(11) // 7 post titles + 4 latest posts
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(3) // header search + sidebar search + newsletter
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<button')).toBe(9) // header search + hamburger + Home + prev/next + 2 dots + sidebar search + subscribe
    expect(count(html, '<ul')).toBe(14)
    expect(count(html, '<li')).toBe(81) // 61 lis + 6 <link> + 14 <line> (substring matches)
    expect(count(html, '</li>')).toBe(61)
    expect(count(html, '</p>')).toBe(23)
    expect(count(html, '<blockquote')).toBe(0)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'sr-only')).toBe(6) // skip link (×2: sr-only + not-sr-only) + h1 + 3 labels
    expect(count(html, 'Skip to main content')).toBe(1)
    expect(count(html, 'Saffron — travel and lifestyle stories')).toBe(1)
  })

  it('ships exactly four client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Hero&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;SearchForm&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(24) // 4 islands × 6 quoted keys

    // collapsed island state
    expect(count(html, 'aria-expanded')).toBe(2) // hamburger + Home trigger
    expect(count(html, 'aria-expanded="false"')).toBe(2)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0) // panel ships closed
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Home submenu"')).toBe(0) // dropdown ships closed
    expect(count(html, 'min-w-[200px]')).toBe(0) // the dropdown panel
    expect(count(html, 'block border-b border-rule py-3')).toBe(0) // mobile links
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'role="search"')).toBe(2) // header + sidebar search
    expect(count(html, 'aria-label="Search articles"')).toBe(2) // label text + button
    expect(count(html, 'Search articles')).toBe(3) // + the section aria-label
    expect(count(html, 'placeholder="Search"')).toBe(2) // header + sidebar inputs
    expect(count(html, 'placeholder="Your email here"')).toBe(1)
    expect(count(html, 'type="email"')).toBe(1)
    expect(count(html, 'required')).toBe(1)
    expect(count(html, 'aria-current="true"')).toBe(1) // slide-1 indicator
    expect(count(html, 'role="status"')).toBe(0) // newsletter not yet submitted
    expect(count(html, 'Thanks for subscribing')).toBe(0)
  })

  it('renders the reference layout and content', () => {
    const order = ['<header', 'id="main"', '<section', '<footer'].map((needle) =>
      html.indexOf(needle),
    )
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'h-[calc(100vh-265px)] min-h-[550px]')).toBe(1) // the hero
    expect(count(html, 'lg:w-2/3')).toBe(1) // blog column
    expect(count(html, 'lg:w-1/3')).toBe(1) // sidebar column
    expect(count(html, 'md:grid-cols-2')).toBe(1) // the 4-post grid
    expect(count(html, 'grid-cols-4 sm:grid-cols-7')).toBe(1) // the strip
    expect(count(html, 'grid-cols-3 gap-x-[5px]')).toBe(1) // the 3×2 sidebar grid
    expect(count(html, 'hover:bg-[#eeeeee]')).toBe(5) // nav links + Home trigger

    // header copy
    expect(count(html, 'Hello nice people, welcome to my blog')).toBe(1)
    expect(count(html, 'hello@saffron.blog')).toBe(2) // text + mailto href
    expect(count(html, 'mailto:hello@saffron.blog')).toBe(1)
    expect(count(html, 'Personal Blog')).toBe(1) // uppercased by CSS, ships as authored
    expect(count(html, 'Saffron © ')).toBe(1) // footer copyright prefix

    // hero copy (both slides ship in the SSR markup)
    expect(count(html, 'Travel, Love, Live')).toBe(1)
    expect(count(html, 'Wander Far, Remember More')).toBe(1)
    expect(count(html, '29 October, 2026')).toBe(1)
    expect(count(html, '2 November, 2026')).toBe(1)

    // posts
    for (const title of [
      'This is post about travel, adventure and fun',
      'This is post for the ones that love to travel',
      'How to paint the wall and street',
      'One more night in the local clubs',
      'A new festival in your town',
      'How to make your home modern',
      'How to throw the best engagement party',
    ]) {
      expect(count(html, title)).toBe(1)
    }
    expect(count(html, 'READ MORE')).toBe(8) // 7 posts + the author card
    expect(count(html, 'LOAD OLDER POSTS')).toBe(1)
    expect(count(html, 'Share')).toBe(7) // one meta share label per post

    // sidebar copy
    expect(count(html, 'Cristine Smith')).toBe(1)
    expect(count(html, 'Subscribe to our newsletter')).toBe(1)
    expect(count(html, 'SUBSCRIBE')).toBe(1)
    expect(count(html, 'DISCOVER')).toBe(1)
    expect(count(html, 'Follow me © instagram')).toBe(2) // section aria-label + h2
    expect(count(html, 'All rights reserved.')).toBe(1)
    expect(count(html, 'Made with')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)

    // footer credit joins across the element boundary
    expect(html).toContain('Made with ')
    expect(html).toContain(' by <a href="https://www.componentdock.com/"')
  })

  it('uses seeded picsum placeholders in document order, island images preloaded', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // the two hero preloads (emitted right before the island)…
      'saffron-slide-1',
      'saffron-slide-2',
      // …then the hero's two <img>s…
      'saffron-slide-1',
      'saffron-slide-2',
      // …then the static blog + sidebar + strip images
      'saffron-post-1',
      'saffron-post-2',
      'saffron-post-3',
      'saffron-post-4',
      'saffron-post-5',
      'saffron-post-6',
      'saffron-post-7',
      'saffron-author',
      'saffron-cat-1',
      'saffron-cat-2',
      'saffron-cat-3',
      'saffron-cat-4',
      'saffron-latest-1',
      'saffron-latest-2',
      'saffron-latest-3',
      'saffron-latest-4',
      'saffron-ad',
      'saffron-side-1',
      'saffron-side-2',
      'saffron-side-3',
      'saffron-side-4',
      'saffron-side-5',
      'saffron-side-6',
      'saffron-strip-1',
      'saffron-strip-2',
      'saffron-strip-3',
      'saffron-strip-4',
      'saffron-strip-5',
      'saffron-strip-6',
      'saffron-strip-7',
    ])
    expect(new Set(seeds).size).toBe(32)
    expect(count(html, '<img')).toBe(32) // 2 hero + 1 author + 7 posts + 4 cats + 4 latest + ad + 6 side + 7 strip
    expect(count(html, 'rel="preload"')).toBe(2) // the hero island's two SSR images
    expect(count(html, 'loading="lazy"')).toBe(29) // every static img but the author portrait
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#main': 1, // the skip link
      '#': 15, // the three 5-icon social rows (reference ships href="#")
      '#top': 1, // the wordmark (Home is a dropdown button, not a link)
      '#blog': 72,
      '#about': 1,
      '#categories': 5, // nav link + 4 category cards
      '#footer': 1,
    })
    expect(count(html, 'href="/"')).toBe(0)
    // every named target exists
    for (const id of ['top', 'main', 'blog', 'about', 'categories', 'footer']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Search', // header search button
      'Facebook',
      'Twitter',
      'Instagram',
      'Vimeo',
      'Pinterest', // header social row
      'Open menu', // hamburger (collapsed)
      'Main navigation',
      'Featured stories', // hero island
      'Slide 1 of 2',
      'Slide 2 of 2',
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Latest stories', // blog section
      'Sidebar',
      'About the author',
      'Facebook',
      'Twitter',
      'Instagram',
      'Vimeo',
      'Pinterest', // sidebar about card
      'Search articles',
      'Search articles', // sidebar label + button
      'Newsletter',
      'Categories',
      'Latest Posts',
      'Advertisement',
      'Instagram',
      'Instagram photo 1',
      'Instagram photo 2',
      'Instagram photo 3',
      'Instagram photo 4',
      'Instagram photo 5',
      'Instagram photo 6',
      'Tags',
      'Follow me © instagram',
      'Instagram photo 1',
      'Instagram photo 2',
      'Instagram photo 3',
      'Instagram photo 4',
      'Instagram photo 5',
      'Instagram photo 6',
      'Instagram photo 7',
      'Facebook',
      'Twitter',
      'Instagram',
      'Vimeo',
      'Pinterest', // footer social row
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    // 43 svgs = 28 lucide/icon stroke glyphs (21 post-meta + footer
    // heart + 6 island lucide icons) + 15 brand icons (3 social rows)
    expect(count(html, '<svg')).toBe(43)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(43)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(28) // stroke glyphs only
    expect(count(html, 'fill="none"')).toBe(28)
    expect(count(html, 'stroke-width="2"')).toBe(28)
    expect(count(html, 'fill-current')).toBe(15) // brand icons
    expect(count(html, '<path')).toBe(38) // 23 lucide/icon + 15 brand
    expect(count(html, '<circle')).toBe(23) // share-2 ×7 + 2 lucide search
    expect(count(html, '<line')).toBe(14) // share-2 lines ×7
    expect(count(html, '<rect')).toBe(0)
    // 28 stroke glyphs + 15 brand icons + 2 hero scrims + 1 hidden slide
    expect(count(html, 'aria-hidden="true"')).toBe(46)
    expect(count(html, 'aria-hidden="false"')).toBe(1) // the active slide

    // entities: no & / apostrophes in this copy; islands carry the
    // attribute quotes in their opts JSON
    expect(count(html, '&quot;')).toBe(24)
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '<!-- -->')).toBe(0) // no adjacent island text nodes
    expect(count(html, '—')).toBe(6) // title + description + h1 + 3 excerpts
    expect(count(html, '©')).toBe(3) // strip ×2 + footer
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
    expect(count(html, 'picsum.photos')).toBe(34) // 32 images + 2 preloads
    expect(count(html, 'www.w3.org')).toBe(28) // every stroke svg
    expect(count(html, 'www.componentdock.com')).toBe(1) // the footer credit

    // reference fonts ship via the Google Fonts <link>
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&family=Maven+Pro:wght@400;500&family=Roboto:wght@300;400;500&display=swap',
    )
    expect(count(html, 'Roboto')).toBeGreaterThan(0)
    expect(count(html, 'Dancing+Script')).toBe(1) // the family token in the href
  })

  it('carries no source-site references and no dead routes', () => {
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplate = ['ju', 'li'].join('')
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
    // lightningcss shorthand-normalises the hex values (measured)
    expect(count(css, '--color-brand:#ffad4d')).toBe(1)
    expect(count(css, '--color-midnight:#29333c')).toBe(1)
    expect(count(css, '--color-ink:#444')).toBe(1)
    expect(count(css, '--color-body:#555')).toBe(1)
    expect(count(css, '--color-date:#999')).toBe(1)
    expect(count(css, '--color-muted:#888')).toBe(1)
    expect(count(css, '--color-rule:#ddd')).toBe(1)
    expect(count(css, '--font-sans:"Roboto"')).toBe(1)
    expect(count(css, '--font-body:"Maven Pro"')).toBe(1)
    expect(count(css, '--font-script:"Dancing Script"')).toBe(1)
    // the primary scale is redeclared so shared Button/ButtonLink render
    // brand orange — only the used steps survive the build
    expect(count(css, '--color-primary-500:#ff7b11')).toBe(1)
    expect(count(css, '--color-primary-600:#ffad4d')).toBe(1)
    // no shared indigo leftovers and no dark mode in this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(0)
  })
})
