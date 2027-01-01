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
 * scratch census script (`amber-census.mjs` + `amber-census2.mjs` +
 * `amber-census3.mjs`) before this file was written.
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
  /** flat copy starting at <body> — for document-order assertions */
  let body = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    body = flat.slice(flat.indexOf('<body'))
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
    expect(html).toContain('<title>Amber — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(flat, 'a free barber shop template with a hero, about section, price-list services'),
    ).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(
        html,
        'family=Playfair+Display:wght@400;600;700;800&family=Roboto:wght@300;400;500;700',
      ),
    ).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the reference conditionally renders the mobile nav (client-only).
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0) // client-only

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script: the reference persists nothing.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly two client:load islands — Navbar and Newsletter', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // both islands take no props
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Newsletter.')).toBe(1)
    // SSR states: the mobile menu ships closed — no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, '>☾<')).toBe(1) // dark not yet toggled
    expect(count(flat, '>☀<')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened
    // The Newsletter island SSRs its INITIAL state: the form, not success.
    expect(count(flat, 'Thanks for subscribing!')).toBe(0)
    expect(count(flat, 'A valid email address is required.')).toBe(0)
    expect(count(flat, 'aria-invalid="false"')).toBe(1) // untouched input
    expect(count(flat, 'role="alert"')).toBe(0)
  })

  it('composes seven bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(7)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'gallery',
      'team',
      'contact',
    ])
    // Video carries aria-label instead of an id (as in the reference);
    // the FindUs band owns `#contact`, so the footer carries NO id.
    expect(count(html, '<footer id=')).toBe(0)
    expect(count(flat, 'aria-label="Video"')).toBe(1)
    // Section markers in document order (body only — the <title> also
    // carries "Barber Shop").
    const markers = [
      'Barber Shop', // hero kicker (first body occurrence)
      'Best Barber in your Town',
      'Opening Hour',
      'About Us',
      'Experienced and Traditional Stylish Barber Shop',
      'Price List',
      'our service',
      'Work Showcase',
      'Our Gallery',
      'How we Work',
      'Watch the Video How we Work?',
      'Our Team',
      'Our Cutter Masters',
      'How to Find Us',
      'Navigation',
      'Newsletter',
      `© ${new Date().getFullYear()} Amber Barber Shop`,
    ]
    const positions = markers.map((marker) => body.indexOf(marker))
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
    expect(texts('h1')).toEqual(['Best Barber in your Town'])

    // The hero's Opening Hour card carries an h2, then the six band heads.
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    expect(texts('h2')).toEqual([
      'Opening Hour',
      'Experienced and Traditional Stylish Barber Shop',
      'our service',
      'Our Gallery',
      'Watch the Video How we Work?',
      'Our Cutter Masters',
      'How to Find Us',
    ])

    // Four cutter masters + four contact cards + the two footer widgets
    // (the Newsletter success state is client-only — never in SSR output).
    expect(html.match(/<h3[ >]/g)).toHaveLength(10)
    expect(texts('h3')).toEqual([
      'Macau Wilium',
      'Dan Jacky',
      'Luka Luka',
      'Rona Dana',
      'Location',
      'Call Us',
      'Mail Us',
      'Join With Us',
      'Navigation',
      'Newsletter',
    ])

    // Content census (every count measured against the real dist/).
    // "Barber Shop" ×3 in the body: hero kicker + the about h2 tail + the
    // © line.
    expect(count(body, 'Barber Shop')).toBe(3)
    expect(count(body, 'Professional Care')).toBe(1)
    expect(count(body, 'h-px w-10 bg-gold')).toBe(2) // the two hero rules
    expect(count(body, 'Opening Hour')).toBe(1)
    expect(count(body, 'Mon-Fri (9.00-11.00)')).toBe(1)
    expect(count(body, 'Sat (10.00-4.00)')).toBe(1)
    expect(count(body, '9.00 - 11.00')).toBe(1)
    expect(count(body, '10.00 - 4.00')).toBe(1)
    expect(count(body, 'About Us')).toBe(1)
    expect(count(body, 'Learn More')).toBe(1)
    expect(count(body, 'Price List')).toBe(1)
    expect(count(body, 'our service')).toBe(1)
    expect(count(flat, 'Make an Appointment')).toBe(2) // navbar pill + services CTA
    expect(count(flat, 'Make Appointment')).toBe(1) // FindUs CTA
    expect(count(flat, '$15')).toBe(10) // one per price row
    expect(count(flat, 'Men’s Facial')).toBe(1)
    expect(count(flat, 'Beard and moustache')).toBe(1)
    expect(count(body, 'Work Showcase')).toBe(1)
    expect(count(body, 'Our Gallery')).toBe(1)
    expect(count(body, 'How we Work')).toBe(2) // kicker + the h2 question
    expect(count(body, 'Watch the Video How we Work?')).toBe(1)
    expect(count(flat, 'Play the shop tour video')).toBe(1)
    expect(count(flat, 'book now')).toBe(1)
    expect(count(body, 'Our Team')).toBe(1)
    expect(count(body, 'Our Cutter Masters')).toBe(1)
    // Team names appear twice: the h3 and the portrait alt.
    for (const name of ['Macau Wilium', 'Dan Jacky', 'Luka Luka', 'Rona Dana']) {
      expect(count(flat, name)).toBe(2)
    }
    expect(count(body, 'How to Find Us')).toBe(1)
    for (const card of ['Location', 'Call Us', 'Mail Us', 'Join With Us']) {
      expect(count(flat, card)).toBe(1)
    }
    expect(count(body, '200, A-block, Green road, USA')).toBe(3) // findus card + footer blurb + footer row
    expect(count(body, '+10 378 478 2789')).toBe(1)
    expect(count(body, 'contact@barbershop.com')).toBe(1)
    expect(count(flat, 'Navigation')).toBe(1)
    expect(count(body, 'Subscribe newsletter to get updates')).toBe(1)
    expect(count(flat, 'Your Email Address')).toBe(1)
    expect(count(flat, '>Subscribe<')).toBe(1)
    expect(count(body, '+10 367 267 2678')).toBe(1)
    expect(
      count(flat, `© ${new Date().getFullYear()} Amber Barber Shop. All rights reserved.`),
    ).toBe(1)
    for (const social of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(flat, `aria-label="${social}"`)).toBe(1)
    }
    // Anchor map (measured): navbar wordmark + navbar Home + footer
    // wordmark + footer socials ×3 + footer quick Home → #home (7);
    // navbar About + footer quick About → #about (2); navbar Services +
    // about Learn More + footer quick Services → #services (3); navbar
    // Gallery + footer quick Gallery → #gallery (2); navbar Team +
    // footer quick Team → #team (2); navbar Contact + navbar pill +
    // services CTA + video book now + FindUs CTA → #contact (5); the
    // video play button → #video (1, the reference's own no-target
    // quirk, kept byte-identical).
    expect(count(html, 'href="#home"')).toBe(7)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#services"')).toBe(3)
    expect(count(html, 'href="#gallery"')).toBe(2)
    expect(count(html, 'href="#team"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(5)
    expect(count(html, 'href="#video"')).toBe(1)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0) // the reference's socials are in-page
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/amber/, test files included.)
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

  it('ships the brand tokens, the fonts and the twelve photos', () => {
    // Tokens from the spec, present in the built stylesheet (the mist
    // token minifies #999999 → #999 — measured on the real output).
    for (const token of [
      '#ff5e13',
      '#e04e0a',
      '#bc9321',
      '#4a3600',
      '#382a03',
      '#f9f9ff',
      '#f0e9ff',
    ]) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-mist:#999')
    expect(css).toMatch(/--font-sans:"Roboto"/)
    expect(css).toMatch(/--font-display:"Playfair Display"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (orange wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(25)

    // Photography: twelve seeded photos — the hero, the about photo, the
    // six gallery tiles and the four team portraits; no local assets and
    // no CSS background-image bands.
    expect(count(html, '<img')).toBe(12)
    expect(count(html, 'picsum.photos/seed/amber-')).toBe(12)
    expect([...html.matchAll(/seed\/(amber-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'amber-hero',
      'amber-about',
      'amber-gallery-1',
      'amber-gallery-2',
      'amber-gallery-3',
      'amber-gallery-4',
      'amber-gallery-5',
      'amber-gallery-6',
      'amber-team-1',
      'amber-team-2',
      'amber-team-3',
      'amber-team-4',
    ])
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(10) // six gallery + four team
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: twenty-three inline SVGs (navbar menu, the hero Clock,
    // ten price-list Scissors, the play button, four contact icons, the
    // footer Scissors roundel + three brand marks + Phone/MapPin), the
    // circle bodies (Clock, Scissors ×2 ×10, MapPin ×2, Users head) and
    // one rect (the Mail envelope); the three brand marks and the play
    // button are the only filled roots.
    expect(count(html, '<svg')).toBe(23)
    expect(count(html, '<path')).toBe(49)
    expect(count(html, '<circle')).toBe(26)
    expect(count(html, '<rect')).toBe(1)
    expect(count(html, 'fill="currentColor"')).toBe(4)

    // Entity profile: no authored ampersands in the copy, one raw
    // display=swap on the fonts URL, no encoded apostrophes (the price
    // list's typographic apostrophe ships raw, as the reference does).
    expect(count(flat, '&amp;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
  })
})
