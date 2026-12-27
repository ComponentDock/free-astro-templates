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
 * scratch `gazette_census.mjs` (counts printed 2026-12-27). NOTE: the
 * dropdown items and the mobile panel ship only client-side (they are
 * behind island state), so they are asserted in `Navbar.test.tsx`, not
 * here; likewise slides 2/3 live in the island bundle — this export ships
 * slide 1.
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
    expect(html).toContain('<title>Gazette — Blog &amp; Magazine</title>')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('name="description"')
    expect(html).toContain('editorial blog and magazine template')
  })

  it('ships exactly two React islands, both client:load', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    // SSR markup of both islands is in the export.
    expect(html).toContain('aria-label="Previous slide"')
    expect(html).toContain('aria-label="Toggle dark mode"')
  })

  it('renders the black top bar with six social links and the search field', () => {
    expect(html).toContain('placeholder="Type keyword to search..."')
    expect(html).toContain('aria-label="Social media"')
    for (const label of ['Twitter', 'Facebook', 'Instagram', 'YouTube', 'Vimeo', 'Snapchat']) {
      expect(count(html, `aria-label="${label}"`)).toBe(3) // top bar + bio + footer
    }
    expect(html).toContain('bg-ink')
    expect(html).toContain('min-w-[300px]')
  })

  it('renders the wordmark header with burger and dark-mode controls', () => {
    expect(html).toContain('>Gazette</a>')
    expect(html).toContain('md:text-[90px]')
    expect(html).toContain('aria-label="Open menu"')
    expect(html).toContain('aria-label="Toggle dark mode"')
    expect(html).toContain('aria-label="Primary"')
    // Burger + the two dropdown triggers all render collapsed.
    expect(count(html, 'aria-expanded="false"')).toBe(3)
    expect(html).toContain('aria-current="page"')
  })

  it('renders hero slide 1 with controls and dots', () => {
    expect(html).toContain('Chasing the Northern Lights Across Iceland')
    expect(html).toContain('Far far away, behind the word mountains')
    expect(html).toContain('March 15, 2018')
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide')).toBe(3)
    expect(count(html, 'aria-current="true"')).toBe(1) // active dot
    expect(html).toContain('max-w-[50%]')
  })

  it('renders the three static photo cards below the slider', () => {
    expect(html).toContain('Five Books That Changed How I Travel')
    expect(html).toContain('Street Food Safari in Ho Chi Minh City')
    expect(html).toContain('Off-Season: Why January Is the Best Time to Visit Paris')
    expect(count(html, 'h-[400px]')).toBe(3)
  })

  it('renders the blog card grid and pagination', () => {
    expect(html).toContain('id="lifestyle-heading"')
    expect(html).toContain('Lifestyle Category')
    const titles = [
      'The Art of Packing Light for a Month Abroad',
      'Designing a Workspace That Sparks Creativity',
      'A Weekend in Tuscany: Recipes From the Hills',
      'Solo Travel: Lessons From 30 Countries',
      'Analog vs Digital: Why I Went Back to Film',
      'The Best Hidden Beaches in Southeast Asia',
    ]
    for (const title of titles) expect(html).toContain(title)
    expect(html).toContain('aria-label="Pagination"')
    expect(count(html, 'aria-label="Page ')).toBe(3)
    expect(html).toContain('aria-label="Previous page"')
    expect(html).toContain('aria-label="Next page"')
  })

  it('renders the More Blog Posts list', () => {
    expect(html).toContain('id="more-heading"')
    expect(html).toContain('More Blog Posts')
    expect(html).toContain('Sunrise Hikes You Can Do Before Breakfast')
    expect(html).toContain('Coffee Culture: A Tour of Specialty Cafés')
    expect(html).toContain('Minimalism: Owning Less, Living More')
  })

  it('renders the sidebar boxes', () => {
    expect(html).toContain('aria-label="Sidebar"')
    expect(html).toContain('placeholder="Type a keyword and hit enter"')
    expect(html).toContain('Meagan Smith')
    expect(html).toContain('Read my bio')
    expect(html).toContain('Popular Posts')
    expect(count(html, 'border-dotted')).toBe(5) // five categories
    for (const name of ['Courses', 'News', 'Design', 'HTML', 'Web Development']) {
      expect(html).toContain(`>${name}<`)
    }
    expect(count(html, 'bg-tag')).toBe(6) // six tag pills
  })

  it('renders the footer with columns, copyright and the Component Dock credit', () => {
    expect(count(html, '<footer')).toBe(1)
    expect(html).toContain('Paragraph')
    expect(html).toContain('Latest Post')
    expect(html).toContain('Quick Links')
    expect(html).toContain('>Social<')
    expect(html).toContain('Made with')
    expect(html).toContain('by Free Astro Templates')
    expect(html).toContain('More templates at')
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(html).toContain('>Component Dock<')
  })

  it('keeps section order and placeholder imagery', () => {
    const markers = [
      'id="home"',
      'Lifestyle Category',
      'More Blog Posts',
      'aria-label="Sidebar"',
      '<footer',
    ]
    let previous = -1
    for (const marker of markers) {
      const at = html.indexOf(marker)
      expect(at, `marker ${marker}`).toBeGreaterThan(previous)
      previous = at
    }
    // All imagery is seeded picsum: 21 occurrences (hero 1 + cards 3 +
    // blog 6 + more 3 + bio 1 + popular 3 + footer paragraph 1 + latest 3).
    expect(count(html, 'picsum.photos/seed/')).toBe(21)
    expect(count(html, 'seed/gazette-')).toBe(21)
    // The source design's own credit line is replaced by the recreation's.
    expect(html).not.toContain('Free React Templates')
    expect(html).toContain('by Free Astro Templates')
  })

  it('generates the design tokens into the stylesheet', () => {
    expect(css).not.toBe('')
    for (const token of [
      '--color-brand:#007bff',
      '--color-brand-hover:#3395ff',
      '--color-ink:#000',
      '--color-body:#6c757d',
      '--color-meta:#b3b3b3',
      '--color-line:#e6e6e6',
      '--color-cardline:#efefef',
      '--color-surface:#f7f7f7',
      '--color-tag:#f2f2f2',
      '--color-search:#212121',
      '--color-searchfocus:#333',
    ]) {
      expect(css, token).toContain(token)
    }
    // Josefin Sans overrides the shared tokens.css Inter value.
    expect(css).toContain('--font-sans:"Josefin Sans"')
    expect(css).not.toContain('Inter')
    expect(css).toContain('scroll-behavior:smooth')
    expect(css).toContain(':where(.dark,.dark *)')
  })

  it('loads Josefin Sans from Google Fonts', () => {
    expect(html).toContain('family=Josefin+Sans:wght@300;400;700')
    expect(html).toContain('fonts.googleapis.com')
    expect(html).toContain('preconnect')
  })
})
