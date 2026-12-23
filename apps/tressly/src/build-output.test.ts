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
 * scratch census script (`tressly-census.mjs`) before this file was written.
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
    // the inline head script only ADDS the class in the browser for a
    // stored '1' choice (prevent-flash).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Tressly — Hair Salon Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a hair salon template with green accents')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(
        html,
        'family=Playfair+Display:wght@500;600;700&family=Poppins:wght@300;400;500;600;700',
      ),
    ).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the mobile menu ships as a hidden div (id="mobile-menu"), as in the
    // reference.
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Main"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(1)

    // Three inline scripts: the prevent-flash head script + the island
    // loader + the island runtime polyfill.
    expect(count(html, '<script>')).toBe(3)
    expect(count(html, '<script src')).toBe(0)
    // The head script is the ONLY localStorage reference in the HTML — the
    // island's persisted key lives in its JS chunk, never in the markup.
    expect(count(html, 'localStorage')).toBe(1)
    expect(count(html, "localStorage.getItem('tressly-dark')")).toBe(1)
    expect(count(html, 'tressly-dark')).toBe(1)
  })

  it('ships exactly three client:load islands — Navbar, Hero and NewsletterForm', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(3)
    // One named chunk per island (plus the shared React runtime).
    for (const name of ['Navbar', 'Hero', 'NewsletterForm']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the mobile menu ships closed, the first slide active, the
    // newsletter form untouched — no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Toggle mobile menu')).toBe(1)
    expect(count(flat, 'M20.985 12.486')).toBe(1) // the Moon glyph (dark not yet on)
    expect(count(flat, 'M12 2v2')).toBe(0) // no Sun until toggled
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(html, 'class="hidden"')).toBe(2) // slides 2 and 3
    expect(count(flat, 'aria-current="true"')).toBe(1) // the first dot
    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(1)
    expect(count(flat, '<label ')).toBe(1)
    expect(count(flat, '>Email address<')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1) // the reference wires noValidate
    expect(count(html, 'placeholder="Email address"')).toBe(1)
    expect(count(html, 'role="alert"')).toBe(0) // client-only
    expect(count(html, 'role="status"')).toBe(0) // client-only
    expect(count(flat, 'valid email address')).toBe(0) // client-only
    expect(count(flat, 'Thanks for subscribing')).toBe(0) // client-only
  })

  it('composes five sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(5)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'story',
      'experience',
    ])
    // `#contact` lives on the <footer> element, as in the reference.
    expect(count(html, '<footer id="contact"')).toBe(1)
    // Section markers in document order (first occurrence of each).
    const markers = [
      'Welcome to Tressly',
      'Welcome to Hair Salon',
      'Featured Services',
      'About Tressly',
      'Experience Our Outstanding Services',
      'Tressly. All rights reserved.',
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
    expect(texts('h1')).toEqual(['Welcome to Tressly'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(4)
    expect(texts('h2')).toEqual([
      'Welcome to Hair Salon',
      'Featured Services',
      'About Tressly',
      'Experience Our Outstanding Services',
    ])

    // Opening Hours card + three service cards + two footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(6)
    expect(texts('h3')).toEqual([
      'Opening Hours',
      'Barber Razor',
      'Location Pin',
      'Barber Shave',
      'Quick Menu',
      'Subscribe Newsletter',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Welcome to Tressly')).toBe(1)
    expect(count(flat, 'Hair Salon Expert')).toBe(0) // slides 2/3 are client-side
    expect(count(flat, 'Beautiful Hair, Healthy You!')).toBe(0)
    expect(count(flat, 'Premium cuts, styling and care for the whole family.')).toBe(1)
    expect(count(flat, 'Book Online')).toBe(1)
    expect(count(flat, 'Opening Hours')).toBe(1)
    expect(count(flat, 'Monday – Friday')).toBe(1)
    expect(count(flat, '9:00 am – 6:00 pm')).toBe(1)
    expect(count(flat, 'Saturday')).toBe(1)
    expect(count(flat, '9:00 am – 2:00 pm')).toBe(1)
    expect(count(flat, 'Sunday')).toBe(1)
    expect(count(flat, 'Closed')).toBe(1)
    expect(count(flat, 'Featured Services')).toBe(1)
    expect(count(flat, 'Barber Razor')).toBe(1)
    expect(count(flat, 'Location Pin')).toBe(1)
    expect(count(flat, 'Barber Shave')).toBe(1)
    expect(count(flat, 'Everything you need to look and feel your best, under one roof.')).toBe(1)
    expect(count(flat, 'About Tressly')).toBe(1)
    expect(count(flat, 'neighbourhood favourite for over fifteen years')).toBe(1)
    for (const stat of [
      '15+',
      '4,800+',
      '25+',
      'Years Experience',
      'Happy Clients',
      'Expert Stylists',
    ]) {
      expect(count(flat, stat)).toBe(1)
    }
    expect(count(flat, 'Experience Our Outstanding Services')).toBe(1)
    expect(count(flat, 'Play salon video')).toBe(1)
    expect(count(flat, '>Play<')).toBe(1)
    expect(count(flat, 'Quick Menu')).toBe(1)
    expect(count(flat, 'Subscribe Newsletter')).toBe(1)
    expect(count(flat, 'Get the latest offers and hair care tips in your inbox.')).toBe(1)
    expect(count(flat, 'Subscribe <')).toBe(1)
    expect(count(flat, 'Tressly. All rights reserved.')).toBe(1)
    expect(count(flat, '© ')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled, external).
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map (measured): navbar wordmark + desktop/mobile Home + footer
    // wordmark + footer Quick Menu Home + the Play pill → #home (6);
    // navbar desktop/mobile About + footer Quick Menu About → #about (3);
    // navbar desktop/mobile Services + footer Quick Menu Services → #services (3);
    // the hero CTA + navbar desktop/mobile Contact + footer Quick Menu
    // Contact → #contact (4). No root links, no dead `#`.
    expect(count(html, 'href="#home"')).toBe(6)
    expect(count(html, 'href="#about"')).toBe(3)
    expect(count(html, 'href="#services"')).toBe(3)
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(3) // the three socials
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/tressly/, test files included.)
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN, the three socials or the marketplace footer.
    const externals = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map(
      (match) => match[1],
    )
    expect([...new Set(externals)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'github.com',
      'linkedin.com',
      'picsum.photos',
      'www.componentdock.com',
      'x.com',
    ])
  })

  it('ships the brand tokens, the fonts, the button merges and the five photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of ['#8bc34a', '#6aa52f', '#f7fbf0', '#f4f5f9', '#edf0f5', '#25262a']) {
      expect(css).toContain(token)
    }
    expect(css).toMatch(/--font-sans:"Poppins"/)
    expect(css).toMatch(/--font-display:"Playfair Display"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (green wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(26)
    // The two static cn() merge results (computed with the repo's own cn()
    // before the markup was written): the hero ButtonLink pill and the
    // newsletter Button.
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-9 rounded-full bg-leaf-500 px-8 text-sm font-semibold uppercase tracking-wider text-white hover:bg-leaf-600',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 text-sm shrink-0 rounded-lg bg-leaf-500 px-4 text-white hover:bg-leaf-600',
      ),
    ).toBe(1)
    // Photography: five seeded photos — three hero slides (eager, each also
    // preloaded by the island), the lazy about photo, the decorative
    // experience background — no local assets and no CSS background-image
    // bands.
    expect(count(html, '<img')).toBe(5)
    expect(count(html, 'picsum.photos/seed/tressly-')).toBe(8) // 5 imgs + 3 preloads
    expect([...html.matchAll(/seed\/(tressly-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'tressly-hero-1',
      'tressly-hero-2',
      'tressly-hero-3',
      'tressly-hero-1',
      'tressly-hero-2',
      'tressly-hero-3',
      'tressly-about',
      'tressly-experience',
    ])
    expect(count(html, '<link rel="preload" as="image"')).toBe(3)
    expect(count(html, 'loading="lazy"')).toBe(1) // the about photo
    expect(count(html, 'loading="eager"')).toBe(3) // the hero slides
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)
    // Geometry: 15 inline SVGs (navbar scissors/Moon/menu, hero chevrons ×2,
    // clock, three service glyphs, Play, footer scissors + three brand
    // marks, the Send glyph), 9 circles (scissors ×4, clock, mapPin,
    // sparkles, sun-free navbar) and NO rects (no icon in this app's set
    // has a rect body); the three social marks are the only filled roots.
    expect(count(html, '<svg')).toBe(15)
    expect(count(html, '<path')).toBe(26)
    expect(count(html, '<circle')).toBe(9)
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    // Entity profile: no authored ampersands or apostrophes in the copy;
    // one raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
