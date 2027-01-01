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
 * scratch census script (`slick-census.mjs`) before this file was written.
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

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The exported HTML ships no `dark` class: light is the default, and
    // the reference's Navbar toggle persists NOTHING (no localStorage, no
    // head script — measured `localStorage` = 0 below).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Slick — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a photo hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(html, 'family=Chivo:wght@400;700;900&family=Open+Sans:wght@300;400;500;600;700'),
    ).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the reference conditionally renders the mobile nav (client-only).
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0) // client-only

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script: the reference persists nothing.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly one client:load island — Navbar', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1) // the island takes no props
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1) // one named chunk for the island
    // SSR states: the mobile menu ships closed — no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, '>☾<')).toBe(1) // dark not yet toggled
    expect(count(flat, '>☀<')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened
  })

  it('composes seven sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(7)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'prices',
      'services',
    ])
    // Categories, Instagram and Testimonials carry NO id in the reference;
    // `#contact` lives on the <footer> element, as in the reference.
    expect(count(html, '<footer id="contact"')).toBe(1)
    // Section markers in document order (first occurrence of each).
    const markers = [
      'Welcome to Slick',
      'ABOUT Our STORY',
      'OUR TOP PRICES',
      'All We Do for You',
      'What We Do Best',
      'Follow the Craft',
      'Word of Mouth',
      'All rights reserved | Slick',
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure and content', () => {
    const texts = (tag: string) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) =>
        (match[1] ?? '')
          .replace(/<[^>]+>/g, '')
          .replace(/&#x27;/g, "'")
          .replace(/&#39;/g, "'")
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(["WE'RE THE LAST OF BREED."])

    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    expect(texts('h2')).toEqual([
      'ABOUT Our STORY',
      'OUR TOP PRICES',
      'All We Do for You',
      'Our Services',
      'Instagram',
      'Customers Say About Us',
    ])

    // Two category panels + three service cards + two footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(7)
    expect(texts('h3')).toEqual([
      'For Hair',
      'For Beard',
      'Stylish hair cut',
      'Cut & hair style',
      'Color & hair wash',
      'Contact Info',
      'Opening Hours',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Welcome to Slick')).toBe(1)
    expect(count(flat, 'Classic cuts, hot-towel shaves, and beard sculpting from barbers')).toBe(1)
    expect(count(flat, 'Book Now')).toBe(1) // the hero pill
    expect(count(flat, 'Free Quote')).toBe(2) // the navbar pill + the hero pill
    expect(count(flat, 'View Prices')).toBe(1)
    expect(count(flat, 'Slick started with a single chair')).toBe(1)
    expect(count(flat, 'Honest pricing, no surprises')).toBe(1)
    for (const row of ['$15.00', '$18.00', '$12.00']) {
      expect(count(flat, row)).toBe(1)
    }
    expect(count(flat, 'Special Beard Treatment')).toBe(2) // price row + beard panel row
    expect(count(flat, 'From $10.00')).toBe(8) // four rows per category panel
    expect(count(flat, 'Our Services')).toBe(1)
    expect(count(flat, 'Stylish hair cut')).toBe(1)
    expect(count(flat, 'Follow the Craft')).toBe(1)
    expect(count(flat, 'Customers Say About Us')).toBe(1)
    expect(count(flat, '<blockquote')).toBe(2)
    expect(count(flat, 'Wilma Mumduya')).toBe(1)
    expect(count(flat, 'Jimmy Changa')).toBe(1)
    expect(count(flat, '>WM<')).toBe(1) // the initials roundel
    expect(count(flat, '>JC<')).toBe(1)
    expect(count(flat, 'Contact Info')).toBe(1)
    expect(count(flat, '659, Rocky beach bullevard, santa monica, USA')).toBe(1)
    expect(count(flat, '913-473-7000')).toBe(1)
    expect(count(flat, 'contact@slickbarber.com')).toBe(1)
    expect(count(flat, 'Monday — Friday')).toBe(1)
    expect(count(flat, '9am — 6pm')).toBe(1)
    expect(count(flat, `Copyright © ${new Date().getFullYear()} All rights reserved | Slick`)).toBe(
      1,
    )
    expect(count(flat, '© ')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled) → #contact.
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map (measured): navbar wordmark + navbar Home + footer wordmark
    // → #home (3); navbar About + hero Free Quote pill → #about (2);
    // navbar Services → #services (1); navbar Prices + hero Book Now +
    // About View Prices → #prices (3); navbar Free Quote pill + footer
    // socials ×3 → #contact (5). No root links, no dead `#`.
    expect(count(html, 'href="#home"')).toBe(3)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#services"')).toBe(1)
    expect(count(html, 'href="#prices"')).toBe(3)
    expect(count(html, 'href="#contact"')).toBe(5)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0) // the reference's socials are in-page
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/slick/, test files included.)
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

  it('ships the brand tokens, the fonts and the ten photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of [
      '#fb0000',
      '#d40000',
      '#2845ba',
      '#1f3694',
      '#150303',
      '#0c0202',
      '#f9f9ff',
      '#f0e9ff',
    ]) {
      expect(css).toContain(token)
    }
    // The mist token ships minified (`#999999` → `#999` by lightningcss).
    expect(css).toContain('--color-mist:#999')
    expect(css).toMatch(/--font-sans:"Open Sans"/)
    expect(css).toMatch(/--font-display:"Chivo"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (red wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(25)

    // Photography: ten seeded photos — the hero, the about photo, the two
    // lazy category photos and the six lazy Instagram tiles; no local
    // assets and no CSS background-image bands.
    expect(count(html, '<img')).toBe(10)
    expect(count(html, 'picsum.photos/seed/slick-')).toBe(10)
    expect([...html.matchAll(/seed\/(slick-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'slick-hero',
      'slick-about',
      'slick-cat-hair',
      'slick-cat-beard',
      'slick-insta-1',
      'slick-insta-2',
      'slick-insta-3',
      'slick-insta-4',
      'slick-insta-5',
      'slick-insta-6',
    ])
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(8) // two category photos + six tiles
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: 11 inline SVGs (navbar menu, three service glyphs, footer
    // scissors + three brand marks + MapPin/Phone/Mail), 10 circles
    // (scissors ×4, sparkles star, palette dots ×4, mapPin dot) and 1 rect
    // (the Mail envelope — BOTH static branches live in real markup); the
    // three brand marks + the four palette dots are the only filled roots.
    expect(count(html, '<svg')).toBe(11)
    expect(count(html, '<path')).toBe(19)
    expect(count(html, '<circle')).toBe(10)
    expect(count(html, '<rect')).toBe(1)
    expect(count(html, 'fill="currentColor"')).toBe(7)

    // Entity profile: two authored ampersands in the copy (the two service
    // headings), two curly open quotes in the testimonials, no straight
    // apostrophes, one raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(2)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(flat, '&ldquo;')).toBe(2)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
