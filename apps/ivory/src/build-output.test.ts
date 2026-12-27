// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the coverage
 * provider, so the static page is verified where it actually ships — in
 * `dist/` (see docs/verification.md). If the build has not run yet, this
 * test runs it first, so `npx vitest run` is self-contained.
 *
 * Every needle below was pre-measured against the real export with the
 * scratch `ivory_census.mjs` / `ivory_needles.mjs` (counts printed
 * 2026-12-27). NOTE: the mobile nav panel ships only client-side (it is
 * behind island state), so `aria-label="Mobile"` is asserted ABSENT here
 * and the panel itself is asserted in `Navbar.test.tsx`; likewise slides
 * 2/3 live in the island bundle — this export ships slide 1.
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

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Ivory — Personal Blog</title>')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('name="description"')
    expect(html).toContain('minimalist personal blog and magazine template')
  })

  it('ships exactly two React islands, both client:load', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    // SSR markup of both islands is in the export.
    expect(html).toContain('aria-label="Previous slide"')
    expect(html).toContain('aria-label="Toggle dark mode"')
    // The mobile panel is island state — collapsed out of the export.
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
  })

  it('renders the slim top bar with greeting, social icons and search', () => {
    expect(html).toContain('Hello world, My name is Ivory')
    expect(html).toContain('Contactme@email.com')
    expect(html).toContain('placeholder="Search..."')
    expect(count(html, 'aria-label="Social media"')).toBe(1)
    // Top bar + share rows + footer bar (share: pinterest/linkedin/
    // instagram/facebook/twitter ×3 posts; dribbble/behance top only).
    expect(count(html, 'aria-label="Pinterest"')).toBe(5)
    expect(count(html, 'aria-label="LinkedIn"')).toBe(5)
    expect(count(html, 'aria-label="Dribbble"')).toBe(2)
    expect(count(html, 'aria-label="Instagram"')).toBe(3)
    expect(count(html, 'text-headsocial')).toBe(6)
    expect(html).toContain('border-searchline')
    expect(html).toContain('md:w-[300px]')
  })

  it('renders the script wordmark and the sticky nav', () => {
    expect(count(html, '>Ivory</a>')).toBe(1)
    expect(html).toContain('font-script')
    expect(html).toContain('text-[72px]')
    expect(html).toContain('sm:text-[112px]')
    expect(count(html, 'text-description')).toBe(1)
    expect(html).toContain('w-[284px]')
    expect(count(html, 'sticky top-0')).toBe(1)
    expect(html).toContain('aria-label="Primary"')
    // Home in the nav + the active pagination square.
    expect(count(html, 'aria-current="page"')).toBe(2)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(html).toContain('aria-label="Open menu"')
    expect(html).toContain('aria-label="Toggle dark mode"')
  })

  it('renders hero slide 1 with controls and square dots', () => {
    expect(html).toContain('alt="Golden hour landscape"')
    expect(html).toContain('seed/ivory-hero-1/1400/560')
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide')).toBe(3)
    expect(count(html, 'aria-current="true"')).toBe(1) // active dot
    expect(html).toContain('h-[420px]')
    expect(html).toContain('md:h-[560px]')
    expect(count(html, 'h-3 w-3 border-2 border-white')).toBe(3)
    // Slides 2/3 render only inside the island bundle.
    expect(count(html, 'seed/ivory-hero-2')).toBe(0)
    expect(count(html, 'seed/ivory-hero-3')).toBe(0)
  })

  it('renders the lime subscribe badge overlapping the hero', () => {
    expect(html).toContain('aria-label="Subscribe to my YouTube channel"')
    expect(count(html, '>Subscribe<')).toBe(1)
    expect(html).toContain('To my Youtube Channel')
    expect(html).toContain('bg-lime text-center')
    expect(html).toContain('dark:bg-lime-600')
    expect(html).toContain('hover:scale-105')
    expect(count(html, 'seed/ivory-avatar')).toBe(1)
    expect(count(html, 'font-script')).toBe(2) // wordmark + badge
  })

  it('renders the three blog posts with share row and read more', () => {
    expect(html).toContain('aria-label="Blog posts"')
    expect(html).toContain('Why I love Winter: A short story')
    expect(html).toContain('A weekend in the mountains')
    expect(html).toContain('Finding stillness in a busy city')
    expect(count(html, 'seed/ivory-post-')).toBe(3)
    expect(count(html, 'mt-[110px]')).toBe(3)
    expect(html).toContain('2 Comments')
    expect(html).toContain('5 Comments')
    expect(html).toContain('8 Comments')
    expect(count(html, '>Read more<')).toBe(3)
    expect(count(html, 'aria-label="Share ')).toBe(3)
  })

  it('renders the square numbered pagination', () => {
    expect(html).toContain('aria-label="Pagination"')
    expect(count(html, 'aria-label="Page ')).toBe(3)
    expect(html).toContain('>01.<')
    expect(html).toContain('>02.<')
    expect(html).toContain('>03.<')
    // Two inactive squares on the pagination background.
    expect(count(html, 'bg-pageline')).toBe(2)
  })

  it('renders the sidebar bio, recent posts, tag pills and ad', () => {
    expect(html).toContain('aria-label="Sidebar"')
    expect(html).toContain('I&#39;m Amelia Smith')
    expect(count(html, 'leading-[1.85rem]')).toBe(1)
    expect(count(html, 'seed/ivory-recent-')).toBe(4)
    // Seven black tag pills (px-6 py-3.5) — the only ones in the page.
    expect(count(html, 'px-6 py-3.5')).toBe(7)
    expect(count(html, 'seed/ivory-ad')).toBe(1)
    expect(count(html, 'Advertisement')).toBe(1)
    expect(html).toContain('lg:mt-[290px]')
  })

  it('renders the footer with columns, Instagram strip and credit', () => {
    expect(count(html, '<footer')).toBe(1)
    expect(html).toContain('border-t border-footerline')
    expect(count(html, 'w-[185px]')).toBe(4) // four footer thumbnails
    expect(count(html, 'seed/ivory-footer-')).toBe(4)
    expect(html).toContain('aria-label="Instagram feed"')
    expect(count(html, 'seed/ivory-ig-')).toBe(7)
    expect(html).toContain('made with ♥ by Free Astro Templates')
    expect(count(html, 'text-footsocial')).toBe(6)
    expect(html).toContain('aria-label="Footer social links"')
    expect(html).toContain('text-copyright')
    expect(html).toContain('More templates at')
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(html).toContain('>Component Dock<')
    // The source's own credit line is never reproduced.
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order and placeholder imagery', () => {
    const markers = [
      'aria-label="Social media"',
      '>Ivory</a>',
      '<main',
      'Golden hour landscape',
      'aria-label="Blog posts"',
      'aria-label="Pagination"',
      'aria-label="Sidebar"',
      '<footer',
    ]
    let previous = -1
    for (const marker of markers) {
      const at = html.indexOf(marker)
      expect(at, `marker ${marker}`).toBeGreaterThan(previous)
      previous = at
    }
    // All imagery is seeded picsum: 22 occurrences (hero 1 + preload 1 +
    // subscribe avatar 1 + blog 3 + recent 4 + ad 1 + footer 4 + ig 7).
    expect(count(html, 'picsum.photos/seed/')).toBe(22)
    expect(count(html, 'seed/ivory-')).toBe(22)
    expect(count(html, 'rel="preload"')).toBe(1) // island hero img only
  })

  it('generates the design tokens into the stylesheet', () => {
    expect(css).not.toBe('')
    for (const token of [
      '--color-ink:#2f2f2f',
      '--color-meta:#afafaf',
      '--color-description:#9d9d9d',
      '--color-copyright:#b8b8b8',
      '--color-headsocial:#bec4c9',
      '--color-footsocial:#74797e',
      '--color-arrow:#3a3a3a',
      '--color-search:#f5f5f5',
      '--color-searchline:#d5d5d5',
      '--color-pageline:#f0f0f0',
      '--color-footerline:#d8d8d8',
      '--color-lime:#9acd32',
    ]) {
      expect(css, token).toContain(token)
    }
    // Montserrat and Dancing Script override the shared tokens.css values.
    expect(css).toContain('--font-sans:"Montserrat"')
    expect(css).toContain('--font-script:"Dancing Script"')
    expect(css).toContain('scroll-behavior:smooth')
    expect(css).toContain(':where(.dark,.dark *)')
  })

  it('loads Montserrat and Dancing Script from Google Fonts', () => {
    expect(html).toContain('family=Montserrat:wght@400;500;600')
    expect(html).toContain('family=Dancing+Script:wght@400;700')
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'preconnect')).toBe(2)
  })
})
