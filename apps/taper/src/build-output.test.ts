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
 * scratch census script (`taper-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Taper — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a photo hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(html, 'family=Oswald:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600'),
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

  it('ships exactly two client:load islands — Navbar and NewsletterForm', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime).
    for (const name of ['Navbar', 'NewsletterForm']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the closed drawer ships; no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(html, '>☾<')).toBe(1) // LIGHT default — no sun yet
    expect(count(html, '>☀<')).toBe(0)
    // The newsletter ships its untouched SSR state (the thank-you swap is
    // client-only); this design wires no other form.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(1)
    expect(count(flat, '<label ')).toBe(0)
    expect(count(html, 'required')).toBe(1) // the reference authors required
    expect(count(html, 'noValidate')).toBe(0) // the reference wires none
    expect(count(html, 'aria-invalid')).toBe(0) // no custom validation
    expect(count(flat, '>Send<')).toBe(1)
    expect(count(flat, 'aria-label="Subscribe"')).toBe(1)
    expect(count(flat, 'Thank you for subscribing')).toBe(0) // client-only
  })

  it('composes the eight sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(8)
    // The footer's `#contact` lives on the <footer> element.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'team',
      'pricing',
      'gallery',
      'testimonial',
      'blog',
    ])
    // Section markers in document order (first occurrence of each).
    const markers = [
      'Welcome to Taper Barber Shop',
      'Our Hair Style make your look elegance',
      '52 Years Of Experience In Hair cut!',
      'Professional Services',
      'Professional Teams',
      'Our Best Pricing',
      'our image gellary',
      'What Our Clients Say',
      'our recent news',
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
    expect(texts('h1')).toEqual(['Our Hair Style make your look elegance'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    expect(texts('h2')).toEqual([
      '52 Years Of Experience In Hair cut!',
      'Professional Services',
      'Professional Teams',
      'Our Best Pricing',
      'our image gellary',
      'What Our Clients Say',
      'our recent news',
    ])

    // 3 services + 4 team + 2 blog + 4 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(13)
    expect(texts('h3')).toEqual([
      'Stylish Hair Cut',
      'Body Massege',
      'Breard Style',
      'Guy C. Pulido',
      'Steve L. Nolan',
      'Edgar P. Mathis',
      'Edgar P. Mathis',
      'Footprints in Time is perfect House in Kurashiki',
      '5 Beard Styles That Never Go Out of Fashion',
      'Information',
      'Explore',
      'Newsletter',
      'Follow Us',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'make an appointment now')).toBe(1)
    expect(count(flat, 'Stylish Hair Cut')).toBe(1)
    expect(count(flat, 'Body Massege')).toBe(1)
    expect(count(flat, 'Breard Style')).toBe(1)
    expect(count(flat, 'Guy C. Pulido')).toBe(1)
    expect(count(flat, 'Steve L. Nolan')).toBe(1)
    expect(count(flat, 'Edgar P. Mathis')).toBe(2) // the reference repeats him
    expect(count(flat, 'Master Barber')).toBe(2)
    expect(count(flat, 'Color Expart')).toBe(2)
    expect(count(flat, '>$25<')).toBe(2) // left Styling + right Cut
    expect(count(flat, '>$100<')).toBe(3)
    expect(count(flat, 'Clean up')).toBe(1)
    expect(count(flat, '5 out of 5 stars')).toBe(1)
    expect(count(flat, 'JONT NICOLIN KOOK')).toBe(1)
    expect(count(flat, 'became a member')).toBe(2)
    expect(count(flat, '24 Now | Physics')).toBe(1)
    expect(count(flat, '12 Now | Grooming')).toBe(1)
    expect(count(flat, '+564 7885 3222')).toBe(1)
    expect(count(flat, 'youremail@gmail.com')).toBe(1)
    expect(count(flat, 'Subscribe now to get daily updates')).toBe(1)
    expect(count(flat, 'All rights reserved | Taper')).toBe(1)
    expect(count(flat, 'Copyright ©')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled).
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    // Anchor map (measured): the navbar wordmark + Home link, the hero and
    // navbar appointment pills, the footer columns and socials — no root
    // links, no dead `#`.
    expect(count(html, 'href="#home"')).toBe(4)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#services"')).toBe(2)
    expect(count(html, 'href="#team"')).toBe(2)
    expect(count(html, 'href="#pricing"')).toBe(2)
    expect(count(html, 'href="#gallery"')).toBe(2)
    expect(count(html, 'href="#blog"')).toBe(4)
    expect(count(html, 'href="#testimonial"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(6)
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
    // name may appear ANYWHERE under apps/taper/, test files included.)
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
    // lightningcss minifier shortens #999999 — measured as `#999`).
    for (const token of ['#d19f68', '#af804d', '#e0bb8f', '#f9f9ff']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-ink:#1d2434')
    expect(css).toContain('--color-mist:#999')
    expect(css).toMatch(/--font-display:"Oswald"/)
    expect(css).toMatch(/--font-sans:"Poppins"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(26)
    // Ten seeded photos (hero, about, gallery ×4, testimonial, blog ×2,
    // footer), never copied assets; no island rides an <img>, so Astro
    // preloads nothing; `loading="lazy"` ships on the gallery and blog
    // images exactly (6), as the reference authors it.
    expect(count(html, '<img')).toBe(10)
    expect(count(html, 'picsum.photos/seed/taper-')).toBe(10)
    expect([...html.matchAll(/seed\/(taper-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'taper-hero',
      'taper-about',
      'taper-gallery-1',
      'taper-gallery-2',
      'taper-gallery-3',
      'taper-gallery-4',
      'taper-testimonial',
      'taper-blog-1',
      'taper-blog-2',
      'taper-footer',
    ])
    expect(count(html, 'loading="lazy"')).toBe(6)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    // Geometry: 15 inline SVGs (14 static + the island hamburger), 5 circles
    // (Scissors services + footer = 4, Sparkles dot = 1), 1 rect (the Mail
    // envelope — the rects branch ships live); the three social marks are
    // the only filled roots, the five stars use `fill-current`.
    expect(count(html, '<svg')).toBe(15)
    expect(count(html, '<path')).toBe(27)
    expect(count(html, '<circle')).toBe(5)
    expect(count(html, '<rect')).toBe(1)
    expect(count(html, 'fill="currentColor"')).toBe(3)
    expect(count(html, 'fill-current')).toBe(5)
    // The hero pill ships the shared ButtonLink primary/md `cn()` merge
    // result verbatim (computed with the repo's own cn()); the island's own
    // pill merges to the h-8/sm string too (measured from the SSR output).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-none border border-brand bg-brand px-10 uppercase tracking-[0.2em] text-white transition-colors hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-8 text-sm hidden rounded-none border border-brand bg-white px-6 uppercase tracking-[0.2em] text-brand hover:bg-brand hover:text-white lg:inline-flex',
      ),
    ).toBe(1)
    // Entity profile: the reference's copy carries ONE authored ampersand
    // (static `.astro` text ships it raw, as authored) and one text-node
    // apostrophe ("city's" — also raw); the about-photo alt apostrophe
    // ships raw in its attribute; one raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(flat, '& elements')).toBe(1)
    expect(count(flat, "city's sharpest styles")).toBe(1)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
