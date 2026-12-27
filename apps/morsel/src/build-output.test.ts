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
 * scratch `morsel_census.mjs` + `morsel_probe2.mjs` (counts printed
 * 2026-12-27). NOTE: island state ships collapsed — the subscribe
 * confirmation (`role="status"`) and the validation messages
 * (`role="alert"`) are absent from the export and asserted in the
 * island tests instead; only the island's SSR markup (untouched form,
 * placeholder, Subscribe button) is in the HTML.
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
    expect(html).toContain('<title>Morsel</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-blog-bg font-sans text-ink">')
    expect(html).toContain('name="description"')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island-free: Primary + Footer categories
    expect(count(html, '<section')).toBe(1) // #blog only
    expect(html).toContain('<section id="blog"')
    expect(count(html, '<article')).toBe(10)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1 — kept
    expect(count(html, '<h2')).toBe(2) // Categories + Subscribe
    expect(count(html, '<h3')).toBe(10) // one per card title
  })

  it('ships exactly one React island, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1)
    expect(html).toContain('component-url="/_astro/Newsletter.')
    expect(html).toContain('&quot;name&quot;:&quot;Newsletter&quot;')
    // The island's SSR defaults: the untouched form, no messages.
    expect(count(html, '<form')).toBe(1)
    expect(html).toContain('<form noValidate=""')
    expect(count(html, '<input')).toBe(2) // header search + subscribe email
    expect(count(html, 'placeholder="Enter your email"')).toBe(1)
    expect(count(html, 'placeholder="Type of search"')).toBe(1)
    expect(count(html, 'subscribe-email')).toBe(2) // label `for` + input `id`
    expect(count(html, 'search-input')).toBe(2) // label `for` + input `id`
    expect(count(html, 'aria-label="Subscribe"')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'Thanks! You are subscribed')).toBe(0)
    expect(count(html, 'Please enter your email')).toBe(0)
    expect(count(html, 'Please enter a valid email')).toBe(0)
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
  })

  it('renders the static navbar and the decorative banner strip', () => {
    expect(count(html, 'sticky top-0 z-50')).toBe(1)
    expect(count(html, 'shadow-[0_2px_10px_rgba(0,0,0,0.3)]')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // The reference's anchors: wordmark + Home share #home, and the
    // Categories / Features links have no section target (quirk kept).
    expect(count(html, 'href="#home"')).toBe(8)
    expect(count(html, 'href="#categories"')).toBe(1)
    expect(count(html, 'href="#features"')).toBe(1)
    // Banner: 300 px background strip with an accessible role.
    expect(count(html, 'h-[300px]')).toBe(1)
    expect(count(html, 'aria-label="Decorative banner"')).toBe(1)
    expect(count(html, 'background-image')).toBe(1)
    expect(count(html, 'seed/morsel-banner')).toBe(1)
  })

  it('renders the ten-card blog grid with all four card variants', () => {
    // Four card variants: 5 normal (photo + avatar), 2 big, 1 medium, 2 small.
    expect(count(html, 'max-h-[200px]')).toBe(5)
    expect(count(html, 'border-[7px] border-white')).toBe(5)
    expect(count(html, 'lg:col-span-2')).toBe(2)
    expect(count(html, 'h-44 w-full')).toBe(1)
    expect(count(html, 'h-32 w-full')).toBe(2)
    expect(count(html, 'h-[45px]')).toBe(10) // stats bars, one per card
    expect(count(html, 'divide-x divide-gray-200')).toBe(10)
    expect(count(html, '<li class="flex items-center justify-center gap-1.5">')).toBe(30)
    // Detailed-card copy: 3 lorem excerpts, one author, dated bylines.
    expect(count(html, 'Lorem ipsum dolor sit amet')).toBe(3)
    expect(count(html, 'Lora Palmer')).toBe(3)
    expect(count(html, 'on Sep 29, 2017 at 9:48am')).toBe(1)
    expect(count(html, 'The Daily Habits of People Who Sleep Well')).toBe(1)
    expect(count(html, 'Grids That Guide the Eye Without Shouting')).toBe(1)
    expect(count(html, 'A Slow Boat Down the River at Dusk')).toBe(1)
    // Load More: periwinkle link, static (href #blog).
    expect(count(html, '>Load More<')).toBe(1)
    expect(count(html, 'bg-peri')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(17) // 10 titles + 6 categories + Load More
    expect(count(html, 'hover:-translate-y-0.5')).toBe(6) // Load More + 5 social circles
  })

  it('renders the footer with its brand column, categories and credit', () => {
    expect(count(html, 'Morsel @ 2026. All rights reserved.')).toBe(1)
    expect(count(html, 'Designed by ')).toBe(1)
    expect(count(html, 'Designed by<a')).toBe(0) // the credit keeps its space
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(1)
    expect(count(html, 'aria-label="Footer social links"')).toBe(1)
    expect(count(html, 'flex h-10 w-10 items-center justify-center rounded-full bg-brand')).toBe(5) // the island's button also carries `rounded-full bg-brand`
    expect(count(html, 'aria-label="Footer categories"')).toBe(1)
    for (const category of ['Beauty', 'Health', 'Music', 'Sport', 'Design', 'Travel']) {
      expect(html, category).toContain(`>${category}<`)
    }
    expect(count(html, '>Categories<')).toBe(2) // nav link + footer h2
    expect(count(html, '>Subscribe<')).toBe(1)
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    const text = html
      .replace(/<!--.*?-->/gs, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
    const markers = [
      'Morsel',
      'Home',
      'Categories',
      'Features',
      'Search',
      'How Did Van Gogh&#39;s Turbulent Mind Depict One of the Most Complex Concepts in Physics?',
      'A Quiet Morning in the Old Market District',
      'The Science of a Perfect Loaf of Bread',
      'The Daily Habits of People Who Sleep Well',
      'Grids That Guide the Eye Without Shouting',
      'Why We Crave Comfort Food in Winter',
      'Five Small Kitchens That Feel Enormous',
      'The Best Markets Open Before Sunrise',
      'A Slow Boat Down the River at Dusk',
      'What a Single Herb Can Do to a Dish',
      'Load More',
      'Morsel @ 2026. All rights reserved.',
      'Designed by Component Dock',
      'Beauty',
      'Music',
      'Sport',
      'Subscribe',
    ]
    let previous = -1
    for (const marker of markers) {
      const at = text.indexOf(marker)
      expect(at, `marker ${marker}`).toBeGreaterThan(previous)
      previous = at
    }

    const labels = [...html.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Primary',
      'Search',
      'Decorative banner',
      'Footer social links',
      'Facebook',
      'Twitter',
      'Instagram',
      'Vimeo',
      'Pinterest',
      'Footer categories',
      'Subscribe',
    ])

    // All imagery is seeded picsum: 18 <img> + the banner background.
    expect(count(html, '<img')).toBe(18)
    expect(count(html, 'picsum.photos/seed/')).toBe(19)
    expect(count(html, 'loading="lazy"')).toBe(18)
    expect(count(html, 'seed/morsel-normal')).toBe(5)
    expect(count(html, 'seed/morsel-avatar')).toBe(8) // 5 normal + 2 big + 1 medium
    expect(count(html, 'seed/morsel-big')).toBe(2)
    expect(count(html, 'seed/morsel-medium')).toBe(1)
    expect(count(html, 'seed/morsel-small')).toBe(2)
    expect(count(html, 'rel="preload"')).toBe(0) // the island renders no <img>

    // Anchors: #blog links, the #home family, the two dead nav anchors.
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'componentdock.com')).toBe(1)

    // Geometry: 37 inline SVGs — 36 static (1 search, 30 stats icons,
    // 5 fill brand marks) + the island's Mail; 32 stroked, 5 filled.
    expect(count(html, '<svg')).toBe(37)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(37)
    expect(count(html, 'stroke-width="2"')).toBe(32)
    expect(count(html, 'fill="currentColor"')).toBe(5)
    expect(count(html, '<circle')).toBe(11) // search lens + 10 eye lenses
    expect(count(html, '<rect')).toBe(1) // the island's mail envelope
    expect(count(html, 'width="24" height="24"')).toBe(1) // island lucide Mail
    expect(count(html, 'aria-hidden="true"')).toBe(37) // every svg

    // Entities: no &amp; anywhere (the fonts href keeps its raw &),
    // one &#39; (Van Gogh's), six &quot; (the island's opts JSON).
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#39;')).toBe(1)
    expect(count(html, '&quot;')).toBe(6)
    expect(count(html, '&#x27;')).toBe(0)
  })

  it('loads Roboto + Maven Pro from Google Fonts and compiles the tokens', () => {
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Maven+Pro:wght@400;500;600&family=Roboto:wght@300;400;500&display=swap',
    )
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(css).not.toBe('')
    // NOTE: the minifier shortens #444444 to #444 — assert the emitted form.
    for (const token of [
      '--color-brand:#498bf9',
      '--color-peri:#c3d8f5',
      '--color-blog-bg:#edf3f3',
      '--color-input-bg:#f5f7f6',
      '--color-ink:#444',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('--font-sans:"Roboto"')
    expect(css).toContain('--font-display:"Maven Pro"')
    expect(css).toContain('font-weight:300')
    expect(css).toContain('.bg-peri')
    // The design ships no dark mode and no shared indigo/Inter.
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '"Inter"')).toBe(0)
  })
})
