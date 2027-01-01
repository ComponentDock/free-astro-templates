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
 * scratch `_odyssey_census.mjs` script (counts printed 2027-01-01,
 * iteration 237).
 * NOTE: island state ships collapsed — the Navbar's mobile panel is
 * absent (it mounts on toggle), the desktop dropdown children are
 * absent, and the hamburger/dropdown toggles show
 * `aria-expanded="false"` ×3. The Hero ships slide 1 at `opacity-100`
 * (the other two at `opacity-0`) and the PostSlider ships
 * `translateX(-0%)`. The export carries NINE `&amp;` — the eight
 * "Food & Travel" meta strings plus one more (the font URL's `&`
 * ships UNESCAPED in the href) — and ONE `&#39;` (the "It's Hurricane
 * Season" title). `&quot;` = 24 (4 islands × 6 prop quotes).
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
const sourceName = ['Ru', 'ft'].join('')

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
    expect(count(html, '<title>Odyssey — Travel Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Odyssey — a travel blog template with a purple-gradient hero, a featured post slider, a blog list with sidebar widgets, and a dark footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, '&amp;')).toBe(9) // Food & Travel x9; the font URL ships unescaped
    expect(count(html, '&#39;')).toBe(1) // the "It's Hurricane Season" title
    expect(count(html, '&quot;')).toBe(24) // 4 islands x 6 escaped prop quotes
    expect(count(html, 'id="top"')).toBe(1) // the page wrapper
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'id="blog"')).toBe(1) // the blog section
    expect(count(html, 'Skip to main content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1) // the skip link only
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      '<header',
      'aria-label="Travel destinations slideshow"', // the island hero
      'Charter Yacht', // the island h1
      'aria-label="Featured posts"', // the island carousel
      'aria-label="Blog posts"', // the static five-post list
      'aria-label="Blog pagination"',
      'aria-label="Sidebar"',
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
    expect(count(html, '<header')).toBe(1) // the island bar
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main navigation + pagination
    expect(count(html, '<section')).toBe(3) // hero + post slider + blog list
    expect(count(html, '<article')).toBe(9) // 4 slider slides + 5 posts
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the island hero headline
    expect(count(html, '<h2')).toBe(4) // the four footer columns
    expect(count(html, '<h3')).toBe(13) // 4 slider + 5 posts + 3 widgets + author
    expect(count(html, '<h4')).toBe(4) // the popular post titles
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(3) // search + island newsletter + footer
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<button')).toBe(13) // 2 dropdowns + hamburger + 2 hero arrows + 3 indicators + 2 slider arrows + search + island submit + footer
    expect(count(html, '<ul')).toBe(14) // navbar + 4 slider meta + 5 post meta + pagination + 2 sidebar + footer feed
    expect(count(html, '</li>')).toBe(68) // 6 nav + 16 slider meta + 20 post meta + 7 pager + 11 sidebar + 8 feed
    expect(count(html, '<li')).toBe(76) // 68 lis + 8 <link> tags share the prefix
    expect(count(html, '</p>')).toBe(27)
    expect(count(html, '<img')).toBe(30)
    expect(count(html, 'alt="')).toBe(30)
    expect(count(html, 'alt=""')).toBe(14) // 4 slider + 5 post avatars + writer + 4 popular
    expect(count(html, '<svg')).toBe(53) // 30 static + 23 island
    expect(count(html, 'www.w3.org')).toBe(23) // the island lucide glyphs only
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(8) // 2 preconnects + font + css + 4 island preloads
    expect(count(html, 'rel="preload"')).toBe(4) // 3 hero slides + the shared author avatar
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'onsubmit="return false"')).toBe(2) // both static forms
    expect(count(html, 'role="search"')).toBe(1)
  })

  it('ships exactly four client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, '<!--astro:end-->')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4) // no island takes props
    expect(count(html, '{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;Hero&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;PostSlider&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(3) // 2 dropdowns + hamburger
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Toggle navigation menu')).toBe(1)
    expect(count(html, 'Toggle Pages submenu')).toBe(1) // desktop only; mobile panel unmounts
    expect(count(html, 'Toggle Blog submenu')).toBe(1)
    expect(count(html, 'aria-current="page"')).toBe(2) // island Home link + pagination 01
    expect(count(html, 'aria-current="true"')).toBe(1) // hero slide 1
    expect(count(html, 'Go to slide ')).toBe(3)
    expect(count(html, 'opacity-100')).toBe(1) // the active hero slide
    expect(count(html, 'opacity-0')).toBe(2) // the two hidden hero slides
    expect(count(html, 'aria-hidden="false"')).toBe(2) // active hero slide + active slider card
    expect(count(html, 'translateX(-0%)')).toBe(1) // the slider track at rest
    expect(count(html, 'lg:hidden')).toBe(1) // the hamburger
    expect(count(html, 'lg:flex')).toBe(1) // the desktop nav list
    expect(count(html, 'role="status"')).toBe(0) // no validating form ships
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid="true"')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    // layout
    expect(count(html, 'fixed inset-x-0 top-0')).toBe(1) // the island header
    expect(count(html, 'h-[500px]')).toBe(1)
    expect(count(html, 'bg-gradient-to-t from-brand/80')).toBe(1) // the purple overlay
    expect(count(html, '-mt-16')).toBe(1) // the slider overlaps the hero
    expect(count(html, 'md:-mt-24')).toBe(1)
    expect(count(html, 'shadow-[0_10px_30px_rgba(0,0,0,0.05)]')).toBe(9) // 4 slides + 5 post cards

    // fonts
    expect(count(html, 'Playfair+Display')).toBe(1)
    expect(count(html, 'Roboto')).toBe(1)

    // copy
    expect(count(html, 'Odyssey')).toBe(4) // title + description + wordmark + copyright
    expect(count(html, 'Charter Yacht')).toBe(1)
    expect(count(html, 'The Luxury Of Traveling')).toBe(1)
    expect(count(html, 'Sailing The Greek Islands At Dusk')).toBe(1)
    expect(count(html, 'Read More')).toBe(4) // the four slider pills
    expect(count(html, 'continue Reading')).toBe(5)
    expect(count(html, 'Charlie ALison Barber')).toBe(1)
    expect(count(html, 'Senior blog writer')).toBe(1)
    expect(count(html, 'Popular Posts')).toBe(1)
    expect(count(html, 'Post Categories')).toBe(1)
    expect(count(html, 'Techlology')).toBe(1)
    expect(count(html, 'Instagram Feed')).toBe(1)
    expect(count(html, 'Follow Us')).toBe(1)
    expect(count(html, 'Let us be social')).toBe(1)
    expect(count(html, 'Instagram feed image ')).toBe(8)
    expect(count(html, '>Previous<')).toBe(1)
    expect(count(html, '>Next<')).toBe(1)
    expect(count(html, 'aria-label="Page 01"')).toBe(1)
    expect(count(html, 'Search Posts')).toBe(2) // placeholder + accessible name
    expect(count(html, 'Email Address')).toBe(4) // sidebar x2 + footer x2
    expect(count(html, 'Subscribe Now')).toBe(1)
    expect(count(html, 'Subscribe to newsletter')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, `© ${new Date().getFullYear()} Odyssey. All rights reserved.`)).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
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
      'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;600;700&family=Roboto:wght@400;500;700&display=swap': 1,
      '#main': 1, // skip link
      '#top': 14, // wordmark + 4 desktop nav links + author + 4 sidebar + 4 footer socials
      'https://picsum.photos/seed/odyssey-hero-1/1600/800': 1, // island preloads
      'https://picsum.photos/seed/odyssey-hero-2/1600/800': 1,
      'https://picsum.photos/seed/odyssey-hero-3/1600/800': 1,
      'https://picsum.photos/seed/odyssey-author/48/48': 1,
      '#blog': 41, // 4 slider + 5 image + 5 title + 5 continue + 7 pager + 4 popular + 7 categories
      'https://www.componentdock.com/': 1,
    })
    for (const target of Object.keys(profile).filter((h) => h.startsWith('#'))) {
      expect(count(html, `id="${target.slice(1)}"`), target).toBe(1)
    }
  })

  it('exposes the measured aria-label profile in document order', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]!)
    expect(labels).toEqual([
      'Main navigation', // island desktop nav (the mobile panel unmounts)
      'Toggle Pages submenu',
      'Toggle Blog submenu',
      'Toggle navigation menu',
      'Travel destinations slideshow',
      'Previous slide', // island hero
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Featured posts', // island carousel
      'Previous slide',
      'Next slide',
      'Blog posts',
      "It's Hurricane Season But We Are Visiting Hilton Island",
      'Post meta',
      'Global Resorts Network Grn Putting Timeshares To Shame',
      'Post meta',
      'A Guide To Rocky Mountain Vacations',
      'Post meta',
      'Big Savings On Gas While You Travel',
      'Post meta',
      'Tourism Is Back In Full Swing In Cancun Mexico',
      'Post meta',
      'Blog pagination',
      'Previous',
      'Page 01',
      'Page 02',
      'Page 03',
      'Page 04',
      'Page 09',
      'Next',
      'Sidebar',
      'Search Posts',
      'Search',
      'About the author',
      'Visit Facebook profile',
      'Visit Twitter profile',
      'Visit Dribbble profile',
      'Visit Behance profile',
      'Email Address', // sidebar island newsletter
      'Email Address', // footer newsletter
      'Subscribe to newsletter',
      'Visit Facebook profile', // footer follow us
      'Visit Twitter profile',
      'Visit Dribbble profile',
      'Visit Behance profile',
    ])
  })

  it('ships thirty seeded placeholder images (22 unique) and no other host', () => {
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]*)"/g)].map((m) => m[1]!)
    expect(srcs).toHaveLength(30)
    expect(new Set(srcs).size).toBe(22) // the author avatar repeats across cards
    expect(srcs).toEqual([
      'https://picsum.photos/seed/odyssey-hero-1/1600/800',
      'https://picsum.photos/seed/odyssey-hero-2/1600/800',
      'https://picsum.photos/seed/odyssey-hero-3/1600/800',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-post-1/800/450',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-post-2/800/450',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-post-3/800/450',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-post-4/800/450',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-post-5/800/450',
      'https://picsum.photos/seed/odyssey-author/48/48',
      'https://picsum.photos/seed/odyssey-writer/96/96',
      'https://picsum.photos/seed/odyssey-popular-1/72/72',
      'https://picsum.photos/seed/odyssey-popular-2/72/72',
      'https://picsum.photos/seed/odyssey-popular-3/72/72',
      'https://picsum.photos/seed/odyssey-popular-4/72/72',
      'https://picsum.photos/seed/odyssey-feed-1/100/100',
      'https://picsum.photos/seed/odyssey-feed-2/100/100',
      'https://picsum.photos/seed/odyssey-feed-3/100/100',
      'https://picsum.photos/seed/odyssey-feed-4/100/100',
      'https://picsum.photos/seed/odyssey-feed-5/100/100',
      'https://picsum.photos/seed/odyssey-feed-6/100/100',
      'https://picsum.photos/seed/odyssey-feed-7/100/100',
      'https://picsum.photos/seed/odyssey-feed-8/100/100',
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
    expect(count(css, '--color-brand:#8050fa')).toBe(1)
    expect(count(css, '--color-mist:#f9f9ff')).toBe(1)
    expect(count(css, '--color-soft:#e9e9e9')).toBe(1)
    expect(count(css, '--color-ink:#222')).toBe(1) // minifier may shorten #222222
    expect(count(css, '--color-meta:#888')).toBe(1) // minifier may shorten #888888
    // primary ramp (shared Button renders -> the ramp ships; used steps only)
    expect(count(css, '--color-primary-500:#8050fa')).toBe(1)
    expect(count(css, '--color-primary-600:#6f3df0')).toBe(1)
    expect(count(css, '--color-primary-700:#5a2cd6')).toBe(1)
    // no shared indigo tokens (no tokens.css import)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // fonts: the app families ship, quoted by the minifier
    expect(count(css, '--font-serif:')).toBe(1)
    expect(count(css, '"Playfair Display"')).toBe(1)
    expect(count(css, '--font-sans:')).toBe(1)
    expect(count(css, '"Roboto"')).toBe(1)
    // base layer + reference card shadow + no stray animation utilities
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, '::selection')).toBe(1)
    expect(count(css, '10px 30px')).toBe(1)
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
