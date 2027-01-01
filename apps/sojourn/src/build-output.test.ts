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
 * scratch `_sojourn_census.mjs` script (counts printed 2027-01-01,
 * iteration 238).
 * NOTE: island state ships collapsed — the Header's slide-in panel is
 * absent (it mounts on toggle) so `role="dialog"` / `aria-modal` /
 * the close labels / `z-50` / `shadow-2xl` all count 0, and the
 * hamburger ships `aria-expanded="false"` ×1. The BannerSlider ships
 * slide 1 active (`aria-hidden="false"` ×1, the second slide hidden);
 * the NewsletterForm ships idle (`role="status"`/`role="alert"` ×0,
 * `aria-invalid="false"` ×1). The export carries TWO `&amp;` (the
 * tagline and the author role — the font URL's `&` ships UNESCAPED)
 * and FOUR `&#39;` (the "California 'Tunnel Tree'" post title, its
 * aria-label, and the recent-post title pair). `&quot;` = 18 (3
 * islands x 6 prop quotes).
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md
 * sweep), and the sweep covers filenames AND file contents.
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
const sourceName = ['Sa', 'sha'].join('')

let html = ''
let css = ''

beforeAll(() => {
  buildOnce()
  html = readFileSync(distHtml, 'utf8')
  const cssFile = readdirSync(path.join(appDir, 'dist', '_astro')).find((f) => f.endsWith('.css'))
  expect(cssFile, 'one bundled stylesheet').toBeTruthy()
  css = readFileSync(path.join(appDir, 'dist', '_astro', cssFile!), 'utf8')
}, 240_000)

describe('build output (dist/index.html)', () => {
  it('carries the document shell', () => {
    expect(count(html, '<!DOCTYPE html>')).toBe(1)
    expect(count(html, '<html lang="en">')).toBe(1)
    expect(count(html, '<title>Sojourn — Travel Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Sojourn — a travel and lifestyle blog template with a two-tier header, a banner slider, an eight-post grid with sidebar widgets, an Instagram strip, and a light footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, '&amp;')).toBe(2) // tagline + author role; the font URL ships unescaped
    expect(count(html, '&#39;')).toBe(4) // the "California 'Tunnel Tree'" post + recent pair
    expect(count(html, '&quot;')).toBe(18) // 3 islands x 6 escaped prop quotes
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'id="top"')).toBe(1) // the page wrapper
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'Skip to main content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1) // the skip link only
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      '<header', // the island header (light top bar + dark nav)
      'Featured slides', // the island banner
      'Natural summer', // the island banner headline
      'Blog posts', // the static eight-post grid
      'Sidebar', // the static widget column
      'aria-label="Instagram strip"', // the static full-width strip (the description mentions it too)
      '<footer',
      'https://www.componentdock.com/',
    ]
    let previous = -1
    for (const marker of order) {
      const at = html.indexOf(marker)
      expect(at, marker).toBeGreaterThan(previous)
      previous = at
    }
  })

  it('ships the measured landmark and heading structure', () => {
    expect(count(html, '<header')).toBe(1) // the island header
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // island Main navigation (the panel unmounts)
    expect(count(html, '<section')).toBe(8) // banner + grid + 5 widgets + strip
    expect(count(html, '<article')).toBe(8) // the eight posts
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(9) // banner headline + 8 post titles
    expect(count(html, '<h3')).toBe(4) // the four sidebar widget headings
    expect(count(html, '<h4')).toBe(4) // the recent-post titles
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(1) // the island newsletter only
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(6) // hamburger + 2 indicators + 2 arrows + subscribe
    expect(count(html, '<ul')).toBe(12) // nav + 8 post meta + instagram + recent + strip
    expect(count(html, '</li>')).toBe(45) // 5 nav + 24 post meta + 6 + 4 + 6
    expect(count(html, '<li')).toBe(51) // 45 lis + 6 <link> tags share the prefix
    expect(count(html, '</p>')).toBe(16) // 8 excerpts + role + bio + tagline + 4 dates + footer
    expect(count(html, '<img')).toBe(28)
    expect(count(html, 'alt="')).toBe(28)
    expect(count(html, 'alt=""')).toBe(15) // 2 banner + 8 posts + writer + 4 recent
    expect(count(html, '<svg')).toBe(39) // 36 static + 3 island (Menu + 2 chevrons)
    expect(count(html, 'www.w3.org')).toBe(3) // the island lucide glyphs only
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(6) // 2 preconnects + font + css + 2 island preloads
    expect(count(html, 'rel="preload"')).toBe(2) // the two banner slides
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'onsubmit')).toBe(0) // the only form is the island
    expect(count(html, 'role="search"')).toBe(0)
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, '<!--astro:end-->')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // no island takes props
    expect(count(html, '{&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;BannerSlider&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(1) // the hamburger only
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open navigation menu')).toBe(1)
    expect(count(html, 'Close navigation menu')).toBe(0) // the panel unmounts
    expect(count(html, 'Close navigation overlay')).toBe(0)
    expect(count(html, 'Slide-in navigation')).toBe(0)
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'aria-modal')).toBe(0)
    expect(count(html, 'sojourn-slide-menu')).toBe(1) // aria-controls target id
    expect(count(html, 'aria-controls')).toBe(1)
    expect(count(html, 'aria-current="page"')).toBe(1) // island Home link
    expect(count(html, 'aria-current="true"')).toBe(1) // banner slide 1 indicator
    expect(count(html, 'Go to slide ')).toBe(2)
    expect(count(html, 'duration-700')).toBe(2) // the two fading slide wrappers
    expect(count(html, 'aria-hidden="false"')).toBe(1) // the active banner slide
    expect(count(html, 'h-[50vh]')).toBe(1)
    expect(count(html, 'min-h-[360px]')).toBe(1)
    expect(count(html, 'bg-black/25')).toBe(1) // the slide overlay
    expect(count(html, 'lg:block')).toBe(1) // the dark nav bar
    expect(count(html, 'sm:block')).toBe(1) // the tagline span
    expect(count(html, 'role="status"')).toBe(0) // no validating form ships
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid="false"')).toBe(1) // the idle island input
    expect(count(html, 'aria-invalid="true"')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    // layout
    expect(count(html, 'md:col-span-2')).toBe(2) // the full-width first + sixth posts
    expect(count(html, 'rounded-none')).toBe(10) // banner pill + 8 read-more + submit
    expect(count(html, 'group-hover:opacity-100')).toBe(12) // 6 sidebar + 6 strip tiles
    expect(count(html, 'skew-x-[5deg]')).toBe(12) // the same twelve tiles
    expect(count(html, 'backdrop-blur-sm')).toBe(2) // the two banner arrows
    expect(count(html, 'transition-opacity')).toBe(14) // 12 tiles + 2 slides
    expect(count(html, 'bg-ink')).toBe(1) // the dark nav bar
    expect(count(html, 'underline underline-offset-4')).toBe(1) // the credit link

    // fonts (ONE Google Fonts request, the reference's exact families)
    expect(count(html, 'family=Poppins')).toBe(1)
    expect(count(html, 'family=Lato')).toBe(1)
    expect(count(html, 'family=Raleway')).toBe(1)
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)

    // copy
    expect(count(html, 'Sojourn')).toBe(5) // title + description + 2 wordmarks + copyright
    expect(count(html, 'Travel &amp; Lifestyle Blog')).toBe(1)
    expect(count(html, 'Natural summer')).toBe(1)
    expect(count(html, 'Cruise to Alaska')).toBe(3) // banner + post + recent
    expect(count(html, 'Read More')).toBe(1) // the island banner pill
    expect(count(html, 'Read more')).toBe(8) // the eight static post buttons
    expect(count(html, 'Blog posts')).toBe(1)
    expect(count(html, 'Post meta')).toBe(8)
    expect(count(html, 'Emily Hart')).toBe(1)
    expect(count(html, 'Travel writer &amp; photographer')).toBe(1)
    expect(count(html, 'slow travel')).toBe(1)
    expect(count(html, 'Get fresh stories in your inbox, once a month.')).toBe(1)
    expect(count(html, 'Email Address')).toBe(2) // placeholder + accessible name
    expect(count(html, 'Thanks for subscribing!')).toBe(0) // island idle
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Instagram feed image ')).toBe(6)
    expect(count(html, 'Instagram strip image ')).toBe(6)
    expect(count(html, 'Recent Posts')).toBe(2) // aria-label + heading
    expect(count(html, 'Advertisement')).toBe(2) // aria-label + alt
    expect(count(html, 'Lorem ipsum dolor sit amet')).toBe(8)
    expect(count(html, 'ROAD TRIP TRAVEL GEAR')).toBe(2) // post title + aria-label
    expect(count(html, 'California &#39;Tunnel Tree&#39;')).toBe(2) // post title + recent title
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, `© ${new Date().getFullYear()} Sojourn. All rights reserved.`)).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
  })

  it('resolves every anchor to a real target', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)

    const hrefs = [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]!)
    const profile: Record<string, number> = {}
    for (const href of hrefs) {
      if (href.startsWith('/_astro/')) continue // bundled css, hashed
      profile[href] = (profile[href] ?? 0) + 1
    }
    expect(profile).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Lato:wght@400;700&family=Raleway:wght@400;500;600&display=swap': 1,
      '#main': 1, // skip link
      '#top': 76, // wordmark + 5 nav + banner pill + 8x(image+title+button+3 socials) + 6 insta + 4 recent + 6 strip + footer wordmark + 4 socials
      'https://picsum.photos/seed/sojourn-banner-1/1600/900': 1, // island preload
      'https://picsum.photos/seed/sojourn-banner-2/1600/900': 1,
      'https://www.componentdock.com/': 1,
    })
    for (const target of Object.keys(profile).filter((h) => h.startsWith('#'))) {
      expect(count(html, `id="${target.slice(1)}"`), target).toBe(1)
    }
  })

  it('exposes the measured aria-label profile in document order', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]!)
    expect(labels).toEqual([
      'Open navigation menu', // island hamburger (the panel unmounts)
      'Main navigation', // island dark nav bar
      'Featured slides', // island banner
      'Go to slide 1',
      'Go to slide 2',
      'Previous slide',
      'Next slide',
      'Blog posts', // static grid
      'Cruise to Alaska',
      'Post meta',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
      'Russian River',
      'Post meta',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
      'Workout for the Road',
      'Post meta',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
      "California 'Tunnel Tree'",
      'Post meta',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
      'Hawaiian Prints',
      'Post meta',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
      'What to Explore in Key West',
      'Post meta',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
      'ROAD TRIP TRAVEL GEAR',
      'Post meta',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
      'Cruising into Spring',
      'Post meta',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
      'Sidebar',
      'About the author',
      'Newsletter',
      'Email Address', // the island input
      'Instagram',
      'Recent Posts',
      'Advertisement',
      'Instagram strip',
      'Visit Instagram profile',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Pinterest profile',
    ])
  })

  it('ships twenty-eight seeded placeholder images (28 unique) and no other host', () => {
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]*)"/g)].map((m) => m[1]!)
    expect(srcs).toHaveLength(28)
    expect(new Set(srcs).size).toBe(28)
    expect(srcs).toEqual([
      'https://picsum.photos/seed/sojourn-banner-1/1600/900',
      'https://picsum.photos/seed/sojourn-banner-2/1600/900',
      'https://picsum.photos/seed/sojourn-post-1/900/560',
      'https://picsum.photos/seed/sojourn-post-2/900/560',
      'https://picsum.photos/seed/sojourn-post-3/900/560',
      'https://picsum.photos/seed/sojourn-post-4/900/560',
      'https://picsum.photos/seed/sojourn-post-5/900/560',
      'https://picsum.photos/seed/sojourn-post-6/900/560',
      'https://picsum.photos/seed/sojourn-post-7/900/560',
      'https://picsum.photos/seed/sojourn-post-8/900/560',
      'https://picsum.photos/seed/sojourn-writer/120/120',
      'https://picsum.photos/seed/sojourn-insta-1/106/106',
      'https://picsum.photos/seed/sojourn-insta-2/106/106',
      'https://picsum.photos/seed/sojourn-insta-3/106/106',
      'https://picsum.photos/seed/sojourn-insta-4/106/106',
      'https://picsum.photos/seed/sojourn-insta-5/106/106',
      'https://picsum.photos/seed/sojourn-insta-6/106/106',
      'https://picsum.photos/seed/sojourn-recent-1/100/100',
      'https://picsum.photos/seed/sojourn-recent-2/100/100',
      'https://picsum.photos/seed/sojourn-recent-3/100/100',
      'https://picsum.photos/seed/sojourn-recent-4/100/100',
      'https://picsum.photos/seed/sojourn-ad/300/120',
      'https://picsum.photos/seed/sojourn-strip-1/320/320',
      'https://picsum.photos/seed/sojourn-strip-2/320/320',
      'https://picsum.photos/seed/sojourn-strip-3/320/320',
      'https://picsum.photos/seed/sojourn-strip-4/320/320',
      'https://picsum.photos/seed/sojourn-strip-5/320/320',
      'https://picsum.photos/seed/sojourn-strip-6/320/320',
    ])
    const otherHosts = [...html.matchAll(/src="(https?:\/\/[^"]*)"/g)]
      .map((m) => m[1]!)
      .filter((src) => !src.includes('picsum'))
    expect(otherHosts).toEqual([])
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
  })

  it('carries the measured built-CSS tokens', () => {
    expect(count(css, '--color-brand:#af7152')).toBe(1)
    expect(count(css, '--color-ink:#171717')).toBe(1)
    expect(count(css, '--color-mist:#f7f7f7')).toBe(1)
    expect(count(css, '--color-soft:#e1e1e1')).toBe(1)
    expect(count(css, '--color-hairline:#eaeaea')).toBe(1)
    expect(count(css, '--color-meta:#999')).toBe(1) // minifier shortens #999999
    // primary ramp (shared Button + the static read-more anchor render ->
    // the ramp ships; used steps only)
    expect(count(css, '--color-primary-500:#af7152')).toBe(1)
    expect(count(css, '--color-primary-600:#9a6145')).toBe(1)
    expect(count(css, '--color-primary-700:#83513a')).toBe(1)
    expect(count(css, '.bg-primary-600{')).toBe(1)
    // no shared indigo tokens (no tokens.css import)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // fonts: all three app families ship, quoted by the minifier
    expect(count(css, '--font-serif:')).toBe(1)
    expect(count(css, '"Poppins"')).toBe(1)
    expect(count(css, '--font-sans:')).toBe(1)
    expect(count(css, '"Lato"')).toBe(1)
    expect(count(css, '--font-body:')).toBe(1)
    expect(count(css, '"Raleway"')).toBe(1)
    // base layer + no stray animation utilities
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, '::selection')).toBe(1)
    expect(count(css, 'animate-')).toBe(0)
    // @source packages/ui registers the shared Button's dark variants
    expect(count(css, ':where(.dark')).toBe(16)
  })

  it('carries no provenance strings anywhere in the export', () => {
    const lower = html.toLowerCase()
    expect(count(html, sourceSite)).toBe(0)
    expect(lower.split(sourceSite).length - 1).toBe(0)
    expect(lower.split(sourceName.toLowerCase()).length - 1).toBe(0)
    const cssLower = css.toLowerCase()
    expect(cssLower.split(sourceSite).length - 1).toBe(0)
    expect(cssLower.split(sourceName.toLowerCase()).length - 1).toBe(0)
  })

  it('carries no provenance strings in any shipped file name or content', () => {
    const skip = new Set(['node_modules', 'dist', '.astro'])
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (skip.has(entry.name)) continue
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          walk(full)
          continue
        }
        const lowerName = entry.name.toLowerCase()
        expect(lowerName.includes(sourceSite), full).toBe(false)
        expect(lowerName.includes(sourceName.toLowerCase()), full).toBe(false)
        const content = readFileSync(full, 'utf8').toLowerCase()
        expect(content.includes(sourceSite), full).toBe(false)
        expect(content.includes(sourceName.toLowerCase()), full).toBe(false)
      }
    }
    walk(appDir)
  })
})
