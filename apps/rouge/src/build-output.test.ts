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
 * scratch census script (`rouge-census.mjs`) before this file was written.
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
    // The reference persists nothing: the exported HTML ships no `dark`
    // class, so NO inline theme script and no localStorage reference ship.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Rouge — Beauty Salon Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a bold beauty salon template with photo-driven sections')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Jost:wght@400;500;600;700&family=Montserrat:wght@400;500;600')).toBe(
      1,
    )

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

  it('ships exactly two client:load islands — Navbar and AppointmentForm', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime).
    for (const name of ['Navbar', 'AppointmentForm']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the closed drawer ships; no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(html, '>☾<')).toBe(1) // default state — no sun yet
    expect(count(html, '>☀<')).toBe(0)
    // The appointment form ships its untouched SSR state (the confirmation
    // swap and the alert are client-only).
    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<textarea')).toBe(1)
    expect(count(flat, '<label ')).toBe(4) // four sr-only field labels
    for (const label of ['Your Name', 'Your E-mail', 'Service you need', 'Your Message']) {
      expect(count(flat, `>${label}<`)).toBe(1)
    }
    expect(count(html, 'noValidate')).toBe(1) // the reference wires noValidate
    expect(count(html, 'aria-invalid')).toBe(0) // validation is client-only
    expect(count(flat, '>Submit<')).toBe(1)
    expect(count(html, 'placeholder="Your Name"')).toBe(1)
    expect(count(flat, 'Please enter a valid email address')).toBe(0) // client-only
    expect(count(flat, 'Thanks! Your appointment request')).toBe(0) // client-only
  })

  it('composes five sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(5)
    // Only the reference's three bands carry ids; the testimonial and
    // brands bands carry none, and the footer's `#contact` lives on the
    // <footer> element.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
    ])
    // Section markers in document order (first occurrence of each). The
    // hero's secondary button also reads "Our Services", so the services
    // band is marked by its id.
    const markers = [
      'Be bold.',
      'Why Choose Us?',
      'id="services"',
      'Client Testimonials',
      'aria-label="Brands"',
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
    // The headline authors a <br /> between the two sentences; the tag
    // strip leaves them adjacent, exactly as the reference renders them on
    // two lines.
    expect(texts('h1')).toEqual(['Be bold.Be beautiful.'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(3)
    expect(texts('h2')).toEqual(['Why Choose Us?', 'Our Services', 'Client Testimonials'])

    // 6 services + 3 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(9)
    expect(texts('h3')).toEqual([
      'Hair Dressing',
      'Zen Massage',
      'Manicure & Pedicure',
      'Make Up',
      'Tanning Bed',
      'Spa Treatments',
      'Our Services',
      'Contact',
      'Make an appointment',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Make an appointment')).toBe(2) // hero button + footer h3
    expect(count(flat, 'Our Services')).toBe(3) // h2 + footer h3 + footer aria-label
    expect(count(flat, 'Why Choose Us?')).toBe(1)
    expect(count(flat, 'recreated in Astro')).toBe(1) // platform-true paraphrase
    expect(count(flat, '+3500')).toBe(1)
    expect(count(flat, 'Happy Clients')).toBe(1)
    expect(count(flat, 'New Locations')).toBe(1)
    expect(count(flat, 'Great Employees')).toBe(1)
    expect(count(flat, 'Instagram Followers')).toBe(1)
    expect(count(flat, 'Hair Dressing')).toBe(3) // card + footer link text + aria-label
    expect(count(flat, 'Zen Massage')).toBe(1)
    expect(count(flat, 'Manicure &amp; Pedicure')).toBe(3) // card + footer text + aria-label
    expect(count(flat, 'Make Up')).toBe(1)
    expect(count(flat, 'Tanning Bed')).toBe(1)
    expect(count(flat, 'Spa Treatments')).toBe(3) // card + footer link text + aria-label
    expect(count(flat, 'Client Testimonials')).toBe(1)
    expect(count(flat, 'Maria Parker')).toBe(2) // alt + figcaption
    for (const brand of ['BELLA', 'VELOUR', 'LUMIÈRE', 'CHIC', 'AURA']) {
      expect(count(flat, brand)).toBe(1)
    }
    expect(count(flat, 'In vitae nisi aliquam')).toBe(1)
    expect(count(flat, '34 Street Name, City Name Here, United States')).toBe(1)
    expect(count(flat, '+564 7885 3222')).toBe(1)
    expect(count(flat, 'webmaster@free-templates.cc')).toBe(1)
    expect(count(flat, 'Monday – Saturday: 9:00 – 20:00')).toBe(1)
    expect(count(flat, 'Sunday: 10:00 – 16:00')).toBe(1)
    expect(count(flat, 'Bookings by appointment')).toBe(1)
    expect(count(flat, 'All rights reserved | Rouge')).toBe(1)
    expect(count(flat, 'Copyright ©')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled).
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map (measured): the navbar wordmark + Home link + footer
    // wordmark → #home, the navbar About link, the navbar Services link +
    // the three footer service links, the navbar Contact link + the three
    // socials — no root links, no dead `#`.
    expect(count(html, 'href="#home"')).toBe(3)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(4)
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
    // name may appear ANYWHERE under apps/rouge/, test files included.)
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

  it('ships the brand ramp, the fonts and the two seeded photos in the assets', () => {
    // Brand tokens from the spec, present in the built stylesheet.
    for (const token of ['#e22b63', '#c11c4f', '#f36d99', '#1e1e1e']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-ink:#1e1e1e')
    expect(css).toMatch(/--font-sans:"Jost"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(16)
    // Two seeded photos (hero + reviewer), never copied assets; no island
    // rides an <img>, so Astro preloads nothing; the hero authors
    // `loading="eager"` and the reviewer `loading="lazy"` — exactly as the
    // reference authors them.
    expect(count(html, '<img')).toBe(2)
    expect(count(html, 'picsum.photos/seed/rouge-')).toBe(2)
    expect([...html.matchAll(/seed\/(rouge-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'rouge-hero',
      'rouge-reviewer',
    ])
    expect(count(html, 'loading="lazy"')).toBe(1)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)
    // Geometry: 14 inline SVGs (13 static + the island hamburger), 5
    // circles (Scissors ×2, Flower2, Sparkles, MapPin), 2 rects (the Mail
    // envelope and the CalendarDays body — the rects branch ships live);
    // the three social marks are the only filled roots.
    expect(count(html, '<svg')).toBe(14)
    expect(count(html, '<path')).toBe(37)
    expect(count(html, '<circle')).toBe(5)
    expect(count(html, '<rect')).toBe(2)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    expect(count(html, 'fill-current')).toBe(0)
    // The two hero buttons and the island's Submit ship the shared ui
    // Button cn() merge results verbatim (computed with the repo's own
    // cn() before the markup was written).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 text-sm min-w-[180px] rounded-full bg-rouge-600 px-8 py-3 font-semibold uppercase tracking-wide text-white hover:bg-rouge-700',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 text-sm min-w-[180px] rounded-full border-2 border-white/80 bg-transparent px-8 py-3 font-semibold uppercase tracking-wide text-white hover:bg-white/10',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-full rounded-lg bg-rouge-600 font-semibold uppercase tracking-wide hover:bg-rouge-700',
      ),
    ).toBe(1)
    // Entity profile: the authored ampersands ship escaped in static text
    // and attributes (4 measured: the intro paragraph, the card heading and
    // the footer link's text + aria-label); no text-node apostrophes; one
    // raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(4)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
