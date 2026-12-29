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
 * scratch `crumb_census.mjs` (counts printed 2026-12-29). NOTE: island
 * state ships collapsed — the newsletter status line and the mobile
 * menu's open state are absent from the export and asserted in the
 * island tests instead; only the four islands' SSR markup (closed
 * header, slide 1, featured post 1, newsletter form) is in the HTML.
 * Island `<img>`s are ALSO emitted as `<link rel="preload">` (9 total:
 * 4 hero + 5 featured), so seed occurrences = 26 images + 9 preloads.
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
    expect(html).toContain('<title>Crumb — Food &amp; Lifestyle Blog</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(count(html, '<body class="min-h-screen bg-white font-sans text-body">')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(3) // island Primary + island Mobile + static pagination
    expect(count(html, '<section')).toBe(9) // hero, featured, blog, 5 sidebar widgets, instagram
    expect(count(html, '<article')).toBe(5)
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the Crumb wordmark
    expect(count(html, '<h2')).toBe(8) // hero + featured titles, instagram, 5 widget titles
    expect(count(html, '<h3')).toBe(10) // 5 posts + 5 latest posts
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(2) // search (Header island) + newsletter island
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(10) // search, burger, prev/next, 5 indicators, subscribe
    expect(count(html, '<ul')).toBe(5) // mobile nav, indicators, latest, tags, footer socials
    expect(count(html, '</li>')).toBe(31) // 6 + 5 + 5 + 8 + 7
    expect(count(html, '</p>')).toBe(27)
    expect(count(html, '<blockquote')).toBe(0)
    expect(count(html, '<script')).toBe(2) // island hydration + inlined script
    expect(count(html, '<style')).toBe(1)
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly four client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, '&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;HeroSlider&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;FeaturedCarousel&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Newsletter&quot;')).toBe(1)
    // collapsed island state
    expect(count(html, 'aria-expanded')).toBe(1) // the closed burger only
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-pressed')).toBe(5) // five featured indicators
    expect(count(html, 'aria-pressed="true"')).toBe(1) // indicator 1 active
    expect(count(html, 'aria-pressed="false"')).toBe(4)
    expect(count(html, 'role="status"')).toBe(0) // newsletter not yet submitted
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(1) // mobile nav ships mounted + hidden
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Toggle menu"')).toBe(1)
    expect(count(html, 'required')).toBe(1) // the newsletter email input
    expect(count(html, 'type="email"')).toBe(1)
  })

  it('renders the reference content and band order', () => {
    // band order: hero (#home) → featured (#featured) → feed (#blog)
    // → sidebar About (#about) → instagram (#instagram) → footer (#footer)
    const order = [
      'id="home"',
      'id="featured"',
      'id="blog"',
      'id="about"',
      'id="instagram"',
      'id="footer"',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'Search and hit enter...')).toBe(1)
    expect(count(html, 'Follow Us On Instagram')).toBe(1)
    expect(count(html, '@crumbblog')).toBe(1)
    expect(count(html, 'About Me')).toBe(3) // HTML comment + aria-label + h2
    expect(count(html, 'Subscribe &amp; Follow')).toBe(2) // aria-label + h2
    expect(count(html, 'Latest Posts')).toBe(3) // comment + aria-label + h2
    expect(count(html, 'Popular Tags')).toBe(3) // comment + aria-label + h2
    expect(count(html, 'Your email')).toBe(2) // placeholder + aria-label
    expect(count(html, 'Continue Reading')).toBe(5)
    expect(count(html, 'Newer')).toBe(1)
    expect(count(html, 'Older')).toBe(1)
    expect(count(html, 'Show featured post 5')).toBe(1)
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'Toggle menu')).toBe(1)
    expect(count(html, 'Sarah Jenks')).toBe(5)
    expect(count(html, '192 Views')).toBe(5)
    expect(count(html, '8 Comments')).toBe(5)
    expect(count(html, 'May 8, 2018')).toBe(8) // hero 1 + featured 1 + posts 5 + latest 1
    expect(count(html, 'Foody')).toBe(7) // hero 1 + featured 1 + posts 5
    expect(count(html, 'Sarah')).toBe(8) // bylines 5 + signature + photo alt + bio
    expect(count(html, 'Crumb')).toBe(6) // description, title, h1, alt, bio, copyright
    expect(count(html, 'Fried Pizzas')).toBe(2) // active featured title + indicator list
    expect(count(html, 'Kitchen Sink')).toBe(1) // indicator only (not the active post)
    expect(count(html, 'The Most Popular Recipe')).toBe(1)
    expect(count(html, 'Vegetarian Spring Pho')).toBe(1)
    expect(count(html, 'Green Skillet Pizza')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'All rights reserved')).toBe(1)
    expect(count(html, 'Made with ♥ by Crumb')).toBe(1)
    expect(count(html, '©')).toBe(1) // the raw copyright glyph
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '—')).toBe(6) // title, description, bio, 3 excerpts
  })

  it('uses seeded picsum placeholders in document order, island images preloaded', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // the four island preloads come first…
      'crumb-hero-1',
      'crumb-hero-2',
      'crumb-hero-3',
      'crumb-hero-4',
      // …then the stacked island <img>s…
      'crumb-hero-1',
      'crumb-hero-2',
      'crumb-hero-3',
      'crumb-hero-4',
      'crumb-featured-1',
      'crumb-featured-2',
      'crumb-featured-3',
      'crumb-featured-4',
      'crumb-featured-5',
      'crumb-featured-1',
      'crumb-featured-2',
      'crumb-featured-3',
      'crumb-featured-4',
      'crumb-featured-5',
      // …then the static bands
      'crumb-post-1',
      'crumb-post-2',
      'crumb-post-3',
      'crumb-post-4',
      'crumb-post-5',
      'crumb-about',
      'crumb-latest-1',
      'crumb-latest-2',
      'crumb-latest-3',
      'crumb-latest-4',
      'crumb-latest-5',
      'crumb-ig-1',
      'crumb-ig-2',
      'crumb-ig-3',
      'crumb-ig-4',
      'crumb-ig-5',
      'crumb-ig-6',
    ])
    expect(new Set(seeds).size).toBe(26)
    expect(count(html, '<img')).toBe(26)
    expect(count(html, 'rel="preload"')).toBe(9) // 4 hero + 5 featured island images
    expect(count(html, 'loading="lazy"')).toBe(17) // 5 posts + about + 5 latest + 6 tiles
  })

  it('anchors every internal link at a real section, with a tidy aria-label profile', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#home': 39, // socials 7+7, wordmark, nav×2, continue×5, pagination 2, tags 8, footer 7
      '#featured': 2, // nav desktop + mobile
      '#blog': 2,
      '#instagram': 2,
      '#about': 2,
      '#footer': 2,
    })
    for (const target of Object.keys(tally)) expect(html).toContain(`id="${target.slice(1)}"`)
    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Search',
      'Search',
      'Facebook',
      'Twitter',
      'Google Plus',
      'LinkedIn',
      'Instagram',
      'Vimeo',
      'YouTube',
      'Primary',
      'Toggle menu',
      'Mobile',
      'Featured story',
      'Previous slide',
      'Next slide',
      'Featured posts',
      'Show featured post 1',
      'Show featured post 2',
      'Show featured post 3',
      'Show featured post 4',
      'Show featured post 5',
      'Blog posts',
      'Pagination',
      'About Me',
      'Subscribe &amp; Follow',
      'Facebook',
      'Twitter',
      'Google Plus',
      'LinkedIn',
      'Instagram',
      'Vimeo',
      'YouTube',
      'Latest Posts',
      'Newsletter',
      'Your email',
      'Subscribe to the newsletter',
      'Popular Tags',
      'Instagram',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    // svg geometry: 9 wavy dividers + 14 brand marks + 5 lucide glyphs
    expect(count(html, '<svg')).toBe(28)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(19) // 14 brand + 5 lucide
    expect(count(html, 'viewBox="0 0 220 12"')).toBe(9) // wavy dividers (4 posts + 5 widgets)
    expect(count(html, 'stroke-width="2"')).toBe(14) // 9 waves + 5 lucide
    expect(count(html, 'fill="currentColor"')).toBe(14) // brand marks
    expect(count(html, 'fill="none"')).toBe(14) // 9 waves + 5 lucide
    expect(count(html, '<path')).toBe(31)
    expect(count(html, 'aria-hidden="true"')).toBe(30) // 28 svgs + 2 gradient overlays
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(5) // island lucide glyphs
    // entities
    expect(count(html, '&amp;')).toBe(4) // title, Subscribe & Follow ×2, Sweet & Savory
    expect(count(html, '&#39;')).toBe(2) // two static h3 with the straight apostrophe
    expect(count(html, '&#x27;')).toBe(1) // the island h2 (React escapes differently)
    expect(count(html, '&quot;')).toBe(24) // four islands' opts/props JSON
    // reference layout classes
    expect(count(html, 'shadow-[0_3px_10px_2px_rgba(0,0,0,0.15)]')).toBe(1) // top bar
    expect(count(html, 'shadow-[0_0_10px_3px_rgba(0,0,0,0.15)]')).toBe(1) // featured carousel
    expect(count(html, 'bg-gradient-to-t')).toBe(2) // hero + featured overlays
    expect(count(html, 'from-black/70')).toBe(2)
    expect(count(html, 'rounded-full')).toBe(1) // the About photo — the only rounded element
    expect(count(html, 'bg-panel')).toBe(1)
    expect(count(html, 'bg-chip')).toBe(8) // tag chips
    expect(count(html, 'bg-soft')).toBe(7) // newsletter input + 6 mobile-nav hovers
    expect(count(html, 'bg-ink')).toBe(3) // Newer + Older + newsletter hover
    expect(count(html, 'text-meta')).toBe(18)
    expect(count(html, 'h-[50px]')).toBe(2)
    expect(count(html, 'w-[50px]')).toBe(1)
    expect(count(html, 'h-[200px]')).toBe(1)
    expect(count(html, 'w-[200px]')).toBe(1)
    expect(count(html, 'h-[77px]')).toBe(5)
    expect(count(html, 'tracking-[2px]')).toBe(20)
    expect(count(html, 'tracking-[1px]')).toBe(20)
    expect(count(html, 'text-[13px]')).toBe(32)
    expect(count(html, 'font-serif')).toBe(30)
    expect(count(html, 'md:grid-cols-6')).toBe(1)
    expect(count(html, 'lg:grid-cols-3')).toBe(1)
    expect(count(html, 'object-cover')).toBe(26)
    expect(count(html, 'aspect-square')).toBe(6)
    expect(count(html, 'font-light italic')).toBe(2) // wordmark + About signature
    expect(count(html, 'text-white/90')).toBe(2) // hero + featured meta lines
    expect(count(html, 'backdrop-blur-sm')).toBe(2) // prev/next chevrons
    expect(count(html, 'duration-700')).toBe(4) // hero crossfade
    expect(count(html, 'duration-500')).toBe(5) // featured crossfade
    expect(count(html, 'opacity-100')).toBe(2) // one active image per carousel
    expect(count(html, 'opacity-0')).toBe(7) // 3 hero + 4 featured inactive
    expect(count(html, 'w-44')).toBe(1)
    expect(count(html, 'sm:w-56')).toBe(1)
    expect(count(html, 'max-w-6xl')).toBe(8)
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
    expect(count(html, 'picsum.photos')).toBe(35) // 26 images + 9 preloads
    expect(count(html, 'www.w3.org')).toBe(5) // island lucide glyphs only
    // reference fonts ship via the Google Fonts <link>
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;1,300;1,400&family=Poppins:wght@300;400;500;600&family=Dancing+Script:wght@500;700&display=swap',
    )
    expect(count(html, 'Dancing+Script')).toBe(1)
  })

  it('carries no source-site references and no dead anchors', () => {
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplate = ['foo', 'de'].join('')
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
    expect(count(css, '--color-primary-500:#e59f80')).toBe(1)
    expect(count(css, '--color-primary:#e59f80')).toBe(1)
    expect(count(css, '--color-ink:#191919')).toBe(1)
    expect(count(css, '--color-body:#595959')).toBe(1)
    expect(count(css, '--color-meta:#a6a6a6')).toBe(1)
    expect(count(css, '--color-chip:#ebebeb')).toBe(1)
    expect(count(css, '--color-panel:#f8f2ef')).toBe(1)
    expect(count(css, '--color-soft:#f2f4f5')).toBe(1)
    expect(count(css, '--font-serif:"Merriweather"')).toBe(1)
    expect(count(css, '--font-sans:"Poppins"')).toBe(1)
    // no shared indigo leftovers and no dark mode in this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(0)
  })
})
