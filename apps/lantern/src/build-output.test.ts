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
 * scratch `_lantern_census.mjs` script (counts printed 2026-12-31,
 * iteration 234).
 * NOTE: island state ships collapsed — the Header's mobile menu and
 * search input are absent (they mount on toggle), the hamburger shows
 * "Open menu", the Sport dropdown ships `aria-expanded="false"` with
 * its sub-menu unmounted, and the NewsletterForm ships its form with
 * `noValidate` (error/success text is client-only). Neither island
 * carries an image, so there are ZERO `rel="preload"` links; all 26
 * seeded photos are static and none are lazy.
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
const sourceName = ['Quit', 'elight'].join('')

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
    expect(count(html, '<title>Lantern — Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Lantern — a news and blog template with a full-height hero and hot-news rail, an article grid with trending and video blocks, a story sidebar, and a newsletter footer. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, '&amp;')).toBe(0) // the font URL ships unescaped
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'Skip to main content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(2) // skip link + Continue Reading
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      '<header',
      'id="home"', // the hero carries the wordmark/Home target
      'Featured post',
      'Latest articles',
      'TOP STORIES', // sidebar after the article grid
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
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // island Primary (the mobile panel unmounts)
    expect(count(html, '<section')).toBe(2) // hero + Latest articles
    expect(count(html, '<article')).toBe(13) // 6 grid + 3 trending small + 4 video list
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the hero headline
    expect(count(html, '<h2')).toBe(5) // HOT NEWS + 2 block headings + 2 sidebar headings
    expect(count(html, '<h3')).toBe(22) // 6 hot news + 6 grid + 2 splits + 4 stories + 4 newest
    expect(count(html, '<h4')).toBe(7) // 3 trending small + 4 video list
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(1) // the newsletter field (search input is client-only)
    expect(count(html, '<button')).toBe(4) // search + hamburger + Sport + SUBSCRIBE
    expect(count(html, '<ul')).toBe(3) // desktop nav + 2 sidebar lists
    expect(count(html, '</li>')).toBe(16) // 8 nav + 8 sidebar
    expect(count(html, '<li')).toBe(20) // 16 lis + 4 <link> tags share the prefix
    expect(count(html, '</p>')).toBe(47)
    expect(count(html, '<img')).toBe(26)
    expect(count(html, '<svg')).toBe(54) // 51 static (12 hero + 35 grid + 4 sidebar) + 3 island
    expect(count(html, 'www.w3.org')).toBe(3) // the island lucide glyphs only
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font stylesheet + bundled CSS
    expect(count(html, 'rel="preload"')).toBe(0) // no island carries an image
    expect(count(html, 'loading="lazy"')).toBe(0)
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, '<!--astro:end-->')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // both islands take no props
    expect(count(html, '&quot;')).toBe(12) // 2 islands × 6 escaped opts quotes
    expect(count(html, '{&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(3) // search + hamburger + Sport
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open search')).toBe(1)
    expect(count(html, 'Close search')).toBe(0) // client-only label
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'role="dialog"')).toBe(0) // not used by this header
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the mobile menu unmounts while closed
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Thank you for subscribing!')).toBe(0)
    expect(count(html, 'Search here')).toBe(0) // the search field mounts on toggle
    expect(count(html, 'type="search"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'aria-describedby')).toBe(0)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'aria-current')).toBe(0) // no pagination in this design
  })

  it('renders the reference layout and copy', () => {
    // layout
    expect(count(html, 'relative min-h-screen bg-white font-sans text-ink')).toBe(1)
    expect(count(html, 'min-h-[800px]')).toBe(1) // full-height hero
    expect(count(html, 'bg-mist')).toBe(1) // the light-grey content section
    expect(count(html, 'bg-coal')).toBe(1) // the dark footer
    expect(count(html, 'lg:grid-cols-12')).toBe(1) // 8/4 content split
    expect(count(html, 'lg:col-span-8')).toBe(1)
    expect(count(html, 'lg:col-span-4')).toBe(1)
    expect(count(html, 'snap-x')).toBe(1) // the HOT NEWS rail
    expect(count(html, 'bg-black/50')).toBe(10) // hero scrim + 5 play circles + 4 sidebar plays
    expect(count(html, 'border-dashed')).toBe(2) // the two ad placeholders
    expect(count(html, 'hover:bg-brand')).toBe(12)
    expect(count(html, 'text-tag-red')).toBe(6) // ART/BEAUTY category tags
    expect(count(html, 'text-tag-green')).toBe(5) // MUSIC/DESIGN category tags

    // fonts
    expect(count(html, 'Poppins')).toBe(1)

    // copy
    expect(count(html, 'Lantern')).toBe(5) // title + description + 2 wordmarks + blurb
    expect(count(html, 'HOT NEWS')).toBe(1)
    expect(count(html, 'Continue Reading')).toBe(1)
    expect(count(html, 'The Shoddy Science Behind Most Pregnancy Advice')).toBe(4) // hero + hot card + story
    expect(count(html, 'Whats trending')).toBe(1)
    expect(count(html, 'Most Popular Videos')).toBe(1)
    expect(count(html, 'LOAD MORE')).toBe(1)
    expect(count(html, 'TOP STORIES')).toBe(1)
    expect(count(html, 'NEWEST VIDEO')).toBe(1)
    expect(count(html, 'placeholder="Your Email"')).toBe(1)
    expect(count(html, 'type="submit"')).toBe(1)
    expect(count(html, '>SUBSCRIBE<')).toBe(1)
    expect(count(html, 'Copyright © 2026 All rights reserved')).toBe(1)
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'As an Alcoholic, Your Company “Parks” Are Killing Me')).toBe(4) // split + story + newest
    expect(count(html, 'Inside the Atelier of a Couture House')).toBe(5) // split + featured play label + story + newest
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
      'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap': 1,
      '#main': 2, // skip link + Continue Reading
      '#home': 3, // wordmark + Home nav + footer wordmark
      '#top': 6, // the six nav-only decorative links (repo precedent)
      '#hot-news': 6, // the six HOT NEWS cards
      '#article': 12, // grid images + titles
      '#trending': 8, // featured split + 3 small cards
      '#video': 18, // 10 grid + 8 sidebar
      '#load-more': 1,
      '#story': 4, // the four top-story rows
      'https://www.componentdock.com/': 1,
    })
    for (const target of Object.keys(profile).filter((h) => h.startsWith('#'))) {
      expect(count(html, `id="${target.slice(1)}"`), target).toBe(1)
    }
  })

  it('exposes the measured aria-label profile in document order', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]!)
    expect(labels).toEqual([
      'Open search',
      'Open menu',
      'Primary', // island desktop nav (the mobile panel unmounts)
      'Featured post',
      'Latest articles',
      'Play video: Inside the Atelier of a Couture House',
      'Play video: Drummers of the City — A Documentary',
      'Play video: Catching the First Train to Nowhere',
      'Play video: The Last Minute of the Final',
      'Play video: Restoring a Renaissance Fresco',
      'Sidebar',
      'Ad',
      'Play video: I Got Off Adderall and Xanax Using Psilocybin',
      'Play video: As an Alcoholic, Your Company “Parks” Are Killing Me',
      'Play video: The Shoddy Science Behind Most Pregnancy Advice',
      'Play video: Inside the Atelier of a Couture House',
      'Ad',
    ])
  })

  it('ships twenty-six unique seeded placeholder images and no other host', () => {
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]*)"/g)].map((m) => m[1]!)
    expect(srcs).toHaveLength(26)
    expect(new Set(srcs).size).toBe(26)
    expect(srcs).toEqual([
      'https://picsum.photos/seed/lantern-hero/1600/900',
      'https://picsum.photos/seed/lantern-hot-1/300/150',
      'https://picsum.photos/seed/lantern-hot-2/300/150',
      'https://picsum.photos/seed/lantern-hot-3/300/150',
      'https://picsum.photos/seed/lantern-hot-4/300/150',
      'https://picsum.photos/seed/lantern-hot-5/300/150',
      'https://picsum.photos/seed/lantern-hot-6/300/150',
      'https://picsum.photos/seed/lantern-article-1/400/250',
      'https://picsum.photos/seed/lantern-article-2/400/250',
      'https://picsum.photos/seed/lantern-article-3/400/250',
      'https://picsum.photos/seed/lantern-article-4/400/250',
      'https://picsum.photos/seed/lantern-article-5/400/250',
      'https://picsum.photos/seed/lantern-article-6/400/250',
      'https://picsum.photos/seed/lantern-trending-featured/600/400',
      'https://picsum.photos/seed/lantern-trending-1/400/250',
      'https://picsum.photos/seed/lantern-trending-2/400/250',
      'https://picsum.photos/seed/lantern-trending-3/400/250',
      'https://picsum.photos/seed/lantern-video-featured/600/400',
      'https://picsum.photos/seed/lantern-video-1/400/250',
      'https://picsum.photos/seed/lantern-video-2/400/250',
      'https://picsum.photos/seed/lantern-video-3/400/250',
      'https://picsum.photos/seed/lantern-video-4/400/250',
      'https://picsum.photos/seed/lantern-story-1/120/120',
      'https://picsum.photos/seed/lantern-story-2/120/120',
      'https://picsum.photos/seed/lantern-story-3/120/120',
      'https://picsum.photos/seed/lantern-story-4/120/120',
    ])
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'More templates at Component Dock')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
  })

  it('carries the measured built-CSS tokens', () => {
    expect(count(css, '--color-brand:#f9b500')).toBe(1)
    expect(count(css, '--color-ink:#111')).toBe(1) // minified from #111111
    expect(count(css, '--color-coal:#191919')).toBe(1)
    expect(count(css, '--color-mist:#f8f8f8')).toBe(1)
    expect(count(css, '--color-ash:#aaa')).toBe(1) // minified from #aaaaaa
    expect(count(css, '--color-lt-black:#888')).toBe(1) // minified from #888888
    expect(count(css, '--color-tag-red:#e14a3d')).toBe(1)
    expect(count(css, '--color-tag-blue:#58adee')).toBe(1)
    expect(count(css, '--color-tag-green:#36d98a')).toBe(1)
    expect(count(css, '--color-tag-indigo:#365b99')).toBe(1)
    // unused declared tokens drop out (assembled needles — see file header)
    expect(count(css, ['--color-', 'mist-2:'].join(''))).toBe(0)
    expect(count(css, ['--color-', 'grey:'].join(''))).toBe(0)
    // primary scale: only 500/600/700 survive (the shared Button)
    expect(count(css, '--color-primary-500:')).toBe(1)
    expect(count(css, '--color-primary-600:')).toBe(1)
    expect(count(css, '--color-primary-700:')).toBe(1)
    expect(count(css, ['.bg-primary-', '600{'].join(''))).toBe(1)
    expect(count(css, ['--color-', 'primary-50:'].join(''))).toBe(0)
    expect(count(css, ['--color-', 'primary-900:'].join(''))).toBe(0)
    expect(count(css, ['var(--color-', 'primary)'].join(''))).toBe(0)
    // font: Poppins survives, the shared tokens' stack does not
    expect(count(css, '--font-sans:')).toBe(1)
    expect(count(css, '"Poppins"')).toBe(1)
    expect(count(css, ['In', 'ter'].join(''))).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // repo-convention dark variant candidates + shared ui source
    expect(count(css, [':where(', '.dark'].join(''))).toBe(16)
    // the island's tag utility rules compile (they also ship statically)
    expect(count(css, ['text-tag-', 'red{'].join(''))).toBe(1)
    expect(count(css, ['text-tag-', 'green{'].join(''))).toBe(1)
    expect(count(css, ['text-red-', '600'].join(''))).toBe(0)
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
