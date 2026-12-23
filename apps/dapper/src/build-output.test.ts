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
 * scratch census script (`dapper-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Dapper — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a photo hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(
        html,
        'family=Playfair+Display:wght@400;500;600;700;800&family=Roboto:wght@400;500;700',
      ),
    ).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the drawer (aria-label "Mobile") is client-only (closed on load).
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0)

    // Two inline scripts: the island loader + the island runtime polyfill.
    // No head theme script (the reference persists nothing).
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly three client:load islands — Navbar, Catalogue and NewsletterForm', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(3)
    // One named chunk per island (plus the shared React runtime).
    for (const name of ['Navbar', 'Catalogue', 'NewsletterForm']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the closed drawer, the untouched newsletter shell and the
    // default Shaving tab ship; no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(html, '>☾<')).toBe(1) // LIGHT default — no sun yet
    expect(count(html, '>☀<')).toBe(0)
    expect(count(flat, 'role="tab"')).toBe(4)
    expect(count(flat, 'role="tablist"')).toBe(1)
    expect(count(flat, 'aria-selected="true"')).toBe(1) // Shaving
    expect(count(flat, 'aria-selected="false"')).toBe(3)
    for (const style of ['Classic Wet Shave', 'Hot Towel Shave', 'Royal Shave', 'Beard Line Up']) {
      expect(count(flat, style)).toBe(1)
    }
    // The other tabs' styles exist only after a click — client state.
    for (const style of ['Modern Fade', 'Pompadour', 'Grey Blending']) {
      expect(count(flat, style)).toBe(0)
    }
    expect(count(html, '<form')).toBe(1) // the newsletter shell
    expect(count(html, '<input')).toBe(1)
    expect(count(flat, 'aria-label="Subscribe"')).toBe(1)
    expect(count(flat, '>Send<')).toBe(1)
    expect(count(html, 'required')).toBe(1) // the reference authors required
    expect(count(html, 'noValidate')).toBe(0) // the reference wires none
    expect(count(html, 'aria-invalid')).toBe(0) // no custom validation
  })

  it('composes the eight sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(8)
    // The footer's `#contact` lives on the <footer> element.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'gallery',
      'barbers',
      'testimonials',
      'pricing',
      'blog',
    ])
    // Section markers in document order.
    const markers = [
      'For All Occasion',
      'We Believe that Interior beauty Lasts Long',
      'What We Can Do for You',
      'Select Your Style',
      'We Have All Famous Barbers',
      'traveling Paupers',
      'Choose Your Package',
      'Latest From Blog',
      'Copyright ©',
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
    expect(texts('h1')).toEqual(['HairStyle is a Must Try Fashion'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    expect(texts('h2')).toEqual([
      'We Believe that Interior beauty Lasts Long',
      'What We Can Do for You',
      'Select Your Style',
      'We Have All Famous Barbers',
      'Choose Your Package',
      'Latest From Blog',
    ])

    // 4 services + 3 barbers + 3 plans + 4 posts + 4 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(18)
    expect(texts('h3')).toEqual([
      'Stylish Hair Cutting',
      'Quality Gel Shave',
      'Beard Trimming',
      'Executive Wash',
      'Peter Baker',
      'Nancy Holmes',
      'Gavin Hansen',
      'Basic Hair Cut & Shave',
      'Premium Hair Cut & Shave',
      'Luxury Hair Cut & Shave',
      'Portable Fashion for Women',
      'The Art of a Clean Shave',
      'Beard Care Essentials',
      'Classic Cuts That Never Fade',
      'About Me',
      'Quick Links',
      'Newsletter',
      'Follow Me',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Watch Intro Video')).toBe(1)
    expect(count(flat, 'Learn More')).toBe(1)
    expect(count(flat, 'View Gallery...')).toBe(1)
    expect(count(flat, 'Order Now')).toBe(3) // inert buttons
    expect(count(flat, 'Standard Package')).toBe(3)
    expect(count(flat, '$79.00')).toBe(1)
    expect(count(flat, '$89.00')).toBe(1)
    expect(count(flat, '$99.00')).toBe(1)
    expect(count(flat, '5 out of 5 stars')).toBe(1)
    expect(count(flat, 'Fanny Spencer')).toBe(1)
    expect(count(flat, '13th Dec')).toBe(4)
    expect(count(flat, '>15<')).toBe(4)
    expect(count(flat, '>04<')).toBe(4)
    expect(count(flat, 'All rights reserved | Dapper')).toBe(1)
    expect(count(flat, 'Copyright ©')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled).
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map (measured): the wordmark, Home links, the hero/about pills
    // and the footer — no root links, no dead `#` anchors.
    expect(count(html, 'href="#home"')).toBe(4)
    expect(count(html, 'href="#about"')).toBe(3)
    expect(count(html, 'href="#services"')).toBe(3)
    expect(count(html, 'href="#barbers"')).toBe(3)
    expect(count(html, 'href="#gallery"')).toBe(1)
    expect(count(html, 'href="#pricing"')).toBe(2)
    expect(count(html, 'href="#blog"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/dapper/, test files included.)
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN or the marketplace footer — nothing else.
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

  it('ships the brand ramps, the fonts and seeded photos in the assets', () => {
    // Brand tokens from the spec, present in the built stylesheet (the
    // lightningcss minifier shortens #777777 → #777 — measured).
    for (const token of ['#ba9236', '#9a7a2e', '#fdc136', '#f9f9ff', '#222222']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-mist:#777')
    expect(css).toMatch(/--font-display:"Playfair Display"/)
    expect(css).toMatch(/--font-sans:"Roboto"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(26)
    // Twelve seeded photos (hero 1 + about 1 + services 4 + catalogue 1 +
    // testimonial 1 + blog 4), never copied assets; the catalogue photo is
    // additionally preloaded by Astro because it rides the island.
    expect(count(html, '<img')).toBe(12)
    expect(count(html, 'picsum.photos/seed/dapper-')).toBe(13)
    expect(count(html, 'rel="preload"')).toBe(1)
    expect(
      count(html, 'as="image" href="https://picsum.photos/seed/dapper-catalogue/720/640"'),
    ).toBe(1)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference authors none
    // Geometry: 22 inline SVGs (21 static + the island hamburger), 2 circles
    // (the Scissors handles), 4 rects (the CalendarDays bodies ×4 posts);
    // the three social marks are the only filled roots.
    expect(count(html, '<svg')).toBe(22)
    expect(count(html, '<circle')).toBe(2)
    expect(count(html, '<rect')).toBe(4)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    // The hero and about pills ship the shared ButtonLink primary/md `cn()`
    // merge results verbatim; the island's own pill merges to the px-8
    // string too (2 total). bg-primary-600 loses to the gradient.
    expect(
      count(
        flat,
        'text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-gradient-to-r from-brand to-brand-light px-8 uppercase tracking-wide hover:from-brand-dark hover:to-brand',
      ),
    ).toBe(2)
    expect(
      count(
        flat,
        'text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-gradient-to-r from-brand to-brand-light px-9 uppercase tracking-wide hover:from-brand-dark hover:to-brand',
      ),
    ).toBe(1)
    expect(count(flat, 'bg-primary-600')).toBe(0)
    // Entity profile: four authored ampersands (three plan titles + the
    // Nancy Holmes role, Astro-escaped from the interpolated value), no
    // typographic apostrophes, one raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(4)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
