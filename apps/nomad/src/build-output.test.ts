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
 * scratch `nomad_census.mjs` (counts printed 2026-12-29). NOTE: island
 * state ships collapsed — the desktop dropdowns, the second hero slide,
 * the newsletter error/success lines and the open mobile menu are absent
 * from the export and asserted in the island tests instead; only the
 * three islands' SSR markup (closed nav with mobile menu hidden,
 * slide 1, newsletter form) is in the HTML.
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
    expect(html).toContain('<title>Nomad — Travel Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(html).toContain('<body class="bg-white font-sans text-body">')
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the island's SSR'd desktop bar (mobile menu is a div)
    expect(count(html, '<section')).toBe(3) // hero, intro, blog
    expect(count(html, '<article')).toBe(5) // five blog cards
    expect(count(html, '<aside')).toBe(1) // the blog sidebar
    expect(count(html, '<h1')).toBe(2) // hero slide headline + intro statement
    expect(count(html, '<h2')).toBe(4) // footer widget columns
    expect(count(html, '<h3')).toBe(12) // hero author + 5 card titles + 6 widget headings
    expect(count(html, '<h4')).toBe(8) // 5 card authors + 3 popular articles
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(2) // search (static) + newsletter (island SSR)
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(15) // 4 desktop dropdowns + burger + 4 mobile dropdowns + prev/next/2 dots + search + subscribe
    expect(count(html, '<ul')).toBe(7)
    expect(count(html, '</li>')).toBe(37)
    expect(count(html, '<script')).toBe(2) // island hydration + inlined script
    expect(count(html, '<style')).toBe(1)
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly three client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    for (const name of ['Navbar', 'Hero', 'Newsletter']) {
      expect(html).toContain(`&quot;name&quot;:&quot;${name}&quot;`)
    }
    // collapsed island state
    expect(count(html, 'data-variant="transparent"')).toBe(1) // navbar SSR
    expect(count(html, 'data-variant="solid"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(9) // 4 desktop + burger + 4 mobile
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(html).toContain('id="mobile-menu"')
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(1)
    expect(html).toContain('aria-invalid="false"')
    expect(count(html, 'Hawaii known as the Big Island')).toBe(1) // slide 2 headline lives in card 1 only
    expect(count(html, 'nomad-hero-2')).toBe(0) // slide 2 photo is client-only
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'Go to slide')).toBe(2)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(html, 'aria-label="Menu"')).toBe(1)
    expect(count(html, 'Featured stories')).toBe(1)
    expect(count(html, 'data-variant="solid"')).toBe(0)
  })

  it('renders the reference content and band order', () => {
    // band order: hero (#home) → intro → blog (#blog) → footer (#footer)
    const order = ['id="home"', 'pt-16 pb-4 text-center', 'id="blog"', 'id="footer"'].map(
      (needle) => html.indexOf(needle),
    )
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'Switzerland famous for chocolate making')).toBe(3) // hero slide 1 + card 2 + island props script
    expect(count(html, 'Traveler &amp; Blogger')).toBe(1)
    expect(count(html, 'Continue Reading')).toBe(6) // hero CTA + 5 cards
    expect(count(html, 'Written by')).toBe(6) // hero + 5 cards
    expect(count(html, 'October 04, 2018')).toBe(6)
    expect(count(html, 'Type a keyword and hit enter')).toBe(1)
    expect(count(html, 'Search keywords')).toBe(1)
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, 'onsubmit="return false"')).toBe(1)
    expect(count(html, 'Subscribe to our Newsletter')).toBe(1)
    expect(count(html, 'Tag Cloud')).toBe(1)
    expect(count(html, 'Paragraph')).toBe(1)
    expect(count(html, 'Have a Questions?')).toBe(1)
    expect(count(html, '203 Fake St.')).toBe(1)
    expect(count(html, '+2 392 3929 210')).toBe(1)
    expect(count(html, 'info@yourdomain.com')).toBe(2) // footer link + mailto
    expect(count(html, 'South America')).toBe(4) // watermark + aria-labels (card + sidebar counts)
    expect(count(html, '3 likes')).toBe(5)
    expect(count(html, '100 views')).toBe(5)
    expect(count(html, '5 comments')).toBe(5)
    expect(count(html, 'aria-current')).toBe(3) // Home page marker + 2 dots
    expect(count(html, 'h-[750px]')).toBe(1)
    expect(count(html, 'text-[100px]')).toBe(6) // hero watermark + 5 card watermarks
    expect(count(html, 'rounded-[30px]')).toBe(1)
    expect(count(html, 'bg-[#141313]')).toBe(1)
    expect(count(html, 'bg-[#fafafa]')).toBe(1)
    expect(count(html, 'text-[#ebebeb]')).toBe(5)
    expect(count(html, 'font-display')).toBe(6)
  })

  it('uses seeded picsum placeholders in document order, mostly lazy', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'nomad-author', // Astro preloads the hero avatar in <head>
      'nomad-hero-1',
      'nomad-author',
      'nomad-blog-1',
      'nomad-author',
      'nomad-blog-2',
      'nomad-author',
      'nomad-blog-3',
      'nomad-author',
      'nomad-blog-4',
      'nomad-author',
      'nomad-blog-5',
      'nomad-author',
      'nomad-pop-1',
      'nomad-pop-2',
      'nomad-pop-3',
    ])
    expect(count(html, '<img')).toBe(9) // hero avatar + 5 card avatars + 3 thumbs
    expect(count(html, 'loading="lazy"')).toBe(8) // everything below the fold
    expect(count(html, 'rel="preload"')).toBe(1)
  })

  it('normalizes dead anchors, keeps every id target and credits Component Dock once', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(html, 'id="sidebar"')).toBe(1)
    expect(count(html, 'id="footer"')).toBe(1)
    expect(count(html, '#home')).toBe(1) // the logo link (dropdowns ship closed)
    expect(count(html, '#footer')).toBe(5) // Contact ×2 + 3 social circles
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(html).toContain('More templates at')
    expect(count(html, '&copy; 2026 Nomad &mdash; Travel blog template')).toBe(1)
  })

  it('carries the exact aria-label profile', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Main',
      'Menu',
      'Featured stories',
      'Travel photo for Switzerland famous for chocolate making',
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Photo for South America story',
      '3 likes',
      '100 views',
      '5 comments',
      'Photo for Europe story',
      '3 likes',
      '100 views',
      '5 comments',
      'Photo for Asia story',
      '3 likes',
      '100 views',
      '5 comments',
      'Photo for Africa story',
      '3 likes',
      '100 views',
      '5 comments',
      'Photo for USA story',
      '3 likes',
      '100 views',
      '5 comments',
      'Search keywords',
      'Search',
      'Twitter',
      'Facebook',
      'Instagram',
    ])
  })

  it('recreates the icon geometry inline with no external hosts beyond the allow-list', () => {
    expect(count(html, '<svg')).toBe(33) // 3 brand + 19 static lucide + 11 island lucide
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(33)
    expect(count(html, 'stroke-width="2"')).toBe(30) // all but the 3 filled brand glyphs
    expect(count(html, 'fill="none"')).toBe(30)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    expect(count(html, '<path')).toBe(35)
    expect(count(html, '<circle')).toBe(7) // 5 eyes + search + map pin
    expect(count(html, '<rect')).toBe(1) // mail envelope
    expect(count(html, 'aria-hidden="true"')).toBe(40)
    expect(count(html, '&amp;')).toBe(2) // "Traveler & Blogger" + "Vokalia and Consonantia"
    expect(count(html, '&copy;')).toBe(1)
    expect(count(html, '©')).toBe(0)

    const hosts = [...new Set([...html.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1]))]
    expect(hosts.sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
      'www.w3.org',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // 1 preconnect + the stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1) // 1 preconnect
    expect(html).toContain(
      'family=Abril+Fatface&family=Poppins:wght@300;400;500;600;700&display=swap',
    )
  })

  it('compiles the app tokens and the reference type settings', () => {
    expect(css).toContain('--color-coral:#ff895d')
    expect(css).toContain('--color-body:#666') // minified from #666666
    expect(css).toContain('--color-muted:#b3b3b3')
    expect(css).toContain('--font-sans:"Poppins"')
    expect(css).toContain('--font-display:"Abril Fatface"')
    expect(css).toContain('.text-body')
    expect(css).toContain('font-weight:300')
    expect(css).toContain('line-height:1.8')
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(0)
  })
})
