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

/** lightningcss shortens repeated-triplet hex (#999999 → #999) in some
 *  contexts — accept either form when asserting a token. */
function hasHex(css: string, hex: string) {
  const short =
    hex.length === 7 &&
    hex[1] === hex[3] &&
    hex[3] === hex[5] &&
    hex[2] === hex[4] &&
    hex[4] === hex[6]
      ? `#${hex.slice(1, 3)}`
      : null
  return css.includes(hex) || (short !== null && css.includes(short))
}

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose assertions */
  let flat = ''
  /** flat with `> ` / ` <` collapsed — for `>text</tag>` assertions
   *  (the .astro bands author their text on its own source line) */
  let tight = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a light static page with the template title, description and landmarks', () => {
    // The design ships light by default (the reference is a light theme
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Dentora — Astro Template</title>')
    expect(
      count(
        flat,
        'Dentora — a free dental clinic landing template with a hero, services, dentist team, why-us features, results gallery, testimonials carousel, insurance plans, emergency CTA, FAQ accordion, booking form, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats, services, team, why-us, results, testimonials,
    // insurance, cta, faq, contact.
    expect(html.match(/<section/g)).toHaveLength(11)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // services, team, why-us, results, testimonials, insurance, cta,
    // faq, contact.
    expect(html.match(/<h2/g)).toHaveLength(9)
    // services 6 + team 3 + why-us 4 + contact detail cards 4 + footer
    // columns 4 + faq accordions 5.
    expect(html.match(/<h3/g)).toHaveLength(26)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's four column navs (the reference
    // ships no mobile menu).
    expect(html.match(/<nav/g)).toHaveLength(5)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Services', 'Patient Info', 'Clinic', 'Contact Us']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // Two before/after figures + the active testimonial figure (the
    // carousel island SSRs one quote only).
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(1)
    // The footer's four column lists (15 links).
    expect(html.match(/<ul/g)).toHaveLength(4)
    expect(count(tight, '<li>')).toBe(15)
    // One hero photo + three portraits + four before/after photos (all
    // lazy, seeded picsum, no image preloads).
    expect(html.match(/<img/g)).toHaveLength(8)
    expect(count(html, 'src="https://picsum.photos/')).toBe(8)
    expect(count(html, 'loading="lazy"')).toBe(8)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    for (const seed of [
      'dentora-1/1200/600',
      'dentora-2/600/800',
      'dentora-3/600/800',
      'dentora-4/600/800',
      'dentora-5/800/600',
      'dentora-6/800/600',
      'dentora-7/800/600',
      'dentora-8/800/600',
    ]) {
      expect(count(html, `seed/${seed}`)).toBe(1)
    }
    // One Google family in one stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800')).toBe(1)
    // Section ids from the reference's anchor map — every band the
    // navbar links carries its id.
    for (const id of [
      'home',
      'services',
      'team',
      'why-us',
      'results',
      'testimonials',
      'insurance',
      'faq',
      'contact',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census: #home = navbar wordmark + 15 footer column links +
    // 3 bottom links + 3 socials = 22; #services/#team/#why-us/
    // #testimonials/#faq = navbar link only; #contact = navbar Contact
    // link + navbar CTA + hero primary + CTA "Book Online" = 4; the two
    // phone CTAs share the tel href.
    expect(count(html, 'href="#home"')).toBe(22)
    for (const href of ['#services', '#team', '#why-us', '#testimonials', '#faq']) {
      expect(count(html, `href="${href}"`)).toBe(1)
    }
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="tel:5552345678"')).toBe(2)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships (the {' '} expression before <a>).
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
  })

  it('renders the navbar island with the wordmark, links and closed dark toggle', () => {
    // Header wordmark (text directly in the anchor) + footer wordmark
    // (inside a <p>).
    expect(count(tight, '>Dentora</a>')).toBe(1)
    expect(count(tight, '>Dentora</p>')).toBe(1)
    // Desktop navbar links (no mobile menu ships). FAQ and Contact also
    // occur in the footer columns.
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Team</a>')).toBe(1)
    expect(count(tight, '>Why Us</a>')).toBe(1)
    expect(count(tight, '>Testimonials</a>')).toBe(1)
    expect(count(tight, '>FAQ</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
    // Navbar CTA + hero primary CTA.
    expect(count(tight, '>Book Appointment</a>')).toBe(2)
    // The island SSR starts in light mode (toggle offers the dark
    // switch) and ships the Moon glyph; the Sun never ships.
    expect(count(html, 'aria-label="Switch to dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Switch to light mode"')).toBe(0)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    // The Sun rays never ship in SSR: the only `M12 2v2` paths belong
    // to the static Services "Teeth Whitening" sun and the Why Us cpu.
    expect(count(html, 'd="M12 2v2"')).toBe(2)
    // No hamburger and no mobile menu in this design.
    expect(count(html, 'aria-label="Open menu"')).toBe(0)
    // The Smile tile geometry ships 3× (navbar + Services Orthodontics
    // + footer brand).
    expect(count(html, 'd="M16.472 15a6 6 0 01-8.943 0"')).toBe(3)
    // The navbar CTA ships the ButtonLink class set resolved with the
    // real tailwind-merge (size sm, rounded-full).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-8 text-sm rounded-full px-5',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the badge, the h1, both CTAs, the stats and the photo', () => {
    expect(count(flat, 'Now Accepting New Patients')).toBe(1)
    // The h1 keeps the reference's span split with a plain space (both
    // parts authored on one source line).
    expect(
      count(
        flat,
        'Your Smile Deserves <span class="text-primary-600 dark:text-primary-400">the Best Care</span>',
      ),
    ).toBe(1)
    expect(count(flat, 'Your Smile Deserves<span')).toBe(0)
    expect(
      count(
        flat,
        'Experience modern, gentle dental care in a warm and welcoming environment. Our expert team combines advanced technology with compassionate treatment to give you the confident smile you deserve.',
      ),
    ).toBe(1)
    expect(count(tight, '>Call (555) 234-5678</a>')).toBe(1)
    // The two resolved static ButtonLink class sets (primary ×1,
    // outline ×1).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-full bg-primary-600 px-8 py-4 text-base font-medium text-white hover:bg-primary-700',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border dark:hover:bg-gray-800 h-10 rounded-full border-gray-300 bg-white px-8 py-4 text-base text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200',
      ),
    ).toBe(1)
    // Hero stats (the strip below repeats two of them).
    expect(count(tight, '>15+<')).toBe(2)
    expect(count(tight, '>10,000+<')).toBe(2)
    expect(count(flat, '4.9★')).toBe(1)
    expect(count(flat, 'Same-Day')).toBe(1)
    // CalendarCheck (hero + CTA band) and Phone (hero + CTA band +
    // contact detail card) geometries.
    expect(count(html, '<rect x="3" y="3" width="18" height="18" rx="2"')).toBe(2)
    expect(
      count(
        html,
        'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
      ),
    ).toBe(3)
  })

  it('renders the stats strip with the four clinic metrics', () => {
    expect(count(html, 'aria-label="Clinic statistics"')).toBe(1)
    expect(count(tight, '>Happy Patients<')).toBe(2)
    expect(count(tight, '>Years Experience<')).toBe(2)
    expect(count(tight, '>Expert Dentists<')).toBe(1)
    expect(count(tight, '>Satisfaction Rate<')).toBe(1)
    expect(count(tight, '>99%<')).toBe(1)
    expect(count(tight, '>12<')).toBe(1)
  })

  it('renders the services band with six cards and their lucide geometries', () => {
    expect(count(tight, '>Comprehensive Dental Care</h2>')).toBe(1)
    expect(
      count(
        flat,
        'From routine checkups to complete smile makeovers, we offer everything your smile needs under one roof.',
      ),
    ).toBe(1)
    const services: [string, string][] = [
      ['General Dentistry', 'General Dentistry'],
      ['Cosmetic Dentistry', 'Cosmetic Dentistry'],
      ['Dental Implants', 'Dental Implants'],
      ['Orthodontics', 'Orthodontics'],
      ['Teeth Whitening', 'Teeth Whitening'],
      ['Emergency Care', 'Emergency Care'],
    ]
    for (const [title] of services) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Global copy counts (footer column / contact select options add
    // their own occurrences).
    expect(count(flat, 'General Dentistry')).toBe(2)
    expect(count(flat, 'Cosmetic Dentistry')).toBe(2)
    expect(count(flat, 'Dental Implants')).toBe(4)
    expect(count(flat, 'Orthodontics')).toBe(4)
    expect(count(flat, 'Teeth Whitening')).toBe(6)
    expect(count(flat, 'Emergency Care')).toBe(3)
    // Stethoscope / Sparkles / Bone / Siren chips (Smile and Sun are
    // asserted with the navbar / cpu paths above).
    expect(count(html, '<circle cx="20" cy="10" r="2"')).toBe(1)
    expect(count(html, '<circle cx="4" cy="20" r="2"')).toBe(1)
    expect(
      count(
        html,
        'd="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M7 18v-6a5 5 0 1 1 10 0v6"')).toBe(1)
  })

  it('renders the team band with the three dentist cards', () => {
    expect(count(tight, '>Meet Our Dentists</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Our experienced dental professionals are committed to providing exceptional care with a gentle touch.',
      ),
    ).toBe(1)
    for (const name of ['Dr. Sarah Mitchell', 'Dr. James Park', 'Dr. Maria Santos']) {
      // Card heading + the portrait's alt attribute.
      expect(count(flat, name)).toBe(2)
      expect(count(tight, `>${name}</h3>`)).toBe(1)
    }
    expect(count(flat, 'UCSF School of Dentistry')).toBe(1)
    expect(count(flat, 'Columbia University CDM')).toBe(2)
  })

  it('renders the why-us band with four feature cards and their geometries', () => {
    expect(count(tight, '>Modern Care You Can Trust</h2>')).toBe(1)
    for (const title of [
      'Advanced Technology',
      'Gentle Approach',
      'Flexible Scheduling',
      'Insurance Friendly',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Cpu (both rects), HeartHandshake, CalendarClock circle.
    expect(count(html, '<rect x="4" y="4" width="16" height="16" rx="2"')).toBe(1)
    expect(count(html, '<rect x="8" y="8" width="8" height="8" rx="1"')).toBe(1)
    expect(
      count(
        html,
        'd="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001',
      ),
    ).toBe(1)
    expect(count(html, '<circle cx="16" cy="16" r="6"')).toBe(1)
  })

  it('renders the results band with two before/after treatment pairs', () => {
    expect(count(tight, '>See the Difference</h2>')).toBe(1)
    expect(
      count(flat, 'Real patient transformations that showcase the quality of our dental care.'),
    ).toBe(1)
    expect(count(tight, '>Teeth Whitening</figcaption>')).toBe(1)
    expect(count(tight, '>Cosmetic Veneers</figcaption>')).toBe(1)
    expect(count(tight, '>Before</span>')).toBe(2)
    expect(count(tight, '>After</span>')).toBe(2)
    expect(count(flat, 'alt="Teeth Whitening before"')).toBe(1)
    expect(count(flat, 'alt="Cosmetic Veneers after"')).toBe(1)
  })

  it('renders the testimonials island with the first review, stars and controls', () => {
    expect(count(tight, '>What Our Patients Say</h2>')).toBe(1)
    expect(count(flat, 'Hear from real patients about their experience at Dentora.')).toBe(1)
    // Only the active review ships in the SSR output; the other five
    // live in the island chunk and are covered by the island tests.
    expect(count(flat, 'Jennifer Walsh')).toBe(1)
    expect(count(flat, 'Patient for 5 years')).toBe(1)
    expect(count(flat, 'David Chen')).toBe(0)
    expect(count(flat, 'Rachel Thompson')).toBe(0)
    expect(count(flat, 'Emily Rodriguez')).toBe(0)
    expect(count(flat, 'Michael Brooks')).toBe(0)
    expect(count(flat, 'Lisa Nguyen')).toBe(0)
    // Five filled stars on the active quote (lucide Star path + the
    // yellow-400 class) and the single aria-label.
    expect(
      count(html, 'd="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16'),
    ).toBe(5)
    expect(count(html, 'text-yellow-400')).toBe(5)
    expect(count(html, 'aria-label="5 out of 5 stars"')).toBe(1)
    // Curly quotes around the active blockquote + the initial avatar.
    expect(count(flat, '“')).toBe(1)
    expect(count(flat, '”')).toBe(1)
    expect(count(html, 'text-lg font-semibold text-primary-700')).toBe(1)
    // Controls: prev / next + six dots.
    expect(count(html, 'aria-label="Previous testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Next testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Go to testimonial')).toBe(6)
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
  })

  it('renders the insurance band with six in-network plans', () => {
    expect(count(tight, '>We Accept Most Insurance Plans</h2>')).toBe(1)
    expect(count(flat, 'Making quality dental care accessible is important to us.')).toBe(1)
    for (const plan of [
      'Aetna',
      'Cigna',
      'Delta Dental',
      'MetLife',
      'United Healthcare',
      'Blue Cross Blue Shield',
    ]) {
      expect(count(tight, `>${plan}</p>`)).toBe(1)
    }
    expect(count(tight, '>In-network provider</p>')).toBe(6)
    expect(
      count(
        flat,
        "Don't see your insurance plan? Contact us — we likely accept it or can help you find a solution.",
      ),
    ).toBe(1)
    // ShieldCheck chips: six plans + the Why Us "Insurance Friendly"
    // card.
    expect(
      count(
        html,
        'd="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"',
      ),
    ).toBe(7)
  })

  it('renders the emergency CTA band with both resolved ButtonLink class sets', () => {
    expect(count(html, 'aria-label="Dental emergency"')).toBe(1)
    expect(count(flat, "Dental Emergency? We're Here for You")).toBe(1)
    expect(
      count(
        flat,
        'Same-day emergency appointments available. Our team is ready to provide immediate relief and expert care when you need it most.',
      ),
    ).toBe(1)
    expect(count(tight, '>Call Now</a>')).toBe(1)
    expect(count(tight, '>Book Online</a>')).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-full bg-white px-8 py-4 text-base font-medium text-primary-700 hover:bg-primary-50',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-10 rounded-full border-2 border-white/40 px-8 py-4 text-base text-white hover:border-white/70 hover:bg-white/10',
      ),
    ).toBe(1)
  })

  it('renders the FAQ island with none of the five answers open', () => {
    expect(count(tight, '>Frequently Asked Questions</h2>')).toBe(1)
    expect(
      count(flat, 'Find answers to common questions about our dental services and patient care.'),
    ).toBe(1)
    expect(count(flat, 'Do you accept dental insurance?')).toBe(1)
    // The accordion starts closed: five toggles, no answers in the HTML.
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'We accept most major dental insurance plans')).toBe(0)
    expect(count(flat, 'comprehensive oral examination')).toBe(0)
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(5)
  })

  it('renders the contact island with the empty form and the four detail cards', () => {
    expect(count(tight, '>Schedule Your Visit</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Ready to take the first step toward a healthier smile? Book your appointment today.',
      ),
    ).toBe(1)
    for (const label of [
      'Full Name',
      'Email Address',
      'Phone Number',
      'Service Needed',
      'Preferred Date',
      'Message',
    ]) {
      expect(count(tight, `>${label}</label>`)).toBe(1)
    }
    // Four inputs + one select + one textarea; the select ships nine
    // options (the empty placeholder + eight services).
    expect(html.match(/<input/g)).toHaveLength(4)
    expect(html.match(/<select/g)).toHaveLength(1)
    expect(html.match(/<textarea/g)).toHaveLength(1)
    expect(html.match(/<option/g)).toHaveLength(9)
    // Empty state: no errors and no success panel in the SSR output.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(flat, 'Appointment request received')).toBe(0)
    // Detail cards.
    for (const label of ['Visit Us', 'Call Us', 'Email Us', 'Office Hours']) {
      expect(count(tight, `>${label}</h3>`)).toBe(1)
    }
    expect(count(flat, '789 Dental Way')).toBe(2)
    expect(count(flat, 'hello@dentora.com')).toBe(2)
    expect(count(flat, '(555) 234-5678')).toBe(3)
    // MapPin circle + Mail rect + Send geometry + Button's resolved
    // class set on the submit.
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(
      count(
        html,
        'd="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm mt-8 w-full rounded-full py-3 sm:w-auto',
      ),
    ).toBe(1)
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    expect(
      count(
        flat,
        'Exceptional dental care with a gentle touch. Modern technology meets compassionate treatment.',
      ),
    ).toBe(1)
    // Fifteen column links (all → #home): Services / Patient Info /
    // Clinic / Contact Us.
    for (const link of [
      'General Dentistry',
      'Cosmetic Dentistry',
      'Dental Implants',
      'Orthodontics',
      'Insurance',
      'New Patients',
      'Patient Forms',
      'About',
      'Our Team',
      'Blog',
      '789 Dental Way, San Francisco, CA 94102',
      '(555) 234-5678',
      'hello@dentora.com',
    ]) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // Copyright bar + bottom links.
    expect(count(tight, '>© 2026 Dentora. All rights reserved.</')).toBe(1)
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    expect(count(tight, '>Style Guide</a>')).toBe(1)
    // Three socials with the inline filled brand paths (one each).
    for (const label of ['Facebook', 'Instagram', 'X']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(
      count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954'),
    ).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    // The Smile tile geometry also ships in the footer brand block
    // (third copy is the Services Orthodontics chip).
    expect(count(html, 'd="M15 10V9"')).toBe(3)
  })

  it('ships exactly four React islands', () => {
    // Navbar (dark flip), Testimonials (carousel), Faq (accordion) and
    // Contact (booking form) are the only client:load islands; every
    // other band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'ssr client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
  })

  it('generates the teal tokens, Plus Jakarta Sans stack and dark variants', () => {
    expect(css).not.toBe('')
    // Teal primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#f0fdfa')).toBe(true)
    expect(hasHex(css, '#ccfbf1')).toBe(true)
    expect(hasHex(css, '#99f6e4')).toBe(true)
    expect(hasHex(css, '#5eead4')).toBe(true)
    expect(hasHex(css, '#2dd4bf')).toBe(true)
    expect(hasHex(css, '#14b8a6')).toBe(true)
    expect(hasHex(css, '#0d9488')).toBe(true)
    expect(hasHex(css, '#0f766e')).toBe(true)
    expect(hasHex(css, '#115e59')).toBe(true)
    expect(hasHex(css, '#134e4a')).toBe(true)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // The design's own typeface (lightningcss normalises the quotes to
    // double); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"?Plus Jakarta Sans/)
    expect(css).not.toMatch(/--font-sans:\s*"?Inter/)
    // The star ratings resolve through Tailwind's default yellow-400
    // (the reference sheet omits the hex; the token ships as oklch).
    expect(css).toContain('.text-yellow-400{color:var(--color-yellow-400)}')
    expect(css).toContain('--color-yellow-400:oklch(85.2% .199 91.936)')
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
