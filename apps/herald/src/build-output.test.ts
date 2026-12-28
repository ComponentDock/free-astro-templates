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
 * scratch `herald_census.mjs` / `herald_probe.mjs` /
 * `herald_probe2.mjs` (counts printed 2026-12-28). NOTE: island state
 * ships collapsed — the mobile menu block, the newsletter error/success
 * lines and the X glyph are absent from the export and asserted in the
 * island tests instead; only the two islands' SSR markup (the closed
 * desktop nav with its ten CSS dropdowns, the newsletter form) is in
 * the HTML.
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
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
  }, 240_000)

  it('exports a static light page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Herald — News Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="bg-white font-sans text-[#111]">')
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the nav island's SSR'd bar
    expect(count(html, '<section')).toBe(5) // breaking, hero, row 1, video, row 2
    expect(count(html, '<h1')).toBe(0) // the reference ships none
    expect(count(html, '<h2')).toBe(0)
    expect(count(html, '<h3')).toBe(6) // 4 hero cards + featured headline + banner
    expect(count(html, '<h4')).toBe(30) // 12 section titles + 18 card headlines
    expect(count(html, '<h5')).toBe(35)
    expect(count(html, '<h6')).toBe(5) // banner subtitle + 4 "Reporter"
    expect(count(html, '<article')).toBe(6) // the six side-thumbnail news cards
    expect(count(html, '<aside')).toBe(2) // the two sidebars
    expect(count(html, '<form')).toBe(2) // breaking search + newsletter island SSR
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(3) // search submit, hamburger, subscribe
    expect(count(html, '<ul')).toBe(61)
    expect(count(html, '</li>')).toBe(197)
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
    expect(count(html, 'undefined')).toBe(0)
    expect(/<html[^>]*class="[^"]*dark/.test(html)).toBe(false) // ships light
  })

  it('ships exactly two React islands, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, 'component-url="/_astro/')).toBe(2)
    expect(count(html, '&quot;name&quot;')).toBe(2)
    expect(html).toContain('{&quot;name&quot;:&quot;NavBar&quot;,&quot;value&quot;:true}')
    expect(html).toContain('{&quot;name&quot;:&quot;Newsletter&quot;,&quot;value&quot;:true}')
    // NavBar SSR: the closed state — hamburger, no mobile block.
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-expanded')).toBe(1)
    expect(count(html, 'invisible absolute top-full left-0')).toBe(10) // ten CSS dropdowns
    expect(count(html, 'PAGE 1')).toBe(10)
    expect(count(html, 'PAGE 2')).toBe(10)
    expect(count(html, 'aria-label="Close menu"')).toBe(0) // the X state is client-only
    // Newsletter SSR: the form with its placeholder, no validation state.
    expect(count(html, 'placeholder="Yor Email"')).toBe(1)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'aria-describedby')).toBe(0)
    expect(count(html, 'Please enter a valid email address')).toBe(0)
    expect(count(html, 'Thank you for subscribing')).toBe(0)
  })

  it('renders the utility bar, middle header and the ten-item nav', () => {
    expect(count(html, 'Stockholm, Sweden 15 °C')).toBe(1)
    expect(count(html, 'Thursda, 24 May, 2018')).toBe(1)
    expect(count(html, '09:00 AM')).toBe(1)
    expect(count(html, 'aria-label="Facebook"')).toBe(2) // utility bar + footer radial
    expect(count(html, 'aria-label="Pinterest"')).toBe(2) // same five marks, twice
    expect(count(html, 'HERALD')).toBe(2) // middle header + footer wordmark
    expect(count(html, 'realestate.com.au')).toBe(1)
    expect(count(html, 'READ MORE')).toBe(2) // header banner + sidebar banner
    expect(count(html, 'bg-nav')).toBe(11) // bar, ten dropdown panels
    expect(count(html, 'HOME')).toBe(1) // desktop menu (mobile block ships closed)
    expect(count(html, 'FEATURES')).toBe(1)
    expect(count(html, 'aria-label="Search"')).toBe(1)
    expect(count(html, 'placeholder="Search"')).toBe(1)
  })

  it('renders the breaking strip, hero grid and the first content row', () => {
    expect(count(html, 'BREAKING NEWS')).toBe(1)
    expect(count(html, 'bg-accent')).toBe(1)
    expect(count(html, 'md:grid-cols-5')).toBe(1)
    expect(count(html, 'bg-gradient-to-t')).toBe(4) // the four hero overlays
    expect(count(html, 'text-white/80')).toBe(4) // hero meta rows
    expect(count(html, 'TODAY FEATURED')).toBe(1)
    expect(count(html, 'sm:w-[250px]')).toBe(6) // six 250×250 side cards
    expect(count(html, 'STAY CONNECT')).toBe(1)
    expect(count(html, 'RECENT NEWS')).toBe(1)
    expect(count(html, 'h-[100px] w-[100px]')).toBe(14) // 8 recent + 6 most read
    expect(count(html, 'bg-fb')).toBe(1)
    expect(count(html, 'bg-twtr')).toBe(1)
    expect(count(html, 'bg-gogl')).toBe(1)
    expect(count(html, 'bg-rss')).toBe(1)
    expect(count(html, 'Judge Overseeing: 9.2/10')).toBe(1)
    expect(count(html, 'text-linkblue')).toBe(1)
  })

  it('renders the video strip and the second content row', () => {
    expect(count(html, 'FEATURED VIDEO')).toBe(3) // section title, aria-label, footer col
    expect(count(html, 'text-white/70')).toBe(4) // video meta rows
    expect(count(html, 'border-l-2')).toBe(8) // 4 politics + 4 sport mini headlines
    expect(count(html, 'LIFESTYLE')).toBe(2) // nav item + grid section title
    expect(count(html, 'BUSINESS')).toBe(2)
    expect(count(html, 'CULTURE')).toBe(2)
    expect(count(html, 'TECH')).toBe(2)
    expect(count(html, 'POLITICS')).toBe(2) // nav item + category section title
    expect(count(html, 'SPORT')).toBe(2)
    expect(count(html, 'h-[90px] w-[90px]')).toBe(4) // four author avatars
    expect(count(html, 'ARTICLES BY AUTHOR')).toBe(1)
    expect(count(html, 'MOST READ')).toBe(1)
    expect(count(html, 'REAL ESTATE')).toBe(1)
    expect(count(html, 'NEWSLETTER')).toBe(2) // heading + portrait alt
    expect(count(html, 'SUBSCRIBE NOW')).toBe(1)
  })

  it('renders the footer with its columns, dark bar and Component Dock credit', () => {
    expect(count(html, 'QUICK LINKS')).toBe(1)
    expect(count(html, 'OUR WORK')).toBe(1)
    expect(count(html, 'RECENT POST')).toBe(1)
    expect(count(html, 'h-20 w-20')).toBe(4) // 2 footer video + 2 recent-post thumbs
    expect(count(html, 'bg-primary-dark')).toBe(1) // the #050658 bottom bar
    expect(count(html, 'All rights reserved | This template is made with')).toBe(1)
    expect(count(html, 'md:flex-row')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
  })

  it('uses only seeded picsum placeholders with lazy loading', () => {
    expect(count(html, 'picsum.photos/seed/herald-')).toBe(47) // 43 unique + 4 footer reuses
    expect(count(html, 'loading="lazy"')).toBe(41)
    expect(count(html, 'picsum.photos/seed/glossy')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0) // dead anchors normalized to #home
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, '#home')).toBe(120)
  })

  it('compiles the Herald tokens and fonts into the shipped CSS', () => {
    const lower = css.toLowerCase()
    expect(lower).toContain('#0c0e68')
    expect(lower).toContain('#050658')
    expect(lower).toContain('#0a2d8b')
    expect(lower).toContain('#e3493d')
    expect(lower).toContain('#2458c5')
    expect(lower).toContain('#888')
    expect(lower).toContain('#4270e8')
    expect(lower).toContain('#39cbf0')
    expect(lower).toContain('#f63f39')
    expect(lower).toContain('#edaa15')
    expect(css).toContain('Encode Sans Expanded')
    expect(css).toContain('Roboto')
    expect(count(html, 'Encode+Sans+Expanded')).toBe(1)
    expect(count(html, 'Roboto')).toBe(1)
  })

  it('carries the Component Dock credit and no provenance', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    // Provenance: the source site's name and source template's slug never
    // ship — and never appear in this file either (assembled from parts,
    // so even the test carries no literal provenance string;
    // docs/conventions.md — swept outside the test files too).
    const sourceStrings = ['color' + 'lib', 'ed' + 'news']
    const lowerHtml = html.toLowerCase()
    const lowerCss = css.toLowerCase()
    const lowerText = text.toLowerCase()
    for (const source of sourceStrings) {
      expect(count(lowerHtml, source)).toBe(0)
      expect(count(lowerCss, source)).toBe(0)
      expect(count(lowerText, source)).toBe(0)
    }
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN or the marketplace footer.
    const externals = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map(
      (match) => match[1],
    )
    expect([...new Set(externals)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })
})
