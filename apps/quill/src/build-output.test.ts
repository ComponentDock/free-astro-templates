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
 * scratch `quill_needles.mjs` + `quill_needles2.mjs` (counts printed
 * 2026-12-27). NOTE: island state ships collapsed — the Pages dropdown
 * links (`Single`…`Archive`), the mobile panel (`aria-label="Mobile"`)
 * and the newsletter confirmation/error are absent from the export and
 * asserted in the island tests instead; only the islands' SSR markup
 * (trigger buttons, `aria-expanded="false"`, the untouched form) is in
 * the HTML.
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

  it('exports a static light-first page with the template title and landmarks', () => {
    // Light-first export: no `dark` class and no storage read.
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Quill — Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain(
      '<body class="min-h-screen bg-white font-sans text-muted dark:bg-gray-950 dark:text-gray-300">',
    )
    expect(html).toContain('name="description"')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the island's Main bar — the mobile panel is state
  })

  it('ships exactly four React islands, all client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    for (const name of ['Navbar', 'CategorySection', 'FashionSection', 'Newsletter']) {
      expect(html, name).toContain(`component-url="/_astro/${name}.`)
      expect(html, name).toContain(`&quot;name&quot;:&quot;${name}&quot;`)
    }
    // Navbar SSR defaults: dropdown closed, mobile panel absent, light.
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(2) // Pages button + menu toggle
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Single')).toBe(0) // Pages dropdown links are island state
    expect(count(html, 'Archive')).toBe(0)
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    // Category carousel SSR defaults: initial order, both controls present.
    expect(count(html, 'aria-label="Previous category"')).toBe(1)
    expect(count(html, 'aria-label="Next category"')).toBe(1)
    // Fashion SSR defaults: four cards + the Load More button.
    expect(count(html, '>Load More<')).toBe(1)
    expect(count(html, 'Street Style: Paris Edition')).toBe(0) // card 5 is island state
    // Newsletter SSR defaults: untouched form, no confirmation, no error.
    expect(count(html, '<form')).toBe(1)
    expect(html).toContain('<form noValidate=""')
    expect(count(html, '<input')).toBe(1)
    expect(count(html, 'placeholder="Your email"')).toBe(1)
    expect(count(html, 'newsletter-email')).toBe(2) // label `for` + input `id`
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
    expect(count(html, 'Please enter a valid email address')).toBe(0)
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
  })

  it('renders the photographic hero with the story meta bar', () => {
    expect(count(html, 'min-h-[85vh]')).toBe(1)
    expect(count(html, 'brand-gradient absolute inset-0 opacity-60')).toBe(1)
    expect(count(html, 'bg-black/40')).toBe(2) // hero overlay + meta bar
    expect(html).toContain('A Discount Toner Cartridge Is Better Than Ever.')
    expect(count(html, '15 Likes')).toBe(1)
    expect(count(html, '02 Comments')).toBe(1)
    expect(count(html, 'Mark wiens')).toBe(2) // avatar alt + byline
    expect(html).toContain('12 Dec, 2017 11:21 am')
    expect(count(html, 'seed/quill-hero')).toBe(1)
    expect(count(html, 'seed/quill-avatar')).toBe(1)
  })

  it('renders the category carousel, travel list, fashion grid and team band', () => {
    // Category band: heading, three 4:3 cards with black date chips.
    expect(html).toContain('Latest News from all categories')
    expect(
      count(
        html,
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor',
      ),
    ).toBe(3)
    expect(count(html, 'aspect-[4/3]')).toBe(3)
    expect(count(html, 'It&#x27;s Hurricane Season — Visiting Hilton')).toBe(2) // alt + heading
    expect(html).toContain('What Makes A Hotel Boutique')
    expect(html).toContain('Les Houches: The Hidden Gem Valley')
    // Travel band: soft background, four media rows with dark date blocks.
    expect(count(html, 'bg-soft')).toBe(2) // travel + team bands
    expect(count(html, 'bg-ink')).toBe(5) // four date blocks + footer
    expect(html).toContain('Hot topics from Travel Section')
    expect(html).toContain('The Best Danube River Cruise Routes')
    expect(html).toContain('Hidden Valleys of the Alps')
    expect(html).toContain('City Breaks on a Budget')
    expect(html).toContain('Island Hopping in the Aegean')
    // Fashion band: four 3:2 cards, date chips, Load More.
    expect(html).toContain('Fashion News This Week')
    expect(count(html, 'aspect-[3/2]')).toBe(4)
    expect(html).toContain('Spring Pastels Are Back in Full Force')
    expect(count(html, 'rounded-full border border-gray-300')).toBe(1) // Load More pill
    // Team band: four 4:5 portraits with the brand-tinted hover overlay.
    expect(html).toContain('About Quill Team')
    expect(html).toContain('The people behind the stories')
    expect(count(html, 'aspect-[4/5]')).toBe(4)
    expect(count(html, 'bg-brand/70')).toBe(4)
    expect(html).toContain('Dora Walker')
    expect(html).toContain('Lena Keller')
    expect(html).toContain('Noah Fischer')
    expect(html).toContain('Mia Thompson')
    // Date chips across category + fashion = 7.
    expect(count(html, 'bg-black px-2.5 py-1')).toBe(7)
    expect(count(html, '>Jan 2018<')).toBe(11) // 7 chips + 4 travel months
    expect(count(html, 'group-hover:scale-105')).toBe(11) // 3 cat + 4 fashion + 4 team
  })

  it('renders the footer with widget columns, newsletter form, socials and credit', () => {
    expect(count(html, 'sticky top-0 z-50')).toBe(1) // the navbar only
    expect(count(html, 'shadow-[0_2px_10px_rgba(158,158,158,0.3)]')).toBe(1)
    expect(html).toContain('Top Products')
    expect(html).toContain('Super Fast WordPress Hosting')
    expect(html).toContain('Social Media Optimization')
    expect(html).toContain('Small Business Design')
    expect(html).toContain('Website Builder')
    expect(html).toContain('Newsletter')
    expect(html).toContain('Stay updated with our latest news, travel tips and fashion reports.')
    expect(html).toContain('Instagram Feed')
    expect(count(html, 'aspect-square')).toBe(4)
    expect(count(html, 'bg-chip')).toBe(4)
    expect(count(html, 'hover:brand-gradient')).toBe(4)
    expect(count(html, 'aria-label="Footer social links"')).toBe(1)
    expect(html).toContain('Copyright © 2026 Quill. All rights reserved.')
    expect(html).toContain('Made with Astro, Tailwind &amp; TypeScript')
    expect(count(html, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'More templates at<a')).toBe(0) // the credit keeps its space
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    const text = html
      .replace(/<!--.*?-->/gs, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
    const markers = [
      'A Discount Toner Cartridge Is Better Than Ever.',
      '15 Likes',
      '02 Comments',
      'Mark wiens',
      '12 Dec, 2017 11:21 am',
      'Latest News from all categories',
      'It&#x27;s Hurricane Season — Visiting Hilton',
      'What Makes A Hotel Boutique',
      'Les Houches: The Hidden Gem Valley',
      'Hot topics from Travel Section',
      'The Best Danube River Cruise Routes',
      'Hidden Valleys of the Alps',
      'City Breaks on a Budget',
      'Island Hopping in the Aegean',
      'Fashion News This Week',
      'Spring Pastels Are Back in Full Force',
      'Load More',
      'About Quill Team',
      'Dora Walker',
      'Top Products',
      'Super Fast WordPress Hosting',
      'Newsletter',
      'Instagram Feed',
      'Copyright © 2026 Quill. All rights reserved.',
      'Made with Astro, Tailwind &amp; TypeScript',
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
      'Main',
      'Toggle dark mode',
      'Open menu',
      'Previous category',
      'Next category',
      'Footer social links',
      'Facebook',
      'Twitter',
      'Instagram',
      'Pinterest',
    ])

    // All imagery is seeded picsum: 21 <img> + 7 island preloads.
    expect(count(html, '<img')).toBe(21)
    expect(count(html, 'picsum.photos/seed/')).toBe(28)
    expect(count(html, 'seed/quill-')).toBe(28)
    expect(count(html, 'rel="preload"')).toBe(7) // 3 category + 4 fashion SSR'd island photos
    expect(count(html, 'seed/quill-cat-')).toBe(6)
    expect(count(html, 'seed/quill-fashion-')).toBe(8)
    expect(count(html, 'seed/quill-travel-')).toBe(4)
    expect(count(html, 'seed/quill-team-')).toBe(4)
    expect(count(html, 'seed/quill-insta-')).toBe(4)
    expect(count(html, 'loading="lazy"')).toBe(0)

    // Anchors: five section ids + the brand/footer #home links (the
    // reference ships no #home target — the quirk is kept).
    expect(count(html, 'href="#news"')).toBe(1)
    expect(count(html, 'href="#travel"')).toBe(1)
    expect(count(html, 'href="#fashion"')).toBe(1)
    expect(count(html, 'href="#team"')).toBe(1)
    expect(count(html, 'href="#home"')).toBe(14)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)

    // Geometry: 23 inline SVGs (13 island lucide, 6 static Icon.astro,
    // 4 fill brand marks).
    expect(count(html, '<svg')).toBe(23)
    expect(count(html, 'width="24" height="24"')).toBe(13)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(23)
    expect(count(html, 'fill="currentColor"')).toBe(4)
    expect(count(html, 'aria-hidden="true"')).toBe(25) // 23 svgs + 2 hero overlays
  })

  it('loads Poppins from Google Fonts and compiles the design tokens', () => {
    expect(html).toContain('family=Poppins:wght@300;400;500;600;700')
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'preconnect')).toBe(2)
    expect(css).not.toBe('')
    // NOTE: the minifier shortens #222222 to #222 — assert the emitted form.
    for (const token of [
      '--color-brand:#69b4fd',
      '--color-ink:#222',
      '--color-muted:#777',
      '--color-soft:#f9f9ff',
      '--color-chip:#111',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('--font-sans:"Poppins"')
    expect(css).toContain('scroll-behavior:smooth')
    expect(count(css, 'linear-gradient(45deg,#62bdfc 0%,#8490ff 100%)')).toBe(2)
    expect(count(css, ':where(.dark,.dark *)')).toBe(14)
    expect(css).toContain('.brand-gradient')
    expect(css).toContain('.hover\\:brand-gradient:hover')
    // The shared indigo scale and Inter are fully replaced.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '"Inter"')).toBe(0)
  })
})
