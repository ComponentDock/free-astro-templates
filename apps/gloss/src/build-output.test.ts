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
 * scratch census scripts (`gloss-census.mjs`, `gloss-census2.mjs`,
 * `gloss-census3.mjs`) before this file was written.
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
    expect(count(html, '<title>Gloss — Makeup Artist Portfolio Template</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(html, 'Professional makeup, wedding looks and beauty tips from a working artist.'),
    ).toBe(1)
    expect(
      count(html, 'Spartan:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600'),
    ).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the navbar island's Primary nav
    expect(count(html, 'aria-label="Primary"')).toBe(1)

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script; the island reads no storage on the server.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    // Body ships the reference's default light classes.
    expect(
      count(html, '<body class="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950">'),
    ).toBe(1)
  })

  it('ships exactly two client:load islands in their SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, '</astro-island>')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // neither island takes props
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;BookingForm&quot;')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/BookingForm.')).toBe(1)

    // Navbar SSR default: drawer closed, light mode. The form card ships
    // untouched (no status yet).
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(text, 'Dark mode')).toBe(1)
    expect(count(text, 'Light mode')).toBe(0)

    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<textarea')).toBe(1)
    expect(count(html, '<option')).toBe(5)
    expect(count(html, '<label')).toBe(5)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(text, 'Book services')).toBe(1)
    expect(count(text, 'Get a quote')).toBe(1)
    expect(count(html, 'aria-live="polite"')).toBe(0)

    // Every aria-label in the export, in document order (measured):
    // navbar (Primary + 3 socials + hamburger), the four shop cards' three
    // hover actions each, the booking form and the footer socials.
    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'Primary',
      'Twitter',
      'Facebook',
      'Instagram',
      'Open menu',
      'Add Leather shopper bag to cart',
      'Keep an eye on Leather shopper bag',
      'Love Leather shopper bag',
      'Add Leather shopper bag to cart',
      'Keep an eye on Leather shopper bag',
      'Love Leather shopper bag',
      'Add Leather shopper bag to cart',
      'Keep an eye on Leather shopper bag',
      'Love Leather shopper bag',
      'Add Leather shopper bag to cart',
      'Keep an eye on Leather shopper bag',
      'Love Leather shopper bag',
      'Booking form',
      'Twitter',
      'Facebook',
      'Instagram',
    ])
    // Every icon SVG root + the four service-card first-letter roundels.
    expect(count(flat, 'aria-hidden="true"')).toBe(35)
  })

  it('composes the bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(7)
    // Six sections carry ids; the projects gallery has none (the
    // reference's own shape — it is reachable only by scrolling).
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'blog',
      'shop',
      'contact',
    ])
    expect(
      [...html.matchAll(/<section[^>]*aria-label="([^"]+)"/g)].map((match) => match[1]),
    ).toEqual([])

    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/. The island's own h3
    // ("Get a quote") and the footer columns follow the bands.
    const markers = [
      'Makeup Artist', // hero eyebrow
      'Make your face', // h1
      'Best makeup services', // about eyebrow
      'Professional makeup', // about h2
      'Client love', // services eyebrow
      'What clients say about my work', // services h2
      'Portfolio', // projects eyebrow
      'Latest projects', // projects h2
      'From the blog', // blog eyebrow
      'Makeup artist tips', // blog h2
      'Shop the collection', // shop eyebrow
      'Beauty products', // shop h2
      'Limited time offer', // cta eyebrow
      'Book online for', // cta h2
      'Get a quote', // island form heading
      'Follow us on', // footer column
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
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['Make your face the center of attention.'])

    // Six band headings + the two footer column headings.
    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    expect(texts('h2')).toEqual([
      'Professional makeup',
      'What clients say about my work',
      'Latest projects',
      'Makeup artist tips',
      'Beauty products',
      'Book online for 20% discount',
      'Contact',
      'Follow us on',
    ])

    // 4 services + 2 clients + 3 posts + 4 products + the island's form heading.
    expect(html.match(/<h3[ >]/g)).toHaveLength(14)
    expect(texts('h3')).toEqual([
      'Daily makeup',
      'Wedding makeup',
      'Event makeup',
      'Creative Makeup',
      'Danielle Benton',
      'Dani Alves',
      "Tips From Makeup Artists You've Never Heard",
      'Everything I Learned From A Professional Makeup Artist',
      '10 Makeup-Artist Tips That Surprised (and Delighted) Us',
      'Leather shopper bag',
      'Leather shopper bag',
      'Leather shopper bag',
      'Leather shopper bag',
      'Get a quote',
    ])
  })

  it('carries the full content census measured against the real dist/', () => {
    // Service cards + prices.
    expect(count(text, 'Daily makeup')).toBe(1)
    expect(count(text, 'From $20.0')).toBe(1)
    expect(count(text, 'From $50.0')).toBe(1)
    expect(count(text, 'From $30.0')).toBe(1)
    expect(count(text, 'From $70.0')).toBe(1)

    // Testimonials (names ship as h3 prose; avatars are alt attributes).
    expect(count(text, 'Danielle Benton')).toBe(1)
    expect(count(text, 'Dani Alves')).toBe(1)
    expect(count(text, 'Blogger/Client')).toBe(2)

    // Projects: 7 h3-free tiles — 7 figcaptions + 7 alts.
    expect(count(html, 'Brown hair wave')).toBe(14)

    // Blog meta: 3 authors + 3 dates.
    expect(count(text, 'Rosie Chapman')).toBe(3)
    expect(count(text, 'Jun 15, 2020')).toBe(3)

    // Shop: 4 h3 + 4 alts + 12 hover-action aria-labels.
    expect(count(html, 'Leather shopper bag')).toBe(20)
    expect(count(text, 'Palettes')).toBe(4)
    expect(count(text, '$49.00')).toBe(4)
    expect(count(text, 'View all products')).toBe(1)

    // CTA: h2 + blurb both name the discount.
    expect(count(text, '20% discount')).toBe(2)

    // Footer contact rows, handle, © bar and credit.
    expect(count(text, '509 Myrtle Ave, Brooklyn, NY 11205, USA')).toBe(1)
    expect(count(text, '+1 718-783-1936')).toBe(1)
    expect(count(text, '+1 718-783-1966')).toBe(1)
    expect(count(text, 'Makeup.artist@gmail.com')).toBe(1)
    expect(count(text, '@gloss')).toBe(1)
    expect(count(text, `© ${new Date().getFullYear()}`)).toBe(1)
    expect(count(text, 'Free Astro Template')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)

    // Anchor map (measured): navbar logo + Home + 3 socials, the six nav
    // links, the hero CTA, the "View all products" pill, the footer wordmark
    // + 3 socials and the credit. Nothing links to `/` or `#` and nothing
    // opens a new tab (the reference's own shape).
    expect(count(html, 'href="#home"')).toBe(9)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(1)
    expect(count(html, 'href="#shop"')).toBe(2)
    expect(count(html, 'href="#blog"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(2)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (README rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0) // the space between "at" and the link ships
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
    // No provenance of the source design anywhere in the export. The
    // needles are assembled at runtime so no file under apps/ literally
    // carries the source site's name or domain (the provenance sweep
    // covers every file; the strings live only in the spec, TEMPLATES.md
    // and the commit text).
    const sourceDomain = ['color', 'lib'].join('')
    const sourceSlug = ['makeup', 'artist'].join('')
    expect(count(html.toLowerCase(), sourceDomain)).toBe(0)
    expect(count(html.toLowerCase(), sourceSlug)).toBe(0)
  })

  it('ships the brand tokens, the fonts and the seventeen photos', () => {
    // Tokens from the spec, present in the built stylesheet. #111111 and
    // #888888 minify to their 3-digit forms — assert the token declarations
    // so the check reads on identity, not on serializer quirks.
    for (const token of [
      '#e65783',
      '#cf3f6d',
      '#fceef3',
      '#200204',
      '#f8f2f2',
      '#fdf0f4',
      '#b32657',
    ]) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-ink:#111')
    expect(css).toContain('--color-muted:#888')
    expect(css).toContain('--color-primary-500:#e65783')
    expect(css).toContain('--color-primary-600:#d2386a')
    expect(css).toContain('--font-sans:"Spartan"')
    expect(css).toContain('--font-display:"Playfair Display"')
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (brand wins)
    // Class-based dark variant compiled in (parity with the reference's
    // dark: variants — the toggle ships in the island, the export stays
    // light).
    expect(count(css, ':where(.dark')).toBe(18)

    // Photography: seventeen seeded photos — the hero, two client avatars,
    // seven project tiles, three post cards and four product tiles. No
    // preload ships (the reference's hero is a static img, not an island
    // slide); only the hero is eager, the two avatars carry no loading
    // attribute (the reference's own shape).
    expect(count(html, '<img')).toBe(17)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'loading="eager"')).toBe(1) // the hero photo
    expect(count(html, 'loading="lazy"')).toBe(14)
    expect(count(html, 'background-image')).toBe(0)
    expect(count(html, 'src="/')).toBe(0)
    expect([...html.matchAll(/<img[^>]*seed\/(gloss-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'gloss-hero',
      'gloss-client-1',
      'gloss-client-2',
      'gloss-project-1',
      'gloss-project-2',
      'gloss-project-3',
      'gloss-project-4',
      'gloss-project-5',
      'gloss-project-6',
      'gloss-project-7',
      'gloss-blog-1',
      'gloss-blog-2',
      'gloss-blog-3',
      'gloss-shop-1',
      'gloss-shop-2',
      'gloss-shop-3',
      'gloss-shop-4',
    ])
    expect([...html.matchAll(/<img[^>]*alt="([^"]*)"/g)].map((match) => match[1])).toEqual([
      'Gloss featured makeup look',
      'Danielle Benton avatar',
      'Dani Alves avatar',
      'Brown hair wave',
      'Brown hair wave',
      'Brown hair wave',
      'Brown hair wave',
      'Brown hair wave',
      'Brown hair wave',
      'Brown hair wave',
      "Tips From Makeup Artists You've Never Heard",
      'Everything I Learned From A Professional Makeup Artist',
      '10 Makeup-Artist Tips That Surprised (and Delighted) Us',
      'Leather shopper bag',
      'Leather shopper bag',
      'Leather shopper bag',
      'Leather shopper bag',
    ])

    // Icon geometry in the export: 31 svg roots (hero arrow + 2 quote marks
    // + 6 blog meta + 12 shop actions + 3 footer socials + 3 footer contact
    // marks + the navbar island's 3 socials and hamburger), 68 paths, 8
    // circles (3 User heads + 4 Eye pupils + 1 MapPin dot), 4 rects (3
    // CalendarDays frames + 1 Mail envelope) and 6 fill="currentColor"
    // brand marks (navbar + footer socials).
    expect(count(html, '<svg')).toBe(31)
    expect(count(html, '<path')).toBe(68)
    expect(count(html, '<circle')).toBe(8)
    expect(count(html, '<rect')).toBe(4)
    expect(count(html, 'fill="currentColor"')).toBe(6)

    // Entity profile: no &amp; (the fonts URL ships its raw &), 12 &quot;
    // (the two islands' opts JSON, 6 each), one encoded apostrophe (the
    // first blog title's You've), no encoded double-quoted entities and one
    // raw &display=swap in the fonts URL.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&quot;')).toBe(12)
    expect(count(html, '&#39;')).toBe(1)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
