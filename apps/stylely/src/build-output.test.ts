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
 * scratch census script (`stylely-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Stylely — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a red hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Rufina:wght@400;700&family=Roboto:wght@300;400;500;700')).toBe(1)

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

  it('ships exactly four client:load islands — Navbar, Testimonials, Appointment, NewsletterForm', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(4)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'Testimonials', 'Appointment', 'NewsletterForm']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the mobile menu ships closed, dark not toggled, the first
    // testimonial active, both forms untouched — no client-only state has run.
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
    expect(count(flat, 'M16 3a2 2 0 0 0-2 2')).toBe(1) // the Quote glyph
    expect(count(flat, 'Mosan Cameron')).toBe(1) // first testimonial active
    expect(count(flat, 'Evelyn Hart')).toBe(0) // slide 2 is client-only
    // Both island forms ship untouched: 2 forms / 2 noValidate, the five
    // appointment fields + the newsletter input all aria-invalid="false",
    // no errors, no confirmations, both selects on their placeholder option.
    expect(count(html, '<form')).toBe(2)
    expect(count(html, 'noValidate')).toBe(2)
    expect(count(flat, 'aria-invalid="false"')).toBe(6)
    expect(count(flat, 'aria-invalid="true"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'Appointment requested!')).toBe(0) // client-only
    expect(count(flat, 'Name is required.')).toBe(0) // client-only
    expect(count(flat, 'A valid email address is required.')).toBe(0) // client-only
    expect(count(flat, 'Thanks for subscribing!')).toBe(0) // client-only
    expect(count(html, 'selected=""')).toBe(2) // both placeholder options
    expect(count(html, '<option')).toBe(13) // service (4) + time (9)
    expect(count(html, '<input')).toBe(5) // 4 appointment + the newsletter
    expect(count(html, '<select')).toBe(2)
    expect(count(html, '<textarea')).toBe(1)
    expect(count(html, '<label')).toBe(8) // 7 appointment + the newsletter
  })

  it('composes nine sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'offers',
      'pricing',
      'testimonials',
      'team',
      'appointment',
      'blog',
    ])
    // `#contact` lives on the <footer> element, as in the reference.
    expect(count(html, '<footer id="contact"')).toBe(1)
    // Section markers in document order (first occurrence of each).
    const markers = [
      'Good Look Guaranteed',
      'Connect with your dream style',
      'Service Expectation',
      'What We Offer',
      'Pricing Plan',
      'What Clients Say',
      'Meet Our Artist',
      'Make an Appointment',
      'Latest Style News',
      'All rights reserved | Stylely',
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure, content and anchor map', () => {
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
    expect(texts('h1')).toEqual(['Good Look Guaranteed'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    expect(texts('h2')).toEqual([
      'Connect with your dream style',
      'Service Expectation',
      'What We Offer',
      'Pricing Plan',
      'What Clients Say',
      'Meet Our Artist',
      'Make an Appointment',
      'Latest Style News',
    ])

    // Three services + four offers + eight pricing rows + three members +
    // three blog posts + three footer widgets = 24 (the appointment
    // success h3 is client-only).
    expect(html.match(/<h3[ >]/g)).toHaveLength(24)
    expect(texts('h3')).toEqual([
      'Stylish Hair Cut',
      'Wedding Hair',
      'Color & Hair Wash',
      'Best Equipment',
      'Best Price',
      'Fitness Equipment',
      'Fitness Training',
      'Hair Cut',
      'Hair Color',
      'Hair Straight',
      'Shampoo',
      'Hair Wash',
      'Hair Shave',
      "Men's Facial",
      'Wedding Style',
      'Adam Billiard',
      'Fred Macyard',
      'Justin Stuard',
      'There Our You Divide Itseld..',
      'One Which Won Two Divide..',
      'There Our You Divide Itseld..',
      'About Us',
      'Contact us',
      'Newsletter',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Feel Like Home')).toBe(1)
    expect(count(flat, 'Good Look Guaranteed')).toBe(1)
    expect(count(flat, 'From classic cuts to modern fades')).toBe(1)
    expect(count(flat, 'Book Now')).toBe(2) // navbar pill + hero pill
    expect(count(flat, 'Contact Us')).toBe(1) // hero outline pill
    expect(count(flat, 'About Us')).toBe(2) // the about eyebrow + footer h3
    expect(count(flat, 'Stylely is where classic barbering')).toBe(1)
    expect(count(flat, 'Walk in for a trim')).toBe(1)
    expect(count(flat, 'Read More')).toBe(7) // about + 3 services + 3 blog
    expect(count(flat, 'Every service is delivered with the same care')).toBe(1)
    expect(count(flat, 'Stylish Hair Cut')).toBe(3) // h3 + option value + option text
    expect(count(flat, 'Wedding Hair')).toBe(3) // h3 + option value + option text
    expect(count(flat, 'Color &amp; Hair Wash')).toBe(3) // h3 + option value + option text
    expect(count(flat, 'More than a haircut')).toBe(1)
    for (const name of ['Best Equipment', 'Best Price', 'Fitness Equipment', 'Fitness Training']) {
      expect(count(flat, name)).toBe(1)
    }
    expect(count(flat, 'Transparent prices, no surprises')).toBe(1)
    expect(count(flat, '$10.00')).toBe(8)
    expect(count(flat, 'Wedding Style')).toBe(1)
    expect(count(flat, 'The hands behind the chair')).toBe(1)
    expect(count(flat, 'Adam Billiard')).toBe(5) // h3 + alt + three aria-labels
    expect(count(flat, 'Fred Macyard')).toBe(5)
    expect(count(flat, 'Justin Stuard')).toBe(5)
    expect(count(flat, 'Best barbershop in town')).toBe(1)
    expect(count(flat, 'Executive of FedEx')).toBe(1)
    expect(count(flat, 'Tell us which service you need')).toBe(1)
    expect(count(flat, 'Jane Smith')).toBe(1) // name placeholder
    expect(count(flat, 'jane@example.com')).toBe(2) // both form placeholders
    expect(count(flat, '(555) 123-4567')).toBe(1)
    expect(count(flat, '8 AM TO 10AM')).toBe(2) // option value + option text
    expect(count(flat, '10PM TO 12PM')).toBe(2) // option value + option text
    expect(count(html, 'type="date"')).toBe(1)
    expect(count(flat, 'Anything we should know before your visit?')).toBe(1)
    expect(count(flat, 'Trends, tips, and stories')).toBe(1)
    expect(count(flat, 'ART, ILLUSTRATION')).toBe(3)
    expect(count(flat, 'There Our You Divide Itseld..')).toBe(2)
    expect(count(flat, 'One Which Won Two Divide..')).toBe(1)
    expect(count(flat, 'Do you want to be even more successful?')).toBe(1)
    expect(count(flat, 'Los angeles, United States')).toBe(1)
    expect(count(flat, '659, Rocky beach bullevard, santa monica, USA')).toBe(1)
    expect(count(flat, '+44 6532 986 652')).toBe(1)
    expect(count(flat, 'Mon to Fri 9am to 6 pm')).toBe(1)
    expect(count(flat, 'Stay updated with our latest trends and offers.')).toBe(1)
    expect(count(flat, 'Your Email Address')).toBe(1)
    expect(count(flat, '>Subscribe<')).toBe(1)
    expect(count(flat, 'aria-label="Subscribe"')).toBe(0) // bare button, as in the reference
    expect(
      count(flat, `Copyright © ${new Date().getFullYear()} All rights reserved | Stylely`),
    ).toBe(1)
    expect(count(flat, '© ')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled) → #contact.
    expect(
      ['GitHub', 'X', 'LinkedIn'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    expect(count(flat, 'aria-label="Adam Billiard GitHub"')).toBe(1)
    expect(count(flat, 'aria-label="Fred Macyard X"')).toBe(1)
    expect(count(flat, 'aria-label="Justin Stuard LinkedIn"')).toBe(1)
    // Anchor map (measured): navbar wordmark + navbar Home + footer wordmark
    // → #home (3); navbar About → #about (1); navbar Services + about Read
    // More → #services (2); navbar Pricing → #pricing (1); navbar Team +
    // nine team socials → #team (10); navbar CTA + hero Book Now + three
    // service Read Mores → #appointment (5); navbar Contact + hero Contact
    // Us + footer socials ×3 → #contact (5); three blog Read Mores → #blog
    // (3). The offers/testimonials bands carry no inbound anchors and none
    // of their own. No root links, no dead `#`.
    expect(count(html, 'href="#home"')).toBe(3)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(2)
    expect(count(html, 'href="#pricing"')).toBe(1)
    expect(count(html, 'href="#team"')).toBe(10)
    expect(count(html, 'href="#appointment"')).toBe(5)
    expect(count(html, 'href="#contact"')).toBe(5)
    expect(count(html, 'href="#blog"')).toBe(3)
    expect(count(html, 'href="#offers"')).toBe(0)
    expect(count(html, 'href="#testimonials"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0) // the reference's socials are in-page
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/stylely/, test files included.)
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

  it('ships the brand tokens, the fonts, the twelve photos and the geometry', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of [
      '#f81c1c',
      '#d91414',
      '#f44a40',
      '#30383b',
      '#242b2e',
      '#f9f9ff',
      '#f0e9ff',
    ]) {
      expect(css).toContain(token)
    }
    // The mist token ships minified (`#999999` → `#999` by lightningcss).
    expect(css).toContain('--color-mist:#999')
    expect(css).toMatch(/--font-sans:"Roboto"/)
    expect(css).toMatch(/--font-display:"Rufina"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (red wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(28)

    // Photography: twelve seeded photos — the hero, the about photo, four
    // lazy offers, three lazy team portraits and three lazy blog cards —
    // no local assets and no CSS background-image bands.
    expect(count(html, '<img')).toBe(12)
    expect(count(html, '<img') === (html.match(/<img[^>]*alt=/g) ?? []).length).toBe(true)
    expect(count(html, 'picsum.photos/seed/stylely-')).toBe(12)
    expect([...html.matchAll(/seed\/(stylely-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'stylely-hero',
      'stylely-about',
      'stylely-offer-1',
      'stylely-offer-2',
      'stylely-offer-3',
      'stylely-offer-4',
      'stylely-team-1',
      'stylely-team-2',
      'stylely-team-3',
      'stylely-blog-1',
      'stylely-blog-2',
      'stylely-blog-3',
    ])
    expect(count(html, 'loading="lazy"')).toBe(10) // offers + team + blog
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(html, 'background-image')).toBe(0)

    // Geometry: 24 inline SVGs (navbar menu, quote + two testimonial
    // chevrons, the appointment calendar, three service glyphs, nine team
    // brand marks, footer scissors + three brand marks + MapPin/Phone/Mail),
    // 9 circles (scissors ×4, palette dots ×4, mapPin dot), 2 rects (the
    // Mail envelope in static markup AND the CalendarCheck body in island
    // markup — BOTH rect sites live in real markup); the twelve brand marks
    // are the only filled roots (16 `fill="currentColor"` = 12 brand roots
    // + 4 palette dots).
    expect(count(html, '<svg')).toBe(24)
    expect(count(html, '<path')).toBe(36)
    expect(count(html, '<circle')).toBe(9)
    expect(count(html, '<rect')).toBe(2)
    expect(count(html, 'fill="currentColor"')).toBe(16)

    // Entity profile: three authored ampersands in the copy (the service
    // heading ships h3 + option value + option text, all escaped), one
    // numeric apostrophe ("Men's Facial" — Astro escapes text quotes), no
    // hex-quote form, one raw display=swap on the fonts URL.
    expect(count(flat, '&amp;')).toBe(3)
    expect(count(html, '&#39;')).toBe(1)
    expect(count(html, "Men's Facial")).toBe(0) // escaped, see above
    expect(count(html, 'Men&#39;s Facial')).toBe(1)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
