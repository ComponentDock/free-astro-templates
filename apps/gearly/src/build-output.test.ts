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
 * scratch census script (`gearly-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Gearly — Driving School Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free driving school template')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the drawer (aria-label "Mobile") is client-only.
    expect(count(html, '<nav')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
  })

  it('ships exactly two client:load islands — Navbar and ApplicationForm', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Navbar&quot;,&quot;value&quot;:true}"')).toBe(
      1,
    )
    expect(
      count(html, 'opts="{&quot;name&quot;:&quot;ApplicationForm&quot;,&quot;value&quot;:true}"'),
    ).toBe(1)
    expect(count(html, 'component-url="/_astro/Navbar.')).toBe(1)
    expect(count(html, 'component-url="/_astro/ApplicationForm.')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(2)
    // Two inline scripts: the island loader + the island runtime polyfill.
    // No head theme script (the reference persists nothing).
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('composes six sections with the reference ids in document order', () => {
    expect(count(html, '<section')).toBe(6)
    const ids = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    // #about is the features band, #courses the about band (reference ids).
    expect(ids).toEqual(['home', 'about', 'courses', 'contact', 'pricing', 'instructors'])
    // The footer carries no id in the reference.
    expect(count(html, '<footer id="contact"')).toBe(0)
  })

  it('ships the reference heading structure', () => {
    // The reference DOES ship a level-1 hero headline.
    expect(count(html, '<h1')).toBe(1)
    expect(count(html, '<h2')).toBe(8)
    expect(count(html, '<h3')).toBe(10)
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h1s).toEqual(['Drive safe &amp; get license'])
    const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h2s).toEqual([
      'Our feature',
      'Looking for lessons?',
      'Application Form',
      'Our Pricing',
      'Our Instructors',
      'Company',
      'Courses',
      'Useful Links',
    ])
    const h3s = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h3s).toEqual([
      'Unlimited Car Support',
      'Driving School Insures',
      'Any Time Any Location',
      'Personal Driving',
      'Power Booster',
      'Freight Driving',
      'David Warner',
      'Sarah Mitchell',
      'James Carter',
      'Emma Wilson',
    ])
  })

  it('ships the hero, the about plate and the static bands', () => {
    expect(count(flat, 'Best options for you')).toBe(1)
    expect(count(flat, 'Contact us')).toBe(1)
    expect(count(flat, 'See Courses')).toBe(2) // hero + features
    expect(count(flat, 'Our feature')).toBe(1)
    expect(count(flat, 'Why choose us?')).toBe(1)
    expect(count(flat, 'Unlimited Car Support')).toBe(1)
    expect(count(flat, 'Driving School Insures')).toBe(1)
    expect(count(flat, 'Any Time Any Location')).toBe(1)
    expect(count(flat, 'Welcome to Gearly')).toBe(1)
    expect(count(flat, 'Looking for lessons?')).toBe(1)
    expect(count(flat, '>Learn more<')).toBe(1)
    expect(count(html, 'Play introduction video')).toBe(1)
    expect(count(flat, 'Get Special Offer')).toBe(1)
    expect(count(flat, 'Our Pricing')).toBe(1)
    expect(count(html, '20% off')).toBe(3)
    expect(count(html, '>Get started<')).toBe(3)
    expect(count(html, '$199')).toBe(1)
    expect(count(html, '$379')).toBe(1)
    expect(count(html, '$259')).toBe(1)
    expect(count(flat, 'Full course theory')).toBe(3)
    expect(count(flat, 'Our Great Team')).toBe(1)
    expect(count(flat, 'Our Instructors')).toBe(1)
    expect(count(flat, '>View all<')).toBe(1)
    for (const initials of ['DW', 'SM', 'JC', 'EW']) {
      expect(count(html, `>${initials}<`)).toBe(1)
    }
    expect(count(html, '>Instructor<')).toBe(4)
    expect(count(html, ' on GitHub"')).toBe(4)
  })

  it('ships the application form SSR state (island, empty and untouched)', () => {
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, '<input')).toBe(4)
    expect(count(html, '<select')).toBe(2)
    expect(count(html, '<textarea')).toBe(0)
    const labels = [...html.matchAll(/<label[^>]*>([^<]*)<\/label>/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Your name',
      'Your Email',
      'Your Phone',
      'Date &amp; time',
      'Courses type',
      'Car type',
    ])
    expect(count(html, 'aria-invalid="false"')).toBe(6)
    expect(count(html, 'aria-invalid="true"')).toBe(0)
    expect(count(html, '>Send inquiry<')).toBe(1)
    expect(count(html, 'Thanks, ')).toBe(0)
    expect(count(html, 'Please enter your')).toBe(0)
    // The select option sets ship in the SSR markup.
    expect(count(html, '>Safe Driving Courses<')).toBe(1)
    expect(count(html, '>Motorhome Drivers<')).toBe(1)
    expect(count(html, '>Hatchback<')).toBe(1)
    expect(count(html, '>Sedan<')).toBe(1)
  })

  it('ships the footer columns, contact block, socials, copyright and the Component Dock credit', () => {
    expect(count(html, '>Company<')).toBe(2) // footer h2 + the "Company" list link
    expect(count(html, '>Courses<')).toBe(2) // footer h2 + the navbar link
    expect(count(html, '>Useful Links<')).toBe(1)
    expect(count(flat, 'Press &amp; Blog')).toBe(1)
    expect(count(flat, 'Winter driving')).toBe(1)
    expect(count(flat, 'Drupal Themes')).toBe(1)
    expect(
      count(flat, 'Address : 15 Division Street, New York, NY 12032, United States of America'),
    ).toBe(1)
    expect(count(flat, 'Phone : +0 (123) 456789')).toBe(1)
    expect(count(flat, 'Kaseo@gmail.com')).toBe(1)
    expect(count(html, 'aria-label="GitHub"')).toBe(1)
    expect(count(html, 'aria-label="X"')).toBe(1)
    expect(count(html, 'aria-label="LinkedIn"')).toBe(1)
    expect(flat).toContain(`Copyright © ${new Date().getFullYear()} All rights reserved | Gearly`)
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
      '#about': 11,
      '#courses': 9,
      '#pricing': 1,
      '#contact': 8,
      '#instructors': 13,
    })
    expect(count(html, 'href="/"')).toBe(3) // navbar brand + Home + footer brand
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('ships the reference photography (7 CSS backgrounds, no img elements)', () => {
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(7)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, "url('")).toBe(7)
    expect(count(html, 'loading="lazy"')).toBe(0)
    const seeds = [...new Set([...html.matchAll(/seed\/[a-z0-9-]+/g)].map((m) => m[0]))]
    expect(seeds).toEqual([
      'seed/gearly-hero',
      'seed/gearly-about',
      'seed/gearly-pricing',
      'seed/gearly-david-warner',
      'seed/gearly-sarah-mitchell',
      'seed/gearly-james-carter',
      'seed/gearly-emma-wilson',
    ])
  })

  it('ships the reference SVG geometry and entity profile', () => {
    expect(count(html, '<svg')).toBe(26)
    expect(count(html, '<path')).toBe(41)
    expect(count(html, '<circle')).toBe(3) // Clock3 face, CirclePlay, MapPin
    expect(count(html, '<rect')).toBe(3) // CarFront body, Mail envelope, ClipboardList clip
    expect(count(html, 'fill="none"')).toBe(14) // glyph roots + unfilled circles
    expect(count(html, 'fill="currentColor"')).toBe(15) // 15 social marks (4×3 team + 3 footer)
    expect(count(html, 'fill-current')).toBe(0) // no filled star rows in this design
    // Entities: three authored ampersands (hero headline, Date & time label,
    // Press & Blog link), the raw Google Fonts query.
    expect(count(html, '&amp;')).toBe(3)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })

  it('ships the built stylesheet with this template’s tokens and no shared defaults', () => {
    expect(css.length).toBeGreaterThan(1000)
    // Gold brand + its hover shade + the navy chrome
    expect(count(css, '#f3bd00')).toBe(5)
    expect(count(css, '#d9a800')).toBe(1)
    expect(count(css, '#0c2b4b')).toBe(5)
    // The lightningcss minifier shortens the two six-digit grays
    expect(count(css, '--color-ink:#111')).toBe(1)
    expect(count(css, '--color-mist:#444')).toBe(1)
    expect(count(css, '#f5f5f5')).toBe(1) // paper
    expect(count(css, '#e0a800')).toBe(1) // primary-600 (Button primary)
    expect(count(css, '#c99300')).toBe(1) // primary-700 (Button primary hover)
    // Open Sans fills both font slots; the shared Inter default is gone
    expect(count(css, 'Open Sans')).toBe(2)
    expect(count(css, 'Inter')).toBe(0)
    // The shared indigo primary scale must not leak into this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // Class-based dark variant compiled (the navbar toggle needs it)
    expect(count(css, ':where(.dark')).toBe(22)
  })

  it('ships the interactive chrome states the islands own', () => {
    expect(count(html, 'Toggle dark mode')).toBe(1)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only
    expect(count(html, 'aria-expanded')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // drawer is client-only
    expect(count(html, '☾')).toBe(1) // LIGHT default
    expect(count(html, '☀')).toBe(0)
  })
})
