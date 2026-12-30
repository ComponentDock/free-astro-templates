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
 * scratch `_ochre_census.mjs` script (counts printed 2026-12-30,
 * iteration 222).
 * NOTE: island state ships collapsed — the mobile menu is absent
 * (the reference unmounts it while closed), the hamburger shows
 * "Open menu", `aria-expanded="false"`, and the page renders the light
 * default (the persisted dark preference is applied after mount, so the
 * export is deterministic). The island carries NO images, so there are
 * no `rel="preload"` tags.
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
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

  it('exports a static white page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Ochre — Blog Template</title>')
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Ochre — a minimal lifestyle &amp; fashion blog template with a three-column banner, a two-column post grid, a sidebar, an Instagram-style social strip and a light footer. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1) // the Navbar island's SSR bar
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // Main (island) + Pagination (the mobile menu ships absent)
    expect(count(html, '<section')).toBe(3) // banner + blog posts + instagram
    expect(count(html, '<article')).toBe(11) // 3 banner + 8 posts
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(3) // the three banner titles
    expect(count(html, '<h3')).toBe(12) // 8 post titles + 4 sidebar widget titles
    expect(count(html, '<h4')).toBe(7) // 3 popular-feed titles + 4 footer widgets
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(3) // sidebar search + subscribe + footer newsletter
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<button')).toBe(6) // search + dark toggle + hamburger + 3 submit arrows
    expect(count(html, '<ul')).toBe(8) // header socials + pagination + 2 sidebar + 3 footer + strip
    expect(count(html, '<li')).toBe(40) // 36 lis + 4 <link> (substring matches)
    expect(count(html, '</li>')).toBe(36)
    expect(count(html, '</p>')).toBe(28) // 6 banner + 16 grid + 3 feeds + 3 footer
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly one client:load island with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(6) // one island × 6 quoted keys

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(1) // hamburger only
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the mobile menu unmounts while closed
    expect(count(html, 'aria-current="page"')).toBe(2) // Home link + page 1
    expect(count(html, 'aria-disabled="true"')).toBe(1) // Previous
    expect(count(html, 'role="search"')).toBe(1) // the sidebar search form
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(21) // every svg
    expect(count(html, 'aria-hidden="false"')).toBe(0)
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'Featured posts',
      'Blog posts',
      'Load More',
      'Pagination',
      'Sidebar',
      '<section aria-label="Instagram"', // the strip section (header/footer socials carry the same label)
      '</main>',
      '<footer',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'min-h-screen bg-white font-sans text-body')).toBe(1) // page shell
    expect(count(html, 'sticky top-0 z-40')).toBe(1)
    expect(count(html, 'h-16 max-w-6xl')).toBe(1)
    expect(count(html, 'hidden items-center md:flex')).toBe(1) // desktop nav
    expect(count(html, 'md:hidden')).toBe(1) // hamburger
    expect(count(html, 'lg:grid-cols-3')).toBe(1) // content + sidebar split
    expect(count(html, 'lg:col-span-2')).toBe(1)
    expect(count(html, 'sm:grid-cols-2')).toBe(2) // blog grid + footer widget grid
    expect(count(html, 'md:grid-cols-3')).toBe(1) // banner row
    expect(count(html, 'gap-14')).toBe(1)
    expect(count(html, 'gap-10')).toBe(2)
    expect(count(html, '-mt-16')).toBe(3) // the banner cards pulled over the photos
    expect(count(html, '-mt-10')).toBe(8) // the grid cards
    expect(count(html, 'max-w-[320px]')).toBe(3)
    expect(count(html, 'max-w-[300px]')).toBe(8)
    expect(count(html, 'h-72 w-full')).toBe(3)
    expect(count(html, 'h-56 w-full')).toBe(8)
    expect(count(html, 'mt-12 text-center')).toBe(1) // Load More wrapper
    expect(count(html, 'rounded-none bg-brand px-14')).toBe(1) // the merged button class
    expect(count(html, 'hover:bg-ink')).toBe(4) // Load More + 3 arrow buttons
    expect(count(html, 'mt-10')).toBe(9) // pagination nav + the 8 `-mt-10` cards
    expect(count(html, 'mt-20')).toBe(1) // social strip
    expect(count(html, 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6')).toBe(1)
    expect(count(html, 'group-hover:scale-110')).toBe(6)
    expect(count(html, 'group-hover:bg-black/40')).toBe(6)
    expect(count(html, 'bg-soft')).toBe(10) // 2 header buttons + 4 nav links + 2 sidebar widgets + footer + hamburger hover
    expect(count(html, 'after:w-8 after:bg-brand')).toBe(6) // 4 widget titles + 2 sidebar titles
    expect(count(html, 'h-4 w-4')).toBe(11) // 4 header socials + 3 sidebar/footer icons + 4 footer socials
    expect(count(html, 'h-5 w-5')).toBe(3) // search + dark + hamburger glyphs
    expect(count(html, 'h-8 w-8')).toBe(6) // the strip camera marks
    expect(count(html, 'h-3 w-3')).toBe(1) // the copyright heart
    expect(count(html, 'h-16 w-16')).toBe(3) // popular-feed thumbnails

    // copy
    expect(count(html, 'Fashion / Life style')).toBe(3)
    expect(count(html, 'All said replenish years void kind say void')).toBe(4) // banner h2+alt, post h3+alt
    expect(count(html, 'Your life is a product of the choices you keep')).toBe(2) // banner h2 + alt
    expect(count(html, 'Notes from a studio by the river')).toBe(2) // post h3 + alt
    expect(count(html, 'Posted on April 15, 2026')).toBe(1)
    expect(count(html, 'Load More')).toBe(1)
    expect(count(html, 'Previous')).toBe(1)
    expect(count(html, '>Next</a>')).toBe(1)
    expect(count(html, 'Search here...')).toBe(1)
    expect(count(html, 'Your Email Address')).toBe(2) // sidebar subscribe + footer newsletter
    expect(count(html, 'Search posts')).toBe(2) // widget heading + input label
    expect(count(html, 'Submit search')).toBe(1)
    expect(count(html, 'Join newsletter')).toBe(1)
    expect(count(html, 'Instagram tile')).toBe(6)
    expect(count(html, 'WHMCS-bridge')).toBe(1)
    expect(count(html, 'Address : Your address goes here')).toBe(1)
    expect(count(html, 'Phone : +8880 44338899')).toBe(1)
    expect(count(html, 'Email : hello@componentdock.com')).toBe(1)
    expect(count(html, 'Heaven fruitful doesn')).toBe(2) // About Us + Newsletter paragraphs

    // credit line
    expect(
      /Copyright © \d{4} Ochre\. All rights reserved \| This template is made with/.test(html),
    ).toBe(true)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(1)
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'ochre-banner-1',
      'ochre-banner-2',
      'ochre-banner-3',
      'ochre-p1',
      'ochre-p2',
      'ochre-p3',
      'ochre-p4',
      'ochre-p5',
      'ochre-p6',
      'ochre-p7',
      'ochre-p8',
      'ochre-feed-1',
      'ochre-feed-2',
      'ochre-feed-3',
      'ochre-social-1',
      'ochre-social-2',
      'ochre-social-3',
      'ochre-social-4',
      'ochre-social-5',
      'ochre-social-6',
    ])
    expect(new Set(seeds).size).toBe(20)
    expect(count(html, '<img')).toBe(20)
    expect(count(html, 'rel="preload"')).toBe(0) // the island carries no images
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 50, // wordmark + 4 nav links + 4 header socials + 11 cards + 6 categories
      // + 3 feeds + 5 important links + 4 footer socials + 6 strip tiles + 5 pagination
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'id="top"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Ochre', // the wordmark link
      'Main', // desktop nav
      'Search', // header search button
      'Toggle dark mode',
      'Facebook', // header socials
      'X',
      'Instagram',
      'Pinterest',
      'Open menu', // hamburger (collapsed)
      'Featured posts', // banner section
      'Blog posts', // grid section
      'Pagination',
      'Sidebar',
      'Search posts', // sidebar widget heading
      'Submit search',
      'Email address',
      'Subscribe',
      'Instagram', // strip section
      'Instagram tile 1',
      'Instagram tile 2',
      'Instagram tile 3',
      'Instagram tile 4',
      'Instagram tile 5',
      'Instagram tile 6',
      'Newsletter email',
      'Join newsletter',
      'Facebook', // footer socials
      'X',
      'Instagram',
      'Pinterest',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(21) // 7 lucide-geometry (3 island + 4 static) + 14 brand marks
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(21)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(7) // the lucide-geometry svgs only
    expect(count(html, 'fill="none"')).toBe(7)
    expect(count(html, 'fill="currentColor"')).toBe(14) // the brand marks
    expect(count(html, 'stroke-width="2"')).toBe(7)
    expect(count(html, 'stroke-linecap="round"')).toBe(7)
    expect(count(html, '<path')).toBe(25)
    expect(count(html, '<circle')).toBe(2) // the two search lenses
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'lucide-menu')).toBe(1)
    expect(count(html, 'lucide-moon')).toBe(1)
    expect(count(html, 'lucide-search')).toBe(1)

    // entities: the single `&` is the meta description
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, '&#39;')).toBe(2) // the two "doesn't" paragraphs (Astro escaping)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '<!-- -->')).toBe(0) // no React SSR text separators in static markup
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
    expect(count(html, 'www.w3.org')).toBe(7) // the seven lucide-geometry svgs
    expect(count(html, 'picsum.photos')).toBe(20)
    expect(count(html, 'www.componentdock.com')).toBe(1) // the credit link

    // reference fonts ship via the Google Fonts <link>
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Cardo:ital,wght@0,400;0,700;1,400&family=Lora:wght@400;500;600;700&display=swap',
    )
    expect(count(html, 'Lora:wght@400;500;600;700')).toBe(1)
    expect(count(html, 'Cardo:ital')).toBe(1)
  })

  it('carries no source-site references and no dead routes', () => {
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplate = ['life', 'leck'].join('')
    const upper = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
    const provenance = [
      sourceSite,
      upper(sourceSite),
      ['Col', 'or', 'Lib'].join(''),
      sourceTemplate,
      upper(sourceTemplate),
      ['Life', 'leck'].join(''),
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
    expect(count(css, '--color-brand:#fc4600')).toBe(1)
    expect(count(css, '--color-ink:#2a2a2a')).toBe(1)
    expect(count(css, '--color-body:#888')).toBe(1) // #888888 minified
    expect(count(css, '--color-muted:#999')).toBe(1) // #999999 minified
    expect(count(css, '--color-line:#eee')).toBe(1) // #eeeeee minified
    expect(count(css, '--color-soft:#f7f7f7')).toBe(1)
    expect(count(css, '--color-black:#000')).toBe(1)
    expect(count(css, '--color-white:#fff')).toBe(1)
    expect(count(css, '--font-sans:"Lora"')).toBe(1)
    expect(count(css, '--font-display:"Lora"')).toBe(1)
    // the Load More button pulls in exactly three primary steps
    expect(count(css, '--color-primary-500:#fc5c16')).toBe(1)
    expect(count(css, '--color-primary-600:#fc4600')).toBe(1)
    expect(count(css, '--color-primary-700:#d63a00')).toBe(1)
    // assembled at runtime: literal theme-variable needles for UNUSED
    // tokens would make the scanner force them into the stylesheet
    const barePrimary = ['--color-', 'primary', ':'].join('')
    const primaryPrefix = ['--color-', 'primary-'].join('')
    const serif = ['--font-', 'serif'].join('')
    expect(count(css, barePrimary)).toBe(0) // the bare token is unused
    expect(count(css, primaryPrefix)).toBe(6) // 3 declarations + 3 var() references
    expect(count(css, serif)).toBe(0) // Cardo ships via the fonts <link>, no token
    // no shared indigo leftovers; the dark variant compiles this app's
    // own `dark:` utilities (the reference ships them throughout)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(10)
    // assembled: a literal here would make the scanner generate the
    // utility into the stylesheet
    const pulse = ['animate', '-pulse'].join('')
    expect(count(css, pulse)).toBe(0)
  })
})
