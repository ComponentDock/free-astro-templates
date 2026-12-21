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
 * Every assertion below was measured against the real `dist/` output with
 * scratch census scripts (`cura-census*.mjs`) before this file was written.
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
    // Light is the DEFAULT: the exported HTML ships no `dark` class (the
    // inline head script only ADDS it in the browser, from localStorage).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Cura — Healthcare Center</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free healthcare center landing template with appointment booking')).toBe(
      1,
    )
    expect(count(html, 'family=Inter:wght@400;500;600;700;800')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    // The prevent-flash head script ships inline (one reference to the key).
    expect(count(html, "localStorage.getItem('cura-dark')")).toBe(1)
    expect(count(html, 'cura-dark')).toBe(1)
    // The cookie consent key lives only in the island's JS chunk.
    expect(count(html, 'cura-cookie-consent')).toBe(0)
  })

  it('ships exactly six client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(6)
    expect(count(html, 'client="load"')).toBe(6)
    expect(count(html, 'props="{}"')).toBe(6) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(6)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'Slider', 'Booking', 'Contact', 'CookieConsent', 'BackToTop']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Six island opts/props JSONs × 6 quotes each = 36.
    expect(count(html, '&quot;')).toBe(36)
    // SSR states: the cookie dialog ships; the confirmation panels and the
    // validation errors have not run (they are client-only state).
    expect(count(flat, 'role="dialog"')).toBe(1) // the cookie consent bar
    expect(count(flat, 'aria-expanded="false"')).toBe(1) // the closed menu button
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(5) // Home link + 4 slider dots
    expect(count(flat, 'aria-current="true"')).toBe(1)
    expect(count(flat, 'aria-current="false"')).toBe(3)
    expect(count(flat, 'aria-invalid')).toBe(6) // booking ×3 + contact ×3, all "false"
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Toggle mobile menu')).toBe(1)
    expect(count(flat, 'aria-label="Back to top"')).toBe(1)
    expect(count(html, 'pointer-events-none translate-y-4 opacity-0')).toBe(1)
    // Light default: the Moon glyph ships, the Sun does not; the hamburger
    // lines ship, the X does not; the Cross tile ships in navbar + footer.
    const glyphs = readFileSync(path.join(appDir, 'src', 'components', 'glyphs.ts'), 'utf8')
    const moon = /export const moonPaths = \[\s*'([^']+)'/.exec(glyphs)?.[1] ?? 'MISSING'
    const sun = /export const sunPaths = \[\s*'([^']+)'/.exec(glyphs)?.[1] ?? 'MISSING'
    const menu = /export const menuPaths = \[\s*'([^']+)'/.exec(glyphs)?.[1] ?? 'MISSING'
    const x = /export const xPaths = \[\s*'([^']+)'/.exec(glyphs)?.[1] ?? 'MISSING'
    expect(count(html, moon)).toBe(1)
    expect(count(html, sun)).toBe(0)
    expect(count(html, menu)).toBe(1)
    expect(count(html, x)).toBe(0)
    expect(count(html, 'M4 9a2 2 0 0 0-2 2')).toBe(2) // Cross: navbar + footer
    // The booking island ships its unvalidated shell (React SSR emits the
    // camel-cased `noValidate=""`), both forms their fields.
    for (const id of [
      'booking-name',
      'booking-email',
      'booking-phone',
      'booking-department',
      'booking-date',
      'booking-message',
      'contact-name',
      'contact-email',
      'contact-phone',
      'contact-message',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'for="booking-name"')).toBe(1)
    expect(count(html, 'for="contact-name"')).toBe(1)
    expect(count(html, 'noValidate=""')).toBe(2)
    expect(count(html, 'type="email"')).toBe(2) // booking + contact email
    expect(count(html, 'type="tel"')).toBe(2)
    expect(count(html, 'type="date"')).toBe(1)
    expect(count(html, '<option')).toBe(7) // placeholder + 6 departments
    expect(count(flat, 'Select a department')).toBe(1)
    // Slider ships slide 1 of 4 with four dots.
    expect(count(html, 'aria-label="Show slide')).toBe(4)
    expect(count(flat, 'We Accept Most Major Insurance Plans')).toBe(1)
    // No client-only state in the exported HTML.
    expect(count(flat, 'Please enter your full name')).toBe(0)
    expect(count(flat, 'Please enter a valid email')).toBe(0)
    expect(count(flat, 'Please choose a department')).toBe(0)
    expect(count(flat, 'Please write a message of at least 10 characters')).toBe(0)
    expect(count(flat, 'Appointment Request Received')).toBe(0)
    expect(count(flat, 'Message Sent')).toBe(0)
  })

  it('contains every section of the reference in order with its content', () => {
    // 10 <section> tags; six carry ids, four only an aria-label (as in the
    // reference).
    expect(html.match(/<section[ >]/g)).toHaveLength(10)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'services',
      'doctors',
      'booking',
      'about',
      'contact',
    ])
    expect(
      [...html.matchAll(/<section[^>]*aria-label="([^"]+)"/g)].map((match) => match[1]),
    ).toEqual([
      'Patient highlights',
      'Emergency care',
      'Patient testimonials',
      'Insurance and payments',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Your Health Is Our Top Priority'])
    // The nine h2s, in the reference's section order (the slider island's
    // first slide ships as an h2).
    expect(html.match(/<h2[ >]/g)).toHaveLength(9)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'We Accept Most Major Insurance Plans',
      'Our Medical Services',
      'Meet Our Doctors',
      'Book Your Appointment',
      '24/7 Emergency Care',
      'What Our Patients Say',
      'We Work With Your Insurance',
      'About Cura',
      'Contact Us',
    ])
    // 6 service cards + 4 doctor cards + 3 footer columns.
    expect(html.match(/<h3[ >]/g)).toHaveLength(13)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Online Appointment Booking',
      'Expert Doctor Profiles',
      'Comprehensive Medical Services',
      '24/7 Emergency Hotline',
      'Patient Success Stories',
      'Insurance &amp; Payments',
      'Dr. Sarah Mitchell',
      'Dr. James Okafor',
      'Dr. Emily Chen',
      'Dr. David Alvarez',
      'Quick Links',
      'Contact',
      'Emergency Hotline',
    ])

    // Section markers in document order.
    const markers = [
      'Emergency: (555) 911-0000',
      'Trusted by 100,000+ Patients',
      'We Accept Most Major Insurance Plans',
      'Our Medical Services',
      'Meet Our Doctors',
      'Book Your Appointment',
      '24/7 Emergency Care',
      'What Our Patients Say',
      'We Work With Your Insurance',
      'About Cura',
      'Contact Us',
      '© 2026 Cura. All rights reserved.',
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)

    // Top info bar.
    expect(count(flat, '(555) 123-4567')).toBe(3)
    expect(count(flat, 'Emergency: (555) 911-0000')).toBe(1)
    expect(count(flat, 'Mon-Fri: 8:00 AM - 6:00 PM')).toBe(3)
    expect(count(flat, 'Healthcare Center')).toBe(3) // navbar + footer + <title>
    expect(count(flat, 'Cura home')).toBe(2)
    // Hero.
    expect(count(flat, 'Your Health Is Our')).toBe(1)
    expect(count(flat, 'Experience compassionate, patient-centered healthcare')).toBe(1)
    expect(count(flat, 'Book Appointment')).toBe(5)
    expect(count(flat, 'Emergency Line')).toBe(2) // hero CTA + "Call Emergency Line"
    expect(count(flat, '50+ Doctors Board Certified')).toBe(1)
    expect(count(flat, '4.9/5 Rating')).toBe(1)
    expect(count(flat, '2,500+ Reviews')).toBe(1)
    expect(count(flat, '24/7')).toBe(4) // hero card, services card, emergency band, footer
    expect(count(flat, '25+ Years')).toBe(1) // floating award card
    expect(count(flat, 'aria-label="4.9 out of 5 stars"')).toBe(1)
    // Services / Doctors.
    expect(count(flat, 'Our Services')).toBe(1)
    expect(count(flat, 'Comprehensive healthcare services delivered by expert physicians')).toBe(1)
    expect(count(flat, 'Board Certified · 15+ Years')).toBe(1)
    expect(count(flat, 'Fellowship Trained · 18+ Years')).toBe(1)
    // Booking rail.
    expect(count(flat, 'No referral needed for most specialties')).toBe(1)
    expect(count(flat, 'Confirmation within 24 hours')).toBe(1)
    expect(count(flat, 'Free rescheduling up to 4 hours before')).toBe(1)
    expect(count(flat, 'HIPAA-compliant')).toBe(1)
    // Emergency band.
    expect(count(flat, 'Immediate medical attention when you need it most')).toBe(1)
    expect(count(flat, '(555) 911-0000')).toBe(3)
    expect(count(flat, 'Call Emergency Line')).toBe(1)
    // Testimonials.
    expect(count(flat, 'Maria Gonzalez')).toBe(1)
    expect(count(flat, 'James Whitfield')).toBe(1)
    expect(count(flat, 'Priya Sharma')).toBe(1)
    expect(count(flat, 'Cardiology Care')).toBe(1)
    expect(count(flat, 'aria-label="5 out of 5 stars"')).toBe(3)
    // Insurance.
    expect(count(flat, 'Aetna')).toBe(1)
    expect(count(flat, 'Blue Cross Blue Shield')).toBe(1)
    expect(count(flat, 'Medicaid')).toBe(1)
    expect(count(flat, 'Credit & Debit Cards')).toBe(1)
    expect(count(flat, 'HSA / FSA Accepted')).toBe(1)
    expect(count(flat, 'Our billing team will verify your coverage')).toBe(1)
    // About.
    expect(count(flat, 'About Cura')).toBe(2) // pill + heading
    expect(count(flat, 'For over 25 years, Cura has delivered')).toBe(1)
    expect(count(flat, 'Of Trusted Care')).toBe(1)
    expect(count(flat, 'Patient Rating')).toBe(1)
    // Contact details.
    expect(count(flat, 'Questions about a treatment, an appointment or your bill?')).toBe(1)
    expect(count(flat, 'Call Us')).toBe(1)
    expect(count(flat, 'Email Us')).toBe(1)
    expect(count(flat, 'Visit Us')).toBe(1)
    expect(count(flat, 'Opening Hours')).toBe(1)
    expect(count(html, 'href="mailto:hello@curacare.example"')).toBe(1)
    expect(count(flat, '123 Wellness Avenue, Springfield')).toBe(2) // detail card + footer
    // Footer.
    expect(count(flat, 'Quick Links')).toBe(1)
    expect(count(flat, 'Need urgent help outside office hours')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(html, 'href="tel:')).toBe(8)
  })

  it('carries the scroll reveal, the Component Dock credit and no provenance', () => {
    // The testimonials band ships hidden and the page script selects it.
    expect(count(html, 'data-reveal')).toBe(2) // the Reveal div + the script's selector
    expect(count(html, 'translate-y-6 opacity-0')).toBe(1)
    // Component Dock credit (AGENTS.md rule 5).
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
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

  it('ships the brand ramps, the Inter font and seeded photos in the assets', () => {
    // Brand tokens from the spec, all present in the built stylesheet.
    for (const token of [
      '#2563eb', // primary-600 (buttons, logo)
      '#3b82f6', // primary-500 (headline accent)
      '#1d4ed8', // primary-700 (hover)
      '#1e40af', // primary-800 (top bar)
      '#1e3a8a', // primary-900 (top bar / emergency band)
      '#172554', // primary-950
      '#eff6ff', // primary-50 (pill badges)
      '#dbeafe', // primary-100
      '#f43f5e', // accent-500 (emergency CTAs)
      '#e11d48', // accent-600
      '#10b981', // success-500
      '#059669', // success-600
    ]) {
      expect(css).toContain(token)
    }
    expect(css).toMatch(/--font-sans:\s*"Inter"/)
    // Class-based dark variant + the reveal utilities are compiled in.
    expect(css).toContain(':where(.dark')
    expect(css).toContain('translate-y-6')
    // Nine seeded photos, never copied assets.
    expect(count(html, '<img')).toBe(9)
    expect(count(html, 'picsum.photos/seed/cura-')).toBe(9)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
  })
})
