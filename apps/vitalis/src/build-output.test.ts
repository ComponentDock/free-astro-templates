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
 * scratch census script (`vitalis-census.mjs` + `vitalis-svg.mjs`) before
 * this file was written.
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
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped, entity-decoded body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/\s+/g, ' ')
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
    expect(html).toContain('<title>Vitalis — Medical &amp; Cosmetic Surgery Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free medical &amp; cosmetic surgery template with a photo hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Poppins:wght@300;400;500;600;700')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<footer id="contact"')).toBe(1) // the footer owns #contact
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

  it('ships exactly three client:load islands in their SSR default states', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // no island takes props
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/ConsultationForm.')).toBe(1)
    expect(count(html, '/_astro/NewsletterForm.')).toBe(1)

    // Navbar SSR: the mobile menu ships closed and dark mode off — no
    // client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, '>☾<')).toBe(1) // dark not yet toggled
    expect(count(flat, '>☀<')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened

    // ConsultationForm SSR: the form only (the success swap is client-only).
    expect(count(flat, 'aria-label="Appointment form"')).toBe(1)
    expect(count(html, '<form')).toBe(2) // appointment + newsletter
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<option')).toBe(5) // placeholder + four services
    expect(count(html, 'selected=""')).toBe(1) // the placeholder option
    expect(count(html, 'required=""')).toBe(5) // 3 fields + select + newsletter
    expect(count(flat, 'Thank you!')).toBe(0)
    expect(count(flat, 'Thank you for subscribing!')).toBe(0)
  })

  it('composes six bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(6)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'doctors',
      'blog',
    ])
    // ChooseUs carries an aria-label instead of an id (as in the
    // reference); the footer owns `#contact`.
    expect(count(flat, 'aria-label="Consultation"')).toBe(1)
    expect(count(flat, 'aria-label="Why choose us"')).toBe(1)
    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/; "Body procedures" first
    // occurs in the island's SSR select, before the choose-us band.
    const markers = [
      'Medical & Cosmetic Surgery', // hero kicker
      "Take the world's best quality Treatment",
      'Contact us', // hero CTA
      'Welcome to Vitalis', // consultation kicker
      'Consultation',
      'Find Best Doctors With VITALIS',
      '30 Years of experience',
      'Watch how we work', // left column, before the form card
      'Book an Appointment', // form h3 (island SSR)
      'Body procedures', // select placeholder option (island SSR)
      'Why choose us',
      'Offer for you', // choose-us h2
      'Advanced equipment',
      'Our services',
      'From routine care',
      'Our Team',
      'Our Expert Doctors',
      'Meet the specialists',
      'From the blog',
      'Skin care tips',
      "Here's how you can get a natural glow",
      'View all news',
      'Subscribe', // footer widget
      'Company',
      'Quick links',
      'Contact Us',
      'Los Angeles Gournadi, 1230 Bariasl',
      'Vitalis Clinic. All rights reserved.', // © bar
      'Component Dock',
    ]
    const positions = markers.map((marker) => text.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure and content', () => {
    const texts = (tag: string) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) =>
        (match[1] ?? '')
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&apos;/g, "'")
          .replace(/&#39;/g, "'")
          .replace(/&#x27;/g, "'")
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(["Take the world's best quality Treatment"])

    // Consultation, choose-us, services, doctors, blog.
    expect(html.match(/<h2[ >]/g)).toHaveLength(5)
    expect(texts('h2')).toEqual([
      'Consultation',
      'Offer for you',
      'Offer for you',
      'Our Expert Doctors',
      'Skin care tips',
    ])

    // Form h3 + 4 features + 4 procedures + 3 doctors + 3 posts +
    // 4 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(19)
    expect(texts('h3')).toEqual([
      'Book an Appointment',
      'Advanced equipment',
      'Qualified doctors',
      'Certified services',
      'Emergency care',
      'Body procedures',
      'Facial Procedures',
      'Breast procedures',
      'Skin care & Beauty',
      'Caroline Grant',
      'Dr. Maria Angel',
      'Nathan Mullins',
      "Here's how you can get a natural glow this party season",
      'Get better skin with these top 10 tips for skin care',
      '8 Ways to Save Your Skin if You Exercise Outside This Winter',
      'Subscribe',
      'Company',
      'Quick links',
      'Contact Us',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(text, 'VITALIS')).toBe(1)
    expect(count(text, 'John Doe')).toBe(3)
    expect(count(text, 'Dec 06, 2030')).toBe(3)
    expect(count(text, 'Plastic surgeon')).toBe(3)
    for (const name of ['Caroline Grant', 'Dr. Maria Angel', 'Nathan Mullins']) {
      expect(count(text, name)).toBe(1)
      expect(count(flat, name)).toBe(2) // + the portrait alt
    }
    expect(count(text, 'Skin care & Beauty')).toBe(2) // select option + h3
    expect(count(text, 'Face & Neck')).toBe(1)
    expect(count(flat, 'alt="Skin care &amp; Beauty"')).toBe(1)
    expect(count(text, 'Support@gmail.com')).toBe(1)
    expect(count(text, '1-677-124-44227')).toBe(1)
    expect(count(text, 'Book appointment')).toBe(1)
    expect(count(text, 'View all news')).toBe(1)
    expect(count(text, 'Select a service')).toBe(1)
    expect(count(flat, 'placeholder="Your name"')).toBe(1)
    expect(count(flat, 'placeholder="Your phone number"')).toBe(1)
    expect(count(flat, 'placeholder="Your email"')).toBe(1)
    expect(count(flat, 'placeholder="Email"')).toBe(1)
    expect(count(flat, 'aria-label="Play video"')).toBe(1) // inert play button
    expect(count(flat, 'alt="Modern medical clinic"')).toBe(1)
    expect(count(text, 'Appointment')).toBe(2) // navbar pill + form h3
    expect(count(flat, 'Appointment')).toBe(3) // + aria-label="Appointment form"
    for (const social of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(flat, `aria-label="${social}"`)).toBe(1)
    }
    // Anchor map (measured): navbar wordmark + navbar Home + footer
    // wordmark + footer Company ×5 → #home (11); navbar About → #about;
    // navbar Services + footer Quick links ×5 → #services (6); navbar
    // Doctors → #doctors; navbar Blog + View all news → #blog (2);
    // navbar Appointment pill + hero Contact us + navbar Contact →
    // #contact (3).
    expect(count(html, 'href="#home"')).toBe(11)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(6)
    expect(count(html, 'href="#doctors"')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(3)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/vitalis/, test files included.)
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
    // token minifies #666666 → #666 — measured on the real output).
    for (const token of ['#13a2b7', '#0d7f91', '#785028', '#111111', '#f8f9fa']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-mist:#666')
    expect(css).toMatch(/--font-sans:"Poppins"/)
    expect(css).toMatch(/--font-display:"Poppins"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (teal wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(24)

    // Photography: twelve seeded photos — the hero, the services band, four
    // procedure cards, three doctor portraits and three blog cards; no
    // local assets, no lazy attributes (the reference ships none) and no
    // CSS background-image bands.
    expect(count(html, '<img')).toBe(12)
    expect(count(html, 'picsum.photos/seed/vitalis-')).toBe(12)
    expect([...html.matchAll(/seed\/(vitalis-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'vitalis-hero',
      'vitalis-band',
      'vitalis-body',
      'vitalis-facial',
      'vitalis-breast',
      'vitalis-skin',
      'vitalis-doc1',
      'vitalis-doc2',
      'vitalis-doc3',
      'vitalis-post1',
      'vitalis-post2',
      'vitalis-post3',
    ])
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(css + html, 'background-image')).toBe(0)

    // Geometry: twenty inline SVGs (island Menu + Calendar + Send, the
    // consultation Play, four choose-us glyphs, six blog meta glyphs, three
    // footer contact glyphs and the three brand marks); the circle bodies
    // (Stethoscope earpiece, Award medallion, three User heads, MapPin
    // pin) and the rect bodies (island Calendar, three CalendarDays, the
    // Mail envelope); the three brand marks are the only filled roots.
    expect(count(html, '<svg')).toBe(20)
    expect(count(html, '<path')).toBe(54)
    expect(count(html, '<circle')).toBe(6)
    expect(count(html, '<rect')).toBe(5)
    expect(count(html, 'fill="currentColor"')).toBe(3)

    // Entity profile: eight raw `&amp;` (meta description, title, hero
    // kicker, the select option's value + label, the services photo alt,
    // the services h3, the "Face & Neck" quick link), one `&#39;` (the
    // authored blog title from the frontmatter string), eighteen `&quot;`
    // (the three islands' opts JSON ×6), zero `&apos;` / `&#x27;`, one
    // raw `display=swap` on the fonts URL.
    expect(count(flat, '&amp;')).toBe(8)
    expect(count(html, '&#39;')).toBe(1)
    expect(count(html, '&quot;')).toBe(18)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
