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
 * scratch `trove_census.mjs` / `trove_census2.mjs` /
 * `trove_order_probe.mjs` (counts printed 2026-12-28). NOTE: island
 * state ships collapsed — the search overlay (`type="search"`,
 * "Search or enter website name.") and the newsletter messages
 * (`role="alert"` / `role="status"`) are absent from the export and
 * asserted in the island tests instead; only the islands' SSR markup
 * (closed dropdowns, untouched form) is in the HTML.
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
    expect(html).toContain('<title>Trove</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-white font-sans text-muted">')
    expect(html).toContain('name="description"')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main + pagination
    expect(count(html, '<section')).toBe(7) // stories + featured + posts + 4 widgets
    expect(count(html, '<article')).toBe(11) // 3 featured + 8 posts
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1 — kept
    expect(count(html, '<h2')).toBe(11) // 3 featured + 4 widget titles + 4 footer columns
    expect(count(html, '<h3')).toBe(15) // 6 stories + 8 posts + sidebar author
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
  })

  it('ships exactly two React islands, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(html).toContain('component-url="/_astro/Header.')
    expect(html).toContain('component-url="/_astro/Newsletter.')
    expect(html).toContain('&quot;name&quot;:&quot;Header&quot;')
    expect(html).toContain('&quot;name&quot;:&quot;Newsletter&quot;')
    // Header SSR: closed dropdowns, no overlay.
    expect(count(html, 'aria-label="Toggle search"')).toBe(1)
    expect(count(html, 'aria-expanded="false"')).toBe(3) // search + Pages + Blog
    expect(count(html, 'aria-label="Search"')).toBe(0)
    expect(count(html, 'type="search"')).toBe(0)
    expect(count(html, 'Search or enter website name.')).toBe(0)
    // Newsletter SSR: the untouched form, no messages.
    expect(count(html, '<form')).toBe(1)
    expect(html).toContain('<form noValidate=""')
    expect(count(html, '<input')).toBe(1)
    expect(count(html, 'placeholder="Email address"')).toBe(1)
    expect(count(html, 'newsletter-email')).toBe(2) // label `for` + input `id`
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('renders the header island markup and the six-item stories strip', () => {
    expect(text.indexOf('Trove')).toBe(1) // the title, first in the text
    expect(count(html, 'href="#home"')).toBe(66)
    // Stories: six cards, each a 120×90 thumb + title + uppercase date.
    expect(count(html, 'seed/trove-stories')).toBe(6)
    expect(count(html, 'h-[60px]')).toBe(6)
    expect(count(html, 'w-20')).toBe(6)
    expect(count(html, 'border-indigo-deep/15')).toBe(5) // dividers between the six
    // Nav: Home / Category / Archive / Pages / Blog / Contact — six
    // uppercase entries (the island's SSR markup).
    expect(count(html, 'tracking-widest uppercase')).toBe(6)
    for (const link of ['Home', 'Category', 'Archive', 'Pages', 'Blog', 'Contact']) {
      expect(text, link).toContain(link)
    }
  })

  it('renders the featured band and the post grid with overlapping panels', () => {
    expect(count(html, 'seed/trove-featured')).toBe(3)
    expect(count(html, 'seed/trove-author-')).toBe(3)
    expect(count(html, 'h-[52px]')).toBe(3)
    expect(count(html, 'from-black/80')).toBe(3)
    expect(count(html, 'border-white/25')).toBe(3)
    expect(count(html, 'seed/trove-post-')).toBe(8)
    expect(count(html, 'shadow-[0_10px_30px_rgba(65,80,148,0.1)]')).toBe(8)
    expect(count(html, 'aspect-[16/10]')).toBe(11) // 3 featured + 8 posts
    expect(count(html, 'text-indigo-deep')).toBe(17)
    // Pagination: Previous · 01 02 03 04 09 · Next, gradient active page.
    expect(count(html, 'aria-current="page"')).toBe(1)
    expect(text).toContain('01 02 03 04 09')
    expect(count(html, 'hover:brand-gradient')).toBe(15) // 4 pages + 7 tags + 4 sidebar socials
    expect(count(html, 'brand-gradient')).toBe(17) // … + active page + subscribe button
  })

  it('renders the four dark sidebar widgets', () => {
    expect(count(html, 'bg-widget')).toBe(4)
    expect(count(html, 'seed/trove-about')).toBe(1)
    expect(count(html, 'h-24 w-24')).toBe(1)
    expect(count(html, 'seed/trove-popular')).toBe(8)
    expect(count(html, 'h-16 w-16')).toBe(8)
    expect(count(html, 'bg-muted/30')).toBe(7) // tag pills
    expect(count(html, 'aria-label="Author social links"')).toBe(1)
    expect(text).toContain('Peter Anderson')
    expect(count(text, 'Peter Anderson')).toBe(1)
    expect(text).toContain('Boot camps have its supporters')
    expect(text).toContain('International')
    expect(text).toContain('Post Categories')
    expect(text).toContain('Post Tags')
    expect(text).toContain('Architecture')
  })

  it('renders the footer with its four columns, Instagram grid and credit', () => {
    expect(count(html, 'bg-night')).toBe(1)
    expect(count(html, 'seed/trove-insta')).toBe(8)
    expect(count(html, 'aspect-square')).toBe(8)
    expect(count(html, 'text-white/50')).toBe(2)
    expect(count(html, 'border-t border-white/10')).toBe(1)
    expect(count(html, 'Stay updated with our latest trends')).toBe(1)
    expect(count(html, 'Let us be social')).toBe(1)
    expect(count(html, 'Copyright © 2026 Trove. All rights reserved.')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'More templates at <a')).toBe(1) // the credit keeps its space
    expect(count(html, 'More templates at<a')).toBe(0)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'underline underline-offset-4')).toBe(1)
    expect(count(html, 'aria-label="Footer social links"')).toBe(1)
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    const markers = [
      'Trove',
      'Home',
      'Contact',
      '2nd Gen Smoke Alarm get up from sleep',
      'The long road home',
      '2nd Gen Smoke Alarm get up from sleep Daily',
      'Finding stillness in a busy world',
      'The quiet art of slow mornings',
      'Watching the sky from the porch',
      '01 02 03 04 09',
      'Peter Anderson',
      'Popular Posts',
      'Post Categories',
      'International',
      'Post Tags',
      'Architecture',
      'About Us',
      'Newsletter',
      'Instagram Feed',
      'Follow Us',
      'Let us be social',
      'Copyright © 2026 Trove. All rights reserved.',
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
      'Toggle search',
      'Main',
      'Top stories',
      'Featured posts',
      'Recent posts',
      'Blog pagination',
      'Sidebar',
      'Author social links',
      'Facebook',
      'Twitter',
      'Instagram',
      'Pinterest',
      'Morning coffee on the windowsill',
      'City skyline at golden hour',
      'Pages of an open magazine',
      'Trail winding into the hills',
      'Camera on a tripod at dusk',
      'Bowl of fresh fruit on a table',
      'Street corner in the rain',
      'Notebook and pen by the window',
      'Footer social links',
      'Facebook',
      'Twitter',
      'Instagram',
      'Pinterest',
    ])

    // All imagery is seeded picsum: 37 <img>.
    expect(count(html, '<img')).toBe(37)
    expect(count(html, 'picsum.photos/seed/')).toBe(37)
    expect(count(html, 'loading="lazy"')).toBe(37)
    expect(count(html, 'seed/trove-stories')).toBe(6)
    expect(count(html, 'seed/trove-featured')).toBe(3)
    expect(count(html, 'seed/trove-author-')).toBe(3)
    expect(count(html, 'seed/trove-post-')).toBe(8)
    expect(count(html, 'seed/trove-popular')).toBe(8)
    expect(count(html, 'seed/trove-about')).toBe(1)
    expect(count(html, 'seed/trove-insta')).toBe(8)
    expect(count(html, 'seed/trove-insta-8')).toBe(1)
    expect(count(html, 'seed/trove-stories-6')).toBe(1)
    expect(count(html, 'seed/trove-featured-3')).toBe(1)
    expect(count(html, 'seed/trove-post-8')).toBe(1)
    expect(count(html, 'seed/trove-popular-8')).toBe(1)

    // Anchors: every internal target is #home, one external credit.
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'componentdock.com')).toBe(1)

    // Geometry: 29 inline SVGs — 21 stroked (3 header island, 16 post
    // meta, 2 pagination) + 8 filled brand marks; 45 <path>, 8 <rect>
    // (calendars), 1 <circle> (search lens).
    expect(count(html, '<svg')).toBe(29)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(29)
    expect(count(html, 'stroke-width="2"')).toBe(21)
    expect(count(html, 'fill="currentColor"')).toBe(8)
    expect(count(html, 'aria-hidden="true"')).toBe(29)
    expect(count(html, '<path')).toBe(45)
    expect(count(html, '<rect')).toBe(8)
    expect(count(html, '<circle')).toBe(1)

    // Entities: no &amp; / &#39; (the fonts href keeps its raw &),
    // twelve &quot; (two islands' opts JSON), five curly apostrophes.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&quot;')).toBe(12)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '’')).toBe(5)

    // Provenance stays out of the export entirely (the source design's
    // name and domain are asserted by the repo-level sweep, not written
    // into any app file — see docs/conventions.md).
    expect(count(html, 'surge.sh')).toBe(0)
  })

  it('loads Roboto + Rubik from Google Fonts and compiles the tokens', () => {
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Rubik:wght@400;500;600;700&display=swap',
    )
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(css).not.toBe('')
    // NOTE: the minifier shortens #000000 to #000 — assert the emitted form.
    for (const token of [
      '--color-brand:#7c32ff',
      '--color-indigo-deep:#415094',
      '--color-muted:#828bb2',
      '--color-widget:#1e1c27',
      '--color-night:#000',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('--font-sans:"Roboto"')
    expect(css).toContain('--font-display:"Rubik"')
    expect(count(css, 'linear-gradient(90deg,#7c32ff 0%,#c738d8 100%)')).toBe(2)
    expect(count(css, 'brand-gradient')).toBe(2)
    // The design ships no dark mode and no shared indigo/Inter.
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '"Inter"')).toBe(0)
  })
})
