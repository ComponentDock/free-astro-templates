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
    expect(html).toContain('<title>Parapet — Astro Template</title>')
    expect(
      count(
        flat,
        'Parapet — a free construction company landing template with a hero, stats strip, services, project portfolio, before/after results, four-step process, about section, testimonials carousel, quote form, FAQ accordion, CTA, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats, services, projects, results, process, about,
    // testimonials, contact, faq, cta.
    expect(html.match(/<section/g)).toHaveLength(11)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // services, projects, results, process, about, testimonials,
    // contact, faq, cta.
    expect(html.match(/<h2/g)).toHaveLength(9)
    // services 6 + projects 4 + process 4 + contact detail cards 4 +
    // footer columns 3 + faq accordions 5.
    expect(html.match(/<h3/g)).toHaveLength(26)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's three column navs (the
    // reference ships no mobile menu).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Services', 'Company', 'Support']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // Two before/after figures + the active testimonial figure (the
    // carousel island SSRs one quote only).
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(1)
    // The footer's three column lists (12 links).
    expect(html.match(/<ul/g)).toHaveLength(3)
    expect(count(tight, '<li>')).toBe(12)
    // One eager hero photo + four project photos + four before/after
    // photos (all seeded picsum, no image preloads).
    expect(html.match(/<img/g)).toHaveLength(9)
    expect(count(html, 'src="https://picsum.photos/')).toBe(9)
    expect(count(html, 'loading="lazy"')).toBe(8)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'seed/parapet-1/1920/1080')).toBe(1)
    for (let n = 2; n <= 9; n += 1) {
      expect(count(html, `seed/parapet-${n}/800/600`)).toBe(1)
    }
    // One Google family in one stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Outfit:wght@300;400;500;600;700;800')).toBe(1)
    // Section ids from the reference's anchor map — every band the
    // navbar links carries its id.
    for (const id of [
      'home',
      'services',
      'projects',
      'results',
      'process',
      'about',
      'testimonials',
      'contact',
      'faq',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census: #home = navbar wordmark + 12 footer column links +
    // 3 bottom links + 3 socials = 19; #services/#process/#about =
    // navbar link only; #projects = navbar link + hero secondary CTA;
    // #contact = navbar link + navbar CTA + hero primary + CTA primary
    // = 4; the two phone CTAs share one tel href.
    expect(count(html, 'href="#home"')).toBe(19)
    for (const href of ['#services', '#process', '#about']) {
      expect(count(html, `href="${href}"`)).toBe(1)
    }
    expect(count(html, 'href="#projects"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(4)
    expect(count(html, 'href="tel:5551234567"')).toBe(1)
    expect(count(html, 'href="#results"')).toBe(0)
    expect(count(html, 'href="#testimonials"')).toBe(0)
    expect(count(html, 'href="#faq"')).toBe(0)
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
    expect(count(tight, '>Parapet</a>')).toBe(1)
    expect(count(tight, '>Parapet</p>')).toBe(1)
    // Desktop navbar links (no mobile menu ships). About and Contact
    // also occur in the footer columns.
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Projects</a>')).toBe(1)
    expect(count(tight, '>Process</a>')).toBe(1)
    expect(count(tight, '>About</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
    expect(count(tight, '>Get a Quote</a>')).toBe(1)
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
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // No hamburger and no mobile menu in this design.
    expect(count(html, 'aria-label="Open menu"')).toBe(0)
    // The HardHat tile geometry ships 2× (navbar + footer brand).
    expect(count(html, '<rect x="2" y="15" width="20" height="4" rx="1"')).toBe(2)
    expect(count(html, 'd="M14 6a6 6 0 0 1 6 6v3"')).toBe(2)
    // The navbar CTA ships the ButtonLink class set resolved with the
    // real tailwind-merge (size sm, rounded-lg px-5).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-8 text-sm rounded-lg px-5',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the badge, the h1, both CTAs, the stats and the photo', () => {
    expect(count(flat, 'Trusted by 500+ clients since 1998')).toBe(1)
    // The h1 keeps the reference's span split with a plain space.
    expect(
      count(flat, 'Building Tomorrow\'s <span class="text-primary-400">Landmarks</span>'),
    ).toBe(1)
    expect(count(flat, "Building Tomorrow's<span")).toBe(0)
    expect(
      count(
        flat,
        'We deliver exceptional quality construction for residential and commercial projects. From concept to completion, our expert team ensures every detail meets the highest standards.',
      ),
    ).toBe(1)
    expect(count(flat, 'Get Free Estimate')).toBe(2)
    expect(count(tight, '>View Our Projects</a>')).toBe(1)
    // The two resolved static ButtonLink class sets (primary ×1,
    // bordered secondary ×1 — both keep the shared primary fill, as
    // the React reference renders them).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-lg bg-primary-600 px-8 py-4 text-base font-medium text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-10 rounded-lg border-2 border-white/20 px-8 py-4 text-base font-medium text-white transition-all hover:border-white/40 hover:bg-white/5',
      ),
    ).toBe(1)
    // Hero stats (the strip / about bands repeat two of them).
    expect(count(tight, '>500+<')).toBe(3)
    expect(count(tight, '>25+<')).toBe(3)
    expect(count(tight, '>98%<')).toBe(2)
    expect(count(tight, '>12<')).toBe(2)
    expect(count(flat, 'On-time Delivery')).toBe(1)
    expect(count(flat, 'Industry Awards')).toBe(2)
    // ArrowRight (hero + CTA band) and the eager hero photo.
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    expect(count(html, 'loading="eager"')).toBe(1)
  })

  it('renders the stats strip with the four company metrics', () => {
    expect(count(html, 'aria-label="Company statistics"')).toBe(1)
    expect(count(tight, '>On-Time Delivery<')).toBe(1)
    expect(count(tight, '>Team Members<')).toBe(2)
    expect(count(tight, '>150+<')).toBe(2)
  })

  it('renders the services band with six cards and their lucide geometries', () => {
    expect(count(tight, '>What We Build</h2>')).toBe(1)
    expect(
      count(
        flat,
        'From foundation to finish, we offer comprehensive construction services tailored to your unique vision and requirements.',
      ),
    ).toBe(1)
    for (const title of [
      'Residential Construction',
      'Commercial Buildings',
      'Renovation &amp; Remodeling',
      'Interior Design',
      'Project Management',
      'Green Building',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Home / Building2 / Hammer (shared with Process) / Paintbrush /
    // Settings / Leaf chips.
    expect(
      count(
        html,
        'd="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M10 12h4"')).toBe(1)
    expect(count(html, 'd="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"')).toBe(2)
    expect(count(html, 'd="m14.622 17.897-10.68-2.913"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="3"')).toBe(1)
    expect(count(html, 'd="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281')).toBe(1)
  })

  it('renders the projects band with the four portfolio cards', () => {
    expect(count(tight, '>Our Recent Projects</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Explore our portfolio of completed projects showcasing our commitment to quality craftsmanship and innovative design.',
      ),
    ).toBe(1)
    for (const title of [
      'Skyline Tower Complex',
      'Riverside Luxury Estates',
      'Metro Innovation Hub',
      'Lakeside Residence',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
      expect(count(html, `alt="${title}"`)).toBe(1)
    }
    // Year · type chips and locations (Houston doubles with the
    // contact card's address line).
    for (const chip of [
      '2024 · Commercial',
      '2024 · Residential',
      '2023 · Commercial',
      '2023 · Renovation',
    ]) {
      expect(count(flat, chip)).toBe(1)
    }
    expect(count(flat, 'The Woodlands, TX')).toBe(1)
    expect(count(flat, 'Austin, TX')).toBe(1)
    expect(count(flat, 'San Antonio, TX')).toBe(1)
    expect(count(flat, 'Houston, TX')).toBe(2)
  })

  it('renders the results band with two before/after treatment pairs', () => {
    expect(count(tight, '>Project Transformations</h2>')).toBe(1)
    expect(
      count(flat, 'See the dramatic before and after of our renovation and construction projects.'),
    ).toBe(1)
    expect(count(tight, '>Home Renovation</figcaption>')).toBe(1)
    expect(count(tight, '>Kitchen Remodel</figcaption>')).toBe(1)
    expect(count(tight, '>Before</span>')).toBe(2)
    expect(count(tight, '>After</span>')).toBe(2)
    expect(count(html, 'alt="Home Renovation before"')).toBe(1)
    expect(count(html, 'alt="Home Renovation after"')).toBe(1)
    expect(count(html, 'alt="Kitchen Remodel before"')).toBe(1)
    expect(count(html, 'alt="Kitchen Remodel after"')).toBe(1)
  })

  it('renders the process band with the four numbered steps', () => {
    expect(count(tight, '>How We Build</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Our proven four-step process ensures every project is delivered on time, on budget, and to the highest quality standards.',
      ),
    ).toBe(1)
    for (const title of ['Consultation', 'Planning', 'Construction', 'Handover']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // MessagesSquare / ClipboardList rect / KeyRound circle (Hammer is
    // asserted with the services band above).
    expect(
      count(
        html,
        'd="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"',
      ),
    ).toBe(1)
    expect(count(html, '<rect x="8" y="2" width="8" height="4" rx="1"')).toBe(1)
    expect(count(html, '<circle cx="16.5" cy="7.5" r="0.5"')).toBe(1)
  })

  it('renders the about band with the heading, blurbs and the stat grid', () => {
    expect(count(tight, '>Building Excellence Since 1998</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Parapet has been at the forefront of the construction industry for over 25 years.',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'Our team of skilled professionals brings together decades of combined experience in residential, commercial, and industrial construction.',
      ),
    ).toBe(1)
    expect(count(tight, '>500+<')).toBe(3)
    expect(count(tight, '>150+<')).toBe(2)
  })

  it('renders the testimonials island with the first review, stars and controls', () => {
    expect(count(tight, '>What Our Clients Say</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Hear from homeowners and business owners who trusted us to bring their vision to life.',
      ),
    ).toBe(1)
    // Only the active review ships in the SSR output; the other five
    // live in the island chunk and are covered by the island tests.
    expect(count(flat, 'Robert &amp; Maria Garcia')).toBe(1)
    expect(count(flat, 'Homeowners, The Woodlands')).toBe(1)
    expect(count(flat, 'David Chen')).toBe(0)
    expect(count(flat, 'Sarah Thompson')).toBe(0)
    expect(count(flat, 'Marcus Johnson')).toBe(0)
    expect(count(flat, 'Emily Rodriguez')).toBe(0)
    expect(count(flat, 'James Carter')).toBe(0)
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

  it('renders the contact island with the empty form and the four detail cards', () => {
    expect(count(tight, '>Request a Free Quote</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Ready to start your project? Fill out the form below and our team will get back to you within 24 hours with a detailed estimate.',
      ),
    ).toBe(1)
    for (const label of [
      'Full Name',
      'Email Address',
      'Phone Number',
      'Project Type',
      'Project Details',
    ]) {
      expect(count(tight, `>${label}</label>`)).toBe(1)
    }
    // Three inputs + one select + one textarea; the select ships six
    // options (the empty placeholder + five project types).
    expect(html.match(/<input/g)).toHaveLength(3)
    expect(html.match(/<select/g)).toHaveLength(1)
    expect(html.match(/<textarea/g)).toHaveLength(1)
    expect(html.match(/<option/g)).toHaveLength(6)
    expect(count(tight, '>Select a project type</option>')).toBe(1)
    expect(count(html, 'value="Residential Construction"')).toBe(1)
    // Empty state: no errors and no success panel in the SSR output.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(flat, 'Quote request received!')).toBe(0)
    // Detail cards.
    for (const label of ['Phone', 'Email', 'Address', 'Office Hours']) {
      expect(count(tight, `>${label}</h3>`)).toBe(1)
    }
    expect(count(flat, '(555) 123-4567')).toBe(1)
    expect(count(flat, 'info@parapet.com')).toBe(1)
    expect(count(flat, '456 Construction Ave')).toBe(1)
    expect(count(flat, 'Houston, TX 77001')).toBe(1)
    expect(count(flat, 'Monday - Friday: 7:00 AM - 6:00 PM')).toBe(1)
    expect(count(flat, 'Sunday: Closed')).toBe(1)
    // Phone (CTA band + card) + Mail rect + MapPin circle + Clock +
    // Send geometries and Button's resolved class set on the submit.
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(2)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    expect(count(html, 'd="M12 6v6l4 2"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
    expect(count(html, 'd="M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1)
    expect(count(tight, '>Send Message</button>')).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm mt-8 w-full rounded-lg py-3 sm:w-auto',
      ),
    ).toBe(1)
  })

  it('renders the FAQ island with none of the five answers open', () => {
    expect(count(tight, '>Frequently Asked Questions</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Find answers to common questions about our construction services and project process.',
      ),
    ).toBe(1)
    expect(count(flat, 'How long does a typical construction project take?')).toBe(1)
    // The accordion starts closed: five toggles, no answers in the HTML.
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Project timelines vary based on scope')).toBe(0)
    expect(count(flat, 'we manage the entire permit process')).toBe(0)
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(5)
  })

  it('renders the CTA band with both resolved ButtonLink class sets', () => {
    expect(count(html, 'aria-label="Start your project"')).toBe(1)
    expect(count(tight, '>Ready to Start Your Project?</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Let our experienced team turn your construction vision into reality. Get a free, no-obligation estimate today.',
      ),
    ).toBe(1)
    expect(count(tight, '>Get Free Estimate</a>')).toBe(1)
    expect(count(tight, '>Call Us Now</a>')).toBe(1)
    expect(count(html, 'href="tel:5551234567"')).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-lg bg-white px-8 py-4 text-base font-medium text-primary-700 hover:bg-primary-50',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-10 rounded-lg border-2 border-white/40 px-8 py-4 text-base text-white hover:border-white/70 hover:bg-white/10',
      ),
    ).toBe(1)
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    expect(
      count(
        flat,
        'Premium construction services delivering exceptional quality for residential and commercial projects.',
      ),
    ).toBe(1)
    // Twelve column links (all → #home): Services / Company / Support.
    // About and Contact also ship as navbar links.
    for (const link of [
      'Residential',
      'Commercial',
      'Renovation',
      'Project Management',
      'Team',
      'Careers',
      'News',
      'FAQ',
      'Safety Policy',
      'Certifications',
    ]) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    expect(count(tight, '>About</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
    for (const title of ['Services', 'Company', 'Support']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Copyright bar + bottom links.
    expect(count(tight, '>© 2026 Parapet. All rights reserved.</')).toBe(1)
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    expect(count(tight, '>Style Guide</a>')).toBe(1)
    // Three socials with the inline filled brand paths (one each).
    for (const label of ['LinkedIn', 'X', 'Facebook']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(
      count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954'),
    ).toBe(1)
    expect(count(html, 'd="M20.447 20.452h-3.554v-5.569c0-1.328')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    // The HardHat tile geometry also ships in the footer brand block.
    expect(count(html, '<rect x="2" y="15" width="20" height="4" rx="1"')).toBe(2)
  })

  it('ships exactly four React islands', () => {
    // Navbar (dark flip), Testimonials (carousel), Faq (accordion) and
    // Contact (quote form) are the only client:load islands; every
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

  it('generates the amber tokens, Outfit stack and dark variants', () => {
    expect(css).not.toBe('')
    // Amber primary ramp replaces the shared indigo scale.
    for (const hex of [
      '#fffbeb',
      '#fef3c7',
      '#fde68a',
      '#fcd34d',
      '#fbbf24',
      '#f59e0b',
      '#d97706',
      '#b45309',
      '#92400e',
      '#78350f',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // The design's own typeface (lightningcss normalises the quotes to
    // double); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"?Outfit/)
    expect(css).not.toMatch(/--font-sans:\s*"?Inter/)
    // The star ratings resolve through Tailwind's default yellow-400.
    expect(css).toContain('.text-yellow-400{color:var(--color-yellow-400)}')
    expect(css).toContain('--color-yellow-400:oklch(85.2% .199 91.936)')
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
