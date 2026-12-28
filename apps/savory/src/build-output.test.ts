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
 * scratch `savory_census.mjs` / `savory_census2.mjs` (counts printed
 * 2026-12-28). NOTE: island state ships collapsed — the search form's
 * clear button (`aria-label="Clear search"`, only rendered once a query
 * is typed) and the open trending panel (`aria-hidden="false"`,
 * `translate-x-0`) are absent from the export and asserted in the
 * island tests instead; only the islands' SSR markup (closed Recipes
 * dropdown, closed panel, first hero slide, untouched search input) is
 * in the HTML. Astro also emits seven `<link rel="preload">` image hints
 * for the islands' first-paint images (6 panel thumbs + 1 hero image).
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
    expect(html).toContain('<title>Savory — Food Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-white font-sans text-ink">')
    expect(html).toContain('name="description"')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Primary + footer nav
    expect(count(html, '<section')).toBe(6) // top bar + carousel + categories + big posts + posts + insta
    expect(count(html, '<article')).toBe(9) // the nine grid posts
    expect(count(html, '<aside')).toBe(2) // trending panel (island) + sidebar
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1 — kept
    expect(count(html, '<h2')).toBe(4) // hero + panel + recent posts + insta sr-only
    expect(count(html, '<h3')).toBe(14) // 3 categories + 2 big posts + 9 grid
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
  })

  it('ships exactly four React islands, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    for (const component of ['Preloader', 'SearchForm', 'Navbar', 'Hero']) {
      expect(html).toContain(`component-url="/_astro/${component}.`)
      expect(html).toContain(`&quot;name&quot;:&quot;${component}&quot;`)
    }
    // Preloader SSR: the overlay ships visible (it hides after 1500ms).
    expect(count(html, 'Cooking in progress..')).toBe(1)
    expect(count(html, 'role="status"')).toBe(1)
    expect(count(html, 'Pot animation')).toBe(1)
    // SearchForm SSR: the untouched form, no clear button.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, 'type="search"')).toBe(1)
    expect(count(html, 'value=""')).toBe(1)
    expect(count(html, 'placeholder="Search..."')).toBe(1)
    expect(count(html, 'aria-label="Clear search"')).toBe(0)
    // Navbar SSR: Recipes dropdown closed, panel closed.
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Close trending panel"')).toBe(1)
    expect(count(html, 'translate-x-full')).toBe(1)
    expect(count(html, 'translate-x-0')).toBe(0)
    expect(count(html, 'aria-hidden="false"')).toBe(0)
    // Hero SSR: the first slide only (its image appears twice — the
    // <img> plus Astro's island image preload hint).
    expect(count(html, 'seed/savory-101/1200/700')).toBe(2)
    expect(count(html, 'seed/savory-102/1200/700')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('renders the top bar, navbar wordmark and trending panel', () => {
    expect(count(html, 'aria-label="Social header"')).toBe(1)
    expect(count(html, 'seed/savory-topbar/1600/300')).toBe(1) // the bar's photo background
    expect(count(html, 'bg-black/60')).toBe(1)
    expect(html).toContain('>Savory</a>')
    expect(html).toContain('>Food Blog<')
    expect(text).toContain('Food Blog')
    expect(text).toContain('Login / Register')
    expect(count(html, 'tracking-[0.2em]')).toBe(1) // the Food Blog tagline
    for (const link of ['Home', 'About Us', 'Pages', 'Recipes', 'Blog', 'Contact']) {
      expect(text, link).toContain(link)
    }
    expect(count(html, 'Trending Posts')).toBe(1)
    // Six trending thumbs (501–506): each has an <img> + a preload hint.
    expect(count(html, 'seed/savory-5')).toBe(12)
  })

  it('renders the hero carousel card and the category cards', () => {
    expect(count(html, 'aria-label="Featured posts carousel"')).toBe(1)
    expect(count(html, 'h-[420px]')).toBe(1)
    expect(count(html, 'sm:h-[600px]')).toBe(1)
    expect(text).toContain('Healthy Food')
    expect(text).toContain('By Julia Stiles')
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'hover:bg-black')).toBe(4) // 2 hero arrows + 2 Read More buttons
    // Three category cards with the white box that flips green on hover.
    expect(count(html, 'aria-label="Recipe categories"')).toBe(1)
    expect(count(html, 'w-[calc(100%-60px)]')).toBe(3)
    expect(count(html, 'group-hover:bg-brand')).toBe(3)
    expect(text).toContain('Organic Cuisine')
    expect(text).toContain('Vegetarian Food')
  })

  it('renders the two alternating big posts with square Read More buttons', () => {
    expect(count(html, 'aria-label="Featured recipes"')).toBe(1)
    expect(count(html, 'md:flex-row-reverse')).toBe(1) // the second row mirrors the first
    expect(count(html, 'min-w-[160px]')).toBe(2)
    expect(count(html, 'Read More')).toBe(2)
    expect(count(text, 'Lorem ipsum')).toBe(2)
    expect(text).toContain('Steak with boiled vegetables')
  })

  it('renders the post grid, sidebar widgets and Instagram strip', () => {
    expect(count(html, 'aria-label="Latest posts"')).toBe(1)
    expect(count(html, 'seed/savory-4')).toBe(9) // grid thumbs 401–409
    expect(count(html, 'grid gap-6 md:grid-cols-3')).toBe(1)
    expect(text).toContain('Avocado toast with egg')
    expect(count(html, 'aria-label="Sidebar"')).toBe(1)
    expect(count(html, 'Advertisement')).toBe(2) // the widget label + the ad image alt
    expect(count(html, 'seed/savory-6')).toBe(5) // recent-post thumbs 601–605
    expect(count(html, 'seed/savory-900/300/250')).toBe(1) // ad placeholder
    expect(count(html, 'border-b-2 border-brand')).toBe(1)
    expect(count(html, 'aria-label="Instagram feed"')).toBe(1)
    expect(count(html, 'grid-cols-5')).toBe(1)
    expect(count(html, 'aspect-square')).toBe(10)
    expect(count(html, 'aria-label="Instagram post of')).toBe(10)
  })

  it('renders the footer with nav, copyright and the Component Dock credit', () => {
    expect(count(html, 'text-footer-text')).toBe(6) // copyright + 5 nav links
    expect(count(html, 'decoration-brand')).toBe(5)
    expect(text).toContain('All rights reserved')
    expect(text).toContain('Free Astro Templates')
    expect(count(html, '♥')).toBe(1)
    expect(count(html, 'aria-label="love"')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'componentdock.com')).toBe(1)
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    // The title is the first text on the page.
    expect(text.indexOf('Savory')).toBe(1)
    const markers = [
      'Savory', // document title
      'Cooking in progress..', // preloader overlay
      'Login / Register', // the navbar band
      'Trending Posts', // the panel ships with the header island
      'Healthy Food', // hero card tag
      'Organic Cuisine', // category cards
      'Vegetarian Food',
      'Lorem ipsum', // big posts
      'Avocado toast with egg', // post grid
      'Advertisement', // sidebar
      'Instagram Feed', // sr-only heading of the strip
      'All rights reserved', // footer
      'Component Dock', // credit
    ]
    let previous = -1
    for (const marker of markers) {
      const at = text.indexOf(marker)
      expect(at, `marker ${marker}`).toBeGreaterThan(previous)
      previous = at
    }

    const labels = [...html.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Loading page',
      'Pot animation',
      'Social header',
      'Pinterest',
      'Facebook',
      'Twitter',
      'Instagram',
      'Submit search',
      'Open trending panel',
      'Primary',
      'Trending posts panel',
      'Close trending panel',
      'Featured posts carousel',
      'Previous slide',
      'Next slide',
      'Recipe categories',
      'Featured recipes',
      'Latest posts',
      'Sidebar',
      'Instagram feed',
      'Instagram post of a fresh salad',
      'Instagram post of a berry tart',
      'Instagram post of a pasta dish',
      'Instagram post of a soup bowl',
      'Instagram post of grilled vegetables',
      'Instagram post of a chocolate cake',
      'Instagram post of a smoothie',
      'Instagram post of a burger',
      'Instagram post of a fruit platter',
      'Instagram post of a toast breakfast',
      'love',
      'Footer',
    ])

    // All imagery is seeded picsum: 37 <img> + the top-bar background +
    // 7 island image preloads = 45 references.
    expect(count(html, '<img')).toBe(37)
    expect(count(html, 'picsum.photos/seed/')).toBe(45)
    expect(count(html, '<link rel="preload" as="image"')).toBe(7)
    expect(count(html, 'loading="lazy"')).toBe(30) // the static bands' imgs
    // Hero and trending thumbs appear twice (img + island preload hint).
    expect(count(html, 'seed/savory-101')).toBe(2)
    expect(count(html, 'seed/savory-2')).toBe(3) // categories 201–203
    expect(count(html, 'seed/savory-3')).toBe(2) // big posts 301–302
    expect(count(html, 'seed/savory-4')).toBe(9)
    expect(count(html, 'seed/savory-5')).toBe(12)
    expect(count(html, 'seed/savory-6')).toBe(5)
    expect(count(html, 'seed/savory-7')).toBe(10) // insta 701–710
    expect(count(html, 'seed/savory-900')).toBe(1)
    expect(count(html, 'seed/savory-102')).toBe(0)

    // Anchors: every internal target is a #fragment, one external credit.
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#')).toBe(56) // 61 <a> − 4 socials − 1 credit

    // Geometry: 10 inline SVGs — 6 stroked lucide glyphs (Menu,
    // ChevronDown, ArrowLeft, ArrowRight, Search, panel X) + 4 filled
    // social marks; 15 <path>, 1 <circle> (search lens).
    expect(count(html, '<svg')).toBe(10)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(10)
    expect(count(html, 'stroke-width="2"')).toBe(6)
    expect(count(html, 'stroke="currentColor"')).toBe(6)
    expect(count(html, 'stroke-linecap="round"')).toBe(6)
    expect(count(html, 'fill="currentColor"')).toBe(4)
    expect(count(html, '<path')).toBe(15)
    expect(count(html, '<circle')).toBe(1)
    expect(count(html, '<line')).toBe(0)

    // Entities: the fonts href keeps its raw &, twelve &quot; per island
    // opts JSON (4 islands), no escaped quotes or apostrophes.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&quot;')).toBe(24)
    expect(count(html, '&#x27;')).toBe(0)

    // Provenance stays out of the export entirely (the source design's
    // name and domain are asserted by the repo-level sweep, not written
    // into any app file — see docs/conventions.md).
    expect(count(html, 'surge.sh')).toBe(0)
  })

  it('loads Montserrat + Playfair Display from Google Fonts and compiles the tokens', () => {
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap',
    )
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(css).not.toBe('')
    // NOTE: the minifier shortens #666666 to #666 — assert the emitted form.
    for (const token of [
      '--color-brand:#b0c364',
      '--color-ink:#404040',
      '--color-meta:#7a7a7a',
      '--color-panel:#dadfe5',
      '--color-footer-text:#666',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('--font-sans:"Montserrat"')
    expect(css).toContain('--font-display:"Playfair Display"')
    expect(count(css, '::selection')).toBe(1)
    expect(count(css, 'scroll-behavior')).toBe(1)
    // The design ships no dark mode and no shared indigo/Inter.
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '"Inter"')).toBe(0)
  })
})
