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
 * scratch census script (`snip-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Snip — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a photo hero slider')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Rufina:wght@400;700&family=Karla:wght@300;400;500;600;700')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the reference conditionally renders the mobile nav (client-only).
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0) // client-only
    expect(count(html, 'id="mobile-menu"')).toBe(0) // no such div in the reference

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script: the reference persists nothing.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly two client:load islands — Navbar and Hero', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime).
    for (const name of ['Navbar', 'Hero']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the mobile menu ships closed, the first slide active —
    // no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, '>☾<')).toBe(1) // dark not yet toggled
    expect(count(flat, '>☀<')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened
    expect(count(flat, 'm15 18-6-6 6-6')).toBe(1) // the prev chevron
    expect(count(flat, 'm9 18 6-6-6-6')).toBe(1) // the next chevron
    expect(count(flat, 'Connect with your dream style')).toBe(0) // slide 2 is client-only
  })

  it('composes five sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(5)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'pricing',
      'team',
    ])
    // `#contact` lives on the <footer> element, as in the reference.
    expect(count(html, '<footer id="contact"')).toBe(1)
    // Section markers in document order (first occurrence of each).
    const markers = [
      'Good Look Guaranteed',
      'About Us',
      'Our Services',
      'Pricing List',
      'Expert Team',
      'All rights reserved | Snip',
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
    expect(texts('h1')).toEqual(['Experienced and traditional stylish barber shop'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(4)
    expect(texts('h2')).toEqual(['About Us', 'Our Services', 'Pricing List', 'Expert Team'])

    // Three service cards + two team members + two footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(7)
    expect(texts('h3')).toEqual([
      'Stylish hair cut',
      'Cut & hair style',
      'Color & hair wash',
      'Marvin Gardens',
      'Tara Zona',
      'Useful Links',
      'Contact us',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Good Look Guaranteed')).toBe(1)
    expect(count(flat, 'Book An Appointment')).toBe(1) // the hero pill
    expect(count(flat, 'Precision cuts, classic shaves, and modern styling')).toBe(1)
    expect(count(flat, 'About Us')).toBe(2) // the h2 + the hero outline pill
    expect(count(flat, 'For over a decade, Snip has been the neighborhood')).toBe(1)
    expect(count(flat, 'Walk in for a trim, stay for the hot-towel shave')).toBe(1)
    expect(count(flat, 'Our Services')).toBe(1)
    expect(count(flat, 'Stylish hair cut')).toBe(2) // the service card + the pricing row
    expect(count(flat, 'Pricing List')).toBe(1)
    expect(count(flat, 'Transparent prices, no surprises')).toBe(1)
    for (const row of ['$40', '$55', '$70', '$45']) {
      expect(count(flat, row)).toBe(1)
    }
    expect(count(flat, 'Wedding style')).toBe(1)
    expect(count(flat, 'Expert Team')).toBe(1)
    expect(count(flat, 'The barbers behind the chairs')).toBe(1)
    expect(count(flat, 'Cutting Master')).toBe(2)
    expect(count(flat, 'Marvin Gardens')).toBe(5) // h3 + alt + three aria-labels
    expect(count(flat, 'Tara Zona')).toBe(5)
    expect(count(flat, 'Useful Links')).toBe(1)
    expect(count(flat, 'Design &amp; creatives')).toBe(1)
    expect(count(flat, 'Contact us')).toBe(1)
    expect(count(flat, '78/A, Green lane, Kings road, NYC-1989')).toBe(1)
    expect(count(flat, 'finlone@gmail.com')).toBe(1)
    expect(count(flat, '+10 (87) 728 2870')).toBe(1)
    expect(count(flat, `Copyright © ${new Date().getFullYear()} All rights reserved | Snip`)).toBe(
      1,
    )
    expect(count(flat, '© ')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled) → #contact.
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map (measured): navbar wordmark + navbar Home + footer wordmark
    // + footer Architecture → #home (4); navbar About + hero outline pill +
    // footer Restaurant → #about (3); navbar Services + footer Design &
    // creatives → #services (2); navbar Pricing + footer Telecommunication
    // → #pricing (2); navbar Team + six team socials + footer Programing →
    // #team (8); hero filled pill + navbar Contact + footer wordmark socials
    // ×3 → #contact (6). No root links, no dead `#`.
    expect(count(html, 'href="#home"')).toBe(4)
    expect(count(html, 'href="#about"')).toBe(3)
    expect(count(html, 'href="#services"')).toBe(2)
    expect(count(html, 'href="#pricing"')).toBe(2)
    expect(count(html, 'href="#team"')).toBe(8)
    expect(count(html, 'href="#contact"')).toBe(6)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0) // the reference's socials are in-page
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/snip/, test files included.)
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

  it('ships the brand tokens, the fonts and the four photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of [
      '#ff4495',
      '#d92d7d',
      '#ff7cb3',
      '#140c40',
      '#0a0630',
      '#f9f9ff',
      '#f0e9ff',
    ]) {
      expect(css).toContain(token)
    }
    // The mist token ships minified (`#999999` → `#999` by lightningcss).
    expect(css).toContain('--color-mist:#999')
    expect(css).toMatch(/--font-sans:"Karla"/)
    expect(css).toMatch(/--font-display:"Rufina"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (pink wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(27)

    // Photography: four seeded photos — the active hero slide (also
    // preloaded by the island), the about photo and the two lazy team
    // portraits — no local assets and no CSS background-image bands.
    expect(count(html, '<img')).toBe(4)
    expect(count(html, 'picsum.photos/seed/snip-')).toBe(5) // 4 imgs + 1 preload
    expect([...html.matchAll(/seed\/(snip-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'snip-hero-1', // the island preload (head)
      'snip-hero-1', // the active slide img
      'snip-about',
      'snip-team-1',
      'snip-team-2',
    ])
    expect(count(html, '<link rel="preload" as="image"')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(2) // the two team portraits
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: 19 inline SVGs (navbar menu, hero chevrons ×2, three
    // service glyphs, footer scissors + three brand marks + MapPin/Mail/
    // Phone, six team brand marks), 9 circles (scissors ×4, palette dots
    // ×4, mapPin dot) and 2 rects (the SprayCan can, the Mail envelope —
    // BOTH static branches live in real markup); the nine brand marks are
    // the only filled roots (13 `fill="currentColor"` = 9 brand roots +
    // 4 palette dots).
    expect(count(html, '<svg')).toBe(19)
    expect(count(html, '<path')).toBe(33)
    expect(count(html, '<circle')).toBe(9)
    expect(count(html, '<rect')).toBe(2)
    expect(count(html, 'fill="currentColor"')).toBe(13)

    // Entity profile: three authored ampersands in the copy (two service
    // headings + the footer link label), no apostrophes, one raw
    // display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(3)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
