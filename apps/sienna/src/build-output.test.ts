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
 * scratch census script (`sienna-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Sienna — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(flat, 'a free barber shop template with a hero, about section, advance features'),
    ).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(
        html,
        'family=Josefin+Sans:wght@400;600;700&family=Roboto+Condensed:wght@300;400;500;700',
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
  })

  it('composes nine sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'features',
      'services',
      'team',
      'pricing',
      'blog',
    ])
    // Video carries aria-label instead of an id (as in the reference);
    // Testimonials carries neither; `#contact` lives on the <footer>.
    expect(count(html, '<footer id="contact"')).toBe(1)
    expect(count(flat, 'aria-label="Video"')).toBe(1)
    // Section markers in document order (body only — the <title> also
    // carries "Barber Shop").
    const markers = [
      'Welcome to Sienna',
      'We Specialize In All Phase Of Hair',
      'We Are Artist, Hair Is My Canvas',
      'Our Strength Is Your Smart Beauty',
      'View Our Work',
      'Our Services',
      'Experience Staff Change Your Look',
      'Pricing Plan',
      'Testimonials',
      'Our Blog',
      'All rights reserved | Sienna',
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
          .replace(/&ldquo;/g, '\u201c')
          .replace(/&rdquo;/g, '\u201d')
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['We Specialize In All Phase Of Hair'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    expect(texts('h2')).toEqual([
      'We Are Artist, Hair Is My Canvas',
      'Our Strength Is Your Smart Beauty',
      'View Our Work',
      'Our Services',
      'Experience Staff Change Your Look',
      'Pricing Plan',
      'Testimonials',
      'Our Blog',
    ])

    // Four feature cards + three service cards + two team members + three
    // pricing tiers + three blog cards + three footer widgets (the
    // Newsletter success state is client-only — never in the SSR output).
    expect(html.match(/<h3[ >]/g)).toHaveLength(18)
    expect(texts('h3')).toEqual([
      'Best Place',
      'Best Equipment',
      'Modern Style',
      'Expert Staff',
      'Stylish Hair Cut',
      'Cut & Hair Style',
      'Color & Hair Wash',
      'Daniel Mateno',
      'Julian Parsian',
      'Basic Hair Cut',
      'Standard Hair Cut',
      'Ultimate Hair Cut',
      'Make The Most Of Your Locks',
      'Chic They Work Any Occassion',
      'Easy Hairstyles For GirlHair',
      'Quick Links',
      'Contact Us',
      'Newsletter',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(body, 'Welcome to Sienna')).toBe(1)
    expect(count(body, 'Advance Feature')).toBe(1)
    expect(count(body, 'What We Do')).toBe(1)
    expect(count(body, 'Our Team')).toBe(1)
    expect(count(body, 'Choose Your Favorite Package')).toBe(1)
    expect(count(body, 'What Clients Say')).toBe(1)
    expect(count(body, 'Read The Latest Hair Style News')).toBe(1)
    expect(count(body, 'Intro Video')).toBe(1)
    expect(count(flat, 'Book Now')).toBe(5) // navbar pill + hero + services ×3
    expect(count(flat, 'Learn More')).toBe(2) // hero + about
    expect(count(flat, 'Order Now')).toBe(3) // one per pricing tier
    expect(count(flat, 'Read More')).toBe(3)
    expect(count(flat, 'Subscribe')).toBe(1)
    for (const row of ['$79.00', '$89.00', '$99.00']) {
      expect(count(body, row)).toBe(1)
    }
    // Team names appear twice: the h3 and the portrait alt.
    for (const name of ['Daniel Mateno', 'Julian Parsian']) {
      expect(count(flat, name)).toBe(2)
    }
    expect(count(flat, 'Nihare Edersen')).toBe(1)
    expect(count(flat, 'Marco Bentley')).toBe(1)
    expect(count(body, '659, Rocky beach bullevard')).toBe(1)
    expect(count(body, '+44 6532 986 652')).toBe(1)
    expect(count(body, 'contact@siennabarber.com')).toBe(1)
    expect(
      count(flat, `Copyright © ${new Date().getFullYear()} All rights reserved | Sienna`),
    ).toBe(1)
    for (const feature of [
      'Best Place',
      'Best Equipment',
      'Modern Style',
      'Expert Staff',
      'Make The Most Of Your Locks',
      'Chic They Work Any Occassion',
      'Easy Hairstyles For GirlHair',
    ]) {
      expect(count(body, feature)).toBe(1)
    }
    // Anchor map (measured): navbar wordmark + navbar Home + footer wordmark
    // → #home (3); navbar About + hero Learn More + footer About → #about
    // (3); navbar Services + about Learn More + footer Services → #services
    // (3); navbar Team + footer Team → #team (2); navbar Contact + footer
    // socials ×3 + Order Now ×3 → #contact (7); navbar Pricing + navbar
    // pill + hero Book Now + services ×3 + footer Pricing → #pricing (7);
    // footer Blog + Read More ×3 → #blog (4); the video play button →
    // #video (1, the reference's own no-target quirk, kept byte-identical);
    // #features carries no inbound link (0).
    expect(count(html, 'href="#home"')).toBe(3)
    expect(count(html, 'href="#about"')).toBe(3)
    expect(count(html, 'href="#services"')).toBe(3)
    expect(count(html, 'href="#team"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(7)
    expect(count(html, 'href="#pricing"')).toBe(7)
    expect(count(html, 'href="#blog"')).toBe(4)
    expect(count(html, 'href="#video"')).toBe(1)
    expect(count(html, 'href="#features"')).toBe(0)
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
    // name may appear ANYWHERE under apps/sienna/, test files included.)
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

  it('ships the brand tokens, the fonts and the seven photos', () => {
    // Tokens from the spec, present in the built stylesheet (the mist
    // token minifies #999999 → #999 — measured on the real output).
    for (const token of ['#99513a', '#7e4230', '#3a414e', '#2b313c', '#fff9f7']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-mist:#999')
    expect(css).toMatch(/--font-sans:"Roboto Condensed"/)
    expect(css).toMatch(/--font-display:"Josefin Sans"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (rust wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(25)

    // Photography: seven seeded photos — the hero, the about photo, the
    // two lazy team portraits and the three lazy blog cards; no local
    // assets and no CSS background-image bands.
    expect(count(html, '<img')).toBe(7)
    expect(count(html, 'picsum.photos/seed/sienna-')).toBe(7)
    expect([...html.matchAll(/seed\/(sienna-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'sienna-hero',
      'sienna-about',
      'sienna-team-1',
      'sienna-team-2',
      'sienna-blog-1',
      'sienna-blog-2',
      'sienna-blog-3',
    ])
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(5) // two team + three blog
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: sixteen inline SVGs (navbar menu, four feature icons, the
    // play button, three service icons, footer Scissors roundel + three
    // brand marks + MapPin/Phone/Mail), fourteen circles (Scissors ×2 in
    // the feature card and ×2 in the footer roundel, Award, UserCheck,
    // Sparkles, Palette ×4, MapPin), one rect (the Mail envelope); the
    // three brand marks and the play button are the only filled roots —
    // the Palette dots carry fill="currentColor" too (4 + 4 = 8).
    expect(count(html, '<svg')).toBe(16)
    expect(count(html, '<path')).toBe(30)
    expect(count(html, '<circle')).toBe(14)
    expect(count(html, '<rect')).toBe(1)
    expect(count(html, 'fill="currentColor"')).toBe(8)

    // Entity profile: four authored ampersands in the copy (two service
    // titles, two pricing features), two typed quote marks per testimonial,
    // no encoded apostrophes, one raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(4)
    expect(count(html, '&ldquo;')).toBe(2)
    expect(count(html, '&rdquo;')).toBe(2)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
