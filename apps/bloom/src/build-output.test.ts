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
 * scratch census script (`bloom-census.mjs`) before this file was written.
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
  /** flat copy starting at <body> — for document-order assertions */
  let body = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    body = flat.slice(flat.indexOf('<body'))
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
    expect(html).toContain('<title>Bloom — Beauty Salon Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free beauty salon template with a hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(html, 'family=Montserrat:wght@400;600;700;800&family=Work+Sans:wght@300;400;500;600'),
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

  it('ships exactly two client:load islands — Navbar and Appointment', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // both islands take no props
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Appointment.')).toBe(1)
    // SSR states: the mobile menu ships closed — no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, '>☾<')).toBe(1) // dark not yet toggled
    expect(count(flat, '>☀<')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened
    // The Appointment island SSRs its INITIAL state: the form, not success.
    expect(count(flat, 'Appointment requested!')).toBe(0)
    expect(count(html, 'selected=""')).toBe(2) // both selects' empty options
  })

  it('composes nine sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'experts',
      'work',
      'pricing',
      'blog',
      'appointment',
    ])
    // Discount and Counters carry aria-label instead of an id (as in the
    // reference); `#contact` lives on the <footer> element.
    expect(count(html, '<footer id="contact"')).toBe(1)
    expect(count(flat, 'aria-label="Discount"')).toBe(1)
    expect(count(flat, 'aria-label="Statistics"')).toBe(1)
    // Section markers in document order (body only — the <title> also
    // carries "Beauty Salon").
    const markers = [
      'Skin &amp; Beauty Care',
      'Beauty Salon',
      'Welcome to Bloom',
      'Make an Appointment', // the About pill — first occurrence, before Team
      'Our Beauty Experts',
      'Save up to 25% Off',
      'Our Work',
      'Beauty Pricing',
      'Recent From Blog',
      'Tell us which service you need', // the Appointment island's blurb
      'Have A Questions?',
      'Spa Center',
      'All rights reserved | Bloom',
    ]
    const positions = markers.map((marker) => body.indexOf(marker))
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
    expect(texts('h1')).toEqual(['Beauty Salon'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    expect(texts('h2')).toEqual([
      'Skin & Beauty Care',
      'Our Beauty Experts',
      'Save up to 25% Off',
      'Our Work',
      'Beauty Pricing',
      'Recent From Blog',
      'Make an Appointment',
    ])

    // Four team cards + four pricing tiers + three blog cards + two footer
    // widgets (the success h3 is client-only — never in the SSR output).
    expect(html.match(/<h3[ >]/g)).toHaveLength(13)
    expect(texts('h3')).toEqual([
      'Mellisa Smith',
      'Marie Mush',
      'Ana Jacobson',
      'Ivan Dorchsner',
      'Basic',
      'Standard',
      'Premium',
      'Platinum',
      'Skin Care for Teen Skin',
      'Daily Skincare Routine',
      'Winter Skin Survival',
      'Have A Questions?',
      'Spa Center',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(body, 'Skin &amp; Beauty Care')).toBe(4) // kicker + about h2 + select option value + label
    expect(count(flat, 'Beauty Salon')).toBe(2) // <title> + h1
    expect(count(body, 'Welcome to Bloom')).toBe(1)
    expect(count(body, 'The People Behind The Glow')).toBe(1)
    expect(count(body, 'A Glimpse Of Our Craft')).toBe(1)
    expect(count(body, 'Simple, Honest Pricing')).toBe(1)
    expect(count(body, 'From Our Journal')).toBe(1)
    expect(count(body, 'View Our Services')).toBe(1)
    expect(count(flat, 'Book Now')).toBe(3) // navbar pill + hero pill + discount pill
    expect(count(flat, 'Order Now')).toBe(4) // one per pricing tier
    expect(count(flat, 'Limited Time')).toBe(1)
    expect(count(flat, 'Read More')).toBe(3)
    expect(count(flat, 'Make an Appointment')).toBe(3) // about pill + h2 + submit
    expect(count(body, 'Students get an extra discount')).toBe(1)
    expect(count(body, 'Sept 10, 2026 · Admin')).toBe(3)
    for (const row of ['$24.50', '$39.50', '$54.50', '$89.50']) {
      expect(count(body, row)).toBe(1)
    }
    for (const stat of ['1200', '850', '3400', '2100']) {
      expect(count(body, `>${stat}<`)).toBe(1)
    }
    // Team names appear twice: the h3 and the portrait alt.
    for (const name of ['Mellisa Smith', 'Marie Mush', 'Ana Jacobson', 'Ivan Dorchsner']) {
      expect(count(flat, name)).toBe(2)
    }
    expect(count(body, '203 Fake St. Mountain View')).toBe(1)
    expect(count(body, '+2 392 3929 210')).toBe(1)
    expect(count(body, 'info@bloombeauty.com')).toBe(1)
    expect(count(body, 'Mon to Sun: 08:00am — 09:00pm')).toBe(1)
    for (const service of ['Body Care', 'Massage', 'Hydrotherapy', 'Yoga', 'Sauna', 'Aquazone']) {
      expect(count(body, service)).toBe(1)
    }
    expect(count(flat, `Copyright © ${new Date().getFullYear()} All rights reserved | Bloom`)).toBe(
      1,
    )
    // Anchor map (measured): navbar wordmark + navbar Home + footer wordmark
    // → #home (3); navbar About → #about (1); navbar Experts → #experts (1);
    // navbar Work → #work (1); navbar Contact + footer socials ×3 → #contact
    // (4); navbar pill + hero + about + discount + pricing ×4 → #appointment
    // (8); hero View Our Services → #services (1, the reference's own
    // no-target quirk, kept byte-identical); blog Read More ×3 → #blog (3).
    expect(count(html, 'href="#home"')).toBe(3)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#experts"')).toBe(1)
    expect(count(html, 'href="#work"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="#appointment"')).toBe(8)
    expect(count(html, 'href="#services"')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(3)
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
    // name may appear ANYWHERE under apps/bloom/, test files included.)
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

  it('ships the brand tokens, the fonts and the twelve photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of [
      '#fa5bdd',
      '#e03cc4',
      '#78d5ef',
      '#4db8d8',
      '#212529',
      '#16191c',
      '#f8f9fa',
      '#6c757d',
    ]) {
      expect(css).toContain(token)
    }
    expect(css).toMatch(/--font-sans:"Work Sans"/)
    expect(css).toMatch(/--font-display:"Montserrat"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (pink wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(31)

    // Photography: twelve seeded photos — the hero, the about photo, the
    // four lazy team portraits, the three lazy work tiles and the three
    // lazy blog cards; no local assets and no CSS background-image bands.
    expect(count(html, '<img')).toBe(12)
    expect(count(html, 'picsum.photos/seed/bloom-')).toBe(12)
    expect([...html.matchAll(/seed\/(bloom-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'bloom-hero',
      'bloom-about',
      'bloom-team-1',
      'bloom-team-2',
      'bloom-team-3',
      'bloom-team-4',
      'bloom-work-1',
      'bloom-work-2',
      'bloom-work-3',
      'bloom-blog-1',
      'bloom-blog-2',
      'bloom-blog-3',
    ])
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(10) // four team + three work + three blog
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: ten inline SVGs (navbar menu, Appointment CalendarCheck,
    // footer Flower2 + three brand marks + MapPin/Phone/Mail/Clock), three
    // circles (Flower2, MapPin, Clock), two rects (CalendarCheck body in
    // island markup, Mail envelope in static markup); the three brand marks
    // are the only filled roots.
    expect(count(html, '<svg')).toBe(10)
    expect(count(html, '<path')).toBe(18)
    expect(count(html, '<circle')).toBe(3)
    expect(count(html, '<rect')).toBe(2)
    expect(count(html, 'fill="currentColor"')).toBe(3)

    // Entity profile: four authored ampersands in the copy (hero kicker,
    // about h2, the select option's value and label), no straight
    // apostrophes, one raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(4)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
