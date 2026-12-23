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
 * scratch census script (`mane-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Mane — Hair Salon Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free hair salon template with a photo hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(
        html,
        'family=Barlow+Condensed:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600',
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

  it('ships exactly two client:load islands — Navbar and BookingForm', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime).
    for (const name of ['Navbar', 'BookingForm']) {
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
    // The booking form ships its untouched SSR state: the per-field errors
    // (role="alert") and the confirmation (role="status") are client-only.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(3)
    expect(count(flat, '<label ')).toBe(3)
    for (const label of ['Name', 'Email', 'Phone']) {
      expect(count(flat, `>${label}<`)).toBe(1)
    }
    expect(count(html, 'noValidate')).toBe(1) // the reference wires noValidate
    expect(count(html, 'aria-invalid="false"')).toBe(3) // untouched fields
    expect(count(html, 'aria-invalid="true"')).toBe(0) // validation is client-only
    expect(count(flat, 'Book Appointment')).toBe(1)
    for (const placeholder of ['Jane Smith', 'jane@example.com', '(555) 123-4567']) {
      expect(count(html, `placeholder="${placeholder}"`)).toBe(1)
    }
    expect(count(html, 'role="alert"')).toBe(0) // client-only
    expect(count(html, 'role="status"')).toBe(0) // client-only
    expect(count(flat, 'Name is required.')).toBe(0) // client-only
    expect(count(flat, 'Appointment requested!')).toBe(0) // client-only
  })

  it('composes seven sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(7)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'services',
      'booking',
      'team',
      'gallery',
      'pricing',
      'testimonial',
    ])
    // `#contact` lives on the <footer> element, as in the reference.
    expect(count(html, '<footer id="contact"')).toBe(1)
    // Section markers in document order (first occurrence of each).
    const markers = [
      'Welcome to our Salon',
      'Services Menu',
      'Make an Appointment',
      'Makeup Artist',
      'Our gallery',
      'Our Prices',
      'Happy Customer',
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
    expect(texts('h1')).toEqual(['We are professional care for your hair'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    expect(texts('h2')).toEqual([
      'Services Menu',
      'Make an Appointment',
      'Makeup Artist',
      'Our gallery',
      'Our Prices',
      'Happy Customer',
    ])

    // 4 service cards + 5 members + 4 tiers + 3 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(16)
    expect(texts('h3')).toEqual([
      'Haircut & Styling',
      'Beard',
      'Makeup',
      'Body Treatment',
      'Danica Lewis',
      'Nicole Simon',
      'Cloe Meyer',
      'Rachel Clinton',
      'Dave Buff',
      'Hair Style',
      'Manicure Pedicure',
      'Makeup',
      'Body Treatment',
      'Information',
      'Links',
      'Have a Questions?',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Welcome to our Salon')).toBe(1)
    expect(count(flat, 'Our best services that we offering to you')).toBe(1)
    expect(count(flat, 'Haircut &amp; Styling')).toBe(1)
    expect(count(flat, 'Read more')).toBe(4)
    expect(count(flat, 'Make an Appointment')).toBe(1)
    expect(count(flat, 'Call Us: 012-3456-7890')).toBe(1)
    expect(count(flat, 'Makeup Artist')).toBe(3) // h2 + two member roles
    expect(count(flat, 'Danica Lewis')).toBe(1)
    expect(count(flat, 'Dave Buff')).toBe(1)
    expect(count(flat, 'Our gallery')).toBe(1)
    expect(count(flat, '$50.00')).toBe(1)
    expect(count(flat, '$34.50')).toBe(1)
    expect(count(flat, '$54.50')).toBe(1)
    expect(count(flat, '$89.50')).toBe(1)
    expect(count(flat, '/ session')).toBe(4)
    expect(count(flat, 'Get Offer')).toBe(4)
    expect(count(flat, 'Happy Customer')).toBe(1)
    expect(count(flat, 'JONT NICOLIN KOOK')).toBe(1)
    expect(count(flat, '5 out of 5 stars')).toBe(1)
    expect(count(flat, '203 Fake St. Mountain View, San Francisco, California, USA')).toBe(1)
    expect(count(flat, '+2 392 3929 210')).toBe(1)
    expect(count(flat, 'info@mane.example')).toBe(1)
    expect(count(flat, 'Terms Condition')).toBe(1)
    expect(count(flat, 'All rights reserved | Mane')).toBe(1)
    expect(count(flat, 'Copyright ©')).toBe(1)
    expect(count(flat, 'For Men')).toBe(1)
    expect(count(flat, 'For Women')).toBe(1)
    expect(count(flat, 'Book now')).toBe(1)
    expect(count(html, '<blockquote')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled).
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map (measured): navbar wordmark + Home + footer wordmark +
    // footer Links Home + three Information links → #home; navbar + footer
    // Services/Gallery/Pricing; navbar Contact + footer Links Contact +
    // three socials → #contact; hero ×2 + four Read more + four Get Offer +
    // the navbar Book now → #booking. No root links, no dead `#`.
    expect(count(html, 'href="#home"')).toBe(7)
    expect(count(html, 'href="#services"')).toBe(2)
    expect(count(html, 'href="#team"')).toBe(1)
    expect(count(html, 'href="#gallery"')).toBe(2)
    expect(count(html, 'href="#pricing"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(5)
    expect(count(html, 'href="#booking"')).toBe(11)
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
    // name may appear ANYWHERE under apps/mane/, test files included.)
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

  it('ships the brand tokens, the fonts, the button merges and the fourteen photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of [
      '#bf925b',
      '#a3773f',
      '#d4b183',
      '#563b4c',
      '#3d2b37',
      '#f8f9fa',
      '#1a1a1a',
    ]) {
      expect(css).toContain(token)
    }
    // lightningcss shortens #999999 to its 3-digit hex form.
    expect(css).toContain('--color-mist:#999')
    expect(css).toMatch(/--font-sans:"Poppins"/)
    expect(css).toMatch(/--font-display:"Barlow Condensed"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (tan wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(26)
    // The three static ButtonLink cn() merge results (computed with the
    // repo's own cn() before the markup was written) and both island
    // chrome strings ship verbatim.
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full border border-brand bg-brand px-10 uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full border border-white bg-transparent px-10 uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm mt-8 rounded-full border border-brand bg-brand px-8 uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand-dark',
      ),
    ).toBe(4) // one identical merged string per pricing tier
    expect(count(flat, 'hidden rounded-full bg-brand px-6 uppercase tracking-[0.2em]')).toBe(1)
    expect(count(flat, 'mt-8 w-full rounded-full bg-primary-600 hover:bg-primary-700')).toBe(1)
    // Photography: fourteen seeded photos, twelve lazy (4 services + 8
    // gallery tiles), no eager attribute (the reference authors none), no
    // local assets and no CSS background-image bands.
    expect(count(html, '<img')).toBe(14)
    expect(count(html, 'picsum.photos/seed/mane-')).toBe(14)
    expect([...html.matchAll(/seed\/(mane-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'mane-hero',
      'mane-service-1',
      'mane-service-2',
      'mane-service-3',
      'mane-service-4',
      'mane-gallery-1',
      'mane-gallery-2',
      'mane-gallery-3',
      'mane-gallery-4',
      'mane-gallery-5',
      'mane-gallery-6',
      'mane-gallery-7',
      'mane-gallery-8',
      'mane-testimonial',
    ])
    expect(count(html, 'loading="lazy"')).toBe(12)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)
    // Geometry: 32 inline SVGs (30 static + the two island glyphs), 3
    // circles (Scissors ×2 + MapPin), 2 rects (the Mail envelope and the
    // CalendarCheck body — the rect branch is live in island markup); the
    // three social marks are the only filled roots and the five stars are
    // the only fill-current users.
    expect(count(html, '<svg')).toBe(32)
    expect(count(html, '<path')).toBe(43)
    expect(count(html, '<circle')).toBe(3)
    expect(count(html, '<rect')).toBe(2)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    expect(count(html, 'fill-current')).toBe(5)
    // Entity profile: the one authored ampersand ships escaped (the
    // "Haircut & Styling" card heading); one raw display=swap on the fonts
    // URL.
    expect(count(flat, '&amp;')).toBe(1)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
