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
 * scratch `_serif_census*.mjs` scripts (counts printed 2027-01-01,
 * iteration 239).
 * NOTE: island state ships collapsed — the Header's mobile panel and
 * the Pages dropdown are absent (they mount on interaction), so
 * `Mobile navigation` / `Pages submenu` / `Close menu` count 0 and the
 * hamburger ships `aria-expanded="false"` ×1 (the Pages link ships one
 * more). The export carries ONE `&amp;` (the hero category — the font
 * URL's `&family=` ships UNESCAPED), TWO `&#x27;` (the two featured
 * titles' straight apostrophes; Astro escapes text apostrophes to
 * `&#x27;`) and the curly apostrophes ship raw. `&quot;` = 32 (four
 * islands x 6 opts quotes + the two variant props x 4).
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
const sourceName = ['Sen', 'sive'].join('')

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
    expect(count(html, '<title>Serif — Blog</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Serif — an editorial magazine-style blog template with a sticky header, a full-width hero banner, a featured posts slider, a recent posts column with sidebar widgets, and a black footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, '&amp;')).toBe(1) // "Tours &amp; Travels"; the font URL ships unescaped
    expect(count(html, '&#x27;')).toBe(2) // the two featured titles' straight apostrophes
    expect(count(html, '&quot;')).toBe(32) // 4 islands x 6 opts + 2 variant props x 4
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
      '<header', // the island header
      'Hero banner', // the static hero
      'Amazing Places on earth',
      'Featured posts', // the island slider
      'New york fashion week', // the first slide card
      'Recent blog posts', // the static post column
      'Blog pagination', // the static pager
      '<aside', // the sidebar column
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
    expect(count(html, '<nav')).toBe(2) // island Main navigation + pagination (the mobile panel and dropdown unmount)
    expect(count(html, '<section')).toBe(3) // hero + slider + recent posts
    expect(count(html, '<article')).toBe(10) // 6 slides + 4 posts
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the hero headline
    expect(count(html, '<h2')).toBe(4) // the four sidebar widget titles
    expect(count(html, '<h3')).toBe(18) // hero category + 6 slides + 4 post titles + 3 popular + 4 footer
    expect(count(html, '<h4')).toBe(1) // the hero date
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(2) // sidebar + footer island mounts
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(6) // search + hamburger + 2 slider arrows + 2 submits
    expect(count(html, '<ul')).toBe(6) // header nav + pagination + category + popular + tags + insta
    expect(count(html, '</li>')).toBe(31) // 5 + 4 + 5 + 3 + 8 + 6
    expect(count(html, '<li')).toBe(41) // 31 lis + 10 <link> tags share the prefix
    expect(count(html, '</p>')).toBe(27) // 12 post p + 6 slide meta + 4 sidebar + 5 footer
    expect(count(html, '<img')).toBe(20)
    expect(count(html, 'alt="')).toBe(20)
    expect(count(html, 'alt=""')).toBe(9) // 6 slides + 3 popular thumbs
    expect(count(html, '<svg')).toBe(18) // 8 static (4 read-more arrows + 4 footer brand) + 10 island
    expect(count(html, 'www.w3.org')).toBe(6) // the island lucide glyphs only (static svgs ship no xmlns)
    expect(count(html, 'xmlns')).toBe(6)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(10) // 2 preconnects + font + css + 6 island image preloads
    expect(count(html, 'rel="preload"')).toBe(6) // the six slider images
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'onsubmit')).toBe(0) // both forms are islands
    expect(count(html, 'role="search"')).toBe(0)
    expect(count(html, 'type="email"')).toBe(2)
    expect(count(html, 'required')).toBe(2)
    expect(count(html, 'novalidate')).toBe(0)
  })

  it('ships exactly four client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, '<!--astro:end-->')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(2) // Header + FeaturedSlider take no props
    expect(count(html, '{&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;FeaturedSlider&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(2)
    expect(count(html, '{&quot;variant&quot;:[0,&quot;sidebar&quot;]}')).toBe(1)
    expect(count(html, '{&quot;variant&quot;:[0,&quot;footer&quot;]}')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(2) // hamburger + the Pages link
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // the label flips only when open
    expect(count(html, 'Mobile navigation')).toBe(0) // the panel unmounts
    expect(count(html, 'serif-mobile-menu')).toBe(1) // aria-controls target (element unmounted)
    expect(count(html, 'id="serif-mobile-menu"')).toBe(0)
    expect(count(html, 'aria-controls')).toBe(1)
    expect(count(html, 'Pages submenu')).toBe(0) // the dropdown unmounts
    expect(count(html, '>Blog Details<')).toBe(0)
    expect(count(html, '>Single Post<')).toBe(0)
    expect(count(html, '>Elements<')).toBe(0)
    expect(count(html, 'aria-haspopup')).toBe(1)
    expect(count(html, 'data-sticky="false"')).toBe(1) // scrolled only client-side
    expect(count(html, 'data-sticky="true"')).toBe(0)
    expect(count(html, 'aria-current="page"')).toBe(2) // island Home + pagination page 1
    expect(count(html, 'translateX(-0%)')).toBe(1) // the idle slider track
    expect(count(html, 'data-slider-track')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0) // no form has been submitted
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'aria-modal')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    // layout
    expect(count(html, 'h-[550px]')).toBe(1) // the hero
    expect(count(html, 'bg-black/30')).toBe(1) // the hero overlay
    expect(count(html, 'w-1/3')).toBe(6) // the six slide cards
    expect(count(html, 'duration-500')).toBe(1) // the track slide
    expect(count(html, '-translate-x-1/2')).toBe(1) // the centered nav
    expect(count(html, 'px-[42px]')).toBe(4) // the READ MORE buttons
    expect(count(html, 'max-w-[415px]')).toBe(4) // the meta bars
    expect(count(html, 'text-[27px]')).toBe(5) // hero category + 4 post titles
    expect(count(html, 'py-[30px]')).toBe(5) // the nav links
    expect(count(html, 'px-[30px]')).toBe(4) // the widget paddings
    expect(count(html, 'after:w-[20%]')).toBe(4) // the widget-title underlines
    expect(count(html, 'hover:shadow-[0_10px_30px_rgba(153,153,153,0.2)]')).toBe(5) // category rows
    expect(count(html, 'h-[72px]')).toBe(6) // the instagram thumbs
    expect(count(html, 'w-[80px]')).toBe(3) // the popular thumbs
    expect(count(html, 'h-[80px]')).toBe(3)
    expect(count(html, 'md:col-span-3')).toBe(2) // About + Instagram columns
    expect(count(html, 'md:col-span-4')).toBe(1) // the footer newsletter column
    expect(count(html, 'md:col-span-2')).toBe(1) // the footer follow column
    expect(count(html, 'lg:col-span-8')).toBe(1)
    expect(count(html, 'lg:col-span-4')).toBe(1)
    expect(count(html, 'lg:hidden')).toBe(1) // the hamburger
    expect(count(html, 'lg:flex')).toBe(4) // nav + socials/search + 2 slider arrows
    expect(count(html, 'hover:text-ink-deep')).toBe(5) // 4 READ MORE + sidebar SUBSCRIBE
    expect(count(html, 'hover:bg-brand')).toBe(5) // the same five
    expect(count(html, 'hover:bg-coal')).toBe(14) // pagination 4 + tags 8 + 2 arrows
    expect(count(html, 'hover:text-brand')).toBe(39)

    // fonts (ONE Google Fonts request, the reference's exact families)
    expect(count(html, 'family=Lora')).toBe(1)
    expect(count(html, 'family=Source+Sans+Pro')).toBe(1)
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)

    // copy
    expect(count(html, 'Serif')).toBe(6) // title + description + 2 wordmarks + about text + copyright
    expect(count(html, 'Tours &amp; Travels')).toBe(1)
    expect(count(html, 'Amazing Places on earth')).toBe(1)
    expect(count(html, 'December 12, 2018')).toBe(1)
    expect(count(html, '2 days ago')).toBe(6)
    expect(count(html, 'FASHION')).toBe(2) // slides 1 + 4
    expect(count(html, 'READ MORE')).toBe(4)
    expect(count(html, 'Admin / January 12,2019 / 2 Comments')).toBe(4)
    expect(count(html, 'Tag: travel, life style, technology, fashion')).toBe(4)
    expect(count(html, 'Over yielding')).toBe(4)
    expect(count(html, 'Page 1')).toBe(1)
    expect(count(html, 'Page 2')).toBe(1)
    expect(count(html, '>Previous<')).toBe(1)
    expect(count(html, '>Next<')).toBe(1)
    expect(count(html, 'Stay update with our latest')).toBe(2)
    expect(count(html, 'placeholder="Enter email"')).toBe(1)
    expect(count(html, 'placeholder="Enter your email"')).toBe(1)
    expect(count(html, 'SUBSCRIBE')).toBe(1)
    expect(count(html, 'Subscribe to newsletter')).toBe(1)
    expect(count(html, 'Technology')).toBe(1)
    expect(count(html, '(03)')).toBe(1)
    expect(count(html, 'Popular Post')).toBe(1)
    expect(count(html, 'Instagram Feed')).toBe(1)
    expect(count(html, 'Instagram feed image ')).toBe(6)
    expect(count(html, 'About Us')).toBe(1)
    expect(count(html, 'Learn more')).toBe(1)
    expect(count(html, 'Follow Us')).toBe(1)
    expect(count(html, 'Let us be social')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, `© ${new Date().getFullYear()} Serif. All rights reserved.`)).toBe(1)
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
      'https://fonts.googleapis.com/css2?family=Lora:wght@400;700&family=Source+Sans+Pro:wght@300;400;600;700&display=swap': 1,
      '#main': 1, // skip link
      '#top': 37, // header (wordmark + 5 nav + 4 socials) + 4 read-more + 4 pager + 5 category + 8 tags + footer (wordmark + learn more + 4 socials)
      'https://picsum.photos/seed/serif-slide-1/560/420': 1, // island preload
      'https://picsum.photos/seed/serif-slide-2/560/420': 1,
      'https://picsum.photos/seed/serif-slide-3/560/420': 1,
      'https://picsum.photos/seed/serif-slide-4/560/420': 1,
      'https://picsum.photos/seed/serif-slide-5/560/420': 1,
      'https://picsum.photos/seed/serif-slide-6/560/420': 1,
      'https://www.componentdock.com/': 1,
    })
    for (const target of Object.keys(profile).filter((h) => h.startsWith('#'))) {
      expect(count(html, `id="${target.slice(1)}"`), target).toBe(1)
    }
  })

  it('exposes the measured aria-label profile in document order', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]!)
    expect(labels).toEqual([
      'Main navigation', // island header nav (the mobile panel unmounts)
      'Visit Facebook profile', // island header socials
      'Visit Twitter profile',
      'Visit Instagram profile',
      'Visit Pinterest profile',
      'Search',
      'Open menu', // island hamburger
      'Hero banner', // static hero
      'Featured posts', // island slider
      'Previous slides',
      'Next slides',
      'Recent blog posts', // static column
      'Blog pagination', // static pager
      'Page 1',
      'Page 2',
      'Subscribe to newsletter', // island footer submit
      'Visit Facebook profile', // static footer socials
      'Visit Twitter profile',
      'Visit Instagram profile',
      'Visit Pinterest profile',
    ])
  })

  it('ships twenty seeded placeholder images (20 unique) and no other host', () => {
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]*)"/g)].map((m) => m[1]!)
    expect(srcs).toHaveLength(20)
    expect(new Set(srcs).size).toBe(20)
    expect(srcs).toEqual([
      'https://picsum.photos/seed/serif-hero/1920/550',
      'https://picsum.photos/seed/serif-slide-1/560/420',
      'https://picsum.photos/seed/serif-slide-2/560/420',
      'https://picsum.photos/seed/serif-slide-3/560/420',
      'https://picsum.photos/seed/serif-slide-4/560/420',
      'https://picsum.photos/seed/serif-slide-5/560/420',
      'https://picsum.photos/seed/serif-slide-6/560/420',
      'https://picsum.photos/seed/serif-post-1/800/450',
      'https://picsum.photos/seed/serif-post-2/800/450',
      'https://picsum.photos/seed/serif-post-3/800/450',
      'https://picsum.photos/seed/serif-post-4/800/450',
      'https://picsum.photos/seed/serif-popular-1/100/100',
      'https://picsum.photos/seed/serif-popular-2/100/100',
      'https://picsum.photos/seed/serif-popular-3/100/100',
      'https://picsum.photos/seed/serif-insta-1/100/100',
      'https://picsum.photos/seed/serif-insta-2/100/100',
      'https://picsum.photos/seed/serif-insta-3/100/100',
      'https://picsum.photos/seed/serif-insta-4/100/100',
      'https://picsum.photos/seed/serif-insta-5/100/100',
      'https://picsum.photos/seed/serif-insta-6/100/100',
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
    expect(count(css, '--color-brand:#ff9907')).toBe(1)
    expect(count(css, '--color-ink:')).toBe(1)
    expect(count(css, '--color-ink-deep:')).toBe(1)
    expect(count(css, '--color-coal:')).toBe(1)
    expect(count(css, '--color-footer-input:')).toBe(1)
    expect(count(css, '--color-meta:')).toBe(1)
    expect(count(css, '--color-meta-light:')).toBe(1)
    expect(count(css, '--color-cat:')).toBe(1)
    expect(count(css, '--color-tag:')).toBe(1)
    expect(count(css, '--color-widget:')).toBe(1)
    expect(count(css, '--color-arrow:')).toBe(1)
    expect(count(css, '--color-hairline:')).toBe(1)
    expect(count(css, '--color-sky-from:')).toBe(1)
    expect(count(css, '--color-sky-to:')).toBe(1)
    // the primary ramp is declared in @theme but no shared component renders
    // it, so Tailwind drops every unused step (vellum precedent). The needles
    // are assembled so this file itself marks no theme key as used.
    expect(count(css, ['--color-primary-', '500:'].join(''))).toBe(0)
    expect(count(css, ['.bg-primary-', '600{'].join(''))).toBe(0)
    expect(count(css, 'var(--color-primary)')).toBe(0)
    expect(count(css, ['--color-', 'menu:'].join(''))).toBe(0) // unused (the fixed header bg ships client-side)
    // no shared indigo tokens
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // fonts: both app families ship, quoted by the minifier
    expect(count(css, '--font-serif:')).toBe(1)
    expect(count(css, '"Lora"')).toBe(1)
    expect(count(css, '--font-sans:')).toBe(1)
    expect(count(css, '"Source Sans Pro"')).toBe(1)
    expect(count(css, 'Inter')).toBe(0)
    // base layer + no stray animation utilities
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, '::selection')).toBe(1)
    expect(count(css, 'animate-')).toBe(0)
    // no @source packages/ui: only `cn` is imported, no shared component
    // class ever renders (vellum/bullion precedent)
    expect(count(css, ':where(.dark')).toBe(0)
    // the measured utility rules
    expect(count(css, '.bg-coal{')).toBe(1)
    expect(count(css, '.bg-widget{')).toBe(1)
    expect(count(css, '.bg-arrow{')).toBe(1)
    expect(count(css, '.bg-footer-input{')).toBe(1)
    expect(count(css, '.border-brand{')).toBe(1)
    expect(count(css, '.hover\\:bg-coal:hover')).toBe(1)
    expect(count(css, '.hover\\:bg-brand:hover')).toBe(1)
    expect(count(css, '.hover\\:text-ink-deep:hover')).toBe(1)
    expect(count(css, '.hover\\:text-brand:hover')).toBe(1)
    expect(count(css, ['from', '-sky-from'].join(''))).toBe(1)
    expect(count(css, ['to', '-sky-to'].join(''))).toBe(1)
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
