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
 * scratch census script (`peony-census.mjs`) before this file was written.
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
  /** tag-stripped, entity-decoded body text — for prose assertions */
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
    // The exported HTML ships no `dark` class: light is the default, and
    // the Navbar toggle persists NOTHING (no localStorage, no head script —
    // measured `localStorage` = 0 below).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Peony — Beauty Salon Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free beauty salon template with a photo hero carousel')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Pacifico')).toBe(1)
    expect(count(html, 'family=Playfair+Display:wght@400;500;600;700')).toBe(1)
    expect(count(html, 'family=Work+Sans:wght@300;400;500;600')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<footer id="contact"')).toBe(1) // the footer owns #contact
    // Three navs in the SSR output: the island's desktop nav plus the two
    // footer columns — the reference's `Mobile` nav is client-only.
    expect(count(html, '<nav')).toBe(3)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0) // client-only

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script: the reference persists nothing.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly three client:load islands in their SSR default states', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // no island takes props
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Hero.')).toBe(1)
    expect(count(html, '/_astro/Booking.')).toBe(1)

    // Navbar SSR: the mobile menu ships closed and dark mode off.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, '>☾<')).toBe(1) // dark not yet toggled
    expect(count(flat, '>☀<')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened

    // Hero SSR: slide one, counter at 1 / 2, no second slide.
    expect(count(text, 'Peony Salon')).toBe(1)
    expect(count(text, 'Get Pretty Look')).toBe(1)
    expect(count(text, 'Natural Beauty')).toBe(0)
    expect(count(text, '1 / 2')).toBe(1)
    expect(count(text, '2 / 2')).toBe(0)
    expect(count(flat, 'aria-live="polite"')).toBe(1)

    // Booking SSR: the form ships (4 options, 5 inputs, 2 required), NOT
    // the confirmation.
    expect(count(flat, '<form')).toBe(1)
    expect(count(flat, '<option')).toBe(4)
    expect(count(flat, '<input')).toBe(5)
    expect(count(flat, 'required')).toBe(2)
    expect(count(flat, 'name="service"')).toBe(1)
    expect(count(flat, 'type="submit"')).toBe(1)
    expect(count(flat, 'role="status"')).toBe(0)
  })

  it('composes eight bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(8)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'booking',
      'team',
      'gallery',
      'pricing',
      'testimony',
    ])
    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/. The navbar's own link
    // labels ("Services", "Gallery", "Pricing") share text with band
    // kickers, so only band-unique markers appear here.
    const markers = [
      'Peony Salon', // hero eyebrow
      'Get Pretty Look',
      'Discover Now',
      'A World Class Beauty Salon Company',
      'The beauty is not luxurious imagination',
      'Manicure & Pedicure', // numbered service card (entity-decoded)
      'Make an Appointment', // booking band
      'Danica Lewis', // stylist team
      'Working on a Salon',
      'Our Prices',
      '$50.00',
      'Happy Customer',
      'Jeff Nucci',
      'Information', // footer
      'Have a Questions?',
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
          .replace(/&apos;/g, "'")
          .replace(/&#39;/g, "'")
          .replace(/&#x27;/g, "'")
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['Get Pretty Look'])

    // Seven bands + three footer headings.
    expect(html.match(/<h2[ >]/g)).toHaveLength(10)
    expect(texts('h2')).toEqual([
      'A World Class Beauty Salon Company',
      'The beauty is not luxurious imagination',
      'Make an Appointment',
      'Stylist',
      'Working on a Salon',
      'Our Prices',
      'Happy Customer',
      'Information',
      'Links',
      'Have a Questions?',
    ])

    // Four about features + four numbered services + five stylists + four
    // pricing plans.
    expect(html.match(/<h3[ >]/g)).toHaveLength(17)
    expect(texts('h3')).toEqual([
      'Makeup',
      'Hair Styling',
      'Nails',
      'Body Treatment',
      'Manicure & Pedicure',
      'Haircut & Coloring',
      'Professional Makeup',
      'Body Spa',
      'Danica Lewis',
      'Nicole Simon',
      'Cloe Meyer',
      'Rachel Clinton',
      'Dave Buff',
      'Hair Style',
      'Manicure Pedicure',
      'Makeup',
      'Body Treatment',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(text, 'Peony')).toBe(4) // navbar + footer wordmarks, hero eyebrow, © bar
    expect(count(text, 'Make an Appointment')).toBe(2) // h2 + submit button
    expect(count(text, 'Explore')).toBe(4) // one per service card
    expect(count(text, 'Get Offer')).toBe(4) // one per pricing card
    expect(count(text, 'Book Now')).toBe(1) // navbar pill (client-only drawer adds none)
    expect(count(text, 'Discover Now')).toBe(1)
    expect(count(text, '/session')).toBe(4)
    expect(count(text, '$50.00')).toBe(1)
    expect(count(text, '$34.50')).toBe(1)
    expect(count(text, '$54.50')).toBe(1)
    expect(count(text, '$89.50')).toBe(1)
    expect(count(text, `© ${new Date().getFullYear()}`)).toBe(1) // year resolved at build time
    expect(count(text, 'Free Astro Template')).toBe(1)
    expect(count(text, 'Jeff Nucci')).toBe(1)
    expect(count(text, '203 Fake St. Mountain View')).toBe(1)
    expect(count(text, '+2 392 3929 210')).toBe(1)
    expect(count(text, 'info@yourdomain.com')).toBe(1)
    // Five stylist names once each in the body text.
    for (const name of [
      'Danica Lewis',
      'Nicole Simon',
      'Cloe Meyer',
      'Rachel Clinton',
      'Dave Buff',
    ]) {
      expect(count(text, name)).toBe(1)
    }
    // Booking select options ship in the SSR form.
    for (const service of [
      'Professional Makeup',
      'Manicure Pedicure',
      'Body Treatment',
      'Haircut Coloring',
    ]) {
      expect(count(flat, `<option value="${service}"`)).toBe(1)
    }
    // Anchor map (measured): navbar wordmark + navbar Home + footer
    // wordmark + 3 Information + 6 Links → #home (11); navbar About + hero
    // Discover Now → #about (2); navbar Services / Gallery / Pricing → 1
    // each; navbar Contact → #contact (1); navbar Book Now + 4 Explore +
    // 4 Get Offer → #booking (9).
    expect(count(html, 'href="#home"')).toBe(11)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#services"')).toBe(1)
    expect(count(html, 'href="#gallery"')).toBe(1)
    expect(count(html, 'href="#pricing"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(1)
    expect(count(html, 'href="#booking"')).toBe(9)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/peony/, test files included.)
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

  it('ships the brand tokens, the fonts and the nine photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of ['#f18c8e', '#d96a6c', '#563b4c', '#f7b9bb', '#f7f5f6', '#6c757d']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-mist:#6c757d')
    expect(css).toContain('--color-primary-400:#f18c8e')
    expect(css).toMatch(/--font-script:"Pacifico"/)
    expect(css).toMatch(/--font-sans:"Work Sans"/)
    expect(css).toMatch(/--font-display:"Playfair Display"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (rose wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(32)

    // Photography: nine seeded photos — the hero slide (img + Astro's one
    // image preload link) and the eight gallery tiles; the second slide
    // ships only inside the island bundle. Local assets: none.
    expect(count(html, '<img')).toBe(9)
    expect(count(html, 'rel="preload"')).toBe(1)
    expect(count(html, 'picsum.photos/seed/peony-')).toBe(10) // 9 imgs + the preload
    expect([...html.matchAll(/seed\/(peony-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'peony-hero-1',
      'peony-hero-1',
      'peony-gallery-1',
      'peony-gallery-2',
      'peony-gallery-3',
      'peony-gallery-4',
      'peony-gallery-5',
      'peony-gallery-6',
      'peony-gallery-7',
      'peony-gallery-8',
    ])
    expect(count(html, 'loading="lazy"')).toBe(8) // the gallery tiles (the reference's)
    expect(count(html, 'alt=""')).toBe(1) // the hero photo is decorative
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: eight inline SVGs (the island Menu glyph, the two island
    // chevrons, four about features and the testimony Quote); the circle
    // bodies (two Scissors rings, the Flower2 center); no rects, no
    // filled roots (every icon is stroke-only `fill="none"`).
    expect(count(html, '<svg')).toBe(8)
    expect(count(html, '<path')).toBe(21)
    expect(count(html, '<circle')).toBe(3)
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, 'fill="currentColor"')).toBe(0)

    // Entity profile: two raw `&amp;` (the two numbered-service h3s), the
    // island opts JSON's `&quot;` (6 per island × 3), zero `&#39;` /
    // `&apos;` / `&#x27;` (the apostrophes ship raw), one raw
    // `&display=swap` on the fonts URL.
    expect(count(html, '&amp;')).toBe(2)
    expect(count(html, '&quot;')).toBe(18)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
