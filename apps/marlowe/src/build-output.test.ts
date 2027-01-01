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
 * scratch `marlowe_census.mjs` / `marlowe_probe2.mjs` /
 * `marlowe_probe3.mjs` (counts printed 2026-12-28). NOTE: island state
 * ships collapsed — the search overlay (`type="search"`,
 * "Search…"), the aside panel (`aria-label="Menu"`) and their close
 * buttons are absent from the export and asserted in the island tests
 * instead; only the Navbar island's SSR markup (top row, toggles,
 * desktop nav with CSS dropdowns) is in the HTML.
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
  let text = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
    text = html
      .replace(/<!--.*?-->/gs, '')
      .replace(/<script>[\s\S]*?<\/script>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
  }, 240_000)

  it('exports a static light page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Marlowe — Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-white font-sans text-ink">')
    expect(html).toContain('name="description"')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the island's Main nav only
    expect(count(html, '<section')).toBe(6) // hot posts + 4 post sections + Instagram
    expect(count(html, '<article')).toBe(17) // 1 feature + 2 stacked + 14 rows
    expect(count(html, '<aside')).toBe(1) // the Sidebar; the island's Menu panel is client-only
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1 — kept
    expect(count(html, '<h2')).toBe(13) // feature + 4 sections + 4 sidebar + Instagram + 3 footer
    expect(count(html, '<h3')).toBe(20) // 2 stacked + 14 rows + 4 popular
    expect(count(html, '<form')).toBe(2)
    expect(count(html, '<input')).toBe(2)
    expect(count(html, 'onsubmit="return false"')).toBe(2) // both newsletter forms are no-JS
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
  })

  it('ships exactly one React island, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1)
    expect(html).toContain('component-url="/_astro/Navbar.')
    expect(html).toContain('&quot;name&quot;:&quot;Navbar&quot;')
    // Navbar SSR: toggles present, both panels closed.
    expect(count(html, 'aria-label="Open search"')).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'Close search')).toBe(0)
    expect(count(html, 'Search overlay')).toBe(0)
    expect(count(html, 'type="search"')).toBe(0)
    expect(count(html, 'placeholder="Search…"')).toBe(0)
    expect(count(html, 'aria-label="Menu"')).toBe(0)
    expect(count(html, 'role="search"')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(0)
    // Desktop nav ships with both CSS dropdowns in the markup.
    expect(count(html, 'invisible absolute top-full')).toBe(2)
    expect(count(html, 'hidden border-t border-line lg:block')).toBe(1)
    // The two static newsletter forms ship untouched.
    expect(count(html, 'sidebar-email')).toBe(2) // label `for` + input `id`
    expect(count(html, 'footer-email')).toBe(2)
    expect(count(html, 'placeholder="Enter your email"')).toBe(2)
    expect(count(html, '>Subscribe<')).toBe(2)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('renders the navbar island markup and the hot posts hero', () => {
    expect(text.indexOf('Marlowe')).toBe(1) // the title, first in the text
    // Hero: one feature (800×500, gradient overlay) + two stacked posts.
    expect(count(html, 'seed/marlowe-hot-feature')).toBe(1)
    expect(count(html, 'seed/marlowe-hot-1')).toBe(1)
    expect(count(html, 'seed/marlowe-hot-2')).toBe(1)
    expect(count(html, 'aspect-[8/5]')).toBe(1)
    expect(count(html, 'from-night/80')).toBe(1)
    expect(count(html, 'via-night/30')).toBe(1)
    expect(count(html, 'h-[130px]')).toBe(2)
    expect(count(html, 'w-[45%]')).toBe(2)
    expect(count(html, 'inset-x-0 bottom-0 p-6')).toBe(1)
    expect(count(html, 'text-white/80')).toBe(1)
    // Nav entries (island SSR markup, uppercase tracked links).
    for (const link of ['Home', 'Lifestyle', 'Fashion', 'Technology', 'Health', 'Travel']) {
      expect(text, link).toContain(link)
    }
  })

  it('renders the four post sections with the Load More button', () => {
    expect(count(html, 'sm:w-[40%]')).toBe(14) // every post row image column
    expect(count(html, 'sm:w-[60%]')).toBe(14)
    expect(count(html, 'group-hover:scale-110')).toBe(23) // 1 + 2 hero + 14 rows + 6 insta
    expect(count(html, 'min-w-[180px]')).toBe(1)
    expect(count(html, 'shadow-[inset_0_0_0_0_#ee4266]')).toBe(1)
    expect(text.split('Load More').length - 1).toBe(1)
    // Section titles sit on the grey rule (title spans on bg-line rules).
    expect(count(html, 'relative z-10 inline-block bg-white pr-3')).toBe(4)
  })

  it('renders the sidebar with its five widgets', () => {
    expect(html).toContain('Sample Ad 728x90')
    expect(count(html, 'bg-fb')).toBe(1)
    expect(count(html, 'bg-tw')).toBe(1)
    expect(count(html, 'bg-gp')).toBe(1)
    expect(text).toContain('21.2K Followers')
    expect(text).toContain('10.2K Followers')
    expect(text).toContain('5K Followers')
    // Categories appear twice (sidebar + footer), counts twice each.
    for (const [name, count_] of [
      ['Lifestyle', 451],
      ['Fashion', 230],
      ['Technology', 40],
      ['Travel', 38],
      ['Health', 24],
    ] as const) {
      expect(text, name).toContain(name)
      expect(count(text, String(count_))).toBe(2)
    }
    expect(count(html, 'seed/marlowe-pop-')).toBe(4)
    expect(count(html, 'h-16 w-16')).toBe(4)
    expect(count(html, 'border-dashed')).toBe(2) // sidebar ad + newsletter widget
    expect(count(html, 'rotate-[13deg]')).toBe(2) // the two Mail watermarks
    expect(text).toContain('Popular Posts')
    expect(text).toContain('Newsletter')
  })

  it('renders the Instagram strip and the footer with its credit', () => {
    expect(count(html, 'aria-label="Instagram post')).toBe(6)
    expect(count(html, 'seed/marlowe-insta-')).toBe(6)
    expect(count(html, 'aspect-square')).toBe(6)
    expect(count(html, 'text-center')).toBe(2) // the sidebar ad box + the Instagram h2
    // Footer: four columns, near-black, credit line.
    expect(count(html, 'border-white/15')).toBe(12) // 11 tag pills + the newsletter input
    expect(count(html, 'border-white/10')).toBe(5) // the five footer category rules
    expect(count(html, 'placeholder-white/40')).toBe(1)
    expect(html).toContain(`Copyright © ${new Date().getFullYear()} All rights reserved`)
    expect(text).toContain('made with by Component Dock')
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    const markers = [
      'Marlowe',
      'The Quiet Art of Slow Mornings',
      'Minimal Wardrobes That Actually Work',
      'Four Days in a City Built on Water',
      'Recent Posts',
      'A Simpler Kitchen, a Calmer Week',
      'Layering Light Fabrics in Spring',
      'The Tools Behind Our Weekly Flow',
      'Load More',
      'Sample Ad 728x90',
      'Social Media',
      '21.2K Followers',
      'Popular Posts',
      'Instagram',
      `Copyright © ${new Date().getFullYear()}`,
      'Component Dock',
    ]
    let previous = -1
    for (const marker of markers) {
      const at = text.indexOf(marker)
      expect(at, `marker ${marker}`).toBeGreaterThan(previous)
      previous = at
    }

    const labels = [...html.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Facebook',
      'Twitter',
      'Google+',
      'Instagram',
      'Open search',
      'Open menu',
      'Main',
      'Hot posts',
      'Recent Posts',
      'Lifestyle',
      'Fashion &amp; Travel',
      'Technology &amp; Health',
      'Sidebar',
      'Instagram',
      'Instagram post 1',
      'Instagram post 2',
      'Instagram post 3',
      'Instagram post 4',
      'Instagram post 5',
      'Instagram post 6',
      'Facebook',
      'Twitter',
      'Google+',
      'Instagram',
      'love',
    ])

    // All imagery is seeded picsum, in document order: 27 <img>.
    expect(count(html, '<img')).toBe(27)
    expect(count(html, 'picsum.photos/seed/')).toBe(27)
    expect(count(html, 'loading="lazy"')).toBe(24) // rows 14 + popular 4 + insta 6
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([^/]+)\//g)].map((m) => m[1])
    expect(seeds).toEqual([
      'marlowe-hot-feature',
      'marlowe-hot-1',
      'marlowe-hot-2',
      'marlowe-recent-1',
      'marlowe-recent-2',
      'marlowe-recent-3',
      'marlowe-recent-4',
      'marlowe-recent-5',
      'marlowe-life-1',
      'marlowe-life-2',
      'marlowe-life-3',
      'marlowe-ft-1',
      'marlowe-ft-2',
      'marlowe-ft-3',
      'marlowe-th-1',
      'marlowe-th-2',
      'marlowe-th-3',
      'marlowe-pop-1',
      'marlowe-pop-2',
      'marlowe-pop-3',
      'marlowe-pop-4',
      'marlowe-insta-1',
      'marlowe-insta-2',
      'marlowe-insta-3',
      'marlowe-insta-4',
      'marlowe-insta-5',
      'marlowe-insta-6',
    ])

    // Anchors: every internal target is #home, one external credit.
    expect(count(html, 'href="#home"')).toBe(76)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Geometry: 18 inline SVGs — 8 island (4 brand marks + Search +
    // Menu + 2 chevrons) + 10 static (3 sidebar tiles + sidebar Mail +
    // 4 footer marks + footer Mail + footer Heart); 20 paths, 2 rects
    // (the Mail envelopes), 1 circle (the search lens).
    expect(count(html, '<svg')).toBe(18)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(18)
    expect(count(html, 'stroke-width="2"')).toBe(7) // 4 island lucide + 3 static Mail/Heart
    expect(count(html, 'fill="currentColor"')).toBe(11) // the brand marks
    expect(count(html, 'aria-hidden="true"')).toBe(25) // 17 svgs + 1 gradient + 7 rules
    expect(count(html, '<path')).toBe(20)
    expect(count(html, '<rect')).toBe(2)
    expect(count(html, '<circle')).toBe(1)

    // Entities: the two section titles carry &amp; (aria-label + h2),
    // twelve &quot; would be two islands — here six (one island's opts).
    expect(count(html, '&amp;')).toBe(4)
    expect(count(html, '&quot;')).toBe(6)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)

    // Provenance stays out of the export entirely (the source design's
    // name and domain are asserted by the repo-level sweep, not written
    // into any app file — see docs/conventions.md).
    expect(count(html, 'surge.sh')).toBe(0)
  })

  it('loads Montserrat + Muli from Google Fonts and compiles the tokens', () => {
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&family=Muli:wght@400;700&display=swap',
    )
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(css).not.toBe('')
    for (const token of [
      '--color-brand:#ee4266',
      '--color-ink:#323335',
      '--color-meta:#97989b',
      '--color-line:#e8eaed',
      '--color-night:#1b1c1e',
      '--color-fb:#225b99',
      '--color-tw:#00adf2',
      '--color-gp:#dc4d2d',
      '--color-ig:#d341b2',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('--font-sans:"Muli"')
    expect(css).toContain('--font-display:"Montserrat"')
    // The design ships no dark mode and no shared indigo/Inter.
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '"Inter"')).toBe(0)
  })
})
