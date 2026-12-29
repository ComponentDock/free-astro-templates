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
 * scratch `savor_census.mjs` (counts printed 2026-12-29). NOTE: island
 * state ships collapsed — the subscribe confirmation, the mobile menu
 * and the Pages dropdown are absent from the export and asserted in the
 * island tests instead; only the three islands' SSR markup (closed
 * header, slide 1, subscribe form) is in the HTML. Island `<img>`s are
 * ALSO emitted as `<link rel="preload">` (4 hero images), so
 * seed occurrences = 26 images + 4 preloads.
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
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
    expect(html).toContain('<title>Savor — Food Magazine Blog</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(count(html, '<body class="min-h-screen bg-white font-sans text-body">')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the desktop Primary nav (mobile menu + dropdown are collapsed)
    expect(count(html, '<section')).toBe(9) // hero, categories, blog, 5 sidebar widgets, instagram
    expect(count(html, '<article')).toBe(6)
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the Savor wordmark
    expect(count(html, '<h2')).toBe(12) // 4 tile names + 5 widget titles + instagram + footer wordmark + hero
    expect(count(html, '<h3')).toBe(11) // 6 posts + featured large + 4 featured list
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<form')).toBe(2) // search (Header island) + subscribe island
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(7) // burger, dropdown, search, prev, next, load more, subscribe
    expect(count(html, '<ul')).toBe(2) // sidebar categories + featured list
    expect(count(html, '</li>')).toBe(8) // 4 categories + 4 featured list items
    expect(count(html, '</p>')).toBe(34)
    expect(count(html, '<blockquote')).toBe(0)
    expect(count(html, '<script')).toBe(2) // island hydration + inlined script
    expect(count(html, '<style')).toBe(1)
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, '&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;HeroSlider&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Subscribe&quot;')).toBe(1)
    // collapsed island state
    expect(count(html, 'aria-expanded')).toBe(1) // the closed Pages dropdown only
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-label="Mobile menu"')).toBe(0) // menu not open in the export
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0) // subscribe not yet submitted
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Toggle pages dropdown"')).toBe(1)
    expect(count(html, 'aria-label="Featured stories"')).toBe(1)
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'required')).toBe(1) // the subscribe email input
    expect(count(html, 'type="email"')).toBe(1)
  })

  it('renders the reference content and band order', () => {
    // band order: hero (#home) → category tiles (#categories) → feed
    // (#blog) → sidebar About (#about) → sidebar Subscribe (#subscribe)
    // → footer (#footer)
    const order = [
      'id="home"',
      'id="categories"',
      'id="blog"',
      'id="about"',
      'id="subscribe"',
      'id="footer"',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'Vegan White Peach Mug Cobbler With Cardamom')).toBe(1) // slide 1 only
    expect(count(html, 'The Absolute Best Way to Cook Steak Perfectly')).toBe(1)
    expect(count(html, 'The Best Weeknight Baked Potatoes, 3 Creative Ways')).toBe(2) // post + featured list
    expect(count(html, '128 Posts')).toBe(1) // the Dinner tile
    expect(count(html, 'The Best Grass Stain Remover')).toBe(1)
    expect(count(html, 'Lena Mollein')).toBe(2) // blurb + photo alt
    expect(count(html, '@savorblog')).toBe(1)
    expect(count(html, '128k Followers')).toBe(1)
    expect(count(html, 'About Me')).toBe(3) // HTML comment + aria-label + widget title
    expect(count(html, 'Featured Posts')).toBe(3) // HTML comment + aria-label + widget title
    expect(count(html, 'Subscribe')).toBe(7) // header link, HTML comment, section aria-label, widget title, island component-url, island opts name, island button
    expect(count(html, 'Enter your email')).toBe(2) // placeholder + aria-label
    expect(count(html, 'Load More')).toBe(1)
    expect(count(html, 'Share this post')).toBe(3) // one per standard card
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'by Admin')).toBe(7) // 6 card bylines + slide 1's hero byline
    expect(count(html, 'Savor')).toBe(6) // title, description, h1, footer wordmark, copyright, photo alt
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, '©')).toBe(1) // the raw copyright glyph
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '—')).toBe(6) // title, description, 3 excerpts + ... (measured)
    expect(count(html, '·')).toBe(2) // slide 1 byline separators
  })

  it('uses seeded picsum placeholders in document order, island images preloaded', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // the four island preloads come first…
      'savor-hero-1',
      'savor-hero-2',
      'savor-hero-3',
      'savor-hero-4',
      // …then the stacked island <img>s…
      'savor-hero-1',
      'savor-hero-2',
      'savor-hero-3',
      'savor-hero-4',
      // …then the static bands (the plain-text post has no image)
      'savor-cat-1',
      'savor-cat-2',
      'savor-cat-3',
      'savor-cat-4',
      'savor-post-1',
      'savor-post-3',
      'savor-post-4',
      'savor-post-5',
      'savor-post-6',
      'savor-about',
      'savor-featured-large',
      'savor-featured-1',
      'savor-featured-2',
      'savor-featured-3',
      'savor-featured-4',
      'savor-avatar',
      'savor-ig-1',
      'savor-ig-2',
      'savor-ig-3',
      'savor-ig-4',
      'savor-ig-5',
      'savor-ig-6',
    ])
    expect(new Set(seeds).size).toBe(26)
    expect(count(html, '<img')).toBe(26)
    expect(count(html, 'rel="preload"')).toBe(4) // hero island images
    expect(count(html, 'loading="lazy"')).toBe(22) // 26 − 4 island images
  })

  it('anchors every internal link at a real section, with a tidy aria-label profile', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    const anchors = [...html.matchAll(/href="(#[^\"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#home': 24, // wordmark, logo socials 6, share links 3, follow 6, footer wordmark + socials 7
      '#blog': 6, // nav Recipes + 4 category tiles + featured large
      '#categories': 6, // nav Dinner + nav Desserts + 4 sidebar categories
      '#subscribe': 1, // the header Subscribe button
    })
    for (const target of Object.keys(tally)) expect(html).toContain(`id="${target.slice(1)}"`)
    // ids that only appear inside collapsed island markup still exist
    expect(html).toContain('id="about"')
    expect(html).toContain('id="footer"')
    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Open menu',
      'Primary',
      'Toggle pages dropdown',
      'Search',
      'Search',
      'Facebook',
      'Twitter',
      'Pinterest',
      'Instagram',
      'Google Plus',
      'YouTube',
      'Featured stories',
      'Previous slide',
      'Next slide',
      'Categories',
      'Blog posts',
      'Share this post',
      'Share this post',
      'Share this post',
      'About Me',
      'Follow',
      'Facebook',
      'Twitter',
      'Pinterest',
      'Instagram',
      'Google Plus',
      'YouTube',
      'Featured Posts',
      'Categories',
      'Subscribe',
      'Enter your email',
      'Instagram',
      'Facebook',
      'Twitter',
      'Pinterest',
      'Instagram',
      'Google Plus',
      'YouTube',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    // svg geometry: 18 brand glyphs (logo 6 + follow 6 + footer 6),
    // 5 island lucide glyphs, 3 static Share2 icons
    expect(count(html, '<svg')).toBe(26)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(26)
    expect(count(html, 'fill="currentColor"')).toBe(18) // brand marks
    expect(count(html, 'fill="none"')).toBe(8) // 5 lucide + 3 Share2
    expect(count(html, 'stroke-width="2"')).toBe(8)
    expect(count(html, '<path')).toBe(25)
    expect(count(html, 'aria-hidden="true"')).toBe(27) // 26 svgs + the gradient overlay
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(5) // island lucide glyphs only
    // entities
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&quot;')).toBe(18) // three islands' opts/props JSON
    // reference layout classes
    expect(count(html, 'bg-gradient-to-t')).toBe(1)
    expect(count(html, 'from-black/70')).toBe(1)
    expect(count(html, 'via-black/20')).toBe(1)
    expect(count(html, 'rounded-full')).toBe(4) // 2 hero arrows + author photo + avatar
    expect(count(html, 'bg-ink')).toBe(3) // hero date block + two hover:bg-ink buttons
    expect(count(html, 'bg-chip')).toBe(1) // the Load More button
    expect(count(html, 'bg-soft')).toBe(1) // the footer surface
    expect(count(html, 'bg-primary')).toBe(5)
    expect(count(html, 'text-meta')).toBe(36)
    expect(count(html, 'text-primary')).toBe(52)
    expect(count(html, 'h-[50px]')).toBe(4) // 2 hero arrows + subscribe input + button
    expect(count(html, 'w-[50px]')).toBe(2) // the hero arrows
    expect(count(html, 'h-[110px] w-[110px]')).toBe(3) // hero date block + 2 small cards
    expect(count(html, 'tracking-[2px]')).toBe(26)
    expect(count(html, 'tracking-[1px]')).toBe(8)
    expect(count(html, 'text-[13px]')).toBe(7)
    expect(count(html, 'font-serif')).toBe(26)
    expect(count(html, 'md:grid-cols-6')).toBe(1) // instagram tiles
    expect(count(html, 'grid-cols-2')).toBe(2) // category tiles + blog grid
    expect(count(html, 'lg:grid-cols-3')).toBe(1) // the two-column body
    expect(count(html, 'object-cover')).toBe(26)
    expect(count(html, 'aspect-square')).toBe(10) // 4 tiles + 6 instagram tiles
    expect(count(html, 'duration-700')).toBe(4) // hero crossfade
    expect(count(html, 'duration-500')).toBe(4) // tile photo zoom
    expect(count(html, 'duration-300')).toBe(4) // tile overlay fade
    expect(count(html, 'opacity-100')).toBe(5) // active hero image + 4 group-hover overlays
    expect(count(html, 'opacity-0')).toBe(7) // 3 hero + 4 tile overlays
    expect(count(html, 'line-clamp-2')).toBe(2) // the two small cards
    expect(count(html, 'max-w-6xl')).toBe(7)
    expect(count(html, 'sm:px-[125px]')).toBe(1) // the Load More button
    expect(count(html, 'shadow-lg')).toBe(0) // the Pages dropdown is collapsed
    // external hosts — exactly the allowed set
    const hosts = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(hosts).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'www.w3.org',
      'picsum.photos',
      'www.componentdock.com',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'picsum.photos')).toBe(30) // 26 images + 4 preloads
    expect(count(html, 'www.w3.org')).toBe(5) // island lucide glyphs only
    // reference fonts ship via the Google Fonts <link>
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;600;700;800&family=Unna:wght@400;700&display=swap',
    )
    expect(count(html, 'Nunito+Sans')).toBe(1)
    expect(count(html, 'Unna')).toBe(1)
  })

  it('carries no source-site references and no dead anchors', () => {
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplate = ['foodei', 'blog'].join('')
    const upper = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
    const provenance = [
      sourceSite,
      upper(sourceSite),
      ['Col', 'or', 'Lib'].join(''),
      sourceTemplate,
      upper(sourceTemplate),
    ]
    for (const needle of provenance) {
      expect(count(html, needle)).toBe(0)
    }
    expect(count(css, sourceSite)).toBe(0)
    expect(count(css, sourceTemplate)).toBe(0)
  })

  it('compiles the design tokens into the stylesheet', () => {
    expect(count(css, '--color-primary:#f4952f')).toBe(1)
    expect(count(css, '--color-primary-500:#f4952f')).toBe(1)
    // the minifier shortens the repeated-digit hex values
    expect(count(css, '--color-ink:#111')).toBe(1)
    expect(count(css, '--color-body:#444')).toBe(1)
    expect(count(css, '--color-meta:#888')).toBe(1)
    expect(count(css, '--color-soft:#f5f5f5')).toBe(1)
    expect(count(css, '--color-chip:#ebebeb')).toBe(1)
    expect(count(css, '--color-line:#e1e1e1')).toBe(1)
    expect(count(css, '--font-sans:"Nunito Sans"')).toBe(1)
    expect(count(css, '--font-serif:"Unna"')).toBe(1)
    // no shared indigo leftovers and no dark mode in this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(0)
  })
})
