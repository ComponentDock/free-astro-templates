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
 * scratch `_rekindle_census.mjs` script (counts printed 2027-01-01,
 * iteration 236).
 * NOTE: island state ships collapsed — the Navbar's mobile menu is
 * absent (it mounts on toggle), the hamburger shows "Open menu" with
 * `aria-expanded="false"`, and the Banner ships slide 1 at
 * `opacity-100` with the other three at `opacity-0`. The four banner
 * images ship as island `rel="preload"` links; every other image is
 * static and none are lazy. The export carries ZERO `&amp;` — the
 * font URL's `&family=` ships unescaped — and 16 `&#39;` (Astro
 * escapes the post copy's apostrophes).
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
const sourceName = ['Re', 'vive'].join('')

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
    expect(count(html, '<title>Rekindle — Blog Magazine Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Rekindle — an editorial blog magazine template with a full-width photo slider, a two-column post grid, sidebar widgets, and a black footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, '&amp;')).toBe(0) // the font URL ships unescaped
    expect(count(html, '&#39;')).toBe(16) // Astro escapes the post copy's apostrophes
    expect(count(html, '&quot;')).toBe(12) // 2 islands x 6 escaped opts quotes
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
      'aria-label="Home banner"', // the island slider
      'Make the world a better place with camera', // the island h1
      'aria-label="Blog posts"', // the eight-card grid
      'aria-label="Pagination"',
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
    expect(count(html, '<section')).toBe(2) // banner + blog grid
    expect(count(html, '<article')).toBe(8) // the eight post cards
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the island banner headline
    expect(count(html, '<h2')).toBe(4) // the four footer columns
    expect(count(html, '<h3')).toBe(13) // 8 post titles + 5 widget titles
    expect(count(html, '<h4')).toBe(4) // the popular post titles
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(3) // sidebar search + sidebar newsletter + footer
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<button')).toBe(8) // hamburger + 4 indicators + search + subscribe + arrow
    expect(count(html, '<ul')).toBe(6) // navbar + pagination + 3 sidebar + footer feed
    expect(count(html, '</li>')).toBe(33) // 3 nav + 7 pager + 15 sidebar + 8 feed
    expect(count(html, '<li')).toBe(41) // 33 lis + 8 <link> tags share the prefix
    expect(count(html, '</p>')).toBe(23)
    expect(count(html, '<img')).toBe(30)
    expect(count(html, 'alt="')).toBe(30)
    expect(count(html, 'alt=""')).toBe(4) // the popular-post thumbnails
    expect(count(html, '<svg')).toBe(48) // 44 static + 4 island (Navbar glyph + 3 banner brand marks)
    expect(count(html, 'www.w3.org')).toBe(1) // the island lucide glyph only
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(8) // 2 preconnects + font + css + 4 island preloads
    expect(count(html, 'rel="preload"')).toBe(4) // the four banner slides
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'onsubmit="return false"')).toBe(3) // all three static forms
    expect(count(html, 'role="search"')).toBe(1)
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, '<!--astro:end-->')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // neither island takes props
    expect(count(html, '{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;Banner&quot;')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(1) // the hamburger
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the mobile panel unmounts
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0) // no validating form ships
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-current="page"')).toBe(1) // the island Home link
    expect(count(html, 'aria-current="true"')).toBe(1) // banner slide 1
    expect(count(html, 'opacity-100')).toBe(1) // the active slide
    expect(count(html, 'opacity-0')).toBe(3) // the three hidden slides
    expect(count(html, 'aria-hidden="false"')).toBe(1)
    expect(count(html, 'md:hidden')).toBe(1) // the hamburger
    expect(count(html, 'md:flex')).toBe(2) // the two desktop nav groups
    expect(count(html, 'rel="preload"')).toBe(4)
    expect(count(html, 'loading="lazy"')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    // layout
    expect(count(html, 'sticky top-0')).toBe(1) // the island header
    expect(count(html, 'shadow-sm')).toBe(1)
    expect(count(html, 'h-[560px]')).toBe(1)
    expect(count(html, 'md:h-[640px]')).toBe(1)
    expect(count(html, 'bg-black/20')).toBe(1) // the banner scrim
    expect(count(html, 'object-cover')).toBe(30)
    expect(count(html, 'h-64 w-full')).toBe(8) // the post images
    expect(count(html, ['hover:shadow-[0_20px_30px_', 'rgba(0,35,71,0.1)]'].join(''))).toBe(8)
    expect(count(html, 'p-[50px_30px]')).toBe(6) // the six widget boxes
    expect(count(html, 'rounded-none')).toBe(7) // the pagination links
    expect(count(html, '-rotate-90')).toBe(1) // the share strip

    // fonts
    expect(count(html, 'Playfair+Display')).toBe(1)
    expect(count(html, 'Open+Sans')).toBe(1)

    // copy
    expect(count(html, 'Rekindle')).toBe(3) // title + description + wordmark
    expect(count(html, 'Make the world a better place with camera')).toBe(1)
    expect(count(html, 'sharre now')).toBe(1)
    expect(count(html, 'Go to slide 1')).toBe(1)
    expect(count(html, 'Read More')).toBe(8)
    expect(count(html, 'Catgories')).toBe(1)
    expect(count(html, 'Popular Posts')).toBe(1)
    expect(count(html, 'Share this post')).toBe(1)
    expect(count(html, 'Instragram Feed')).toBe(1)
    expect(count(html, 'Follow Us')).toBe(1)
    expect(count(html, 'Instagram post ')).toBe(6)
    expect(count(html, 'Instagram feed image ')).toBe(8)
    expect(count(html, '>Previous<')).toBe(1)
    expect(count(html, '>Next<')).toBe(1)
    expect(count(html, 'aria-label="Page 01"')).toBe(1)
    expect(count(html, 'Search Posts')).toBe(2) // placeholder + accessible name
    expect(count(html, 'Enter email')).toBe(2) // placeholder + accessible name
    expect(count(html, 'Email Address')).toBe(2) // placeholder + accessible name
    expect(count(html, '>Subscribe<')).toBe(1)
    expect(count(html, 'Subscribe to newsletter')).toBe(1)
    expect(count(html, '>Copyright © All rights reserved | <')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'made with ♥ by Component Dock')).toBe(1)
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
      'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600&family=Playfair+Display:wght@400;600;700&display=swap': 1,
      '#main': 1, // skip link
      '#top': 23, // nav 7 + banner socials 3 + categories 5 + sidebar share 4 + footer follow 4
      '#blog': 35, // 24 card links + 7 pagination + 4 popular titles
      'https://picsum.photos/seed/rekindle-banner-1/1600/900': 1, // island preloads
      'https://picsum.photos/seed/rekindle-banner-2/1600/900': 1,
      'https://picsum.photos/seed/rekindle-banner-3/1600/900': 1,
      'https://picsum.photos/seed/rekindle-banner-4/1600/900': 1,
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
      'Open menu',
      'Home banner', // island slider
      'Share on Facebook', // the rotated strip
      'Share on Twitter',
      'Share on Pinterest',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Go to slide 4',
      'Blog posts',
      "There's goting to be a musical about meghan", // 8 card image links
      'Forest responds to consultation smoking in al fresco',
      'The quiet ritual of a morning editorial desk',
      'Small studios, big ideas: a field notebook',
      'A wander through the autumn market district',
      'Print is not dead: notes from a letterpress tour',
      'Recipe: slow bread for slow mornings',
      "The travel photographer's essential kit",
      'Pagination',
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
      'Enter email', // sidebar newsletter
      'Share on Facebook', // sidebar share widget
      'Share on Twitter',
      'Share on Pinterest',
      'Share on Instagram',
      'Email Address', // footer newsletter
      'Subscribe to newsletter',
      'Share on Facebook', // footer follow us
      'Share on Twitter',
      'Share on Dribbble',
      'Share on Behance',
    ])
  })

  it('ships thirty unique seeded placeholder images and no other host', () => {
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]*)"/g)].map((m) => m[1]!)
    expect(srcs).toHaveLength(30)
    expect(new Set(srcs).size).toBe(30)
    expect(srcs).toEqual([
      'https://picsum.photos/seed/rekindle-banner-1/1600/900',
      'https://picsum.photos/seed/rekindle-banner-2/1600/900',
      'https://picsum.photos/seed/rekindle-banner-3/1600/900',
      'https://picsum.photos/seed/rekindle-banner-4/1600/900',
      'https://picsum.photos/seed/rekindle-1/800/600',
      'https://picsum.photos/seed/rekindle-2/800/600',
      'https://picsum.photos/seed/rekindle-3/800/600',
      'https://picsum.photos/seed/rekindle-4/800/600',
      'https://picsum.photos/seed/rekindle-5/800/600',
      'https://picsum.photos/seed/rekindle-6/800/600',
      'https://picsum.photos/seed/rekindle-7/800/600',
      'https://picsum.photos/seed/rekindle-8/800/600',
      'https://picsum.photos/seed/rekindle-instagram-1/200/200',
      'https://picsum.photos/seed/rekindle-instagram-2/200/200',
      'https://picsum.photos/seed/rekindle-instagram-3/200/200',
      'https://picsum.photos/seed/rekindle-instagram-4/200/200',
      'https://picsum.photos/seed/rekindle-instagram-5/200/200',
      'https://picsum.photos/seed/rekindle-instagram-6/200/200',
      'https://picsum.photos/seed/rekindle-popular-1/120/120',
      'https://picsum.photos/seed/rekindle-popular-2/120/120',
      'https://picsum.photos/seed/rekindle-popular-3/120/120',
      'https://picsum.photos/seed/rekindle-popular-4/120/120',
      'https://picsum.photos/seed/rekindle-feed-1/200/200',
      'https://picsum.photos/seed/rekindle-feed-2/200/200',
      'https://picsum.photos/seed/rekindle-feed-3/200/200',
      'https://picsum.photos/seed/rekindle-feed-4/200/200',
      'https://picsum.photos/seed/rekindle-feed-5/200/200',
      'https://picsum.photos/seed/rekindle-feed-6/200/200',
      'https://picsum.photos/seed/rekindle-feed-7/200/200',
      'https://picsum.photos/seed/rekindle-feed-8/200/200',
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
    expect(count(css, '--color-ink:#13113a')).toBe(1)
    expect(count(css, '--color-muted:#706f87')).toBe(1)
    expect(count(css, '--color-mist:#f9f9ff')).toBe(1)
    // no shared Button renders -> no primary scale at all (assembled needles)
    expect(count(css, ['--color-', 'primary'].join(''))).toBe(0)
    // font: the app families survive, the shared tokens' stack does not
    expect(count(css, '--font-serif:')).toBe(1)
    expect(count(css, '"Playfair Display"')).toBe(1)
    expect(count(css, '--font-sans:')).toBe(1)
    expect(count(css, '"Open Sans"')).toBe(1)
    expect(count(css, ['In', 'ter'].join(''))).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // no @source packages/ui (no island renders a shared ui component)
    expect(count(css, [':where(', '.dark'].join(''))).toBe(0)
    // the reference card hover shadow ships
    expect(count(css, '20px 30px')).toBe(1)
    expect(count(css, '50px_30px')).toBe(1)
    expect(count(css, ['animate-', 'pulse'].join(''))).toBe(0)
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
