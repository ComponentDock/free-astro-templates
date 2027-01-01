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
 * scratch census script (`clutch-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Clutch — Car Dealership Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free car dealership template')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the drawer (aria-label "Mobile") is client-only.
    expect(count(html, '<nav')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
  })

  it('ships exactly three client:load islands — Navbar, CarSearch and CarOffers', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Navbar&quot;,&quot;value&quot;:true}"')).toBe(
      1,
    )
    expect(
      count(html, 'opts="{&quot;name&quot;:&quot;CarSearch&quot;,&quot;value&quot;:true}"'),
    ).toBe(1)
    expect(
      count(html, 'opts="{&quot;name&quot;:&quot;CarOffers&quot;,&quot;value&quot;:true}"'),
    ).toBe(1)
    expect(count(html, 'component-url="/_astro/Navbar.')).toBe(1)
    expect(count(html, 'component-url="/_astro/CarSearch.')).toBe(1)
    expect(count(html, 'component-url="/_astro/CarOffers.')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(3)
    // Two inline scripts: the island loader + the island runtime polyfill.
    // No head theme script (the reference persists nothing).
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('composes six sections with the reference ids in document order', () => {
    expect(count(html, '<section')).toBe(6)
    const ids = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    // The feature band carries NO id in the reference (#about is the
    // why-choose-us band), so only five ids exist.
    expect(ids).toEqual(['home', 'services', 'cars', 'about', 'blog'])
    // The footer's #contact id lives on the <footer>.
    expect(count(html, '<footer id="contact"')).toBe(1)
  })

  it('ships the reference heading structure', () => {
    // The reference DOES ship a level-1 hero headline.
    expect(count(html, '<h1')).toBe(1)
    expect(count(html, '<h2')).toBe(7)
    expect(count(html, '<h3')).toBe(16)
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h1s).toEqual(['Porsche Cayenne S'])
    const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h2s).toEqual([
      'Find Your Dream Car',
      'What We Offers',
      'We Are a Trusted Name In Auto',
      'Best Vehicle Offers',
      'Why People Choose Us',
      'Latest News Updates',
      'Contact Us Now!',
    ])
    const h3s = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h3s).toEqual([
      'Rental A Cars',
      'Buying A Cars',
      'Car Maintenance',
      'Support 24/7',
      'Porsche Cayenne Turbo S',
      'Audi e-tron',
      'BMW M5',
      'Mercedes-AMG C63',
      'Range Rover Sport',
      'Ford Mustang GT',
      'Benjamin Franklin&#39;s Method Of Habit Formation',
      'How To Set Intentions That Energize You',
      'Burning Desire: Golden Key Or Red Herring',
      'Infomation',
      'Cars',
      'Top Brand',
    ])
  })

  it('ships the hero, the static bands and their copy', () => {
    expect(count(flat, 'Find Your Dream Car')).toBe(2) // hero overline + island heading
    expect(count(flat, 'Model 2019')).toBe(1)
    expect(count(html, '>$399<')).toBe(1)
    expect(count(flat, 'Test Drive')).toBe(1)
    expect(count(flat, 'Learn More')).toBe(1)
    expect(count(flat, 'Our Services')).toBe(1)
    expect(count(flat, 'What We Offers')).toBe(1)
    for (const service of ['Rental A Cars', 'Buying A Cars', 'Car Maintenance', 'Support 24/7']) {
      expect(count(flat, service)).toBe(1)
    }
    expect(count(flat, 'Our Feature')).toBe(1)
    expect(count(flat, 'We Are a Trusted Name In Auto')).toBe(1)
    expect(count(flat, '>About Us<')).toBe(2) // feature + why-choose-us
    expect(count(flat, '>Our Partners<')).toBe(1)
    for (const label of ['Engine', 'Cooling', 'Suspension', 'Electrical', 'Brakes']) {
      expect(count(flat, label)).toBe(1)
    }
    expect(count(flat, '>Turbo<')).toBe(1) // the feature label (Turbo also
    // occurs in the "Cayenne Turbo S" model option and the car name)
    expect(count(flat, 'Our Car')).toBe(1)
    expect(count(flat, 'Best Vehicle Offers')).toBe(1)
    expect(count(flat, 'Why People Choose Us')).toBe(1)
    expect(count(html, 'Play video')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(1)
    expect(count(flat, 'Our Blog')).toBe(1)
    expect(count(flat, 'Latest News Updates')).toBe(1)
    expect(count(flat, 'View More')).toBe(3)
  })

  it('ships the car search form SSR state (island, empty and untouched)', () => {
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, '<select')).toBe(4)
    expect(count(html, '<input')).toBe(0)
    expect(count(html, '<textarea')).toBe(0)
    const labels = [...html.matchAll(/<label[^>]*>([^<]*)<\/label>/g)].map((m) => m[1])
    expect(labels).toEqual(['Select Year', 'Select Brand', 'Select Model', 'Select Mileage'])
    for (const id of ['search-year', 'search-brand', 'search-model', 'search-mileage']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // The reference's option sets ship in the SSR markup: 4 placeholders +
    // 6 years + 5 brands + 6 models + 6 mileages = 27 <option>.
    expect(count(html, '<option')).toBe(27)
    expect(count(html, '>2020<')).toBe(2) // the year option + the Audi year chip
    expect(count(html, '>Bugatti<')).toBe(1)
    expect(count(html, '>Cayenne Turbo S<')).toBe(1)
    expect(count(html, '>60,000<')).toBe(1)
    expect(count(html, 'aria-invalid="false"')).toBe(4)
    expect(count(html, 'aria-invalid="true"')).toBe(0)
    expect(count(html, '>Search<')).toBe(1)
    expect(count(html, 'Search the widest selection of cars.')).toBe(1)
    expect(count(html, 'Thanks! We')).toBe(0) // confirmation is client-only
    expect(count(html, 'Please select a year')).toBe(0) // errors are client-only
    // Tab strip SSR: rental tab + "Most Researched" pill pressed, two not.
    expect(count(html, 'aria-pressed="true"')).toBe(2)
    expect(count(html, 'aria-pressed="false"')).toBe(2)
  })

  it('ships the six vehicle cards with tags, prices and Rent Now links', () => {
    expect(count(flat, 'For Rent')).toBe(3)
    expect(count(flat, 'For Sale')).toBe(3)
    expect(count(flat, 'Rent Now')).toBe(6)
    expect(count(html, '>$35,000<')).toBe(1)
    expect(count(html, '>$38,500<')).toBe(1)
    expect(count(html, '>$41,000<')).toBe(1)
    // React SSR renders the monthly price with text-node separators.
    expect(count(flat, 'or <!-- -->$700<!-- -->/Month')).toBe(1)
    expect(count(flat, 'or <!-- -->$540<!-- -->/Month')).toBe(1)
    // The six card photos ship as <img> (island SSR), the three blog photos
    // as static <img> — none with a lazy attribute (the reference authors none).
    expect(count(html, '<img')).toBe(9)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'alt=""')).toBe(9)
  })

  it('ships the footer columns, contact block, socials, copyright and the Component Dock credit', () => {
    expect(count(flat, 'Contact Us Now!')).toBe(1)
    expect(count(html, '>(+12) 345 678 910<')).toBe(1)
    expect(count(html, '>webmaster@free-templates.cc<')).toBe(1)
    // The address appears twice: the footer blurb and the MapPin row.
    expect(count(flat, '625 Gloria Union, California, United States')).toBe(2)
    expect(count(flat, '(+1) 96 123 8888')).toBe(1)
    expect(count(html, '>Infomation<')).toBe(1)
    expect(count(html, '>Top Brand<')).toBe(1)
    expect(count(flat, 'Purchase')).toBe(1)
    expect(count(flat, 'Hatchback')).toBe(1)
    expect(count(flat, 'Alfa Romeo')).toBe(1)
    expect(count(html, 'aria-label="GitHub"')).toBe(1)
    expect(count(html, 'aria-label="X"')).toBe(1)
    expect(count(html, 'aria-label="LinkedIn"')).toBe(1)
    expect(flat).toContain(`Copyright © ${new Date().getFullYear()} All rights reserved | Clutch`)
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
      '#home': 2,
      '#services': 1,
      '#cars': 3,
      '#about': 3,
      '#blog': 4,
      '#contact': 27,
    })
    expect(count(html, 'href="/"')).toBe(0) // the reference's brand → #home
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    // The single _blank anchor is the video roundel.
    expect(count(html, 'href="https://www.youtube.com/"')).toBe(1)
  })

  it('ships the reference photography (10 authored seeds: 2 CSS + 9 img)', () => {
    expect(count(html, 'picsum.photos')).toBe(17) // 11 authored + 6 island preloads
    expect(count(html, "url('")).toBe(2) // hero + video plate
    expect(count(html, 'rel="preload"')).toBe(6) // Astro preloads the island's card photos
    const seeds = [...new Set([...html.matchAll(/seed\/[a-z0-9-]+/g)].map((m) => m[0]))]
    expect(seeds).toEqual([
      'seed/clutch-hero',
      'seed/clutch-car-1',
      'seed/clutch-car-2',
      'seed/clutch-car-3',
      'seed/clutch-car-4',
      'seed/clutch-car-5',
      'seed/clutch-car-6',
      'seed/clutch-video',
      'seed/clutch-blog-1',
      'seed/clutch-blog-2',
      'seed/clutch-blog-3',
    ])
  })

  it('ships the reference SVG geometry and entity profile', () => {
    expect(count(html, '<svg')).toBe(25)
    expect(count(html, '<path')).toBe(66)
    expect(count(html, '<circle')).toBe(14) // Car ×3 (nav/services/footer),
    // Search, Cog ×2, CheckCircle2 ×4, MapPin
    expect(count(html, '<rect')).toBe(2) // CreditCard body + Mail envelope
    expect(count(html, 'fill="none"')).toBe(22 + 14) // glyph roots + unfilled circles
    expect(count(html, 'fill="currentColor"')).toBe(3) // 3 footer social marks
    expect(count(html, 'fill-current')).toBe(0) // no filled star rows in this design
    // Entities: one authored apostrophe (the blog title), the raw Google
    // Fonts query; no authored ampersand anywhere in the copy.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(1)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })

  it('ships the built stylesheet with this template’s tokens and no shared defaults', () => {
    expect(css.length).toBeGreaterThan(1000)
    // Red brand + its hover shade + the coal chrome
    expect(count(css, '#db2d2e')).toBe(4) // --color-brand, primary-600 + utilities
    expect(count(css, '#c22426')).toBe(1)
    expect(count(css, '#323232')).toBe(1) // coal
    expect(count(css, '#353535')).toBe(1) // ink
    expect(count(css, '#727171')).toBe(1) // mist
    expect(count(css, '#f7f7f7')).toBe(1) // paper
    expect(count(css, '#b91c1d')).toBe(1) // primary-700 (Button primary hover)
    // Lato fills both font slots; the shared Inter default is gone
    expect(count(css, 'Lato')).toBe(2)
    expect(count(css, 'Inter')).toBe(0)
    // The shared indigo primary scale must not leak into this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // Class-based dark variant compiled (the navbar toggle needs it)
    expect(count(css, ':where(.dark')).toBe(25)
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
