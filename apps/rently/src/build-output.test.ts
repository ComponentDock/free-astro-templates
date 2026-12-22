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
 * scratch census script (`rently-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Rently — Car Rental Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free car rental template')).toBe(1)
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

  it('ships exactly one client:load island and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1) // the island takes no props
    expect(count(html, 'component-export="default"')).toBe(1)
    // One named chunk for the Navbar island (plus the shared React runtime).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    // One island opts/props JSON × 6 quotes = 6.
    expect(count(html, '&quot;')).toBe(6)
    // SSR states: the drawer does not ship (client-only conditional) and no
    // client-only state has run.
    expect(count(flat, 'id="mobile-menu"')).toBe(0)
    expect(count(flat, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(flat, 'aria-label="Close menu"')).toBe(0)
    expect(count(flat, 'aria-label="Open menu"')).toBe(1) // the hamburger
    expect(count(flat, 'aria-expanded')).toBe(0) // the reference wires none
    expect(count(flat, 'aria-pressed')).toBe(0)
    expect(count(flat, 'role="dialog"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(0)
    expect(count(flat, 'aria-live')).toBe(0)
    // Light default: the toggle reads "Dark mode"; no confirmation exists.
    expect(count(flat, '>Dark mode<')).toBe(1)
    expect(count(flat, '>Light mode<')).toBe(0)
    // This design has no forms anywhere in the reference.
    expect(count(html, '<form')).toBe(0)
    expect(count(html, '<input')).toBe(0)
    expect(count(html, '<select')).toBe(0)
    expect(count(html, '<textarea')).toBe(0)
  })

  it('composes the sections in document order with the reference headings', () => {
    const sectionIds = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    expect(sectionIds).toEqual([
      'home',
      'steps',
      'vehicles',
      'about',
      'services',
      'earn',
      'testimonials',
      'blog',
    ])
    // 8 <section> elements, every one carrying an id (the footer's #contact
    // id lives on the <footer>).
    expect(count(html, '<section')).toBe(8)
    expect(sectionIds).toHaveLength(8)
    expect(count(html, '<footer id="contact"')).toBe(1)
    expect(count(html, '<h1')).toBe(1)
    expect(count(flat, 'Fast &amp; Easy Way To <span class="text-brand">Rent A Car</span>')).toBe(1)
    expect(count(html, '<h2')).toBe(11)
    expect(count(html, '<h3')).toBe(15)
    const h2Texts = [...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) =>
      (m[1] ?? '').replace(/<[^>]+>/g, '').trim(),
    )
    expect(h2Texts).toEqual([
      'Make your trip',
      'Feeatured Vehicles',
      'Welcome to Rently',
      'Our Latest Services',
      "Do You Want To Earn With Us? So Don't Be Late.",
      'Happy Clients',
      'Recent Blog',
      'About Rently',
      'Information',
      'Customer Support',
      'Have a Questions?',
    ])
  })

  it('ships the reference copy, counts and card content', () => {
    expect(count(flat, 'Premium car rental')).toBe(1)
    expect(count(flat, 'aria-label="Play intro video"')).toBe(1)
    expect(count(flat, 'Easy steps for renting a car')).toBe(1)
    expect(count(flat, '>Rent a car<')).toBe(1)
    expect(count(flat, '>Make your trip<')).toBe(1)
    for (const step of [
      'Better Way to Rent Your Perfect Cars',
      'Choose Your Pickup Location',
      'Select the Best Deal',
      'Reserve Your Rental Car',
    ]) {
      expect(count(flat, step)).toBe(1)
    }
    expect(count(flat, '>Reserve Your Perfect Car<')).toBe(1)
    expect(count(flat, 'What we offer')).toBe(1)
    expect(count(flat, 'Feeatured Vehicles')).toBe(1)
    expect(count(flat, 'Mercedes Grand Sedan')).toBe(4)
    expect(count(flat, '>$500<')).toBe(4)
    expect(count(flat, 'From /Day')).toBe(4)
    expect(count(flat, '>Book now<')).toBe(4)
    expect(count(flat, '>Details<')).toBe(4)
    // The four type labels — `Sedan` also occurs inside each model name, so
    // the label itself is asserted as a whole element.
    expect(count(flat, '>Sedan<')).toBe(1)
    for (const type of ['Convertible', 'SUV', 'Coupe']) {
      expect(count(flat, type)).toBe(1)
    }
    expect(count(flat, 'Welcome to Rently')).toBe(1)
    expect(count(flat, '>Search Vehicle<')).toBe(1)
    expect(count(flat, '>Our Services<')).toBe(1)
    expect(count(flat, 'Our Latest Services')).toBe(1)
    for (const service of [
      'Wedding Ceremony',
      'City Transfer',
      'Airport Transfer',
      'Whole City Tour',
    ]) {
      expect(count(flat, service)).toBe(1)
    }
    expect(count(flat, 'Earn with Rently')).toBe(1)
    expect(count(flat, "Do You Want To Earn With Us? So Don't Be Late.")).toBe(1)
    expect(count(flat, '>Become A Driver<')).toBe(1)
    expect(count(flat, '>Testimonial<')).toBe(1)
    expect(count(flat, 'Happy Clients')).toBe(1)
    expect(count(flat, 'Roger Scott')).toBe(3)
    for (const role of ['Marketing Manager', 'Interface Designer', 'UI Designer']) {
      expect(count(flat, role)).toBe(1)
    }
    expect(count(flat, 'July. 24, 2019')).toBe(3)
    expect(count(flat, '>Admin<')).toBe(3)
    expect(count(flat, 'Why Lead Generation is Key for Business Growth')).toBe(3)
    expect(count(flat, 'Read more')).toBe(3)
    expect(count(flat, '>About Rently<')).toBe(1)
    expect(count(flat, '>Information<')).toBe(1)
    expect(count(flat, '>Customer Support<')).toBe(1)
    expect(count(flat, '>Have a Questions?<')).toBe(1)
    expect(count(flat, 'Privacy &amp; Cookies Policy')).toBe(1)
    expect(count(flat, '203 Fake St. Mountain View')).toBe(1)
    expect(count(flat, '+2 392 3929 210')).toBe(1)
    expect(count(flat, 'info@yourdomain.com')).toBe(1)
    expect(count(flat, '© 2026 Rently. All rights reserved.')).toBe(1)
  })

  it('wires the reference anchor map with no dead links', () => {
    // Navbar brand + Home + footer Information/Support lists → #home.
    expect(count(html, 'href="#home"')).toBe(12)
    // Navbar About only — the About band itself carries no links.
    expect(count(html, 'href="#about"')).toBe(1)
    // Navbar Services only — the footer's Services item points at #home.
    expect(count(html, 'href="#services"')).toBe(1)
    // Navbar Pricing + Cars, then 4 cards × (H3 + Book now + Details).
    expect(count(html, 'href="#vehicles"')).toBe(14)
    // Navbar Blog + 3 cards × (date + H3 + Read more).
    expect(count(html, 'href="#blog"')).toBe(10)
    // Navbar Contact + 3 footer social roundels.
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('authors every photo as a seeded CSS background (no <img> elements)', () => {
    expect(count(html, '<img')).toBe(0)
    // hero ×1 + car cards ×4 + testimonial avatars ×3 + blog cards ×3.
    expect(count(html, 'picsum.photos')).toBe(11)
    expect(count(html, 'background-image: url(')).toBe(11)
    // Static .astro style attributes ship raw single quotes (React SSR
    // would emit &#x27; — there is no React SSR on these bands).
    expect(count(html, "url('")).toBe(11)
    expect(count(html, 'src="https://picsum.photos/')).toBe(0)
  })

  it('ships the shared geometry through the island and the static bands', () => {
    // 40 = 1 island render (the hamburger — the X lives in the client-only
    // drawer) + 39 static renders (hero Play, steps 4, services 4,
    // testimonials 3×(Quote+5 Stars)=18, blog 6, footer MapPin/Phone/Mail
    // + 3 brand marks).
    expect(count(html, '<svg')).toBe(40)
    expect(count(html, '<path')).toBe(58)
    expect(count(html, '<circle')).toBe(3) // KeyRound dot, steps MapPin, footer MapPin
    expect(count(html, '<rect')).toBe(3) // CalendarCheck, Gift, Mail
    // Every lucide root + the two unfilled circles; the 3 brand marks and
    // KeyRound's dot carry fill="currentColor" instead (4 total).
    expect(count(html, 'fill="none"')).toBe(39)
    expect(count(html, 'fill="currentColor"')).toBe(4)
    expect(count(html, 'fill-accent')).toBe(15) // 3 cards × 5 stars
    expect(count(flat, 'aria-label="5 out of 5 stars"')).toBe(3)
  })

  it('ships the reference entities and the Component Dock credit', () => {
    expect(count(html, '&amp;')).toBe(2) // the H1 ampersand + Privacy & Cookies Policy
    expect(count(html, '&#x27;')).toBe(0) // literal text ships raw apostrophes
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1) // raw in the fonts href
    expect(count(html, '&amp;display=swap')).toBe(0)
    // Credit line ships with the reference's single space.
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, '>Component Dock<')).toBe(1)
  })

  it('builds the brand palette into the stylesheet with no shared indigo', () => {
    expect(css.length).toBeGreaterThan(0)
    expect(count(css, '#1089ff')).toBe(4) // brand + primary-600
    expect(count(css, '#0b6fd6')).toBe(2) // brand-dark + primary-700
    expect(count(css, '#01d28e')).toBe(1) // accent
    expect(count(css, '#343a40')).toBe(3) // coal + primary tokens
    expect(count(css, '#212529')).toBe(1) // ink
    expect(count(css, '#f8f9fa')).toBe(1) // paper
    expect(count(css, '#6c757d')).toBe(1) // mist
    // The shared indigo scale is fully re-declared away by the app's
    // `@theme static` block (later @theme wins).
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    // Poppins replaces the shared Inter default.
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, 'Poppins')).toBe(2)
    // The class-based dark variant is compiled in (the toggle needs it).
    expect(count(css, ':where(.dark')).toBe(18)
  })
})
