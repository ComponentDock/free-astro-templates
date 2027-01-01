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
 * scratch census script (`gilded-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Gilded — Hair Salon Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free hair salon template with a photo welcome hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Playfair+Display:wght@400;500;600;700')).toBe(1)
    expect(count(html, 'family=Open+Sans:wght@300;400;500;600')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<footer id="contact"')).toBe(1) // the footer owns #contact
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

  it('ships exactly one client:load island in its SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1) // the island takes no props
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1)

    // Navbar SSR: the mobile menu ships closed and dark mode off — no
    // client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, '>☾<')).toBe(1) // dark not yet toggled
    expect(count(flat, '>☀<')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened
  })

  it('composes eight bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(8)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'portfolio',
      'experts',
      'blog',
    ])
    // Two sections carry an aria-label instead of an id and the About band
    // carries both (as in the reference); the footer owns `#contact`.
    expect(count(flat, 'aria-label="About"')).toBe(1)
    expect(count(flat, 'aria-label="Why choose us"')).toBe(1)
    expect(count(flat, 'aria-label="Book now"')).toBe(1)
    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/. The navbar's own link
    // labels ("About Us", "Portfolio") share text with band kickers, so
    // only band-unique markers appear here.
    const markers = [
      'We Care About Your Hair', // hero kicker
      'Beautiful Hair Comes From A Legendary.',
      'Hair Salon',
      'Book An Appointment',
      'The House of Hair Salon & Spa',
      'What we do', // services kicker
      'Our Services',
      'Coloring',
      'Our promise', // why-choose-us kicker
      'Why Choose Us',
      'We Strive For LIVE Answer On Our Calls',
      'Our Work',
      'Meet the team', // experts kicker
      'Our Experts',
      'Mila Hartley',
      'Certified by the National Hairdressing Association',
      'From the journal', // blog kicker
      'Latest News',
      '5 Hair Trends That Will Define This Season',
      'Make Gilded Your Number One Choice', // CTA band
      'Opening times', // footer
      'Monday: Friday:',
      'Contact Us',
      '123 Elegance Avenue, Salon District',
      'hello@componentdock.com',
      'Gilded Hair Salon. All rights reserved.', // © bar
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
    expect(texts('h1')).toEqual(['Beautiful Hair Comes From A Legendary.'])

    // About, services, why-choose-us, work, experts, blog, CTA band.
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    expect(texts('h2')).toEqual([
      'The House of Hair Salon & Spa',
      'Our Services',
      'Why Choose Us',
      'Our Work',
      'Our Experts',
      'Latest News',
      'Make Gilded Your Number One Choice',
    ])

    // Three services + four experts + three posts + two footer headings.
    expect(html.match(/<h3[ >]/g)).toHaveLength(12)
    expect(texts('h3')).toEqual([
      'Coloring',
      'Haircut',
      'Hairstyle',
      'Mila Hartley',
      'Teigan Duran',
      'Tanya Ramsay',
      'Donna Carr',
      '5 Hair Trends That Will Define This Season',
      'The Art of Balayage: What to Expect',
      'Winter Hair Care: Keep Your Color Vibrant',
      'Opening times',
      'Contact Us',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(text, 'Gilded Salon')).toBe(3) // the blog author line
    expect(count(text, 'Hair Salon')).toBe(3) // hero line + about h2 + © bar
    expect(count(text, 'Book Now')).toBe(2) // navbar pill + CTA band
    expect(count(text, 'Book An Appointment')).toBe(1)
    expect(count(text, `© ${new Date().getFullYear()}`)).toBe(1) // year resolved at build time
    expect(count(text, "You're")).toBe(1) // raw apostrophe, unescaped
    for (const name of ['Mila Hartley', 'Teigan Duran', 'Tanya Ramsay', 'Donna Carr']) {
      expect(count(text, name)).toBe(1)
      expect(count(flat, name)).toBe(2) // + the portrait alt
    }
    for (const date of ['January 15, 2031', 'January 08, 2031', 'December 20, 2030']) {
      expect(count(text, date)).toBe(1)
    }
    expect(count(text, '10.00 - 23.00')).toBe(1)
    expect(count(text, '10.00 - 19.00')).toBe(1)
    expect(count(text, '(+12) 345 678 910')).toBe(1)
    expect(count(text, 'hello@componentdock.com')).toBe(1)
    expect(count(flat, 'alt="Elegant hair salon"')).toBe(1)
    expect(count(flat, 'alt="Salon interior"')).toBe(1)
    expect(count(flat, 'alt="Stylist working with a client"')).toBe(1)
    // The navbar's own link labels share text with the band kickers.
    expect(count(text, 'About Us')).toBe(2) // navbar link + about kicker
    expect(count(text, 'Portfolio')).toBe(2) // navbar link + work kicker
    expect(count(text, 'Services')).toBe(2) // navbar link + services h2
    expect(count(text, 'Blog')).toBe(1) // navbar link only
    expect(count(text, 'Contact')).toBe(2) // navbar link + footer h3
    for (const social of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(flat, `aria-label="${social}"`)).toBe(1)
    }
    // Anchor map (measured): navbar wordmark + navbar Home + footer
    // wordmark + the three footer socials → #home (6); navbar About Us →
    // #about; navbar Services → #services; navbar Portfolio → #portfolio;
    // navbar Blog → #blog; navbar Contact + navbar Book Now pill + hero
    // CTA + CTA band → #contact (4).
    expect(count(html, 'href="#home"')).toBe(6)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(1)
    expect(count(html, 'href="#portfolio"')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(4)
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
    // name may appear ANYWHERE under apps/gilded/, test files included.)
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

  it('ships the brand tokens, the fonts and the sixteen photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of ['#bca858', '#a08f3d', '#785028', '#252525', '#f6f9f9', '#6e6e6e']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-mist:#6e6e6e')
    expect(css).toContain('--color-primary-600:#a08f3d')
    expect(css).toMatch(/--font-sans:"Open Sans"/)
    expect(css).toMatch(/--font-display:"Playfair Display"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (gold wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(23)

    // Photography: sixteen seeded photos — the hero, the about split, the
    // why-us band, six portfolio tiles, four expert portraits and three
    // blog cards; no local assets, no lazy attributes (the reference ships
    // none) and no CSS background-image bands (the one hit is the Work
    // hover gradient utility, in CSS only).
    expect(count(html, '<img')).toBe(16)
    expect(count(html, 'picsum.photos/seed/gilded-')).toBe(16)
    expect([...html.matchAll(/seed\/(gilded-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'gilded-hero',
      'gilded-about',
      'gilded-why',
      'gilded-work1',
      'gilded-work2',
      'gilded-work3',
      'gilded-work4',
      'gilded-work5',
      'gilded-work6',
      'gilded-exp1',
      'gilded-exp2',
      'gilded-exp3',
      'gilded-exp4',
      'gilded-post1',
      'gilded-post2',
      'gilded-post3',
    ])
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: twenty-three inline SVGs (the island Menu glyph, three
    // services glyphs, four why-us checks, the certificate medallion, six
    // blog meta glyphs, five footer contact glyphs and the three brand
    // marks); the circle bodies (Palette dots, Scissors rings, Sparkles
    // star, four checks, medallion, three User heads, two Clock faces,
    // the MapPin pin) and the rect bodies (three CalendarDays, the Mail
    // envelope); the three brand marks are the only filled roots.
    expect(count(html, '<svg')).toBe(23)
    expect(count(html, '<path')).toBe(53)
    expect(count(html, '<circle')).toBe(18)
    expect(count(html, '<rect')).toBe(4)
    expect(count(html, 'fill="currentColor"')).toBe(7)

    // Entity profile: three raw `&amp;` (the about h2, the why-us
    // checklist item, the CTA blurb), six `&quot;` (the island's opts
    // JSON), zero `&#39;` / `&apos;` / `&#x27;` (the apostrophes ship
    // raw), one raw `&display=swap` on the fonts URL.
    expect(count(html, '&amp;')).toBe(3)
    expect(count(html, '&quot;')).toBe(6)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
