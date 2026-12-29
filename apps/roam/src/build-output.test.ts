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
 * scratch `roam_census.mjs` / `roam_census2.mjs` (counts printed
 * 2026-12-29). NOTE: island state ships collapsed — the open mobile menu,
 * slides 2/3, the newsletter error/success lines and the back-to-top
 * button are absent from the export and asserted in the island tests
 * instead; only the four islands' SSR markup (closed navbar, slide 1,
 * newsletter form) is in the HTML.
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
    expect(html).toContain('<title>Roam — Travel Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-white font-sans text-body">')
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // the island's desktop bar + mobile menu
    expect(count(html, '<section')).toBe(5) // hero, category, latest, places, popular
    expect(count(html, '<article')).toBe(23) // 6 category + 4 latest + 6 places + 7 popular
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(1) // the hero headline
    expect(count(html, '<h2')).toBe(5) // 4 section headings + the newsletter heading
    expect(count(html, '<h3')).toBe(29) // 6 cat + 4 latest + 6 places overlay + 6 places titles + 7 popular
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the newsletter island
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(8) // search + burger + prev/next + 3 dots + subscribe
    expect(count(html, '<ul')).toBe(2) // desktop + mobile nav lists
    expect(count(html, '</li>')).toBe(14) // 7 + 7
    expect(count(html, '</p>')).toBe(8) // 6 place excerpts + 2 footer bar lines
    expect(count(html, '<script')).toBe(2) // island hydration + inlined script
    expect(count(html, '<style')).toBe(1)
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly four client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    for (const name of ['Navbar', 'Hero', 'Newsletter', 'BackToTop']) {
      expect(count(html, `&quot;name&quot;:&quot;${name}&quot;`)).toBe(1)
    }
    // collapsed island state
    expect(count(html, 'aria-expanded')).toBe(1) // the closed burger
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(html).toContain('id="mobile-menu"')
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(1)
    expect(count(html, 'border-t border-line bg-white lg:hidden hidden')).toBe(1) // menu closed
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'newsletter-error')).toBe(0)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
    expect(count(html, 'Please enter a valid email')).toBe(0)
    expect(count(html, 'placeholder="Enter Email"')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'sr-only')).toBe(1)
    expect(count(html, 'aria-current')).toBe(1) // the active hero dot
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'Go to slide')).toBe(3)
    expect(count(html, 'Wander Beyond the Map')).toBe(0) // slides 2/3 are client-only
    expect(count(html, 'Where the Road Ends')).toBe(0)
    expect(count(html, 'Back to top')).toBe(0) // the button only exists past 400px
    expect(count(html, 'shadow-lg')).toBe(0)
    expect(count(html, 'rounded-full bg-ink')).toBe(0)
  })

  it('renders the reference content and band order', () => {
    // band order: hero (#home) → category → latest → places → popular → footer
    const order = [
      'id="home"',
      'id="categories"',
      'id="latest"',
      'id="places"',
      'id="popular"',
      'id="footer"',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'Night Stand Out')).toBe(1) // hero slide 1
    expect(count(html, 'Best Travel Experience Within the Universe.')).toBe(1)
    expect(count(html, 'Latest Blog Posts.')).toBe(1)
    expect(count(html, 'Let Us Find Your Places Within a Sec.')).toBe(1)
    expect(count(html, 'Popular Posts to Remember')).toBe(1)
    expect(count(html, 'Stay updated with our latest trends')).toBe(1)
    expect(count(html, 'Waterfall Mountain Visit')).toBe(2) // overlay title + linked title
    expect(count(html, 'Hiking Trails Above the Clouds')).toBe(1)
    expect(count(html, 'Read More')).toBe(17) // hero + 6 cat + 4 latest + 6 places
    expect(count(html, 'Load More Posts')).toBe(1)
    expect(count(html, 'TRAVEL BLOG')).toBe(1)
    expect(count(html, 'Crafted for wanderers, near and far.')).toBe(1)
    expect(count(html, '© 2026 Roam. All rights reserved.')).toBe(1)
    // reference layout classes
    expect(count(html, 'h-[618px]')).toBe(1)
    expect(count(html, 'sm:h-[752px]')).toBe(1)
    expect(count(html, 'from-white/85')).toBe(1)
    expect(count(html, 'mix-blend-multiply')).toBe(1)
    expect(count(html, 'pt-[150px]')).toBe(1)
    expect(count(html, 'w-72 shrink-0')).toBe(6)
    expect(count(html, 'h-64 w-full')).toBe(16) // 6 cat + 4 latest + 6 places
    expect(count(html, 'h-20 w-20 shrink-0')).toBe(7) // popular thumbs
    expect(count(html, 'md:mt-[480px]')).toBe(1)
    expect(count(html, 'md:mt-[240px]')).toBe(2)
    expect(count(html, 'md:mt-0')).toBe(3)
    expect(count(html, 'bg-black/40')).toBe(16) // 6 cat + 4 latest scrims + 6 place hovers
    expect(count(html, 'bg-black/0')).toBe(6) // the place overlays at rest
    expect(count(html, 'group-hover:scale-105')).toBe(16)
    expect(count(html, 'gap-[30px]')).toBe(1)
    expect(count(html, 'tracking-[0.35em]')).toBe(1)
    expect(count(html, 'hover:bg-[#e0a400]')).toBe(1)
  })

  it('uses seeded picsum placeholders in document order, mostly lazy', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'roam-hero-1', // Astro preloads BOTH island images in <head>
      'roam-hero-1-cutout',
      'roam-hero-1', // …then the island's SSR markup repeats them
      'roam-hero-1-cutout',
      'roam-cat-1',
      'roam-cat-2',
      'roam-cat-3',
      'roam-cat-4',
      'roam-cat-5',
      'roam-cat-6',
      'roam-latest-1',
      'roam-latest-2',
      'roam-latest-3',
      'roam-latest-4',
      'roam-place-1',
      'roam-place-2',
      'roam-place-3',
      'roam-place-4',
      'roam-place-5',
      'roam-place-6',
      'roam-popular-1',
      'roam-popular-2',
      'roam-popular-3',
      'roam-popular-4',
      'roam-popular-5',
      'roam-popular-6',
      'roam-popular-7',
    ])
    expect(count(html, '<img')).toBe(25) // 2 hero + 6 cat + 4 latest + 6 places + 7 popular
    expect(count(html, 'loading="lazy"')).toBe(23) // everything below the fold
    expect(count(html, 'rel="preload"')).toBe(2) // the two hero images
  })

  it('normalizes dead anchors, keeps every id target and credits Component Dock once', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'id="categories"')).toBe(1)
    expect(count(html, 'id="latest"')).toBe(1)
    expect(count(html, 'id="places"')).toBe(1)
    expect(count(html, 'id="popular"')).toBe(1)
    expect(count(html, 'id="footer"')).toBe(1)
    expect(count(html, 'href="#home"')).toBe(45) // brand + nav Home×2 + hero×2 + 12 cat + 9 latest + 12 places + 7 popular
    expect(count(html, '#categories')).toBe(2) // nav link ×2
    expect(count(html, '#latest')).toBe(4) // Archive + Post Details ×2
    expect(count(html, '#places')).toBe(2)
    expect(count(html, '#popular')).toBe(2)
    expect(count(html, '#footer')).toBe(6) // 4 socials + Contact ×2
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
  })

  it('carries the exact aria-label profile', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Primary',
      'Search',
      'Toggle menu',
      'Mobile',
      'Featured posts',
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Travel categories',
      'Latest blog posts',
      'Different places',
      'Popular posts',
      'Subscribe',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
    ])
  })

  it('recreates the icon geometry inline with no external hosts beyond the allow-list', () => {
    expect(count(html, '<svg')).toBe(45) // 38 static (17 cal + 17 msg + 4 brand) + 7 island
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(45)
    expect(count(html, 'stroke-width="2"')).toBe(41) // all but the 4 filled brand glyphs
    expect(count(html, 'fill="none"')).toBe(41)
    expect(count(html, 'fill="currentColor"')).toBe(4)
    expect(count(html, '<path')).toBe(84)
    expect(count(html, '<circle')).toBe(1) // the island search lens
    expect(count(html, '<rect')).toBe(18) // 17 calendars + the island hero calendar
    expect(count(html, 'aria-hidden="true"')).toBe(45)
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&quot;')).toBe(24) // four islands' opts JSON
    expect(count(html, '&#39;')).toBe(0)

    const hosts = [...new Set([...html.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1]))]
    expect(hosts.sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
      'www.w3.org',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // 1 preconnect + the stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1) // 1 preconnect
    expect(count(html, 'www.w3.org')).toBe(41) // every svg EXCEPT the 4 brand marks (no xmlns)
    expect(html).toContain(
      'family=Playfair+Display:wght@700&family=Roboto:wght@400;500&display=swap',
    )
  })

  it('compiles the app tokens and the reference type settings', () => {
    expect(css).toContain('--color-primary:#f8b600')
    expect(css).toContain('--color-ink:#081113')
    expect(css).toContain('--color-body:#777') // minified from #777777
    expect(css).toContain('--color-footer:#f1f9ff')
    expect(css).toContain('--color-aqua:#4cd3e3')
    expect(css).toContain('--font-sans:"Roboto"')
    expect(css).toContain('--font-display:"Playfair Display"')
    expect(count(css, 'Playfair Display')).toBe(1)
    expect(count(css, 'Roboto')).toBe(2) // the token + the base-layer body rule
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(0)
  })
})
