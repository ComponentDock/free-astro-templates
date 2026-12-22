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
 * scratch census script (`torquely-census.mjs` + `torquely-probe2.mjs`)
 * before this file was written.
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
    expect(html).toContain('<title>Torquely — Car Repair Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free car repair service template')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Poppins:wght@400;500;600;700;800')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The island's Primary nav only — the drawer is client-only state (the
    // reference conditionally renders it) and the footer carries no navs.
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    // Two inline scripts (the island loader + the island runtime polyfill),
    // no head theme script, no classic external script tags.
    expect(html.match(/<script(?![^>]*\bsrc=)[^>]*>/g) ?? []).toHaveLength(2)
    expect(html.match(/<script[^>]*\bsrc=/g) ?? []).toHaveLength(0)
  })

  it('ships exactly four client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(4)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'Hero', 'Testimonials', 'Appointment']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Four island opts/props JSONs × 6 quotes each = 24.
    expect(count(html, '&quot;')).toBe(24)
    // SSR states: the drawer does not ship (client-only conditional), the
    // form ships unvalidated, and no client-only state has run.
    expect(count(flat, 'id="mobile-menu"')).toBe(0)
    expect(count(flat, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(flat, 'aria-label="Close menu"')).toBe(0)
    expect(count(flat, 'aria-label="Open menu"')).toBe(1) // the hamburger
    expect(count(flat, 'aria-expanded')).toBe(0) // the reference wires none
    expect(count(flat, 'aria-pressed')).toBe(0)
    expect(count(flat, 'role="dialog"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    // Both carousels ship their dot rows: 2 hero + 3 testimonial dots, the
    // active one of each carrying aria-current="true".
    expect(count(flat, 'aria-current="true"')).toBe(2)
    expect(count(flat, 'aria-current="false"')).toBe(3)
    expect(count(flat, 'aria-live')).toBe(0)
    // Light default: the toggle reads "Dark mode"; no confirmation has run.
    expect(count(flat, '>Dark mode<')).toBe(1)
    expect(count(flat, '>Light mode<')).toBe(0)
    expect(count(flat, 'Booking confirmed')).toBe(0)
    for (const id of [
      'appt-service',
      'appt-name',
      'appt-vehicle',
      'appt-date',
      'appt-time',
      'appt-message',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'type="date"')).toBe(1)
    expect(count(html, 'type="time"')).toBe(1)
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<option')).toBe(4) // placeholder + three services
    expect(count(html, 'selected=')).toBe(1) // the controlled empty option
    expect(count(html, '<textarea')).toBe(1)
    expect(count(html, 'placeholder="John Smith"')).toBe(1)
    expect(count(html, 'placeholder="ABC-1234"')).toBe(1)
    expect(count(html, 'placeholder="Tell us about the issue"')).toBe(1)
    // The four social roundels ship their accessible names in BOTH the
    // navbar island and the static footer.
    for (const name of ['Facebook', 'Twitter', 'Instagram', 'Dribbble']) {
      expect(count(flat, `aria-label="${name}"`)).toBe(2)
    }
    // Carousel dot labels (all four measured).
    expect(count(flat, 'aria-label="Go to slide 1"')).toBe(1)
    expect(count(flat, 'aria-label="Go to slide 2"')).toBe(1)
    expect(count(flat, 'aria-label="Go to testimonial 1"')).toBe(1)
    expect(count(flat, 'aria-label="Go to testimonial 3"')).toBe(1)
  })

  it('ships the reference headings, sections and copy in document order', () => {
    expect(count(html, '<h1')).toBe(1)
    expect(html).toContain(
      '<h1 class="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-6xl">Make your car last longer</h1>',
    )
    // 11 h2: eight static/island section headings + the footer's three.
    // The intro strip's h2 carries its muted span inline.
    const h2s = [...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1])
    expect(h2s).toEqual([
      'Are you ready? <span class="font-semibold text-white/80">Let\'s repair it now!</span>',
      'Our car services',
      'We help more than 45 years serving customer car',
      'Free Consultation',
      'Happy Clients &amp; Feedbacks',
      'Latest news from our blog',
      'Pricing',
      'Done Projects',
      'Services',
      'Contact information',
      'Business Hours',
    ])
    // 18 h3: 6 services + 3 values + 3 blog titles + 4 plans + 2 footer
    // hour blocks (the blog titles ship their anchor markup inside).
    const h3s = [...flat.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((m) => m[1])
    expect(h3s).toHaveLength(18)
    expect(h3s.slice(0, 6)).toEqual([
      'Oil change',
      'Tire Change',
      'Batteries',
      'Engine Repair',
      'Tow Truck',
      'Car Maintenance',
    ])
    expect(h3s.slice(6, 9)).toEqual(['Our Mission', 'Our Vision', 'Our Value'])
    expect(h3s.slice(9, 12)).toHaveLength(3)
    for (const title of h3s.slice(9, 12)) {
      expect(title).toContain('<a href="#blog"')
      expect(title).toContain('Best wheel alignment &amp; air conditioning')
    }
    expect(h3s.slice(12, 16)).toEqual(['First PMS', 'Engine Diagnostics', 'Tow Truck', 'Car Wash'])
    expect(h3s.slice(16)).toEqual(['Opening Days:', 'Vacations:'])
    // Nine ids in document order (the intro strip carries an aria-label and
    // no id; the footer's id lives on the <footer>, not a <section>).
    const sections = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    expect(sections).toEqual([
      'home',
      'services',
      'about',
      'stats',
      'appointment',
      'testimonials',
      'blog',
      'pricing',
      'projects',
    ])
    expect(count(html, '<section')).toBe(10)
    expect(count(html, 'aria-label="Ready to repair"')).toBe(1)
    // Copy markers (all counts pre-measured).
    expect(count(flat, 'Address: 721 New York NY 10016')).toBe(1)
    expect(count(flat, 'Call us: (+01) 123 456 7890')).toBe(1)
    expect(count(flat, 'We are best car repair services')).toBe(1)
    expect(count(flat, '>Book an appointment<')).toBe(1)
    expect(count(flat, '>Book an Appointment<')).toBe(1)
    expect(count(flat, "Let's repair it now!")).toBe(1)
    expect(count(flat, 'We offer Services')).toBe(1)
    expect(count(flat, 'Even the all-powerful Pointing')).toBe(6)
    expect(count(flat, '>Read more')).toBe(6)
    expect(count(flat, 'Welcome to Torquely')).toBe(1)
    for (const label of [
      'Years of Experienced',
      'Project completed',
      'Happy Customers',
      'Award Winning',
    ]) {
      expect(count(flat, label)).toBe(1)
    }
    expect(count(flat, '>45<')).toBe(1) // the four stats counters
    expect(count(flat, '>8500<')).toBe(1)
    expect(count(flat, '>2342<')).toBe(1)
    expect(count(flat, '>30<')).toBe(1)
    expect(count(flat, 'Free Consultation')).toBe(1)
    expect(count(flat, 'Testimonies')).toBe(1)
    expect(count(flat, 'Roger Scott')).toBe(2) // name + portrait alt
    expect(count(flat, 'Marketing Manager')).toBe(1)
    expect(count(flat, 'Posted by John doe · 24 February 2020')).toBe(3)
    expect(count(flat, 'blind texts. 1')).toBe(1)
    expect(count(flat, 'blind texts. 2')).toBe(1)
    expect(count(flat, 'blind texts. 3')).toBe(1)
    expect(count(flat, '>Get Started<')).toBe(4)
    for (const price of ['78.98', '83.75', '85.00', '30.50']) {
      expect(count(flat, price)).toBe(1)
    }
    expect(count(flat, 'Engine Testing Complated')).toBe(2) // alt + overlay title
    expect(count(flat, 'Change Oil Completed')).toBe(2)
    expect(count(flat, 'Tire Change')).toBe(4) // service card + plan + footer link + project
    expect(count(flat, '203 Fake St. Mountain View')).toBe(1)
    expect(count(flat, '+2 392 3929 210')).toBe(1)
    expect(count(flat, 'info@yourdomain.com')).toBe(1)
    expect(count(flat, 'Monday – Friday : 9am to 20pm')).toBe(1)
    expect(count(flat, 'Saturday : 9am to 17pm')).toBe(1)
    expect(count(flat, 'All Sunday Days')).toBe(1)
    expect(count(flat, 'All Official Holidays')).toBe(1)
    expect(count(flat, '© 2026 Torquely. All rights reserved.')).toBe(1)
    expect(count(flat, 'Send message')).toBe(1) // the button text follows the Send glyph
    expect(count(flat, '>Select services<')).toBe(2) // the visible label + the placeholder option
    expect(count(html, '>Change Oil<')).toBe(1) // the option element
  })

  it('ships only resolving anchors, the Component Dock credit and a clean entity profile', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    // Anchor map (pre-measured): every link resolves to a real section.
    expect(count(html, 'href="#home"')).toBe(2) // navbar brand + Home link
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(13) // nav + 6 read-more + 6 footer
    expect(count(html, 'href="#projects"')).toBe(5) // nav + 4 cards
    expect(count(html, 'href="#blog"')).toBe(4) // nav + 3 post titles
    expect(count(html, 'href="#contact"')).toBe(9) // nav + 4 top-bar + 4 footer socials
    expect(count(html, 'href="#appointment"')).toBe(1) // the intro strip CTA
    // The credit is the only external anchor besides the fonts, with the
    // reference's space intact between the text and the link.
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    // External hosts: fonts, the SVG namespace, picsum and the credit only.
    const externals = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(externals.sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
      'www.w3.org',
    ])
    // Entity profile (pre-measured): six `&amp;` (the island-escaped
    // "Happy Clients & Feedbacks" + five authored static entities), the
    // fonts href keeps the raw `&display=swap`, and React SSR escapes the
    // islands' inline-style url('…') quotes to `&#x27;` (hero ×2 +
    // appointment ×1 = 6) while the static bands ship raw apostrophes
    // (the intro strip's "Let's" + the stats background url pair = 3).
    expect(count(html, '&amp;')).toBe(6)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(6)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, "'")).toBe(3)
  })

  it('ships the reference geometry and glyphs with no icon package', () => {
    // 31 svgs: 7 island renders (navbar mapPin + phone + menu + 4 brand
    // marks), 2 island renders (quote + send), 12 static service renders
    // (6 icons + 6 chevrons), 1 intro-strip wrench and 9 footer renders
    // (mapPin + phone + mail + 2 clocks + 4 brand marks).
    expect(count(html, '<svg')).toBe(31)
    expect(count(html, '<path')).toBe(50)
    expect(count(html, '<circle')).toBe(10) // mapPin 2 + cog 2 + truck 2 + disc 2 + clock 2
    expect(count(html, '<rect')).toBe(1) // mail
    expect(count(html, 'fill="none"')).toBe(33) // 23 lucide roots + 10 circles
    expect(count(html, 'fill="currentColor"')).toBe(8) // the brand marks
    // Lucide glyph usage (paths, pre-measured).
    expect(count(html, 'M4 5h16')).toBe(1) // menu (hamburger)
    expect(count(html, 'M18 6 6 18')).toBe(0) // X — drawer is client-only
    expect(count(html, 'M20 10c0 4.993-5.539')).toBe(2) // mapPin (top bar + footer)
    expect(count(html, 'M13.832 16.568a1 1 0 0 0 1.213')).toBe(2) // phone
    expect(count(html, 'M14.7 6.3a1 1 0 0 0 0 1.4')).toBe(2) // wrench (strip + services)
    expect(count(html, 'M12 22a7 7 0 0 0 7-7')).toBe(1) // droplet
    expect(count(html, 'm11 7-3 5h4l-3 5')).toBe(1) // battery-charging
    expect(count(html, 'M11 10.27 7 3.34')).toBe(1) // cog
    expect(count(html, 'M14 18V6a2 2 0 0 0-2-2H4')).toBe(1) // truck
    expect(count(html, 'm9 18 6-6-6-6')).toBe(6) // chevron (6 read-more links)
    expect(count(html, 'M16 3a2 2 0 0 0-2 2')).toBe(1) // quote (the testimonial's Quote glyph)
    expect(count(html, 'M14.536 21.686a.5.5 0 0 0 .937')).toBe(1) // send
    expect(count(html, 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7')).toBe(1) // mail
    expect(count(html, 'M12 6v6l4 2')).toBe(2) // clock (two hours rows)
    expect(count(html, 'r="10"')).toBe(3) // disc r=10 + two clock bodies
    expect(count(html, 'width="20"')).toBe(1) // the mail rect
    // The four inline brand marks, twice each (navbar + footer).
    for (const mark of [
      'M24 12.073c0-6.627',
      'M18.901 1.153h3.68',
      'M12 2.163c3.204',
      'M12 24C5.385 24',
    ]) {
      expect(count(html, mark)).toBe(2)
    }
  })

  it('ships the seeded photography, the brand stylesheet and the light default', () => {
    // 9 <img> (about 1 + blog 3 + projects 4 + testimonial 1) + 4 CSS
    // background-image bands (hero slide layers ×2 + stats + appointment)
    // = 13 picsum references; the reference authors every <img> with
    // loading="lazy".
    expect(count(html, '<img')).toBe(9)
    expect(count(html, 'picsum.photos')).toBe(13)
    expect(count(html, 'loading="lazy"')).toBe(9)
    expect(count(html, 'background-image')).toBe(4)
    expect(count(html, 'background-image: url(')).toBe(1) // the static stats band
    expect(count(html, 'background-image:url(')).toBe(3) // React island styles
    expect(count(html, 'rel="preload"')).toBe(0)
    // Built stylesheet: the brand palette ships, the shared indigo scale and
    // Inter do not (Poppins re-declared over the shared default), and the
    // class-based dark variant is compiled.
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#f79f24')).toBeGreaterThanOrEqual(1) // brand
    expect(count(css, '#d97f0d')).toBeGreaterThanOrEqual(1) // brand-dark
    expect(count(css, '#064acb')).toBeGreaterThanOrEqual(1) // accent
    expect(count(css, '#212529')).toBeGreaterThanOrEqual(1) // ink + coal
    expect(count(css, '#6c757d')).toBeGreaterThanOrEqual(1) // mist
    expect(count(css, '#f8f9fa')).toBeGreaterThanOrEqual(1) // paper
    expect(count(css, '#6366f1')).toBe(0) // shared indigo absent
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, 'Poppins')).toBeGreaterThanOrEqual(1)
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1)
  })
})
