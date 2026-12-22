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
 * scratch census script (`roadly-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Roadly — Car Rental Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free car rental template')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Poppins:wght@400;500;600;700;800')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The island's Primary nav only — the drawer is client-only state (the
    // reference conditionally renders it) and the footer carries no navs.
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    // Two inline scripts (the island loader + the island runtime polyfill),
    // no head theme script, no classic external script tags.
    expect(html.match(/<script(?![^>]*\bsrc=)[^>]*>/g) ?? []).toHaveLength(2)
    expect(html.match(/<script[^>]*\bsrc=/g) ?? []).toHaveLength(0)
  })

  it('ships exactly two client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime + glyphs).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Booking.')).toBe(1)
    // Two island opts/props JSONs × 6 quotes each = 12.
    expect(count(html, '&quot;')).toBe(12)
    // SSR states: the drawer does not ship (client-only conditional), the
    // form ships unvalidated (island) + novalidate (static strip), and no
    // client-only state has run.
    expect(count(flat, 'id="mobile-menu"')).toBe(0)
    expect(count(flat, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(flat, 'aria-label="Close menu"')).toBe(0)
    expect(count(flat, 'aria-label="Open menu"')).toBe(1) // the hamburger
    expect(count(flat, 'aria-expanded')).toBe(0) // the reference wires none
    expect(count(flat, 'aria-pressed')).toBe(0)
    expect(count(flat, 'role="dialog"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(0) // no carousel in this design
    // Light default: the toggle reads "Dark mode"; no confirmation exists.
    expect(count(flat, '>Dark mode<')).toBe(1)
    expect(count(flat, '>Light mode<')).toBe(0)
    // The island's React SSR emits `noValidate`; the static strip's form
    // carries the HTML spelling `novalidate`.
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'novalidate')).toBe(1)
    expect(count(html, 'type="date"')).toBe(2)
    expect(count(html, 'type="time"')).toBe(1)
    expect(count(html, 'type="text"')).toBe(2)
    expect(count(html, '<input')).toBe(5)
    expect(count(html, '<select')).toBe(4)
    expect(count(html, '<option')).toBe(25) // 4 label options + 21 values
    expect(count(html, '<textarea')).toBe(0)
    expect(count(html, 'placeholder="City, Airport, Station, etc"')).toBe(2)
  })

  it('composes the sections in document order with the reference headings', () => {
    const sectionIds = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    expect(sectionIds).toEqual([
      'home',
      'services',
      'cars',
      'how-it-works',
      'testimonials',
      'about',
      'blog',
    ])
    // 8 <section> elements — the search strip carries no id, so only 7 ids.
    expect(count(html, '<section')).toBe(8)
    expect(sectionIds).toHaveLength(7)
    // The search strip carries only its aria-label (no id); the footer's
    // #contact id lives on the <footer>.
    expect(count(flat, 'aria-label="Vehicle search filters"')).toBe(1)
    expect(count(html, '<footer id="contact"')).toBe(1)
    expect(count(html, '<h1')).toBe(1)
    expect(
      count(flat, 'Now <span class="text-brand">It\'s easy for you</span> <span>rent a car</span>'),
    ).toBe(1)
    expect(count(html, '<h2')).toBe(12)
    expect(count(html, '<h3')).toBe(19)
    const h2Texts = [...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) =>
      (m[1] ?? '').replace(/<[^>]+>/g, '').trim(),
    )
    expect(h2Texts).toEqual([
      'Make your trip',
      'Choose A Perfect Car',
      'Our Services',
      'Choose Your Car',
      'How it works',
      'Happy Clients',
      'Choose A Perfect Car',
      'Recent Blog',
      'About Roadly',
      'Information',
      'Customer Support',
      'Have a Questions?',
    ])
  })

  it('ships the reference copy, counts and card content', () => {
    expect(count(flat, '>Make your trip<')).toBe(1)
    expect(count(flat, 'Choose A Perfect Car')).toBe(2) // strip H2 + about H2
    expect(count(flat, 'Our Services')).toBe(2) // kicker + H2
    expect(count(flat, 'What we offer')).toBe(1)
    expect(count(flat, 'Choose Your Car')).toBe(1)
    expect(count(flat, 'Work flow')).toBe(1)
    expect(count(flat, 'How it works')).toBe(2) // H2 + footer support link
    expect(count(flat, 'Happy Clients')).toBe(1)
    expect(count(flat, 'Recent Blog')).toBe(1)
    expect(count(flat, '>About us<')).toBe(1)
    expect(count(flat, '>About Roadly<')).toBe(1)
    expect(count(flat, 'Mercedes Grand Sedan')).toBe(8)
    expect(count(flat, '>$25<')).toBe(8)
    expect(count(flat, 'From /Day')).toBe(8)
    expect(count(flat, '>Book now<')).toBe(8)
    expect(count(flat, '>Details<')).toBe(8)
    expect(count(flat, 'Roger Scott')).toBe(4)
    for (const role of [
      'Marketing Manager',
      'Interface Designer',
      'UI Designer',
      'Web Developer',
    ]) {
      expect(count(flat, role)).toBe(1)
    }
    expect(count(flat, 'July. 24, 2019')).toBe(3)
    expect(count(flat, 'Why Lead Generation is Key for Business Growth')).toBe(3)
    for (const title of ['24/7 Car Support', 'Lots of location', 'Reservation', 'Rental Cars']) {
      expect(count(flat, title)).toBe(1)
    }
    for (const step of ['Pick Destination', 'Select Term', 'Choose A Car', 'Enjoy The Ride']) {
      expect(count(flat, step)).toBe(1)
    }
    expect(count(flat, '© 2026 Roadly. All rights reserved.')).toBe(1)
  })

  it('wires the reference anchor map with no dead links', () => {
    // Navbar brand + Home + footer Information/Support lists → #home.
    expect(count(html, 'href="#home"')).toBe(12)
    expect(count(html, 'href="#about"')).toBe(1)
    // Navbar Pricing + Our Car, then 8 cards × (H3 + Book now + Details).
    expect(count(html, 'href="#cars"')).toBe(26)
    // Navbar Blog + 3 cards × (date + H3).
    expect(count(html, 'href="#blog"')).toBe(7)
    // Navbar Contact + 3 footer social roundels.
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('authors every photo as a seeded CSS background (no <img> elements)', () => {
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(17)
    expect(count(html, 'background-image: url(')).toBe(17)
    // Static .astro style attributes ship raw single quotes (React SSR
    // would emit &#x27; — there is no React SSR on these bands).
    expect(count(html, "url('")).toBe(17)
    expect(count(html, 'src="https://picsum.photos/')).toBe(0)
  })

  it('ships the shared geometry through islands and static bands alike', () => {
    // 49 = 6 island renders (hamburger + booking card's 2×MapPin,
    // 2×CalendarDays, Clock) + 43 static renders (hero Play, strip Search,
    // services 4, steps 4, testimonials 4×(Quote+5 Stars), blog 3,
    // footer MapPin/Phone/Mail + 3 brand marks).
    expect(count(html, '<svg')).toBe(49)
    expect(count(html, '<path')).toBe(82)
    expect(count(html, '<circle')).toBe(10)
    expect(count(html, '<rect')).toBe(5)
    // Every lucide root + every unfilled circle; the 3 brand marks and
    // KeyRound's dot carry fill="currentColor" instead (4 total).
    expect(count(html, 'fill="none"')).toBe(55)
    expect(count(html, 'fill="currentColor"')).toBe(4)
    expect(count(html, 'fill-accent')).toBe(20) // 4 cards × 5 stars
    expect(count(html, 'aria-label="5 out of 5 stars"')).toBe(4)
  })

  it('ships the reference entities and the Component Dock credit', () => {
    expect(count(html, '&amp;')).toBe(1) // "Privacy & Cookies Policy"
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1) // raw in the fonts href
    expect(count(html, '&amp;display=swap')).toBe(0)
    // Credit line ships with the reference's single space.
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, '>Component Dock<')).toBe(1)
  })

  it('builds the brand palette into the stylesheet with no shared indigo', () => {
    expect(css.length).toBeGreaterThan(0)
    expect(count(css, '#fc983c')).toBe(5) // brand + primary-500
    expect(count(css, '#e07f1f')).toBe(2) // brand-dark + primary-600
    expect(count(css, '#f7b71d')).toBe(1) // accent
    expect(count(css, '#212529')).toBe(5) // ink + coal + primary tokens
    // The shared indigo scale is fully re-declared away by the app's
    // `@theme static` block (later @theme wins).
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    // Poppins replaces the shared Inter default.
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, 'Poppins')).toBe(2)
    // The class-based dark variant is compiled in (the toggle needs it).
    expect(count(css, ':where(.dark')).toBe(18)
  })
})
