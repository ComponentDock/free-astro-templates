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
 * scratch `_sonder_census.mjs` / `_sonder_css_census.mjs` scripts
 * (counts printed 2026-12-31, iteration 233).
 * NOTE: island state ships collapsed — the Navbar's mobile menu and
 * search input are absent (they mount on toggle), the hamburger shows
 * "Open menu", both dropdowns ship `aria-expanded="false"` with their
 * sub-menus unmounted, and the NewsletterForm ships its form with
 * `noValidate` (error/success text is client-only). Neither island
 * carries an image, so there are ZERO `rel="preload"` links; all 13
 * seeded photos are static, 10 of them lazy.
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
const sourceName = ['Phil', 'osophy'].join('')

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
    expect(count(html, '<title>Sonder — Lifestyle Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Sonder — a lifestyle blog template with a dark featured-post header, a masonry post grid with pagination, a popular posts and tags strip, and a newsletter footer. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, '&amp;')).toBe(0) // the font URL ships unescaped
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'Skip to main content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      '<header',
      'Featured posts',
      'Blog posts',
      'Popular posts and tags',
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
    expect(count(html, '<nav')).toBe(5) // island Primary + pagination + 3 footer navs
    expect(count(html, '<section')).toBe(3) // featured + grid + popular strip
    expect(count(html, '<article')).toBe(10) // 3 featured + 7 grid cards
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(3) // featured big + Popular Posts + Tags
    expect(count(html, '<h3')).toBe(16) // 2 featured small + 6 grid + 4 popular + 4 footer
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<blockquote')).toBe(1) // the quote card
    expect(count(html, '</blockquote>')).toBe(1)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(1) // the newsletter field (search input is client-only)
    expect(count(html, '<button')).toBe(5) // search + hamburger + 2 dropdowns + Send
    expect(count(html, '<ul')).toBe(6) // header socials + mobile + dropdown + pagination + footer×3
    expect(count(html, '</li>')).toBe(32)
    expect(count(html, '</p>')).toBe(23)
    expect(count(html, '<img')).toBe(13)
    expect(count(html, '<svg')).toBe(36) // 10 island (Navbar 9 + Mail) + 26 static
    expect(count(html, 'www.w3.org')).toBe(5) // lucide svgs inside the two islands
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font stylesheet + bundled CSS
    expect(count(html, 'rel="preload"')).toBe(0) // no island carries an image
    expect(count(html, 'loading="lazy"')).toBe(10) // 6 grid + 4 popular
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, '<!--astro:end-->')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // both islands take no props
    expect(count(html, '&quot;')).toBe(12) // 2 islands × 6 escaped opts quotes
    expect(count(html, '{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(4) // search + hamburger + 2 dropdowns
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open search')).toBe(1)
    expect(count(html, 'Close search')).toBe(0) // client-only label
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'role="dialog"')).toBe(0) // the mobile menu unmounts while closed
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'Thank you for subscribing!')).toBe(0)
    expect(count(html, 'Search...')).toBe(0) // the search field mounts on toggle
    expect(count(html, 'type="search"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'aria-describedby')).toBe(0)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'aria-current="page"')).toBe(1) // the active pagination page
    const redText = ['text-red-', '400'].join('') // assembled: the scanner would compile it
    expect(count(html, redText)).toBe(0) // error class ships client-side only
    const successText = ['text-emerald-', '400'].join('')
    expect(count(html, successText)).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    // layout
    expect(count(html, 'min-h-screen bg-white font-sans text-ink')).toBe(1)
    expect(count(html, 'repeating-linear-gradient')).toBe(1) // the header line texture
    expect(count(html, 'bg-charcoal')).toBe(2) // header island + featured block
    expect(count(html, 'bg-coal')).toBe(1) // footer
    expect(count(html, 'bg-mist')).toBe(1) // masonry section
    expect(count(html, 'columns-1 gap-8 sm:columns-2 lg:columns-3')).toBe(1)
    expect(count(html, 'break-inside-avoid')).toBe(7) // every masonry card
    expect(count(html, 'lg:grid-cols-5')).toBe(1) // featured 3+2 split
    expect(count(html, 'lg:grid-cols-2')).toBe(1) // popular + tags columns
    expect(count(html, 'md:grid-cols-2')).toBe(1) // footer columns
    expect(count(html, 'h-[34rem]')).toBe(1) // the big featured photo
    expect(count(html, 'bg-pill')).toBe(3) // three category pills
    expect(count(html, 'bg-chip')).toBe(23) // 11 tag chips + 12 grid tags
    expect(count(html, 'hover:bg-white hover:text-brand')).toBe(1) // the Send button hover

    // fonts
    expect(count(html, 'Libre+Baskerville')).toBe(1)
    expect(count(html, 'Poppins')).toBe(1)

    // copy
    expect(count(html, 'Sonder')).toBe(4) // title + description + wordmark + copyright
    expect(count(html, 'What Your Music Preference Says About You and Your Personality.')).toBe(1)
    expect(count(html, 'The Pomodoro Technique Really Works.')).toBe(1)
    expect(count(html, 'Throwback To The Good Old Days.')).toBe(1)
    expect(count(html, 'Just a Standard Format Post.')).toBe(1)
    expect(count(html, 'Good design is making something intelligible')).toBe(1)
    expect(count(html, 'Esther Banks')).toBe(1)
    expect(count(html, '10 Interesting Facts About Caffeine.')).toBe(1)
    expect(count(html, 'No Sugar Oatmeal Cookies.')).toBe(2) // grid + popular
    expect(count(html, 'Key Benefits Of Family Photography.')).toBe(2)
    expect(count(html, 'Workspace Design Trends and Ideas.')).toBe(2)
    expect(count(html, 'Visiting Theme Parks Improves Your Health.')).toBe(2)
    expect(count(html, 'December 29, 2037')).toBe(1)
    expect(count(html, 'By John Doe on')).toBe(4) // four popular mini-cards
    expect(count(html, '>Popular Posts<')).toBe(1)
    expect(count(html, '>Tags<')).toBe(1)
    expect(count(html, 'Salad')).toBe(1)
    expect(count(html, 'Vacation')).toBe(1)
    expect(count(html, 'Self-Help')).toBe(1)
    expect(count(html, 'Privacy Policy')).toBe(1)
    expect(count(html, 'Prev')).toBe(1)
    expect(count(html, 'Next')).toBe(1)
    expect(count(html, 'Our Newsletter')).toBe(1)
    expect(count(html, 'placeholder="Your Email Address"')).toBe(1)
    expect(count(html, 'type="submit"')).toBe(1)
    expect(count(html, '>Send<')).toBe(1)
    expect(count(html, 'Back to top')).toBe(1)
    expect(count(html, '© Copyright Sonder 2038')).toBe(1)
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'JD')).toBe(1) // the big card's author monogram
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
      'https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Poppins:wght@300;400;500;600;700&display=swap': 1,
      '#main': 1,
      '#top': 50, // every decorative single-page anchor (repo precedent)
      'https://www.componentdock.com/': 1,
    })
    for (const target of Object.keys(profile).filter((h) => h.startsWith('#'))) {
      expect(count(html, `id="${target.slice(1)}"`), target).toBe(1)
    }
  })

  it('exposes the measured aria-label profile in document order', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]!)
    expect(labels).toEqual([
      'Header social links',
      'Facebook',
      'Twitter',
      'Instagram',
      'Pinterest',
      'LinkedIn',
      'Open search',
      'Open menu',
      'Primary', // island desktop nav (the mobile panel unmounts)
      'Featured posts',
      'Blog posts',
      'Pagination',
      'Popular posts and tags',
      'Quick links',
      'Archives',
      'Social',
    ])
  })

  it('ships thirteen unique seeded placeholder images and no other host', () => {
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]*)"/g)].map((m) => m[1]!)
    expect(srcs).toHaveLength(13)
    expect(new Set(srcs).size).toBe(13)
    expect(srcs).toEqual([
      'https://picsum.photos/seed/sonder-featured-1/800/1000',
      'https://picsum.photos/seed/sonder-featured-2/800/500',
      'https://picsum.photos/seed/sonder-featured-3/800/500',
      'https://picsum.photos/seed/sonder-post-1/600/400',
      'https://picsum.photos/seed/sonder-post-2/600/400',
      'https://picsum.photos/seed/sonder-post-3/600/400',
      'https://picsum.photos/seed/sonder-post-4/600/400',
      'https://picsum.photos/seed/sonder-post-5/600/400',
      'https://picsum.photos/seed/sonder-post-6/600/400',
      'https://picsum.photos/seed/sonder-popular-1/300/300',
      'https://picsum.photos/seed/sonder-popular-2/300/300',
      'https://picsum.photos/seed/sonder-popular-3/300/300',
      'https://picsum.photos/seed/sonder-popular-4/300/300',
    ])
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'More templates at Component Dock')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
  })

  it('carries the measured built-CSS tokens', () => {
    expect(count(css, '--color-brand:#0054a5')).toBe(1)
    expect(count(css, '--color-charcoal:#111')).toBe(1) // minified from #111111
    expect(count(css, '--color-coal:#151515')).toBe(1)
    expect(count(css, '--color-mist:#f2f2f2')).toBe(1)
    expect(count(css, '--color-pill:#01aef0')).toBe(1)
    expect(count(css, '--color-chip:#e2e2e2')).toBe(1)
    expect(count(css, '--color-ink:#000')).toBe(1) // minified from #000000
    expect(count(css, '--color-meta:#767676')).toBe(1)
    expect(count(css, '--color-meta-2:#727272')).toBe(1)
    expect(count(css, '--color-meta-3:#656565')).toBe(1)
    // primary scale: only 500/600/700 survive (the shared Button)
    expect(count(css, '--color-primary-500:')).toBe(1)
    expect(count(css, '--color-primary-600:')).toBe(1)
    expect(count(css, '--color-primary-700:')).toBe(1)
    expect(count(css, ['.bg-primary-', '600{'].join(''))).toBe(1)
    // unused theme steps drop out (assembled needles — see file header)
    expect(count(css, ['--color-', 'primary-50:'].join(''))).toBe(0)
    expect(count(css, ['--color-', 'primary-900:'].join(''))).toBe(0)
    // fonts: the two webfont families survive, nothing else
    expect(count(css, '--font-serif:')).toBe(1)
    expect(count(css, '--font-sans:')).toBe(1)
    expect(count(css, '"Libre Baskerville"')).toBe(1)
    expect(count(css, '"Poppins"')).toBe(1)
    expect(count(css, ['In', 'ter'].join(''))).toBe(0)
    // repo-convention dark variant candidates + shared ui source
    expect(count(css, [':where(', '.dark'].join(''))).toBe(16)
    // the island's error/success utility rules compile (client-only text)
    expect(count(css, ['.text-red-', '400'].join(''))).toBe(1)
    expect(count(css, ['.text-emerald-', '400'].join(''))).toBe(1)
    expect(count(css, ['text-red-', '600'].join(''))).toBe(0)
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
