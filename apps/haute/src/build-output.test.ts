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
 * Every assertion below was measured against the real `dist/` output with
 * scratch census scripts (`haute-census.mjs`, `haute-census2.mjs`,
 * `haute-census3.mjs`, `haute-anchors.mjs`) before this file was written.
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

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&ldquo;/g, '"')
      .replace(/&rdquo;/g, '"')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The page ships the reference's default state: light. The Navbar
    // island flips `.dark` on the client; there is no head theme script.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Haute — Fashion</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'a free fashion template with a dark header')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'Poppins:wght@400;500;600;700&family=Roboto:wght@400;500;700')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the navbar island's Primary nav
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'Skip to main content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script; the island reads no storage on the server.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly two client:load islands in their SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, '</astro-island>')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // neither island takes props
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Hero.')).toBe(1)

    // SSR default states: the drawer never renders (no data-state at all,
    // no "Close menu"/"Light mode" text), the toggle reads "Dark mode".
    expect(count(html, 'data-state')).toBe(0)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'Light mode')).toBe(0)
    expect(count(text, 'Dark mode')).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)

    // Every aria-label in the export, in document order (measured):
    // navbar (Primary + 3 socials + hamburger), hero (3 dots + prev/next),
    // footer socials (5). All icon SVGs + the drawer's hidden chrome carry
    // aria-hidden="true" (21 in the flat document).
    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'Primary',
      'Pinterest',
      'Facebook',
      'Twitter',
      'Open menu',
      'Go to slide 01',
      'Go to slide 02',
      'Go to slide 03',
      'Previous slide',
      'Next slide',
      'Pinterest',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
    ])
    expect(count(flat, 'aria-hidden="true"')).toBe(21)
  })

  it('composes the four bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(4)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'brand',
      'portfolio',
      'blog',
    ])

    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/. The island's own link
    // labels ("the Brand", "Portfolio", …) are lowercase/case-mismatched
    // against these band-unique markers, so only band prose appears here.
    const markers = [
      'Fashion Forward', // navbar tagline (island) — first prose
      'Style is forever', // hero h1
      'The Brand', // intro pink label (nav says "the Brand")
      'I firmly believe', // intro quote
      'See More', // first portfolio tile
      'Recent Posts', // blog band heading
      'Paris Fashion Week', // first post title
      'Useful Links', // footer column
      '1180 Fashion Avenue', // contact block
      `© ${new Date().getFullYear()}`, // year resolved at build time
      'Component Dock', // marketplace credit
    ]
    const positions = markers.map((marker) => text.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure and content', () => {
    const texts = (tag: string) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) =>
        (match[1] ?? '')
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/&ldquo;/g, '"')
          .replace(/&rdquo;/g, '"')
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['Style is forever'])

    // The intro quote, the blog band heading + the three footer column
    // headings (the footer's Recent Posts widget is the second h2).
    expect(html.match(/<h2[ >]/g)).toHaveLength(5)
    expect(texts('h2')).toEqual([
      '"I firmly believe that with the right footwear one can rule the world."',
      'Recent Posts',
      'Recent Posts',
      'Useful Links',
      'Contact',
    ])

    // Three post titles.
    expect(html.match(/<h3[ >]/g)).toHaveLength(3)
    expect(texts('h3')).toEqual(['Paris Fashion Week', 'About Our Fashion App', 'Simple Blog Post'])

    // Six portfolio "See More" overlays.
    expect(html.match(/<h4[ >]/g)).toHaveLength(6)
    expect(texts('h4')).toEqual(Array.from({ length: 6 }, () => 'See More'))
  })

  it('carries the full content census measured against the real dist/', () => {
    // Site name: title/description/meta + blog prose + © bar (the
    // wordmark splits "H|aute" across a brand span, so it never matches).
    expect(count(text, 'Haute')).toBe(3)
    expect(count(text, 'Fashion Forward')).toBe(2) // navbar + footer tagline
    expect(count(text, 'Read More')).toBe(2) // hero + intro
    expect(count(text, 'See More')).toBe(6)
    expect(count(text, 'Recent Posts')).toBe(2) // band heading + footer widget
    expect(count(text, 'Paris Fashion Week')).toBe(2) // card + footer recent post
    expect(count(text, 'About Our Fashion App')).toBe(2)
    expect(count(text, 'Simple Blog Post')).toBe(2)
    expect(count(text, 'Useful Links')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, `© ${new Date().getFullYear()}`)).toBe(1)
    expect(count(text, 'Skip to main content')).toBe(1)
    // Blog card tag row + the three split "20 / Jan" date badges (the
    // footer's "20 January 2019" recent-post dates are the only other
    // "20 Jan" match).
    expect(count(html, 'Fashion, Event, Lifestyle')).toBe(3)
    expect(count(html, '>20</span>')).toBe(3)
    expect(count(html, '>Jan</span>')).toBe(3)
    expect(count(html, '20 January 2019')).toBe(3)

    // Anchor map (measured, 34 anchors): navbar logo + Home + 3 socials,
    // hero/intro CTAs, six portfolio tiles, three post titles, five footer
    // socials + six useful links, the skip link and the credit. Nothing
    // links to `/` or `#` and nothing opens a new tab (the reference's
    // own shape).
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#home"')).toBe(16)
    expect(count(html, 'href="#brand"')).toBe(2)
    expect(count(html, 'href="#portfolio"')).toBe(8)
    expect(count(html, 'href="#shop"')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(4)
    expect(count(html, 'href="#contact"')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/haute/, test files included.)
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN or the marketplace footer.
    const externals = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map(
      (match) => match[1],
    )
    expect([...new Set(externals)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the brand tokens, the fonts and the eleven photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of ['#ff006c', '#d4005c', '#a8004a', '#262626', '#081624', '#e3e3e3']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-primary-500:#ff006c')
    expect(css).toContain('--color-primary-600:#d4005c')
    expect(css).toContain('--font-sans:"Roboto"')
    expect(css).toContain('--font-display:"Poppins"')
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (brand wins)
    // Class-based dark variant compiled in (parity with the reference's
    // dark: variants — the toggle ships in the island, the export stays
    // light).
    expect(count(css, ':where(.dark')).toBe(19)

    // Photography: eleven seeded photos — the hero slide, the intro
    // portrait, six portfolio tiles and three post cards. One Astro image
    // preload ships (the hero's active slide inside the island).
    expect(count(html, '<img')).toBe(11)
    expect(count(html, 'alt=""')).toBe(10)
    expect(count(html, 'alt="Fashion editorial"')).toBe(1)
    expect(count(html, 'rel="preload"')).toBe(1)
    expect(
      count(
        html,
        '<link rel="preload" as="image" href="https://picsum.photos/seed/haute-hero-1/1920/1080"/>',
      ),
    ).toBe(1)
    const imgSeeds = [...html.matchAll(/<img[^>]*seed\/(haute-[^/"]+)/g)].map((match) => match[1])
    expect(imgSeeds).toEqual([
      'haute-hero-1',
      'haute-intro',
      'haute-portfolio-1',
      'haute-portfolio-2',
      'haute-portfolio-3',
      'haute-portfolio-4',
      'haute-portfolio-5',
      'haute-portfolio-6',
      'haute-blog-1',
      'haute-blog-2',
      'haute-blog-3',
    ])

    // Icon geometry in the export: 14 svg roots (2 hero chevrons + 3
    // navbar socials + 5 footer socials + 3 contact marks + the hamburger
    // + the drawer close), 17 paths, 1 circle.
    expect(count(html, '<svg')).toBe(14)
    expect(count(html, '<path')).toBe(17)
    expect(count(html, '<circle')).toBe(1)
  })
})
