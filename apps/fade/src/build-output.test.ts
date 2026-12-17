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
    expect(html).toContain('<title>Fade — Astro Template</title>')
    expect(
      count(
        flat,
        'Fade — a free barbershop landing template with a hero, filterable service menu, barber team, results gallery, testimonials, FAQ accordion, contact form, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, services, team, why-us, results, testimonials, cta band,
    // faq, contact.
    expect(html.match(/<section/g)).toHaveLength(9)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // services, team, why-us, results, testimonials, cta, faq, contact.
    expect(html.match(/<h2/g)).toHaveLength(8)
    // services 11 + team 3 + why-us 4 + results 2 + faq 5 + contact
    // detail cards 4 + footer columns 4.
    expect(html.match(/<h3/g)).toHaveLength(33)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's four link-column navs (the
    // reference ships no mobile menu).
    expect(html.match(/<nav/g)).toHaveLength(5)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Services', 'Info', 'Shop', 'Contact Us']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'aria-label="Call to action"')).toBe(1)
    expect(count(html, 'aria-label="Filter services by category"')).toBe(1)
    // Four testimonial figures — this design's testimonials are a plain
    // grid (no carousel), so each quote is a figure with a blockquote.
    expect(html.match(/<figure/g)).toHaveLength(4)
    expect(html.match(/<blockquote/g)).toHaveLength(4)
    // One <ul> per footer column; 14 column links (4+4+4+2).
    expect(html.match(/<ul/g)).toHaveLength(4)
    expect(count(tight, '<li>')).toBe(14)
    // Three barber portraits + two transformation photos (seeded
    // picsum, lazy) — the hero is a pure gradient, no image.
    expect(html.match(/<img/g)).toHaveLength(5)
    expect(count(html, 'loading="lazy"')).toBe(5)
    expect(count(html, 'src="https://picsum.photos/')).toBe(5)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    // One Google family stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Space+Grotesk:wght@300;400;500;600;700')).toBe(1)
    // Section ids from the reference's anchor map.
    for (const id of [
      'home',
      'services',
      'team',
      'why-us',
      'results',
      'testimonials',
      'faq',
      'contact',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census (no mobile menu ships): navbar About + wordmark +
    // 14 footer column links + 2 bottom links + 3 socials = 21.
    expect(count(html, 'href="#home"')).toBe(21)
    expect(count(html, 'href="#services"')).toBe(1)
    expect(count(html, 'href="#team"')).toBe(1)
    expect(count(html, 'href="#faq"')).toBe(1)
    // navbar Blog + navbar Contact + navbar Book Now + hero primary +
    // CTA primary.
    expect(count(html, 'href="#contact"')).toBe(5)
    expect(count(html, 'href="#why-us"')).toBe(0)
    expect(count(html, 'href="#results"')).toBe(0)
    expect(count(html, 'href="#testimonials"')).toBe(0)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships (the text and <a> share a source line).
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
  })

  it('renders the navbar island with the wordmark, links and closed dark toggle', () => {
    // Header wordmark (text directly in the anchor) + footer wordmark.
    expect(count(tight, '>Fade</a>')).toBe(1)
    expect(count(tight, '>Fade</p>')).toBe(1)
    // Desktop navbar links (no mobile menu ships). Pricing / Blog /
    // Contact also occur in the footer column links; About / Barbers /
    // Services only in the navbar (the footer's Services is an h3).
    expect(count(tight, '>About</a>')).toBe(1)
    expect(count(tight, '>Barbers</a>')).toBe(1)
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Pricing</a>')).toBe(2)
    expect(count(tight, '>Blog</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
    // Navbar CTA + footer Shop link + CTA band.
    expect(count(tight, '>Book Now</a>')).toBe(3)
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
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    // The scissors tile ships both lucide circles (fill="none" is
    // always emitted by Glyph).
    expect(count(html, '<circle cx="6" cy="6" r="3" fill="none">')).toBe(1)
    expect(count(html, '<circle cx="6" cy="18" r="3" fill="none">')).toBe(1)
    // No hamburger and no mobile menu in this design.
    expect(count(html, 'aria-label="Open menu"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(0)
    // The navbar Book Now CTA ships the ButtonLink class set resolved
    // with the real tailwind-merge (size sm; bg-primary-600 resolves
    // to this app's amber primary-600).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-8 text-sm rounded-lg px-5',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the h1, both CTAs and the dark gradient', () => {
    expect(count(flat, "Brooklyn's premier barbershop")).toBe(2) // hero badge + footer blurb
    expect(count(flat, 'Crafting Style,')).toBe(1)
    expect(count(flat, 'Building Confidence')).toBe(1)
    expect(count(html, 'text-accent-400">Building Confidence')).toBe(1)
    expect(
      count(
        flat,
        "Where classic craftsmanship meets modern style. Expert barbers, premium products, and an experience you'll look forward to every time.",
      ),
    ).toBe(1)
    // The hero's gradient overlay ships once.
    expect(count(html, 'bg-gradient-to-br from-gray-800 via-gray-900 to-gray-950')).toBe(1)
    expect(count(tight, '>Book Appointment</a>')).toBe(1)
    // Hero + CTA band both link the phone number.
    expect(count(tight, '>Call (555) 741-2580</a>')).toBe(2)
    // The two resolved static ButtonLink class sets: the amber primary
    // (hero + CTA band = 2), the hero outline (1) and the CTA outline
    // (1, border-2 displaces the variant's border/border-gray-300).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-lg bg-accent-500 px-8 py-4 text-base font-medium text-gray-900 hover:bg-accent-400',
      ),
    ).toBe(2)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border bg-transparent dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 rounded-lg border-gray-600 px-8 py-4 text-base text-gray-300 hover:bg-gray-800 hover:text-white',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-transparent dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 rounded-lg border-2 border-gray-600 px-8 py-4 text-base text-white hover:border-gray-500 hover:bg-white/5',
      ),
    ).toBe(1)
  })

  it('renders the services island with all eleven cards and All active', () => {
    expect(count(flat, 'Our Service Menu')).toBe(1)
    expect(
      count(
        flat,
        'From classic cuts to premium grooming, we offer a full range of barbershop services to keep you looking sharp.',
      ),
    ).toBe(1)
    // Five filter pills: All pressed, the other four released.
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'aria-pressed="false"')).toBe(4)
    // Service cards SSR with the "All" filter active — eleven cards.
    // Classic Haircut / Skin Fade / Beard Trim / Hot Towel Shave also
    // occur in the contact select (value + label = 2 each) and in the
    // footer's Services column; Buzz Cut etc. only on their card.
    expect(count(flat, 'Classic Haircut')).toBe(4)
    expect(count(flat, 'Skin Fade')).toBe(4)
    expect(count(flat, 'Beard Trim')).toBe(4)
    expect(count(flat, 'Hot Towel Shave')).toBe(4)
    for (const name of [
      'Buzz Cut',
      'Long Hair Cut',
      'Beard Design',
      'Grey Blending',
      'Full Color',
      'Kids Haircut (Under 12)',
      'Teen Cut (12-17)',
    ]) {
      expect(count(flat, name)).toBe(1)
    }
    // Prices: $35 twice (Classic Haircut + Beard Design), $25 three
    // times (Buzz Cut + Beard Trim + Kids Haircut).
    expect(count(flat, '>$35<')).toBe(2)
    expect(count(flat, '>$25<')).toBe(3)
  })

  it('renders the team and why-us bands', () => {
    expect(count(flat, 'Meet Your Barbers')).toBe(1)
    // Each barber name ships as the card heading and the photo alt.
    for (const name of ['Marcus Johnson', 'Jake Rivera', 'Tony Chen']) {
      expect(count(flat, name)).toBe(2)
    }
    expect(count(flat, 'The BarberKraft Difference')).toBe(1)
    for (const title of [
      'Master Craftsmanship',
      'Premium Products',
      'Easy Online Booking',
      'The Right Atmosphere',
    ]) {
      expect(count(flat, title)).toBe(1)
    }
    // lucide Award circle (fill="none") and the Package polyline
    // rendered as an SVG path.
    expect(count(html, '<circle cx="12" cy="8" r="6" fill="none">')).toBe(1)
    expect(count(html, 'd="M3.29 7 12 12 20.71 7"')).toBe(1)
  })

  it('renders the results and testimonials bands', () => {
    expect(count(flat, 'See the Difference')).toBe(1)
    // Each transformation title ships as the photo alt and the h3.
    expect(count(flat, 'Classic Fade Transformation')).toBe(2)
    expect(count(flat, 'Beard Grooming &amp; Shaping')).toBe(2)
    expect(count(flat, 'What Our Clients Say')).toBe(1)
    for (const name of ['Derek Williams', 'Chris Martinez', 'Kevin Tran', 'James Patterson']) {
      expect(count(flat, name)).toBe(1)
    }
    // Curly-quoted blockquotes — four of each.
    expect(count(html, '“')).toBe(4)
    expect(count(html, '”')).toBe(4)
  })

  it('renders the CTA band and the faq island with all five questions collapsed', () => {
    expect(count(flat, 'Ready for Your Best Cut Yet?')).toBe(1)
    expect(
      count(
        flat,
        'Walk-ins welcome, but appointments are recommended. Book your chair today and experience the Fade difference.',
      ),
    ).toBe(1)
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    // The intro copy ships from the React island, so the apostrophe is
    // React-SSR-escaped.
    expect(count(flat, 'Got questions? We&#x27;ve got answers.')).toBe(1)
    // Apostrophes in island copy ship React-SSR-escaped.
    for (const question of [
      'Do I need an appointment?',
      'How long does a typical haircut take?',
      'What if I&#x27;m not sure what style I want?',
      'Do you cut children&#x27;s hair?',
      'What products do you use?',
    ]) {
      expect(count(flat, question)).toBe(1)
    }
    // The reference starts with none open: no answer ships, no panel is
    // expanded, nothing is hidden — the answers are covered by the
    // island tests instead.
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'hidden=""')).toBe(0)
    expect(count(flat, 'Walk-ins are always welcome')).toBe(0)
    // lucide ChevronDown ×5, none rotated.
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(5)
    expect(count(html, 'rotate-180')).toBe(0)
  })

  it('renders the contact island with the form, detail cards and empty state', () => {
    expect(count(flat, 'Get In Touch')).toBe(1)
    expect(
      count(flat, 'Questions, feedback, or want to book a group session? Drop us a line.'),
    ).toBe(1)
    expect(html.match(/<input/g)).toHaveLength(3)
    expect(html.match(/<select/g)).toHaveLength(1)
    expect(html.match(/<textarea/g)).toHaveLength(1)
    expect(count(flat, 'Select a service')).toBe(1)
    expect(count(flat, 'Send Message')).toBe(1)
    // Empty state: no success panel and no error alerts in the SSR
    // output.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(flat, 'Thanks for reaching out!')).toBe(0)
    // Four detail cards. The phone number also ships in the hero, the
    // CTA band and the footer's Contact Us column (= 4); the email in
    // the footer too (= 2); the address and hours are unique.
    expect(count(flat, '(555) 741-2580')).toBe(4)
    expect(count(flat, 'hello@barberkraft.com')).toBe(2)
    expect(count(flat, '123 Main Street Brooklyn, NY 11201')).toBe(1)
    expect(
      count(flat, 'Mon: Closed · Tue–Fri: 9 AM – 7 PM · Sat: 8 AM – 6 PM · Sun: 10 AM – 4 PM'),
    ).toBe(1)
    expect(count(flat, 'Visit Us')).toBe(1)
    expect(count(flat, 'Shop Hours')).toBe(1)
    // The submit button ships Button's resolved class set (Button's
    // base carries the disabled: modifiers ButtonLink's does not).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 mt-6 w-full rounded-lg px-6 py-3 text-base sm:w-auto',
      ),
    ).toBe(1)
    // lucide MapPin circle / Phone (contact card + hero + CTA band) /
    // Mail rect / Clock circle.
    expect(count(html, '<circle cx="12" cy="10" r="3" fill="none">')).toBe(1)
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(3)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2">')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10" fill="none">')).toBe(1)
    expect(count(html, 'd="M12 6v6l4 2"')).toBe(1)
    // lucide Send (two paths) in the submit button.
    expect(count(html, 'd="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19')).toBe(1)
    expect(count(html, 'd="m21.854 2.147-10.94 10.939"')).toBe(1)
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    expect(
      count(
        flat,
        "Brooklyn's premier barbershop where classic craftsmanship meets modern style. Expert barbers, premium products, and an experience you'll look forward to every time.",
      ),
    ).toBe(1)
    // Column links that only occur in the footer (Pricing / Book Now /
    // Contact / Blog also occur elsewhere and are asserted with the
    // navbar or the cards; the four Services column links were counted
    // with the service cards).
    for (const link of ['About Us', 'Our Barbers', 'Gallery', 'FAQ']) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // Footer's Contact Us column: the phone and the email link.
    expect(count(tight, '>(555) 741-2580</a>')).toBe(1)
    expect(count(tight, '>hello@barberkraft.com</a>')).toBe(1)
    expect(count(tight, '>© 2026 Fade. All rights reserved.</')).toBe(1)
    for (const link of ['Privacy Policy', 'Terms of Service']) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // Three socials with the inline filled brand paths (one each).
    for (const label of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
  })

  it('ships exactly four React islands', () => {
    // Navbar (dark flip), Services (category filter), Faq (accordion)
    // and Contact (form validation) are the only client:load islands;
    // every other section is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'ssr client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Services.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
  })

  it('generates the Fade amber tokens, Space Grotesk stack and dark variants', () => {
    expect(css).not.toBe('')
    // Amber accent + the shared primary scale redeclared to the same
    // amber values (so the shared Button paints the design's palette).
    expect(hasHex(css, '#fbbf24')).toBe(true)
    expect(hasHex(css, '#f59e0b')).toBe(true)
    expect(hasHex(css, '#d97706')).toBe(true)
    expect(hasHex(css, '#b45309')).toBe(true)
    expect(hasHex(css, '#fffbeb')).toBe(true)
    expect(hasHex(css, '#78350f')).toBe(true)
    // The shared indigo scale is gone.
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface (lightningcss normalises the quotes
    // to double); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"Space Grotesk"/)
    expect(css).not.toMatch(/--font-sans:\s*"Inter"/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
