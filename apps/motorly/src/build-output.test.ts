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
 * scratch census script (`motorly-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Motorly — Garage Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free auto garage and car service template')).toBe(1)
    expect(count(html, 'family=Public+Sans:wght@400;500;600;700;800')).toBe(1)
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
    for (const name of ['Navbar', 'Footer']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Two island opts/props JSONs × 6 quotes each = 12.
    expect(count(html, '&quot;')).toBe(12)
    // SSR states: the drawer does not ship (client-only conditional), the
    // form ships unvalidated, and no client-only state has run.
    expect(count(flat, 'id="mobile-menu"')).toBe(0)
    expect(count(flat, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(flat, 'aria-label="Close menu"')).toBe(0)
    expect(count(flat, 'aria-label="Open menu"')).toBe(1) // the hamburger
    expect(count(flat, 'aria-expanded')).toBe(0) // the reference wires none
    expect(count(flat, 'aria-pressed')).toBe(0)
    expect(count(flat, 'role="dialog"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(0)
    expect(count(flat, 'aria-live')).toBe(0)
    // Light default: the toggle reads "Dark mode"; no confirmation has run.
    expect(count(flat, '>Dark mode<')).toBe(1)
    expect(count(flat, '>Light mode<')).toBe(0)
    expect(count(flat, 'Booking confirmed')).toBe(0)
    expect(count(html, 'id="appt-name"')).toBe(1)
    expect(count(html, 'id="appt-phone"')).toBe(1)
    expect(count(html, 'id="appt-date"')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'type="date"')).toBe(1)
    expect(count(html, 'type="tel"')).toBe(1)
    expect(count(html, 'placeholder="John Smith"')).toBe(1)
    expect(count(html, 'placeholder="555-1234"')).toBe(1)
    // The four social roundels ship their accessible names.
    for (const name of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(flat, `aria-label="${name}"`)).toBe(1)
    }
  })

  it('ships the reference headings, sections and copy in document order', () => {
    expect(count(html, '<h1')).toBe(1)
    expect(count(flat, 'Welcome To Motorly Garage')).toBe(1)
    // 7 h2: five static section headings + the footer island's two.
    const h2s = [...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1])
    expect(h2s).toEqual([
      'What We Do?',
      'We Have 20 Years Of Experience In Auto Car',
      'Our Products',
      'About Our Statistics',
      'Latest News',
      'Booking Repair',
      'Contact Us Now!',
    ])
    // 16 h3: 4 services + 4 products + 3 news + the footer's 5 column /
    // block headings.
    const h3s = [...flat.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((m) => m[1])
    expect(h3s).toHaveLength(16)
    expect(h3s.slice(0, 4)).toEqual([
      'Engine Overhaul',
      'Power Steering',
      'Oil change',
      'Upgrades Car',
    ])
    expect(h3s.slice(4, 8)).toEqual([
      'High Flow Fuel',
      'Revolution Wheels',
      'Tone Interior Kit',
      'Matte Gunmetal',
    ])
    expect(h3s.slice(8, 11)).toEqual(Array(3).fill('Benjamin Franlin Method'))
    expect(h3s.slice(11)).toEqual(['Location', 'Contact Us', 'Quick Link', 'News', 'My Office'])
    // Six sections, ids in document order (the footer's id lives on the
    // <footer>, not a <section>).
    const sections = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    expect(sections).toEqual(['home', 'services', 'about', 'shop', 'stats', 'news'])
    // Copy markers (all counts pre-measured).
    expect(count(flat, '(+123) 4567-7890-123')).toBe(3) // top bar + fax + mobile
    expect(count(flat, 'Mon-Sat: 10:00 - 16:00 / Sunday Close')).toBe(2) // top bar + footer
    expect(count(flat, 'Find us on map')).toBe(2) // top bar + footer location
    expect(count(flat, 'long established fact')).toBe(1)
    expect(count(flat, '>Our Services<')).toBe(1)
    expect(count(flat, '>About Us<')).toBe(1)
    expect(count(flat, '$800.00')).toBe(4)
    expect(count(flat, '+Add To Cart')).toBe(4)
    expect(count(flat, '560')).toBe(4)
    for (const label of ['All Project', 'Project Completed', 'Customers Action', 'Awards Winner']) {
      expect(count(flat, label)).toBe(1)
    }
    expect(count(flat, '>Continue Reading<')).toBe(3)
    expect(count(flat, 'By Brian Gardner on April 1, 2017')).toBe(3)
    expect(count(flat, 'Address: 7986 Pennsylvania St.')).toBe(1)
    expect(count(flat, '© 2026 Motorly. All rights reserved.')).toBe(1)
    expect(count(flat, '123-4567-7890')).toBe(1)
  })

  it('ships only resolving anchors, the Component Dock credit and a clean entity profile', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    // Anchor map (pre-measured): no nav link targets #stats, exactly as the
    // reference ships it.
    expect(count(html, 'href="#home"')).toBe(2) // navbar brand + Home link
    expect(count(html, 'href="#services"')).toBe(1)
    expect(count(html, 'href="#shop"')).toBe(1)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#news"')).toBe(4) // nav + 3 continue-reading
    expect(count(html, 'href="#contact"')).toBe(15) // top bar + nav + footer
    expect(count(html, 'href="#stats"')).toBe(0)
    // The credit is the only external anchor besides the fonts; React SSR
    // inserts its text-separator comment between "More templates at" and the
    // {' '} space, so the needle carries `<!-- -->` (the rendered text still
    // reads "More templates at <a…").
    expect(count(flat, 'More templates at<!-- --> <a href="https://www.componentdock.com/"')).toBe(
      1,
    )
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    // External hosts: fonts, the SVG namespace, picsum and the credit only.
    const externals = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(externals.sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
      'www.w3.org',
    ])
    // Entity profile (pre-measured): no ampersands in copy at all, the
    // fonts href keeps the raw `&display=swap`, and React SSR escapes the
    // footer blurb's apostrophe to `&#x27;`.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(1) // "it&#x27;s a great type of yoga"
    expect(count(flat, 'it&#x27;s a great type of yoga to start with.')).toBe(1)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    // The four raw apostrophes are the two background-image url('…') pairs.
    expect(count(html, "'")).toBe(4)
  })

  it('ships the reference geometry and glyphs with no icon package', () => {
    // 20 svgs: 9 island renders (menu + the footer's 4 lucide + 4 brand
    // marks) + 11 static Icon renders (services 4 + products 4 + news 3).
    expect(count(html, '<svg')).toBe(20)
    expect(count(html, '<path')).toBe(30)
    expect(count(html, '<circle')).toBe(11) // settings 1 + cart 8 + mapPin 1 + clock 1
    expect(count(html, '<rect')).toBe(1) // calendarCheck
    expect(count(html, 'fill="none"')).toBe(27) // 16 lucide svg roots + 11 circles
    expect(count(html, 'fill="currentColor"')).toBe(4) // the brand marks
    // Lucide glyph usage (paths, pre-measured).
    expect(count(html, 'M4 5h16')).toBe(1) // menu (hamburger)
    expect(count(html, 'M18 6 6 18')).toBe(0) // X — drawer is client-only
    expect(count(html, 'M14.7 6.3a1 1 0 0 0 0 1.4')).toBe(1) // wrench
    expect(count(html, 'M9.671 4.136a2.34')).toBe(1) // settings
    expect(count(html, 'M12 22a7 7 0 0 0 7-7')).toBe(1) // droplet
    expect(count(html, 'm12 14 4-4')).toBe(1) // gauge
    expect(count(html, 'm2.05 2.05 1.099-.028')).toBe(4) // cart (4 cards)
    expect(count(html, 'm9 18 6-6-6-6')).toBe(3) // chevron (3 cards)
    expect(count(html, 'M13.832 16.568a1 1 0 0 0 1.213')).toBe(1) // phone
    expect(count(html, 'M20 10c0 4.993-5.539')).toBe(1) // mapPin
    expect(count(html, 'M12 6v6l4 2')).toBe(1) // clock
    expect(count(html, 'M8 2v3')).toBe(1) // calendarCheck
    // The four inline brand marks.
    expect(count(html, 'M24 12.073c0-6.627')).toBe(1)
    expect(count(html, 'M18.901 1.153h3.68')).toBe(1)
    expect(count(html, 'M12 2.163c3.204')).toBe(1)
    expect(count(html, 'M20.45 20.45h-3.55')).toBe(1)
  })

  it('ships the seeded photography, the brand stylesheet and the light default', () => {
    // 8 <img> (about 1 + products 4 + news 3) + 2 CSS background-image
    // bands (hero + stats) = 10 picsum references; the reference authors
    // every <img> with loading="lazy".
    expect(count(html, '<img')).toBe(8)
    expect(count(html, 'picsum.photos')).toBe(10)
    expect(count(html, 'loading="lazy"')).toBe(8)
    expect(count(html, 'background-image: url(')).toBe(2)
    // Built stylesheet: the brand palette ships, the shared indigo scale and
    // Inter do not (Public Sans re-declared over the shared default), and
    // the class-based dark variant is compiled.
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#5f67ff')).toBeGreaterThanOrEqual(1) // brand
    expect(count(css, '#454dd6')).toBeGreaterThanOrEqual(1) // brand-dark
    expect(count(css, '#353535')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#727171')).toBeGreaterThanOrEqual(1) // mist
    expect(count(css, '#f7f7f7')).toBeGreaterThanOrEqual(1) // paper
    expect(count(css, '#000000')).toBeGreaterThanOrEqual(1) // coal
    expect(count(css, '#6366f1')).toBe(0) // shared indigo absent
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, 'Public Sans')).toBeGreaterThanOrEqual(1)
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1)
  })
})
