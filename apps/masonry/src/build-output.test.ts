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

/** lightningcss shortens repeated-triplet hex (#fafafa → #faf) in some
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

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Masonry — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(2)
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typefaces ship via Google Fonts (one link, two families).
    expect(html).toContain('family=Oswald:wght@400;500;600;700')
    expect(html).toContain('family=Roboto:wght@300;400;500;700')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, toggle, hamburger)', () => {
    expect(tight).toContain('>Masonry<span class="text-brand">.</span>')
    // Wordmark ships twice (navbar + footer).
    expect(count(tight, '>Masonry<span class="text-brand">.</span>')).toBe(2)
    expect(tight).toContain('aria-label="Primary"')
    for (const label of ['Home', 'About', 'Services', 'Portfolio']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    // "Contact" also appears in the footer's Support column.
    expect(count(tight, '>Contact</a>')).toBe(2)
    expect(tight).toContain('>Dark mode</button>')
    expect(html).toContain('aria-label="Open menu"')
    // The lucide Menu glyph ships once; the mobile menu is closed in the
    // static HTML (so the X glyph is absent too).
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(tight).not.toContain('aria-label="Mobile menu"')
    expect(tight).not.toContain('Close menu')
  })

  it('renders the hero with the kicker, headline, CTA and two photos', () => {
    expect(tight).toContain('id="home"')
    expect(count(tight, '>Building for Society</p>')).toBe(1)
    expect(tight).toContain('>Precise Created Only For You</h1>')
    expect(tight).toContain('>Get Started')
    expect(html).toContain('src="https://picsum.photos/seed/masonry-hero-1/420/520"')
    expect(html).toContain('src="https://picsum.photos/seed/masonry-hero-2/420/520"')
    expect(html).toContain('alt="Modern concrete architecture facade"')
    expect(html).toContain('alt="Glass and steel building detail"')
    // The lucide ArrowRight geometry (shaft + head).
    expect(html).toContain('d="M5 12h14"')
    expect(html).toContain('d="m12 5 7 7-7 7"')
  })

  it('renders the about section with four fact boxes and the heading', () => {
    expect(tight).toContain('id="about"')
    expect(count(tight, '>About Us</p>')).toBe(1)
    expect(tight).toContain('>We Are Creating Since 1990</h2>')
    expect(count(tight, '>1990</span>')).toBe(4)
    expect(count(tight, '>Projects done</p>')).toBe(4)
    expect(tight).toContain('>View More')
    expect(flat).toContain('For over three decades we have shaped skylines')
  })

  it('renders the three service cards with lucide glyphs', () => {
    expect(tight).toContain('id="services"')
    expect(count(tight, '>What We Do</p>')).toBe(1)
    expect(tight).toContain('>Our Service Offerings</h2>')
    for (const title of ['Total Architecture', 'Interior Solution', 'Construction Guideline']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(tight).toContain('>View All Services</button>')
    // Building glyph (complex office block) — distinctive long path.
    expect(html).toContain(
      'd="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"',
    )
    // House glyph — roof + door.
    expect(html).toContain(
      'd="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"',
    )
    // Hard-hat glyph — dome paths + the brim rect.
    expect(html).toContain('d="M14 6a6 6 0 0 1 6 6v3"')
    expect(html).toContain('width="20" height="4"')
    // Three glyphs sit in brand-tinted circles (the info list and the
    // quote figure use the smaller `h-10`/`h-12` variants).
    expect(count(html, 'h-16 w-16 items-center justify-center rounded-full bg-brand/10')).toBe(3)
  })

  it('renders the portfolio grid with six project cards', () => {
    expect(tight).toContain('id="portfolio"')
    expect(count(tight, '>Recent Work</p>')).toBe(1)
    expect(tight).toContain('>Our Portfolio Museum</h2>')
    expect(tight).toContain('>Featured Projects</h3>')
    for (const title of [
      'Skyline House',
      'Harbor Office',
      'Atrium Museum',
      'Riverside Loft',
      'Pavilion Pavilion',
      'Courtyard Villa',
    ]) {
      expect(count(tight, `>${title}</h4>`)).toBe(1)
    }
    expect(count(tight, '>Residential</p>')).toBe(2)
    for (let n = 1; n <= 6; n += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/masonry-project-${n}/600/400"`)
    }
    expect(tight).toContain('>View All Projects')
  })

  it('renders the testimonial island with the first quote and slider controls', () => {
    expect(tight).toContain('id="testimonials"')
    expect(count(tight, '>Client Love</p>')).toBe(1)
    expect(tight).toContain('>Testimonials</h2>')
    expect(tight).toContain('>Falcon Astle</h3>')
    expect(count(tight, '>Google Android</p>')).toBe(1)
    expect(flat).toContain('turned our brief into a landmark')
    expect(html).toContain('aria-label="Previous testimonial"')
    expect(html).toContain('aria-label="Next testimonial"')
    // The live counter renders "1 / 3" in the server HTML (React's SSR
    // injects `<!-- -->` separators around the expression children).
    expect(flat).toContain('1</span> <!-- -->/ <!-- -->3</span>')
    // The lucide Quote glyph ships its two paths.
    expect(
      count(
        html,
        'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
  })

  it('renders the contact section with the info column and the form island', () => {
    expect(tight).toContain('id="contact"')
    expect(count(tight, '>Get In Touch</p>')).toBe(1)
    expect(tight).toContain('>Send Us Messages</h2>')
    expect(count(tight, '>Contact Info</p>')).toBe(1)
    expect(flat).toContain('56 Construction Ave, New York, NY 10001')
    expect(flat).toContain('+1 (555) 1990-2026')
    expect(flat).toContain('info@masonry.templates')
    expect(tight).toContain('>View Contact Info')
    // MapPin (path + circle), Phone (path), Mail (path + rect).
    expect(html).toContain(
      'd="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"',
    )
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    expect(html).toContain('d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')
    expect(html).toContain('width="20" height="16"')
    // The form island: labels, placeholders, submit; no error yet.
    expect(html).toContain('id="contact-name"')
    expect(html).toContain('id="contact-email"')
    expect(html).toContain('id="contact-message"')
    expect(html).toContain('placeholder="John Doe"')
    expect(html).toContain('placeholder="john@example.com"')
    expect(html).toContain('placeholder="Tell us about your project…"')
    expect(tight).toContain('>Send Message</button>')
    expect(html).not.toContain('role="alert"')
  })

  it('renders the footer columns, blog posts, newsletter, socials and credit', () => {
    for (const heading of ['Recent Blog Posts', 'Company', 'Support', 'Legal']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    for (const post of [
      'Concrete in the City',
      'Timber Frames Revisited',
      'Daylight-First Design',
    ]) {
      // Each post link nests its date span, so assert the title inline.
      expect(count(tight, `>${post}<span`)).toBe(1)
    }
    expect(count(tight, '>About Us</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    expect(html).toContain('placeholder="Your Email Address"')
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    for (const social of ['Facebook', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${social}"`)).toBe(1)
    }
    expect(flat).toContain('© 2026 Masonry. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly four React islands and eight seeded photos', () => {
    // Navbar (dark flip + mobile menu), Testimonials (quote slider),
    // ContactForm (email validation) and SubscribeForm (clear on submit).
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(html.match(/client="load"/g)).toHaveLength(4)
    // All photos ship as `src` attributes (islands are server-rendered).
    expect(count(html, 'src="https://picsum.photos/')).toBe(8)
  })

  it('generates the masonry tokens, yellow ramp and Oswald/Roboto stack', () => {
    expect(css).not.toBe('')
    // App palette: brand yellow + hover yellow + ink + mist + paper + coal.
    expect(hasHex(css, '#f9cc41')).toBe(true)
    expect(hasHex(css, '#f8b600')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#777777')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#000410')).toBe(true)
    // The two accents used sparingly by the reference.
    expect(hasHex(css, '#4cd3e3')).toBe(true)
    expect(hasHex(css, '#38a4ff')).toBe(true)
    // The yellow primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(hasHex(css, '#fef9e8')).toBe(true)
    expect(hasHex(css, '#663714')).toBe(true)
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Oswald declared (display) + Roboto (body); shared Inter pruned.
    expect(css).toMatch(/--font-display:\s*['"]?Oswald['"]?/)
    expect(css).toMatch(/--font-sans:\s*['"]?Roboto['"]?,/)
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
  })
})
