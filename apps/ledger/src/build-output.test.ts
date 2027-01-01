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
 * scratch `ledger_census.mjs` … `ledger_census4.mjs` (counts printed
 * 2026-12-28). NOTE: island state ships collapsed — the second
 * post-list batch (`ledger-list-6`…), the mobile menu panel, the
 * expanded header search (`w-44`) and the newsletter's error/status
 * states are absent from the export and asserted in the island tests
 * instead; only the three islands' SSR markup (header top row +
 * closed panels, the five list rows + LOADING MORE, the newsletter
 * form) is in the HTML.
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
  let text = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
    text = html
      .replace(/<!--.*?-->/gs, '')
      .replace(/<script>[\s\S]*?<\/script>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
  }, 240_000)

  it('exports a static light page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Ledger — Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-white font-sans text-heading">')
    expect(html).toContain('name="description"')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the Header island's Main nav only
    expect(count(html, '<section')).toBe(4) // hero + features + categories + all posts
    expect(count(html, '<article')).toBe(11) // 3 features + 3 categories + 5 list rows
    expect(count(html, '<aside')).toBe(1) // the widget rail; the mobile panel is client-only
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1 — kept
    expect(count(html, '<h2')).toBe(2) // the two banner headlines
    expect(count(html, '<h3')).toBe(18) // 3 + 3 + 5 post titles + 3 feeds + 4 widget titles
    expect(count(html, '<form')).toBe(2) // sidebar (no-JS) + the newsletter island
    expect(count(html, '<input')).toBe(3) // header search + sidebar + newsletter
    expect(count(html, '<button')).toBe(4) // burger, LOADING MORE, sidebar search, subscribe
    expect(count(html, 'onsubmit="return false"')).toBe(1) // the sidebar form is no-JS
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('ships exactly three React islands, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, 'component-url="/_astro/')).toBe(3)
    expect(count(html, '&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;PostList&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)
    // Header SSR: burger + Pages toggle present, every panel closed.
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-expanded')).toBe(2) // the Pages link + the burger
    expect(count(html, 'border-t border-line bg-white')).toBe(0) // no mobile panel
    expect(count(html, 'placeholder="Search here"')).toBe(1)
    expect(count(html, 'w-44')).toBe(0) // the search ships collapsed
    expect(count(html, 'w-0 border-transparent px-0')).toBe(1)
    expect(count(html, 'h-9 rounded-[10px]')).toBe(1)
    expect(count(html, 'shadow-[0_10px_30px_0_rgba(0,0,0,0.08)]')).toBe(1) // the dropdown shell
    // PostList SSR: the five rows + the control; batch two is client-only.
    expect(count(html, 'LOADING MORE')).toBe(1)
    expect(count(html, 'ledger-list-5')).toBe(1)
    expect(count(html, 'ledger-list-6')).toBe(0)
    expect(count(html, 'flex flex-col border border-line lg:flex-row')).toBe(5)
    // NewsletterForm SSR: the untouched form, no validation state.
    expect(count(html, 'placeholder="Enter email address"')).toBe(1)
    expect(count(html, 'aria-label="Subscribe"')).toBe(1)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
  })

  it('renders the header, nav and social row', () => {
    expect(text.indexOf('Ledger — Blog Template')).toBe(1) // the title, first in the text
    expect(text).toContain('Ledger.')
    for (const link of [
      'Home',
      'Archive',
      'Category',
      'Contact',
      'Pages',
      'Single blog',
      'elements',
    ]) {
      expect(text, link).toContain(link)
    }
    expect(count(html, 'id="home"')).toBe(1) // the wordmark's real target
    expect(count(html, 'aria-label="Main"')).toBe(1)
    for (const social of ['Facebook', 'Twitter', 'Instagram']) {
      expect(count(html, `aria-label="${social}"`)).toBe(1)
    }
    expect(count(html, 'class="h-[18px] w-[18px]"')).toBe(3) // the 18 px brand marks
  })

  it('renders the two-panel hero with its clipped second card', () => {
    expect(count(html, 'aria-label="Featured story"')).toBe(1)
    expect(count(html, 'background-image: url(https://picsum.photos')).toBe(2)
    expect(count(html, 'lg:w-[36%]')).toBe(1)
    expect(count(html, 'lg:ml-[0.5%] lg:w-[63.5%]')).toBe(1)
    expect(count(html, 'max-w-[490px]')).toBe(1)
    expect(count(html, 'bottom-[-96px]')).toBe(1) // the clipped card
    expect(count(html, 'left-[23%]')).toBe(1)
    expect(count(html, 'text-[11px] font-bold uppercase tracking-wide text-brand')).toBe(2) // eyebrows
    expect(html).toContain('All said replenish years void kind say void')
    expect(html).toContain(
      'Behold given land one first face fish which all said male fruit void king saying',
    )
    expect(count(html, 'By Michal / March 30, 2019')).toBe(16) // 2 + 3 + 3 + 5 + 3
  })

  it('renders the feature row, dividers and category grid', () => {
    expect(count(html, 'aria-label="Featured posts"')).toBe(1)
    expect(count(html, 'flex flex-col-reverse md:flex-col')).toBe(1) // the middle block
    expect(html).toContain('Hath form you given fac one under behold night give')
    expect(html).toContain('Greater whales morning firsts you moveth morning')
    expect(count(html, 'data-testid="border-divider"')).toBe(2)
    expect(count(html, 'h-[5px] w-[1110px] max-w-[90%]')).toBe(2)
    expect(count(html, 'rounded-tr-[10px]')).toBe(3) // the category chips
    expect(count(html, 'aria-label="Categories"')).toBe(1)
    expect(html).toContain(
      'Called face there light this said wherein replenish sadin made green grass',
    )
    expect(count(html, 'border-t border-hairline pt-5')).toBe(11) // every icon row
    expect(count(html, 'text-[11px] font-semibold uppercase text-brand')).toBe(11) // chips + eyebrows
  })

  it('renders the post list and the four sidebar widgets in order', () => {
    expect(count(html, 'aria-label="All posts"')).toBe(1)
    expect(count(html, 'aria-label="Sidebar"')).toBe(1)
    expect(count(html, 'rounded-tl-[10px]')).toBe(5) // the row pills
    // Widget order: Search Objects → Popular Feeds → Categories → Popular Tags.
    const order = ['Search Objects', 'Popular Feeds', 'Categories', 'Popular Tags']
    let previous = -1
    for (const widget of order) {
      const at = text.indexOf(widget, previous + 1)
      expect(at, widget).toBeGreaterThan(previous)
      previous = at
    }
    expect(count(html, 'h-1 w-[15px] bg-brand')).toBe(4) // underline pair, short rule
    expect(count(html, 'left-[25px] h-px w-10 bg-brand')).toBe(4) // long rule
    expect(count(html, 'placeholder="Search Keyword"')).toBe(1)
    expect(count(html, 'h-[52px] w-[50px]')).toBe(1) // the square search button
    expect(count(html, 'h-[110px] w-[110px]')).toBe(3) // feed thumbnails
    expect(text).toContain('Culture (12)')
    expect(text).toContain('Nature')
    expect(text).toContain('html')
    expect(count(html, 'LOADING MORE')).toBe(1)
  })

  it('renders the footer with its credit and the newsletter island', () => {
    expect(count(html, 'aria-label="love"')).toBe(1)
    expect(html).toContain(`© ${new Date().getFullYear()} All rights reserved`)
    expect(text).toContain('made with by Component Dock')
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(count(html, 'mt-[83px]')).toBe(1)
    expect(count(html, 'border-t border-footer-top pt-[30px]')).toBe(1)
    expect(count(html, 'w-[49px]')).toBe(1) // the square newsletter button
    expect(text).toContain('Los angeles, United States')
    expect(text).toContain('+44 6532 986 652')
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    const markers = [
      'Ledger — Blog Template',
      'Ledger.',
      'Home',
      'Pages',
      'Single blog',
      'elements',
      'All said replenish years void kind say void',
      'Creative &amp; Design',
      'Behold given land one first face fish which all said male fruit void king saying',
      'Subdue lesser beast winged bearing meat tree one',
      'Art &amp; illustration',
      'Hath form you given fac one under behold night give',
      'Greater whales morning firsts you moveth morning',
      'abstract design',
      'illustration',
      'brand identity',
      'Called face there light this said wherein replenish sadin made green grass',
      'LOADING MORE',
      'Search Objects',
      'Popular Feeds',
      'Categories',
      'Popular Tags',
      'About Me',
      'Contact us',
      'Newsletter',
      'All rights reserved',
      'Component Dock',
    ]
    let previous = -1
    for (const marker of markers) {
      const at = text.indexOf(marker, previous + 1)
      expect(at, `marker ${marker}`).toBeGreaterThan(previous)
      previous = at
    }

    const labels = [...html.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Main',
      'Facebook',
      'Twitter',
      'Instagram',
      'Open menu',
      'Featured story',
      'All said replenish years void kind say void',
      'Behold given land one first face fish which all said male fruit void king saying',
      'Featured posts',
      'Categories',
      'All posts',
      'Sidebar',
      'Search',
      'Subscribe',
      'love',
    ])

    // All imagery is seeded picsum: 14 <img> + 2 island preloads = 16 refs.
    expect(count(html, '<img')).toBe(14)
    expect(count(html, 'picsum.photos/seed/')).toBe(16)
    expect(count(html, 'loading="lazy"')).toBe(14) // every <img>, none on the background panels
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([^/]+)\//g)].map((m) => m[1])
    expect(seeds).toEqual([
      'ledger-banner-1',
      'ledger-banner-2',
      'ledger-feature-1',
      'ledger-feature-2',
      'ledger-feature-3',
      'ledger-category-1',
      'ledger-category-2',
      'ledger-category-3',
      'ledger-list-1',
      'ledger-list-2',
      'ledger-list-3',
      'ledger-list-4',
      'ledger-list-5',
      'ledger-feed-1',
      'ledger-feed-2',
      'ledger-feed-3',
    ])

    // Anchors: every internal target is #home, one external credit.
    expect(count(html, 'href="#home"')).toBe(46)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Geometry: 45 inline SVGs — 11×3 post-icon rows + 2 searches +
    // 3 brand marks + 4 island lucide + 3 footer glyphs + 1 island
    // arrow; stroke on 42, fill on the 3 brand marks.
    expect(count(html, '<svg')).toBe(45)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(45)
    expect(count(html, 'stroke-width="2"')).toBe(42)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    expect(count(html, '<path')).toBe(51)
    expect(count(html, '<circle')).toBe(35)
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(54) // 44 svgs + 4 divider spans + 8 rules

    // Entities: four &amp; (two eyebrows, one feature label, one pill),
    // eighteen &quot; (three islands' opts JSON).
    expect(count(html, '&amp;')).toBe(4)
    expect(count(html, '&quot;')).toBe(18)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)

    // Provenance stays out of the export entirely (the source design's
    // name and domain are asserted by the repo-level sweep, not written
    // into any app file — see docs/conventions.md).
    expect(count(html, 'surge.sh')).toBe(0)

    // External hosts: fonts, picsum, the credit and the SVG namespace.
    const hosts = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(hosts.sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
      'www.w3.org',
    ])
  })

  it('loads Open Sans + Source Serif Pro from Google Fonts and compiles the tokens', () => {
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&family=Source+Serif+Pro:wght@400;600;700&display=swap',
    )
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(css).not.toBe('')
    for (const token of [
      '--color-brand:#ef1313',
      '--color-brand-tint:#ffe4e4',
      '--color-ink:#2a2a2a',
      '--color-heading:#2f373d',
      '--color-meta:#8a8a8a',
      '--color-muted:#888', // #888888 minified to its 3-digit form
      '--color-footer-text:#8f8f8f',
      '--color-input-text:#999', // #999999 minified
      '--color-footer-bg:#111516',
      '--color-dropdown:#fafafa',
      '--color-line:#e9ecee',
      '--color-hairline:#ecf0f2',
      '--color-footer-border:#3b3f40',
      '--color-footer-top:#41404f',
      '--font-sans:"Open Sans"',
      '--font-display:"Source Serif Pro"',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('.bg-brand')
    expect(css).toContain('rounded-tr-\\[10px\\]')
    expect(css).toContain('bottom-\\[-96px\\]')
    expect(css).toContain('w-\\[1110px\\]')
    expect(css).toContain('max-w-\\[90\\%\\]')
    // The design ships no dark mode and no shared indigo/Inter.
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '"Inter"')).toBe(0)
  })
})
