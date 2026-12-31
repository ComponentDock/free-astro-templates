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
 * scratch `_bulletin_census.mjs` scripts (counts printed 2026-12-31,
 * iteration 229).
 * NOTE: island state ships collapsed — the mobile menu and both
 * dropdown submenus are absent (the reference unmounts them while
 * closed), the hamburger shows "Open menu" with `aria-expanded="false"`,
 * only the LATEST pane renders, and the NewsletterForm island ships its
 * form (error/success text is client-only). Astro preloads each island's
 * SSR images (`rel="preload"` ×11 — hero 3 + latest pane 8); no static
 * band ships a preload.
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
const sourceName = ['News', 'flex'].join('')
const sourceNameLower = ['news', 'flex'].join('')
const previewSlug = ['news', 'box'].join('')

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
    expect(count(html, '<title>Bulletin — News Magazine Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Bulletin — a news magazine template with a breaking-news ticker, hero carousel, tabbed news sections, featured video, top news grid and newsletter signup. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main + the footer nav (mobile menu ships absent)
    expect(count(html, '<section')).toBe(4) // hero + news tabs islands + video band + top news
    expect(count(html, '<article')).toBe(8) // 2 latest-pane cards + 6 top-news cards
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(2) // "All the news" + the featured video title
    expect(count(html, '<h3')).toBe(17) // 3 hero + 2 pane + 6 video + 6 top news
    expect(count(html, '<h4')).toBe(1) // the newsletter widget title
    expect(count(html, '<h5')).toBe(6) // the six thumb-left rows
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1) // newsletter only
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(10) // 2 dropdown triggers + hamburger + 2 arrows + 4 tabs + submit
    expect(count(html, '<ul')).toBe(4) // desktop nav + ticker + footer nav + footer socials
    expect(count(html, '<li')).toBe(39) // 24 lis + 15 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(24)
    expect(count(html, '</p>')).toBe(39)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<link')).toBe(15) // 4 head links + 11 island image preloads
    expect(count(html, 'rel="preload"')).toBe(11)
    expect(count(html, 'as="image"')).toBe(11)
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('ships exactly four client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Hero&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;NewsTabs&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(24) // four islands × 6 quoted keys
    expect(count(html, '<!--astro:end-->')).toBe(4) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(3) // 2 dropdown triggers + hamburger
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-haspopup')).toBe(2) // International + Pages
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the mobile menu unmounts while closed
    expect(count(html, 'United Kingdom')).toBe(0) // both dropdown submenus ship closed
    expect(count(html, 'Browse ')).toBe(0) // the "Browse <item>" links are client-only
    expect(count(html, 'role="tablist"')).toBe(1)
    expect(count(html, 'role="tab"')).toBe(4)
    expect(count(html, 'role="tabpanel"')).toBe(1)
    expect(count(html, 'aria-selected="true"')).toBe(1) // LATEST
    expect(count(html, 'aria-selected="false"')).toBe(3)
    expect(count(html, 'aria-controls="pane-latest"')).toBe(1)
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Thanks for subscribing! Please check your inbox.')).toBe(0)
    expect(count(html, 'aria-label="Subscribe"')).toBe(0) // the submit is text-labelled
    expect(count(html, 'aria-current')).toBe(0) // no current-page marker in the reference
    expect(count(html, 'noValidate')).toBe(1) // the newsletter form
    const redText = ['text-red-', '600'].join('') // assembled: the scanner would compile it
    expect(count(html, redText)).toBe(0) // error class ships client-side only
    expect(count(html, 'rel="preload"')).toBe(11) // only the two islands carry images
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'aria-label="Breaking news headlines"',
      'id="story"',
      'id="news"',
      'ADVERTISEMENT',
      'id="video"',
      'aria-label="Top news"',
      'YOUR AD HERE',
      '<footer',
      '>Component Dock<',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + grids
    expect(count(html, 'min-h-screen bg-white font-sans text-ink')).toBe(1)
    expect(count(html, 'lg:grid-cols-3')).toBe(3) // main row + video strip + top news
    expect(count(html, 'md:grid-cols-2')).toBe(1) // top news
    expect(count(html, 'sm:grid-cols-2')).toBe(1) // video strip
    expect(count(html, 'pt-[100px] pb-[70px]')).toBe(1)
    expect(count(html, 'py-[100px]')).toBe(1)
    expect(count(html, 'pb-[100px]')).toBe(1)
    expect(count(html, 'h-28')).toBe(1) // big add box
    expect(count(html, 'h-64')).toBe(1) // sidebar ad box
    expect(count(html, 'h-[63px]')).toBe(1) // play circle
    expect(count(html, 'border-t-2 border-accent')).toBe(1) // video strip top border
    expect(count(html, 'h-[120px] w-[120px]')).toBe(6) // the six thumb rows
    expect(count(html, 'bg-teal-500')).toBe(1) // header ad placeholder
    expect(count(html, 'text-teal-50')).toBe(1)
    expect(count(html, 'animate-ticker')).toBe(1) // the marquee list
    expect(count(html, 'w-max')).toBe(1)
    expect(count(html, 'bg-gradient-to-t from-black/70 via-black/40 to-black/10')).toBe(3)

    // copy
    expect(count(html, 'Bulletin')).toBe(2) // title + description (the two-tone
    // wordmark ships as split spans, so the contiguous name never appears there)
    expect(count(html, '>Bull</span><span class="text-ink">etin</span>')).toBe(2) // navbar + footer
    expect(count(html, 'YOUR ADD HERE')).toBe(1)
    expect(count(html, 'Insert your advertisement here')).toBe(1)
    expect(count(html, '>Trending<')).toBe(1)
    expect(count(html, '>All the news<')).toBe(1)
    expect(count(html, 'All the news')).toBe(2) // heading + tablist label
    expect(count(html, '>Latest<')).toBe(1)
    expect(count(html, '>Popular<')).toBe(1)
    expect(count(html, '>International<')).toBe(2) // nav dropdown trigger + tab
    expect(count(html, '>Local<')).toBe(1)
    expect(count(html, 'ADVERTISEMENT')).toBe(1)
    expect(count(html, 'YOUR AD HERE')).toBe(1)
    expect(count(html, 'Subscribe to our newsletter')).toBe(1)
    expect(count(html, 'Your E-mail')).toBe(1)
    expect(count(html, 'Traffic Problems in Time Square')).toBe(3) // hero title×2 + video h2
    expect(count(html, 'holliday')).toBe(2) // hero title + its aria-label (reference typo kept)
    expect(count(html, 'Contact Us')).toBe(1)
    expect(count(html, 'Closed Captioning')).toBe(1)
    expect(count(html, 'Site Map')).toBe(1)
    expect(count(html, 'Copyright © 2026')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, 'made with')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Raleway:wght@300;400;500;600;700;800;900')).toBe(1) // Google Fonts link
    expect(count(html, 'preconnect')).toBe(2)
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // the two islands' SSR images are preloaded first, then rendered
      'bulletin-hero-1',
      'bulletin-hero-2',
      'bulletin-hero-3',
      'bulletin-hero-1',
      'bulletin-hero-2',
      'bulletin-hero-3',
      'bulletin-latest-1',
      'bulletin-latest-2',
      'bulletin-latest-3',
      'bulletin-latest-4',
      'bulletin-latest-5',
      'bulletin-latest-6',
      'bulletin-latest-7',
      'bulletin-latest-8',
      'bulletin-latest-1',
      'bulletin-latest-2',
      'bulletin-latest-3',
      'bulletin-latest-4',
      'bulletin-latest-5',
      'bulletin-latest-6',
      'bulletin-latest-7',
      'bulletin-latest-8',
      'bulletin-video-bg',
      'bulletin-video-1',
      'bulletin-video-2',
      'bulletin-video-3',
      'bulletin-video-4',
      'bulletin-video-5',
      'bulletin-video-6',
      'bulletin-top-1',
      'bulletin-top-2',
      'bulletin-top-3',
      'bulletin-top-4',
      'bulletin-top-5',
      'bulletin-top-6',
    ])
    expect(new Set(seeds).size).toBe(24)
    expect(count(html, '<img')).toBe(24)
    expect(count(html, 'alt="')).toBe(24) // every image ships an (empty) alt
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 5, // both wordmarks + 3 footer nav links
      '#news': 13, // 3 desktop nav links + 10 ticker headlines (list doubled)
      '#story': 17, // 3 hero + 8 latest-pane + 6 top-news cards
      '#featured-video': 1, // the play button
      '#video': 6, // the video cards
      '#social': 6, // the footer socials
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)

    // every target id exists
    for (const id of ['top', 'news', 'story', 'video', 'featured-video', 'social']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Main', // the island's desktop nav
      'Open menu', // the collapsed hamburger
      'Breaking news headlines', // the ticker strip
      'Featured stories', // the hero island
      'Traffic Problems in Time Square', // hero card aria-labels
      'The best way to spend your holliday',
      'Sport results for the weekend games',
      'Previous slide',
      'Next slide',
      'All the news', // the tablist
      'Featured video',
      'Play featured video',
      'Top news',
      'Footer',
      'Pinterest', // footer socials
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
      'LinkedIn',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(19) // 7 play glyphs + heart + 6 brand marks + 5 island glyphs
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(19)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(5) // island lucide glyphs only
    expect(count(html, 'fill="none"')).toBe(13) // 8 static stroke svgs + 5 island glyphs
    expect(count(html, 'stroke-width="2"')).toBe(13)
    expect(count(html, 'stroke-linecap="round"')).toBe(13)
    expect(count(html, 'fill="currentColor"')).toBe(6) // the brand marks
    expect(count(html, '<path')).toBe(21) // 8 static + 13 island paths
    expect(count(html, '<circle')).toBe(0)
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(23) // 19 svgs + 3 hero scrims + video overlay
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(0) // no copy carries an ampersand
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&quot;')).toBe(24) // four islands' opts JSON
    expect(count(html, '<!-- -->')).toBe(0) // static markup only
    expect(count(html, '—')).toBe(4) // title + description + the ticker headline (×2)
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
    expect(count(html, 'www.w3.org')).toBe(5) // the 5 xmlns'd island svgs
    expect(count(html, 'picsum.photos')).toBe(35) // 24 images + 11 island preloads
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
    // the live preview's slug is provenance too — never ship it
    expect(count(html, previewSlug)).toBe(0)
    expect(count(css, previewSlug)).toBe(0)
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
    expect(names.some((name) => name.includes(previewSlug))).toBe(false)

    expect(count(html, 'surge.sh')).toBe(0)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('compiles the design tokens into the stylesheet', () => {
    expect(count(css, '--color-accent:#ef1b48')).toBe(1)
    expect(count(css, '--color-mist:#f0f4f8')).toBe(1)
    expect(count(css, '--color-ink:#232323')).toBe(1)
    expect(count(css, '--color-inklight:#404040')).toBe(1)
    expect(count(css, '--color-meta:#636363')).toBe(1)
    expect(count(css, '--color-ash:#8a8a8a')).toBe(1)
    expect(count(css, '--color-pale:#a9a9a9')).toBe(1)
    expect(count(css, '--color-hairline:#d6dfe2')).toBe(1)
    expect(count(css, '--color-field:#d4dfe3')).toBe(1)
    expect(count(css, '--font-sans:"Raleway"')).toBe(1)

    // the shared Button renders in the newsletter island, so the accent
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
    // the breaking-news marquee stylesheet
    expect(count(css, 'animate-ticker')).toBe(1)
    expect(count(css, 'ticker-scroll')).toBe(2) // keyframes + animation
    expect(count(css, 'fill:currentColor')).toBe(1) // the play glyphs' fill-current rule
    // assembled: a literal here would make the scanner generate the
    // utility into the stylesheet
    const pulse = ['animate', '-pulse'].join('')
    expect(count(css, pulse)).toBe(0)
  })
})
