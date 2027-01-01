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
 * Every assertion below was measured against the real `dist/` output with a
 * scratch census script (`pulp-census.mjs`) before this file was written.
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
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The overlay ships CLOSED in the export — the Menu island owns the
    // open state on the client; there is no head script (the reference
    // wires no theme behaviour either).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Pulp — Magazine</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(flat, 'a free magazine &amp; fashion editorial template with a fullscreen nav overlay'),
    ).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(html, 'family=Abril+Fatface&family=Poppins:wght@100;200;300;400;500;600;700'),
    ).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer id="contact"')).toBe(1) // the footer owns #contact
    // Two navs in the SSR output: the island's Overlay nav plus the
    // footer's Site links column.
    expect(count(html, '<nav')).toBe(2)
    expect(count(flat, 'aria-label="Overlay"')).toBe(1)
    expect(count(flat, 'aria-label="Site links"')).toBe(1)
    expect(count(flat, 'Skip to main content')).toBe(1)

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script; the island reads no storage on the server.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly one client:load island in its SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1) // the island takes no props
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(count(html, '/_astro/Menu.')).toBe(1)

    // Menu SSR: overlay closed and inert, header hamburger present.
    expect(count(flat, 'data-state="closed"')).toBe(1)
    expect(count(flat, 'data-state="open"')).toBe(0)
    expect(count(flat, 'data-state="closed" aria-hidden="true"')).toBe(1)
    expect(count(flat, 'aria-label="Open menu"')).toBe(1)
    expect(count(flat, 'aria-label="Close menu"')).toBe(1)
    // Every icon SVG + the closed overlay carry aria-hidden="true":
    // 23 icons (11 arrows + 3 socials + 6 meta + 3 contact) + the overlay.
    expect(count(flat, 'aria-hidden="true"')).toBe(24)
  })

  it('composes the two static bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(2)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'editorial',
    ])
    expect(count(html, '<article')).toBe(11)

    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/. The island's own link
    // labels share no text with band content, so only band-unique markers
    // appear here.
    const markers = [
      'Magazine', // header tagline (island) — first band-unique prose
      'UK Edition', // hero label
      'Jamie Jonson', // first author chip (chips precede headlines)
      'fashion.com',
      'Make Peace With Your Broken Pieces', // first article headline
      'Read more', // first pill
      'Why Print Is Making a Bold Comeback', // dark row 3
      'How to Build a Capsule Wardrobe', // dark row 10
      'The Last Great Print Magazine', // last article
      'Recent Blog', // footer column
      'July 12, 2018', // recent-post meta
      'Site Links',
      'Have a Questions?',
      '203 Fake St. Mountain View, San Francisco, California, USA',
      '+2 392 3929 210',
      'info@yourdomain.com',
      `© ${new Date().getFullYear()}`, // year resolved at build time
      'Component Dock',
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
          .replace(/&#x27;/g, "'")
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['Pulp'])

    // The overlay logo h2 + eleven article headlines + three footer
    // column headings.
    expect(html.match(/<h2[ >]/g)).toHaveLength(15)
    expect(texts('h2')).toEqual([
      'Pulp',
      'Make Peace With Your Broken Pieces',
      'The Quiet Power of a Well-Dressed Man',
      'Why Print Is Making a Bold Comeback',
      'Inside the Ateliers of Milan’s New Wave',
      'A Field Guide to Modern Monochrome',
      'The Photographers Behind the Front Row',
      'Eight Looks That Define This Autumn',
      'The Slow Fashion Manifesto',
      'Portraits of the City After Dark',
      'How to Build a Capsule Wardrobe',
      'The Last Great Print Magazine',
      'Recent Blog',
      'Site Links',
      'Have a Questions?',
    ])

    // Two Recent Blog entry titles.
    expect(html.match(/<h3[ >]/g)).toHaveLength(2)
    expect(texts('h3')).toEqual([
      'The Quiet Power of a Well-Dressed Man',
      'Why Print Is Making a Bold Comeback',
    ])
  })

  it('carries the full content census measured against the real dist/', () => {
    // Wordmark/header/overlay/footer/©-bar occurrences of the site name;
    // the tagline ships in the header, the overlay and the hero eyebrow,
    // plus one article headline that contains the word.
    expect(count(text, 'Pulp')).toBe(5)
    expect(count(text, 'Magazine')).toBe(4)
    expect(count(text, 'UK Edition')).toBe(1)
    expect(count(text, 'Read more')).toBe(11)
    expect(count(text, 'Jamie Jonson')).toBe(11)
    expect(count(text, 'fashion.com')).toBe(11)
    expect(count(text, 'July 12, 2018')).toBe(2)
    expect(count(text, 'Admin')).toBe(2)
    expect(count(text, '19')).toBe(2)
    expect(count(text, `© ${new Date().getFullYear()}`)).toBe(1) // year resolved at build time
    expect(count(text, 'Free Astro Template')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    // Anchor map (measured): header logo + overlay Home + five footer site
    // links → #home; eleven headline links + eleven read-more pills +
    // overlay About/Blog + two recent-post titles → #editorial; overlay
    // Contact + three socials → #contact; the skip link → #main.
    // Nothing links to `/`, `#` or a new tab (the reference's own shape).
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#home"')).toBe(7)
    expect(count(html, 'href="#editorial"')).toBe(26)
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    // Inverted rows: the two dark articles + the footer band.
    expect(count(html, 'grid md:grid-cols-2 bg-night')).toBe(2)
    expect(count(html, 'grid md:grid-cols-2 bg-white')).toBe(9)
    expect(count(html, 'md:order-last')).toBe(2)
    expect(count(html, 'bg-night')).toBe(3)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/pulp/, test files included.)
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

  it('ships the brand tokens, the fonts and the twenty-six photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of ['#69779b', '#f8b500', '#212121', '#064acb']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-primary-500:#69779b')
    expect(css).toContain('--color-primary-600:#5a6788')
    expect(css).toContain('--font-display:"Abril Fatface"')
    expect(css).toContain('--font-sans:"Poppins"')
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (brand wins)
    // The reference's hero background-color cycle ships as a keyframe.
    expect(css).toContain('hero-cycle')
    // Class-based dark variant compiled in (parity with the reference's
    // dark: variants — no toggle ships, the export stays light).
    expect(count(css, ':where(.dark')).toBe(20)

    // Photography: twenty-six seeded photos — the hero background, the
    // overlay backdrop, eleven article images, eleven avatars and the two
    // recent-post thumbs. One Astro image preload ships (the overlay
    // backdrop inside the island); the wordmark texture is a CSS
    // background-image, not an <img>.
    expect(count(html, '<img')).toBe(26)
    expect(count(html, 'rel="preload"')).toBe(1)
    expect(
      count(
        html,
        '<link rel="preload" as="image" href="https://picsum.photos/seed/pulp-menu/1600/1000"/>',
      ),
    ).toBe(1)
    expect(count(html, 'seed/pulp-wordmark/1600/900')).toBe(1)
    const imgSeeds = [...html.matchAll(/<img[^>]*seed\/(pulp-[^/"]+)/g)].map((match) => match[1])
    expect(imgSeeds).toEqual([
      'pulp-menu',
      'pulp-hero-bg',
      ...Array.from({ length: 11 }, (_, index) => [
        `pulp-article-${index + 1}`,
        `pulp-avatar-${index + 1}`,
      ]).flat(),
      'pulp-recent-1',
      'pulp-recent-2',
    ])
    // Every photo is a decorative placeholder (empty alt), like the
    // reference.
    expect(count(html, 'alt=""')).toBe(26)
  })
})
