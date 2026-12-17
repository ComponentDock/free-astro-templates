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
    expect(html).toContain('<title>Forma — Astro Template</title>')
    expect(
      count(
        flat,
        'Forma — a free design studio landing template with a hero, services, portfolio gallery, process steps, testimonials, awards, FAQ accordion, contact form, CTA band, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, services, portfolio, process, testimonials, awards, faq,
    // contact, cta band.
    expect(html.match(/<section/g)).toHaveLength(9)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // services, portfolio, process, testimonials, awards, faq, contact,
    // cta band.
    expect(html.match(/<h2/g)).toHaveLength(8)
    // services 6 + portfolio 6 + process 4 + awards 6 + faq 5 + contact
    // detail cards 4 + footer columns 3.
    expect(html.match(/<h3/g)).toHaveLength(34)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's three link-column navs (the
    // reference ships no mobile menu).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Studio', 'Services', 'Resources']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'aria-label="Call to action"')).toBe(1)
    // The portfolio gallery (6) + the testimonial figure (1).
    expect(html.match(/<figure/g)).toHaveLength(7)
    expect(html.match(/<blockquote/g)).toHaveLength(1)
    // One <ul> per footer column; 12 column links.
    expect(html.match(/<ul/g)).toHaveLength(3)
    expect(count(tight, '<li>')).toBe(12)
    // Six portfolio photos (seeded picsum, lazy) + the hero background
    // image (a CSS background, not an <img>).
    expect(html.match(/<img/g)).toHaveLength(6)
    expect(count(html, 'loading="lazy"')).toBe(6)
    expect(count(html, 'src="https://picsum.photos/')).toBe(6)
    expect(count(html, 'background-image: url(https://picsum.photos/')).toBe(1)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    // Two Google families in one stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(
      count(
        html,
        'family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800',
      ),
    ).toBe(1)
    // Section ids from the reference's anchor map.
    for (const id of [
      'home',
      'services',
      'portfolio',
      'process',
      'testimonials',
      'awards',
      'faq',
      'contact',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census (no mobile menu ships): navbar wordmark + 12 footer
    // column links + 2 bottom links + 3 socials; navbar About/Services;
    // navbar Portfolio + hero + CTA band; navbar Pricing; navbar Blog;
    // navbar Contact + navbar CTA + hero CTA + CTA band primary.
    expect(count(html, 'href="#home"')).toBe(18)
    expect(count(html, 'href="#services"')).toBe(2)
    expect(count(html, 'href="#portfolio"')).toBe(3)
    expect(count(html, 'href="#faq"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(5)
    expect(count(html, 'href="#process"')).toBe(0)
    expect(count(html, 'href="#testimonials"')).toBe(0)
    expect(count(html, 'href="#awards"')).toBe(0)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships (the {' '} expression before <a>).
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
  })

  it('renders the navbar island with the wordmark, links and closed dark toggle', () => {
    // Header wordmark (text directly in the anchor) + footer wordmark.
    expect(count(tight, '>Forma</a>')).toBe(1)
    // Desktop navbar links (no mobile menu ships). About / Portfolio /
    // Blog / Contact / Pricing also occur in the footer's column links;
    // "Services" only in the navbar (the footer's column title is an h3).
    expect(count(tight, '>About</a>')).toBe(2)
    expect(count(tight, '>Portfolio</a>')).toBe(2)
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Pricing</a>')).toBe(2)
    expect(count(tight, '>Blog</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
    expect(count(tight, '>Book Consultation</a>')).toBe(1)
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
    expect(count(html, '<circle cx="12" cy="12" r="4">')).toBe(0)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    // No hamburger and no mobile menu in this design.
    expect(count(html, 'aria-label="Open menu"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(0)
    // Five FAQ toggles ship collapsed; nothing is open on first render.
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    // The Book Consultation CTA ships the ButtonLink class set resolved
    // with the real tailwind-merge (size sm, rounded-full).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-8 text-sm rounded-full px-5',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the h1, both CTAs and the seeded background', () => {
    expect(count(flat, 'Award-Winning Design Studio')).toBe(1)
    expect(count(flat, 'Transforming Spaces Into Extraordinary Experiences')).toBe(1)
    expect(
      count(
        flat,
        'Forma is a full-service interior design studio. We craft timeless residential, commercial, and hospitality interiors that balance beauty, function, and craft.',
      ),
    ).toBe(1)
    // Both CTA labels: hero + CTA band primary, hero outline once.
    expect(count(tight, '>Book a Consultation</a>')).toBe(2)
    expect(count(tight, '>View Our Work</a>')).toBe(1)
    // The two resolved static ButtonLink class sets (primary ×2, the
    // hero outline once).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 rounded-full px-8 py-3 text-base',
      ),
    ).toBe(2)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border bg-transparent dark:text-gray-200 dark:hover:bg-gray-800 h-10 rounded-full border-white/40 px-8 py-3 text-base text-white hover:bg-white/10 dark:border-gray-500',
      ),
    ).toBe(1)
    // The eyebrow badge and the hero text-shadow ship.
    expect(count(html, 'text-shadow: 0 2px 20px rgba(0,0,0,0.3)')).toBe(1)
  })

  it('renders the services, portfolio and process bands', () => {
    expect(count(flat, 'Comprehensive Design Services')).toBe(1)
    // "Residential Design" also matches "Best Residential Design"
    // (awards) and the footer link; likewise Commercial / Hospitality;
    // "Space Planning" also matches the contact form's select option.
    expect(count(flat, 'Residential Design')).toBe(3)
    expect(count(flat, 'Commercial Design')).toBe(3)
    expect(count(flat, 'Hospitality Design')).toBe(3)
    expect(count(flat, 'Space Planning')).toBe(3)
    expect(count(flat, 'Color &amp; Material Consulting')).toBe(1)
    expect(count(flat, 'Renovation Management')).toBe(1)
    for (const blurb of [
      'Bespoke interiors for homes of every scale, from full renovations to curated styling, designed around how you actually live.',
      'Workplaces and retail environments that express brand identity while keeping employees and customers comfortable.',
      'Hotels, restaurants, and lounges with memorable atmospheres that turn first-time guests into loyal regulars.',
      'Palette, finish, and material guidance grounded in light, texture, and longevity — so every surface earns its place.',
      'Thoughtful layouts that maximize flow, storage, and natural light, whether we are working with one room or an entire floor.',
      'End-to-end oversight of contractors, permits, and schedules, keeping complex renovations on time and on budget.',
    ]) {
      expect(count(flat, blurb)).toBe(1)
    }
    // lucide house / building-complex / sofa / palette / layout-template
    // / hammer geometries.
    expect(
      count(
        html,
        'd="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"')).toBe(1)
    expect(count(html, 'd="M12 4v9"')).toBe(1)
    expect(count(html, '<rect x="3" y="3" width="18" height="7" rx="1">')).toBe(1)
    expect(count(html, 'd="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172')).toBe(1)
    // Portfolio: the heading, the intro and six captions (each also the
    // matching photo's alt attribute).
    expect(count(flat, 'Featured Projects')).toBe(1)
    expect(
      count(
        flat,
        'A selection of recent work across residential, commercial, and hospitality interiors.',
      ),
    ).toBe(1)
    for (const title of [
      'Coral Gables Residence',
      'SoFi Office Complex',
      'The Setai Penthouse',
      'Mandarin Oriental Suite',
      'Wynwood Gallery',
      'Brickell Heights Loft',
    ]) {
      expect(count(flat, title)).toBe(2) // alt + figcaption
    }
    expect(count(flat, 'Residential</p>')).toBe(2)
    expect(count(flat, 'Hospitality</p>')).toBe(2)
    expect(count(flat, 'Commercial</p>')).toBe(2)
    // Process: heading + four numbered steps with lucide geometries.
    expect(count(flat, 'How We Work')).toBe(1)
    for (const step of ['Consult', 'Design', 'Refine', 'Execute']) {
      expect(count(tight, `>${step}<`)).toBe(1)
    }
    expect(count(tight, '>01<')).toBe(1)
    expect(count(tight, '>02<')).toBe(1)
    expect(count(tight, '>03<')).toBe(1)
    expect(count(tight, '>04<')).toBe(1)
    expect(count(html, 'd="m18 13-1.375-6.874a1 1 0 0 0-.746-.776')).toBe(1)
    expect(count(html, '<circle cx="11" cy="11" r="2" fill="none">')).toBe(1)
    expect(count(html, 'd="M21 12h-9"')).toBe(1)
    expect(count(html, 'd="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"')).toBe(1)
  })

  it('renders the testimonials island with the first quote and the counter', () => {
    expect(count(flat, 'What Our Clients Say')).toBe(1)
    expect(
      count(flat, 'Homeowners and business leaders on what it is like to work with our studio.'),
    ).toBe(1)
    expect(count(flat, 'Isabella Fontaine')).toBe(1)
    expect(count(flat, 'Homeowner, Coral Gables')).toBe(1)
    // Only the active quote SSRs — the other two ship in the island
    // chunk and are covered by the island tests.
    expect(count(flat, 'Daniel Okafor')).toBe(0)
    expect(count(flat, 'Elena Marchetti')).toBe(0)
    // The counter renders with React's text separators.
    expect(count(html, '1<!-- --> / <!-- -->3')).toBe(1)
    expect(count(html, 'aria-label="Previous testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Next testimonial"')).toBe(1)
    expect(count(html, 'd="m12 19-7-7 7-7"')).toBe(1)
    expect(count(html, 'd="M19 12H5"')).toBe(1)
    expect(count(html, 'd="M5 12h14"')).toBe(1)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(1)
    // lucide Quote — two paths, one figure.
    expect(
      count(
        html,
        'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
      ),
    ).toBe(1)
    expect(count(html, '“')).toBe(1)
    expect(count(html, '”')).toBe(1)
  })

  it('renders the awards band with the six items', () => {
    expect(count(flat, 'Awards &amp; Accolades')).toBe(1)
    expect(count(flat, 'Honors our studio has earned for design excellence and craft.')).toBe(1)
    for (const award of [
      'Best Residential Design',
      'Hospitality Design Award',
      'Innovation in Commercial Design',
      'Emerging Studio of the Year',
      'Sustainable Design Leader',
      'Top 50 Interior Designers',
    ]) {
      expect(count(flat, award)).toBe(1)
    }
    // lucide Award — one path + one circle per card.
    expect(
      count(
        html,
        'd="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"',
      ),
    ).toBe(6)
    expect(count(html, '<circle cx="12" cy="8" r="6" fill="none">')).toBe(6)
  })

  it('renders the faq island with all five questions collapsed', () => {
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'Answers to the questions we hear most often from new clients.')).toBe(1)
    for (const question of [
      'How does the design consultation work?',
      'How long does a typical project take?',
      'Can you work within my budget?',
      'Do you offer packages for different project sizes?',
      'Can you work with clients remotely?',
    ]) {
      expect(count(flat, question)).toBe(1)
    }
    // The reference starts with none open: no answer ships, no panel is
    // expanded, nothing is hidden — the answers are covered by the
    // island tests instead.
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'hidden=""')).toBe(0)
    expect(count(flat, 'We visit your space, discuss your goals and lifestyle')).toBe(0)
    expect(count(flat, 'Your proposal always includes a detailed schedule with milestones.')).toBe(
      0,
    )
    // lucide ChevronDown ×5, none rotated.
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(5)
    expect(count(html, 'rotate-180')).toBe(0)
  })

  it('renders the contact island with the form, detail cards and empty state', () => {
    expect(count(flat, 'Start Your Design Journey')).toBe(1)
    expect(
      count(
        flat,
        'Tell us about your space and we will get back to you within one business day with next steps.',
      ),
    ).toBe(1)
    for (const label of [
      'Full Name',
      'Email Address',
      'Phone Number',
      'Project Type',
      'Project Details',
    ]) {
      expect(count(flat, label)).toBe(1)
    }
    expect(count(flat, 'Send Message')).toBe(1)
    expect(html.match(/<input/g)).toHaveLength(3)
    expect(html.match(/<select/g)).toHaveLength(1)
    expect(html.match(/<textarea/g)).toHaveLength(1)
    expect(count(flat, 'Select a project type')).toBe(1)
    // Empty state: no success panel and no error alerts in the SSR output.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(flat, 'Thanks for reaching out!')).toBe(0)
    // Four detail cards (the phone number and email also appear in the
    // footer's contact line, hence flat = 2).
    expect(count(flat, '(305) 555-0142')).toBe(2)
    expect(count(flat, 'studio@forma.design')).toBe(2)
    expect(count(flat, '1200 Brickell Ave, Suite 400, Miami, FL 33131')).toBe(1)
    expect(count(flat, 'Sun: Closed')).toBe(1)
    expect(count(flat, 'Studio Hours')).toBe(1)
    // The submit button ships Button's resolved class set (Button's
    // base carries the disabled: modifiers ButtonLink's does not).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 mt-6 w-full rounded-full px-6 py-3 text-base sm:w-auto',
      ),
    ).toBe(1)
    // lucide Phone / Mail / MapPin / Clock / Send geometries.
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    expect(count(html, 'd="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2">')).toBe(1)
    expect(count(html, 'd="M20 10c0 4.993-5.539 10.193-7.399 11.799')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3" fill="none">')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10" fill="none">')).toBe(1)
    expect(count(html, 'd="M12 6v6l4 2"')).toBe(1)
    expect(count(html, 'd="M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1)
    expect(count(html, 'd="m21.854 2.147-10.94 10.939"')).toBe(1)
  })

  it('renders the CTA band and the footer columns, socials and Component Dock credit', () => {
    expect(count(flat, 'Ready to Transform Your Space?')).toBe(1)
    expect(
      count(
        flat,
        'Book a complimentary consultation and discover what thoughtful design can do for your home or business.',
      ),
    ).toBe(1)
    expect(count(tight, '>View Portfolio</a>')).toBe(1)
    // The CTA band's outline class set resolved with the real
    // tailwind-merge (border-white/30 displaces border-gray-300).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border bg-transparent dark:text-gray-200 dark:hover:bg-gray-800 h-10 rounded-full border-white/30 px-8 py-3 text-base text-white hover:bg-white/10 dark:border-gray-600',
      ),
    ).toBe(1)
    // Footer brand block.
    expect(
      count(
        flat,
        'A full-service interior design studio crafting timeless residential, commercial, and hospitality interiors.',
      ),
    ).toBe(1)
    expect(count(flat, '(305) 555-0142 · studio@forma.design')).toBe(1)
    // Column links (About / Portfolio / Pricing / Blog / Contact also
    // occur in the navbar — asserted there).
    for (const link of [
      'Careers',
      'Residential Design',
      'Commercial Design',
      'Hospitality Design',
      'Renovation',
      'Process',
      'FAQ',
    ]) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // Copyright bar + bottom links.
    expect(count(tight, '>© 2026 Forma. All rights reserved.</')).toBe(1)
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
    // Navbar (dark flip), Testimonials (carousel), Contact (form
    // validation) and Faq (accordion) are the only client:load islands;
    // every other section is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'ssr client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
  })

  it('generates the Forma gold tokens, Playfair/DM Sans stacks and dark variants', () => {
    expect(css).not.toBe('')
    // Gold primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#c49536')).toBe(true)
    expect(hasHex(css, '#a87a2a')).toBe(true)
    expect(hasHex(css, '#d4a854')).toBe(true)
    expect(hasHex(css, '#8c6124')).toBe(true)
    expect(hasHex(css, '#fbf6ec')).toBe(true)
    expect(hasHex(css, '#573a1a')).toBe(true)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typefaces (lightningcss normalises the quotes
    // to double); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"DM Sans"/)
    expect(css).toMatch(/--font-serif:\s*"Playfair Display"/)
    expect(css).not.toMatch(/--font-sans:\s*"Inter"/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
