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
 * scratch census script (`drively-census.mjs`) before this file was written.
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
  /** whitespace-normalised copy — for prose assertions */
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a light-first document with the template title, description and landmarks', () => {
    // Light is the DEFAULT: the exported HTML ships no `dark` class, and the
    // reference persists nothing — so NO inline theme script and no
    // localStorage reference ship at all.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Drively — Car Rental Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free car rental template')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the drawer (aria-label "Mobile") is client-only.
    expect(count(html, '<nav')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
  })

  it('ships exactly three client:load islands — Navbar, TripForm and Offer', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Navbar&quot;,&quot;value&quot;:true}"')).toBe(
      1,
    )
    expect(
      count(html, 'opts="{&quot;name&quot;:&quot;TripForm&quot;,&quot;value&quot;:true}"'),
    ).toBe(1)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Offer&quot;,&quot;value&quot;:true}"')).toBe(
      1,
    )
    expect(count(html, 'component-url="/_astro/Navbar.')).toBe(1)
    expect(count(html, 'component-url="/_astro/TripForm.')).toBe(1)
    expect(count(html, 'component-url="/_astro/Offer.')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(3)
    // Two inline scripts: the island loader + the island runtime polyfill.
    // No head theme script (the reference persists nothing).
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('composes seven sections with the reference ids in document order', () => {
    expect(count(html, '<section')).toBe(7)
    const ids = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    // The trip-form and testimonial bands carry NO id in the reference.
    expect(ids).toEqual(['home', 'cars', 'services', 'about', 'blog'])
    // The footer carries #contact.
    expect(count(html, '<footer id="contact"')).toBe(1)
  })

  it('ships the reference heading structure (the reference has no level-1 heading)', () => {
    // The reference ships NO h1 anywhere — the hero card heading is a
    // level-2 heading. Reproduced as-is.
    expect(count(html, '<h1')).toBe(0)
    expect(count(html, '<h2')).toBe(8)
    expect(count(html, '<h3')).toBe(15)
    const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h2s).toEqual([
      'Range Rover S7',
      'Our Offer',
      'Our services',
      'How it works',
      'Customer Testimony',
      'Our Blog',
      'Quick Links',
      'Quick Links',
    ])
    const h3s = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h3s).toEqual([
      'Begin your trip here',
      'Range Rover S64 Coupe',
      'Mercedes-Benz C-Class',
      'BMW 3 Series',
      'Repair',
      'Car Accessories',
      'Own a Car',
      'Time &amp; Place',
      'Car',
      'Details',
      'Checkout',
      'Done',
      'The best car rent in the entire planet',
      '5 tips for a smooth road trip',
      'How to choose the right rental car',
    ])
  })

  it('ships the hero card, the trip form SSR state and the offer cards', () => {
    // Hero (static): the featured-car card
    expect(flat).toContain('Range Rover S7')
    expect(flat).toContain('2 Suitcase/2 Bags')
    expect(count(html, '$150')).toBe(1)
    // Trip form (island SSR): four empty labeled inputs, no errors, no
    // confirmation — validation is client-only state.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, '<input')).toBe(4)
    expect(count(html, '<select')).toBe(0)
    expect(count(html, '<textarea')).toBe(0)
    const labels = [...html.matchAll(/<label[^>]*>([^<]*)<\/label>/g)].map((m) => m[1])
    expect(labels).toEqual(['Pickup address', 'Drop-off address', 'Journey date', 'Return date'])
    expect(count(html, 'aria-invalid="false"')).toBe(4)
    expect(count(html, 'aria-invalid="true"')).toBe(0)
    expect(count(html, '>Submit<')).toBe(1)
    expect(count(html, 'Thanks! Your trip from')).toBe(0)
    // Offer (island SSR): three cards lead with the Range Rover, React SSR
    // separates the `$` text node from the price expression.
    expect(count(html, 'Range Rover S64 Coupe')).toBe(2) // h3 + img alt
    expect(count(html, 'Mercedes-Benz C-Class')).toBe(2)
    expect(count(html, 'BMW 3 Series')).toBe(2)
    expect(count(html, '$<!-- -->250')).toBe(1)
    expect(count(html, '$<!-- -->190')).toBe(1)
    expect(count(html, '$<!-- -->210')).toBe(1)
    expect(count(html, '>5.0<')).toBe(3)
    expect(count(html, 'Previous cars')).toBe(1)
    expect(count(html, 'Next cars')).toBe(1)
    expect(count(html, '<article')).toBe(6) // 3 offer + 3 blog
  })

  it('ships the services, steps, testimonials and blog copy', () => {
    expect(flat).toContain('Our services')
    expect(count(html, '>Repair<')).toBe(1)
    expect(count(html, '>Car Accessories<')).toBe(1)
    expect(count(html, '>Own a Car<')).toBe(1)
    expect(flat).toContain('Renting a car with Drively takes just five easy steps.')
    for (const step of ['01', '02', '03', '04', '05']) {
      expect(count(html, `>${step}<`)).toBe(1)
    }
    expect(flat).toContain('Choose where and when to pick up your car.')
    expect(flat).toContain('Grab the keys and enjoy the ride.')
    expect(flat).toContain('Customer Testimony')
    expect(count(html, '<figure')).toBe(3)
    expect(count(html, '<blockquote')).toBe(3)
    expect(count(html, '“')).toBe(3)
    expect(count(html, '”')).toBe(3)
    expect(flat).toContain('blind texts.”')
    expect(count(html, '>MF<')).toBe(1)
    expect(count(html, '>JS<')).toBe(1)
    expect(count(html, '>KR<')).toBe(1)
    expect(flat).toContain('Our Blog')
    expect(count(html, 'July 17, 2019 by Admin')).toBe(1)
    expect(count(html, 'July 12, 2019 by Admin')).toBe(1)
    expect(count(html, 'July 5, 2019 by Admin')).toBe(1)
  })

  it('ships the footer columns, socials, copyright and the Component Dock credit', () => {
    expect(count(html, 'Quick Links')).toBe(2)
    expect(count(html, 'aria-label="GitHub"')).toBe(1)
    expect(count(html, 'aria-label="X"')).toBe(1)
    expect(count(html, 'aria-label="LinkedIn"')).toBe(1)
    expect(flat).toContain(`Copyright © ${new Date().getFullYear()} All rights reserved | Drively`)
    // The credit keeps the reference's single space before the anchor.
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'Component Dock')).toBe(1)
  })

  it('ships the reference anchor map and no dead-end links', () => {
    const anchors: Record<string, number> = {}
    for (const m of html.matchAll(/href="(#[^"]+)"/g)) {
      const href = m[1]!
      anchors[href] = (anchors[href] ?? 0) + 1
    }
    expect(anchors).toEqual({
      '#services': 1,
      '#cars': 2,
      '#about': 11,
      '#blog': 1,
      '#contact': 7,
    })
    expect(count(html, 'href="/"')).toBe(2) // navbar brand + Home
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('ships the reference photography (6 imgs + 2 CSS backgrounds + 3 island preloads)', () => {
    expect(count(html, '<img')).toBe(6)
    expect(count(html, 'picsum.photos')).toBe(11) // 6 imgs + 2 CSS bands + 3 preloads
    expect(count(html, 'rel="preload"')).toBe(3) // Astro preloads the island's card photos
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference authors none
    expect(count(html, "url('")).toBe(2) // hero + services bands, raw single quotes
    const srcs = [...html.matchAll(/<img[^>]*src="([^"]+)"/g)].map((m) => m[1])
    expect(srcs).toEqual([
      'https://picsum.photos/seed/drively-range-rover-s64-coupe/600/400',
      'https://picsum.photos/seed/drively-mercedes-benz-c-class/600/400',
      'https://picsum.photos/seed/drively-bmw-3-series/600/400',
      'https://picsum.photos/seed/drively-blog-1/600/360',
      'https://picsum.photos/seed/drively-blog-2/600/360',
      'https://picsum.photos/seed/drively-blog-3/600/360',
    ])
  })

  it('ships the reference SVG geometry and entity profile', () => {
    expect(count(html, '<svg')).toBe(42)
    expect(count(html, '<path')).toBe(85)
    expect(count(html, '<circle')).toBe(8)
    expect(count(html, '<rect')).toBe(0) // no glyph in this design carries a rect
    expect(count(html, 'fill="none"')).toBe(46) // 39 glyph roots + 7 unfilled circles
    expect(count(html, 'fill="currentColor"')).toBe(4) // 3 social marks + KeyRound's dot
    expect(count(html, 'fill-current')).toBe(15) // 3 cards × 5 stars
    // Entities: one authored ampersand (Time & Place), React SSR's price
    // separators, the raw Google Fonts query.
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })

  it('ships the built stylesheet with this template’s tokens and no shared defaults', () => {
    expect(css.length).toBeGreaterThan(1000)
    // Bootstrap blue brand + its hover shade
    expect(count(css, '#007bff')).toBe(5)
    expect(count(css, '#0062cc')).toBe(2)
    expect(count(css, '#1b1b1b')).toBe(1) // coal navbar/footer
    expect(count(css, '#212529')).toBe(1) // ink
    expect(count(css, '#f8f9fa')).toBe(1) // paper
    expect(count(css, '#6c757d')).toBe(1) // mist
    // DM Sans fills both font slots; the shared Inter default is gone
    expect(count(css, 'DM Sans')).toBe(2)
    expect(count(css, 'Inter')).toBe(0)
    // The shared indigo primary scale must not leak into this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // Class-based dark variant compiled (the navbar toggle needs it)
    expect(count(css, ':where(.dark')).toBe(18)
  })
})
