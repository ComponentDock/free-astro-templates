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
 * scratch `chronicle_census.mjs` / `chronicle_census2.mjs` (counts
 * printed 2026-12-28). NOTE: island state ships collapsed — both
 * search forms (`type="search"`, the "Enter keyword and hit enter..."
 * placeholder), the aside menu (`aria-label="Menu"`, its close button)
 * and slides 2/3 are absent from the export and asserted in the island
 * tests instead; only the two islands' SSR markup (top row + toggles +
 * desktop nav with CSS dropdowns; hero slide 1 with card, arrows and
 * dots) is in the HTML.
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
    expect(html).toContain('<title>Chronicle — Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-paper font-sans text-ink">')
    expect(html).toContain('name="description"')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the Header island's Main nav only
    expect(count(html, '<section')).toBe(4) // hero + highlight + more posts + food
    expect(count(html, '<article')).toBe(15) // 2 + 3 + 3 + 3 + 4 post entries
    expect(count(html, '<aside')).toBe(1) // the newsletter card; the Menu panel is client-only
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1 — kept
    expect(count(html, '<h2')).toBe(5) // hero slide + 4 section titles
    expect(count(html, '<h3')).toBe(16) // 15 post titles + the newsletter card
    expect(count(html, '<form')).toBe(1) // the newsletter form; island forms are collapsed
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(8) // island 2 + hero 5 + newsletter submit
    expect(count(html, 'onsubmit="return false"')).toBe(1) // the newsletter form is no-JS
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('ships exactly two React islands, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(html).toContain('component-url="/_astro/Header.')
    expect(html).toContain('component-url="/_astro/HeroSlider.')
    expect(count(html, '&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;HeroSlider&quot;')).toBe(1)
    // Header SSR: both toggles present, every panel closed.
    expect(count(html, 'aria-label="Open search"')).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-label="Menu"')).toBe(0)
    expect(count(html, 'aria-label="Site search"')).toBe(0)
    expect(count(html, 'aria-label="Mobile search"')).toBe(0)
    expect(count(html, 'role="search"')).toBe(0)
    expect(count(html, 'type="search"')).toBe(0)
    expect(count(html, 'Enter keyword and hit enter...')).toBe(0)
    expect(count(html, 'top-search')).toBe(0)
    expect(count(html, 'mobile-search')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(0)
    // Desktop nav ships with its CSS dropdown + nested submenu in the markup.
    expect(count(html, 'invisible absolute top-full')).toBe(1)
    expect(count(html, 'hidden border-b border-black/10 bg-white lg:block')).toBe(1)
    // HeroSlider SSR: slide 1 with card, arrows and dots.
    expect(count(html, 'aria-label="Featured posts"')).toBe(1)
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide')).toBe(3)
    expect(count(html, 'aria-current="true"')).toBe(1)
    // The static newsletter form ships untouched.
    expect(count(html, 'newsletter-email')).toBe(2) // label `for` + input `id`
    expect(count(html, 'placeholder="Enter your email"')).toBe(1)
    expect(count(html, '>Subscribe<')).toBe(1)
  })

  it('renders the top bar, nav and hero slide 1', () => {
    expect(text.indexOf('Chronicle — Blog Template')).toBe(1) // the title, first in the text
    expect(text).toContain('Sign In')
    expect(text).toContain('Chronicle.')
    // Nav entries (island SSR markup).
    for (const link of [
      'Food and Drinks',
      'Categories',
      'Menu One',
      'Menu Two',
      'Menu Three',
      'Sub Menu One',
      'Sub Menu Two',
      'Sub Menu Three',
      'Travel',
      'Elements',
      'Inner Page',
      'Contact us',
    ]) {
      expect(text, link).toContain(link)
    }
    // Hero: one full-bleed slide with the centered white card.
    const slide = 'Far far away behind the Word Mountains far from Away'
    expect(text).toContain(slide)
    expect(count(html, 'chronicle-hero-1')).toBe(2) // the <img> + the island preload
    expect(count(html, 'h-screen min-h-[560px]')).toBe(1)
    expect(count(html, 'max-w-[500px]')).toBe(1)
    expect(count(html, 'h-[30px] w-[30px]')).toBe(3) // share tiles
    expect(count(html, 'shadow-[0_15px_30px_0_rgba(0,0,0,0.05)]')).toBe(4) // card + newsletter + dropdown + submenu
    expect(text).toContain('May 10, 2020 • 5 mins read')
  })

  it("renders Today's Highlight with its posts and newsletter card", () => {
    expect(text).toContain("Today's Highlight")
    expect(count(html, 'text-[18px]')).toBe(4) // four section titles
    expect(count(html, 'h-[40%] bg-brand')).toBe(4) // the highlight bars
    expect(count(html, 'w-[160px]')).toBe(9) // horizontal rows: 3 + 3 + 3
    expect(count(html, 'h-[110px]')).toBe(9)
    expect(count(html, 'gap-[30px]')).toBe(9)
    expect(text).toContain('Slow living, one quiet morning at a time')
    expect(text).toContain('A table set for the ones we love')
    expect(text).toContain('Warm bread, good coffee and nowhere to be')
    expect(text).toContain('Beyond the mountains, the rivers sing')
    expect(count(html, 'sticky top-5')).toBe(1)
    expect(count(html, 'chronicle-newsletter')).toBe(1)
    expect(text).toContain('Subscribe to Newsletter')
    expect(count(html, 'h-[45px]')).toBe(1) // the newsletter input only
  })

  it('renders the category sections and the Food and Drink cards', () => {
    for (const title of ['Lifestyle', 'Travel', 'Food and Drink']) {
      expect(text).toContain(title)
    }
    expect(text).toContain('Slow mornings start the day right')
    expect(text).toContain('A quiet corner for reading and tea')
    expect(text).toContain('Small habits, calmer weeks')
    expect(text).toContain('Far from the cities, near the clouds')
    expect(text).toContain('Winding roads and mountain towns')
    expect(text).toContain('A river walk in the early light')
    expect(text).toContain('Bread, butter and the Sunday table')
    expect(text).toContain('A bowl of soup for rainy days')
    expect(text).toContain('Coffee notes from the highlands')
    expect(text).toContain('The orchard at golden hour')
  })

  it('renders the footer with its credit and legal links', () => {
    expect(count(html, 'pt-[70px]')).toBe(1)
    expect(html).toContain(`Copyright © ${new Date().getFullYear()} All rights reserved`)
    expect(text).toContain('made with by Component Dock')
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(html).toContain('Terms &amp; Conditions')
    expect(text).toContain('Privacy Policy')
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    const markers = [
      'Chronicle — Blog Template',
      'Sign In',
      'Chronicle.',
      'Food and Drinks',
      'Far far away behind the Word Mountains far from Away',
      "Today's Highlight",
      'Slow living, one quiet morning at a time',
      'A table set for the ones we love',
      'Beyond the mountains, the rivers sing',
      'Subscribe to Newsletter',
      'Slow mornings start the day right',
      'A river walk in the early light',
      'The orchard at golden hour',
      `Copyright © ${new Date().getFullYear()}`,
      'Component Dock',
      'Terms &amp; Conditions',
    ]
    let previous = -1
    for (const marker of markers) {
      const at = text.indexOf(marker, previous + 1)
      expect(at, `marker ${marker}`).toBeGreaterThan(previous)
      previous = at
    }

    const labels = [...html.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Open search',
      'Open menu',
      'Main',
      'Featured posts',
      'Facebook',
      'Twitter',
      'Pinterest',
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      "Today's Highlight",
      'Newsletter',
      'More posts',
      'Food and Drink',
      'Facebook',
      'Twitter',
      'Linkedin',
      'YouTube',
      'love',
    ])

    // All imagery is seeded picsum: 17 <img> + 1 island preload = 18 refs.
    expect(count(html, '<img')).toBe(17)
    expect(count(html, 'picsum.photos/seed/')).toBe(18)
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([^/]+)\//g)].map((m) => m[1])
    expect(seeds).toEqual([
      'chronicle-hero-1', // the <img>
      'chronicle-hero-1', // the island preload
      'chronicle-v1',
      'chronicle-v2',
      'chronicle-h1',
      'chronicle-h2',
      'chronicle-h3',
      'chronicle-newsletter',
      'chronicle-l1',
      'chronicle-l2',
      'chronicle-l3',
      'chronicle-t1',
      'chronicle-t2',
      'chronicle-t3',
      'chronicle-f1',
      'chronicle-f2',
      'chronicle-f3',
      'chronicle-f4',
    ])
    expect(count(html, 'chronicle-hero-2')).toBe(0) // slides 2/3 are client-only
    expect(count(html, 'chronicle-hero-3')).toBe(0)

    // Anchors: every internal target is #home, one external credit.
    expect(count(html, 'href="#home"')).toBe(55)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Geometry: 14 inline SVGs — 6 island lucide (Lock, Search, Menu,
    // ChevronDown, 2 chevrons) + the footer heart + 7 brand marks
    // (3 hero share + 4 footer); stroke-width on the 7 lucide/heart
    // glyphs, fill on the 7 brand marks.
    expect(count(html, '<svg')).toBe(14)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(14)
    expect(count(html, 'stroke-width="2"')).toBe(7)
    expect(count(html, 'fill="currentColor"')).toBe(7)
    expect(count(html, '<path')).toBe(16)
    expect(count(html, '<rect')).toBe(1) // the Lock body
    expect(count(html, '<circle')).toBe(1) // the search lens
    expect(count(html, 'aria-hidden="true"')).toBe(17) // 13 svgs + 4 highlight bars

    // Entities: one &amp; (Terms), twelve &quot; (two islands' opts JSON).
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, '&quot;')).toBe(12)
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

  it('loads Jost + Playfair Display from Google Fonts and compiles the tokens', () => {
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&family=Playfair+Display:wght@400;500;700&display=swap',
    )
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(css).not.toBe('')
    for (const token of [
      '--color-brand:#c1a57b',
      '--color-brand-light:#c9b18c',
      '--color-meta:#989898',
      '--color-paper:#f0f0f0',
      '--color-tile:#f8f9fa',
      '--color-line:#e9ecef',
      '--color-ink:#000', // #000000 minified to its 3-digit form
      '--font-sans:"Jost"',
      '--font-display:"Playfair Display"',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('.bg-paper')
    // The design ships no dark mode and no shared indigo/Inter.
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '"Inter"')).toBe(0)
  })
})
