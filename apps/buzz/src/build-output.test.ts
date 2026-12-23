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
 * scratch census script (`buzz-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Buzz — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a photo hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Yeseva+One&family=Lato:wght@400;700')).toBe(1)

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

  it('ships exactly four client:load islands — Navbar, Pricing, Appointment and NewsletterForm', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(4)
    // One named chunk per island (plus the shared React runtime).
    for (const name of ['Navbar', 'Pricing', 'Appointment', 'NewsletterForm']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the closed drawer, the untouched forms and the first tab
    // ship; no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(html, '>☾<')).toBe(1) // LIGHT default — no sun yet
    expect(count(html, '>☀<')).toBe(0)
    expect(count(flat, 'role="tablist"')).toBe(1)
    expect(count(flat, 'role="tab"')).toBe(6)
    expect(count(flat, 'role="tabpanel"')).toBe(1)
    expect(count(flat, 'aria-selected="true"')).toBe(1) // hair-styling-1
    expect(count(flat, 'aria-selected="false"')).toBe(5)
    expect(count(flat, 'aria-labelledby="hair-styling-1"')).toBe(1)
    for (let index = 1; index <= 6; index += 1) {
      expect(count(flat, `id="hair-styling-${index}"`)).toBe(1)
    }
    // Both forms ship their untouched SSR state; the swaps are client-only.
    expect(count(html, '<form')).toBe(2)
    expect(count(html, '<input')).toBe(3) // name + email + newsletter
    expect(count(flat, '<label ')).toBe(2)
    expect(count(html, 'required')).toBe(3) // the reference authors required
    expect(count(html, 'noValidate')).toBe(0) // the reference wires none
    expect(count(html, 'aria-invalid')).toBe(0) // no custom validation
    expect(count(flat, '>Send message<')).toBe(1)
    expect(count(flat, 'aria-label="Subscribe"')).toBe(1)
    expect(count(flat, '>Send<')).toBe(1)
    // Confirmation states exist only after a click — client state.
    expect(count(flat, 'Your request has been received')).toBe(0)
    expect(count(flat, 'Thank you for subscribing')).toBe(0)
  })

  it('composes the seven sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(7)
    // The footer's `#contact` lives on the <footer> element.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'pricing',
      'barbers',
      'testimonial',
      'appointment',
    ])
    // Section markers in document order (first occurrence of each).
    const markers = [
      'Modern barber shop in center of the city',
      'Opening Hour:',
      'Smooth Shave',
      '>Hair Cut<',
      'Junior Barber',
      'Watson, web developer',
      'Make an Appointment',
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
    expect(texts('h1')).toEqual(['Modern barber shop in center of the city'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    expect(texts('h2')).toEqual([
      'About Us',
      'Our Services',
      'Our Pricing',
      'Barber',
      'Testimonial',
      'Make an Appointment',
    ])

    // 3 services + 3 price rows + 3 barbers + 4 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(13)
    expect(texts('h3')).toEqual([
      'Smooth Shave',
      'Beard Triming',
      'Haircut Styles',
      'Hair Cut',
      'Hair Style',
      'Shaving',
      'Jhon Smith',
      'Jems Smith',
      'Thomas J Watson',
      'Information',
      'Services',
      'Newsletter',
      'Follow Us',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Our Services')).toBe(1)
    expect(count(flat, 'Our Pricing')).toBe(1)
    expect(count(flat, '>Barber<')).toBe(1)
    expect(count(flat, 'Opening Hour:')).toBe(1)
    expect(count(flat, '10:00 am - 10:00 pm')).toBe(2) // about strip + footer
    expect(count(flat, '>$8<')).toBe(3)
    expect(count(flat, '5 out of 5 stars')).toBe(1)
    expect(count(flat, 'Watson, web developer')).toBe(1)
    expect(count(flat, 'Junior Barber')).toBe(3)
    // The three service names each ship twice (card + footer link column).
    for (const name of ['Smooth Shave', 'Beard Triming', 'Haircut Styles']) {
      expect(count(flat, name)).toBe(2)
    }
    expect(count(flat, 'I&#x27;m available for commissions')).toBe(1)
    expect(count(flat, 'All rights reserved | Buzz')).toBe(1)
    expect(count(flat, 'Copyright ©')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled).
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map (measured): wordmark/Home links, the hero + navbar
    // appointment pills, the footer columns — no root links, no dead `#`.
    expect(count(html, 'href="#appointment"')).toBe(2)
    expect(count(html, 'href="#home"')).toBe(4)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#services"')).toBe(5)
    expect(count(html, 'href="#pricing"')).toBe(2)
    expect(count(html, 'href="#barbers"')).toBe(1)
    expect(count(html, 'href="#testimonial"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(5)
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
    // name may appear ANYWHERE under apps/buzz/, test files included.)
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
    // lightningcss minifier shortens the grays — measured).
    for (const token of ['#eb592d', '#c94a24', '#f4815e', '#fdf9f6']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-ink:#222')
    expect(css).toContain('--color-mist:#777')
    expect(css).toMatch(/--font-display:"Yeseva One"/)
    expect(css).toMatch(/--font-sans:"Lato"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(24)
    // Three seeded photos (hero + about + testimonial), never copied assets;
    // no island rides an <img>, so Astro preloads nothing.
    expect(count(html, '<img')).toBe(3)
    expect(count(html, 'picsum.photos/seed/buzz-')).toBe(3)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference authors none
    // Geometry: 15 inline SVGs (14 static + the island hamburger), 7 circles
    // (Scissors services + footer = 4, Clock about + footer = 2, Sparkles
    // dot = 1), no rects (this design ships none); the three social marks
    // are the only filled roots, the five stars use `fill-current`.
    expect(count(html, '<svg')).toBe(15)
    expect(count(html, '<circle')).toBe(7)
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    expect(count(html, 'fill-current')).toBe(5)
    // The hero pill ships the shared ButtonLink primary/md `cn()` merge
    // result verbatim (computed with the repo's own cn()); the island's own
    // pill merges to the h-8/sm string too (measured from the SSR output).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-none border border-brand bg-white px-10 uppercase tracking-[0.2em] text-brand transition-colors hover:bg-brand hover:text-white',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-8 text-sm hidden rounded-none border border-brand bg-white px-6 uppercase tracking-[0.2em] text-brand hover:bg-brand hover:text-white lg:inline-flex',
      ),
    ).toBe(1)
    // Entity profile: no authored ampersand, two text-node apostrophes in
    // the appointment blurb (the hero alt apostrophe ships raw in its
    // attribute), one raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(2)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
