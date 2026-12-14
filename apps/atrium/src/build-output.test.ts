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

/** lightningcss shortens repeated-triplet hex (#f5f5f5 → #f5) in some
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

/** Count occurrences in the whitespace-normalised HTML (source line breaks
 *  survive into exported text nodes, so `>Text</tag>` never matches raw). */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    // Whitespace-normalised copy for text assertions: source line breaks
    // survive into the exported HTML, so match text against this.
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Atrium — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(html).toContain('free architecture &amp; interior design template')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // The reference's typefaces ship via Google Fonts.
    expect(html).toContain('fonts.googleapis.com/css2?family=Playfair+Display')
    expect(html).toContain('family=Roboto:wght@300;400;500;700')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, CTA, toggle)', () => {
    expect(flat).toContain('text-ink dark:text-white">Atrium')
    expect(flat).toContain('text-mist dark:text-white/60">Architecture')
    expect(flat).toContain('aria-label="Primary"')
    expect(flat).toContain('aria-current="page"')
    // Navbar CTA + footer nav "Contact"… the footer CTA says "Contact Us".
    expect(count(flat, '>Get in touch</a>')).toBe(1)
    expect(count(flat, '>Home</a>')).toBe(2) // navbar + footer navigation
    expect(flat).toContain('>About</a>')
    expect(flat).toContain('>Services</a>')
    expect(flat).toContain('>Projects</a>')
    expect(flat).toContain('>Dark mode</button>')
    expect(flat).toContain('aria-label="Open menu"')
    // The mobile menu is closed in the static HTML.
    expect(flat).not.toContain('aria-label="Mobile menu"')
    expect(flat).not.toContain('Close menu')
    expect(flat).toContain('fixed inset-x-0 top-0 z-50')
  })

  it('renders the hero with the headline, blurb and projects CTA', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('We Design Your Space</h1>')
    expect(flat).toContain(
      'From the first sketch to the final finish, we craft thoughtful buildings and interiors for the way you live.',
    )
    expect(count(flat, '>See Our Projects</a>')).toBe(1)
    expect(flat).toContain('min-h-[85vh]')
    expect(flat).toContain('bg-black/40')
    expect(flat).toContain('tracking-[0.18em]')
    expect(flat).toContain('src="https://picsum.photos/seed/atrium-hero/1600/900"')
    // Hand-merged ButtonLink class set (resolved with the real tailwind-merge).
    expect(flat).toContain(
      'class="inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-auto rounded-none border border-white bg-transparent px-12 py-[18px] text-sm font-normal uppercase tracking-[0.2em] text-white hover:bg-white hover:text-ink"',
    )
  })

  it('renders the about split with the badge, bullets and services CTA', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>25<')
    expect(flat).toContain('Years of Experience')
    expect(flat).toContain('Architectural Plan Design and Build</h2>')
    expect(flat).toContain('src="https://picsum.photos/seed/atrium-about/800/900"')
    expect(flat).toContain('alt="Architectural model of a building"')
    expect(count(flat, 'bg-[#02c856]')).toBe(2)
    expect(flat).toContain('Residential and commercial architecture')
    expect(flat).toContain('Interior planning, detailing, and finishes')
    expect(count(flat, '>About Us</a>')).toBe(1) // the CTA (kickers are spans)
    expect(count(flat, 'About Us')).toBe(3) // two kickers + the CTA
    expect(flat).toContain(
      'class="inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 mt-10 h-auto rounded-none border border-ink bg-white px-11 py-[18px] text-sm font-normal uppercase tracking-[0.2em] text-ink hover:bg-ink hover:text-white dark:border-white/60 dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-ink"',
    )
  })

  it('renders the services band with the three cards', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('Make Your Dream with Us</h2>')
    expect(count(flat, '>Interior</h3>')).toBe(1)
    expect(count(flat, '>Exterior</h3>')).toBe(1)
    expect(count(flat, '>Bridge</h3>')).toBe(1)
    expect(flat).toContain('alt="Interior service"')
    expect(flat).toContain('alt="Exterior service"')
    expect(flat).toContain('alt="Bridge service"')
    expect(flat).toContain('src="https://picsum.photos/seed/atrium-service-1/600/400"')
    expect(flat).toContain('src="https://picsum.photos/seed/atrium-service-2/600/400"')
    expect(flat).toContain('src="https://picsum.photos/seed/atrium-service-3/600/400"')
    expect(flat).toContain('Warm, layered interiors planned around natural light')
  })

  it('renders the four alternating project rows', () => {
    expect(flat).toContain('id="projects"')
    expect(flat).toContain('Our Latest Projects</h2>')
    for (const name of ['Abahoni Building', 'MR Kholifa Tower', 'Hiclick Mirror Design']) {
      // Each name ships twice: the alt attribute and the heading.
      expect(count(flat, name)).toBe(2)
    }
    expect(count(flat, 'Galoni Plan &amp; Design')).toBe(2)
    expect(count(flat, 'Dubai, UAE')).toBe(2)
    expect(count(flat, 'Dhaka, Bangladesh')).toBe(2)
    expect(count(flat, '>View More</a>')).toBe(4)
    // Rows 2 and 4 flip image/text order.
    expect(count(flat, 'lg:order-2')).toBe(2)
    expect(count(flat, 'lg:order-1')).toBe(2)
    expect(flat).toContain('src="https://picsum.photos/seed/atrium-project-1/800/600"')
    expect(flat).toContain('src="https://picsum.photos/seed/atrium-project-4/800/600"')
  })

  it('renders the three static testimonial figures', () => {
    expect(count(flat, '<figure')).toBe(3)
    expect(count(flat, '&ldquo;')).toBe(3)
    expect(count(flat, '&rdquo;')).toBe(3)
    expect(flat).toContain('bg-black/70')
    expect(flat).toContain('src="https://picsum.photos/seed/atrium-testimonial/1600/700"')
    for (const name of ['Mithila Rahman', 'Jonas Keller', 'Priya Nair']) {
      expect(count(flat, name)).toBe(1)
    }
    expect(flat).toContain('Designer at Atrium')
    expect(flat).toContain('Project Architect')
    expect(flat).toContain('Interior Stylist')
    for (const avatar of ['atrium-avatar-1', 'atrium-avatar-2', 'atrium-avatar-3']) {
      expect(flat).toContain(`https://picsum.photos/seed/${avatar}/100/100`)
    }
  })

  it('renders the contact island shell with the idle form', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('Send Your Message</h2>')
    expect(flat).toContain('alt="Blueprint drawings on a desk"')
    expect(flat).toContain('placeholder="Your Email"')
    expect(flat).toContain('placeholder="Subject"')
    expect(flat).toContain('placeholder="Message"')
    expect(count(flat, 'sr-only')).toBe(3)
    expect(count(flat, '>Send Us</button>')).toBe(1)
    // Idle state ships: no confirmation in the static HTML.
    expect(flat).not.toContain('role="status"')
    expect(flat).not.toContain('your message has been sent')
  })

  it('renders the footer CTA, columns, socials, copyright and credit', () => {
    expect(flat).toContain('Do You Have Any Project or Query?</h2>')
    expect(flat).toContain('we’ll come back with ideas, not jargon.')
    expect(count(flat, '>Contact Us</a>')).toBe(1)
    expect(count(flat, '>Architecture')).toBe(3) // navbar + footer wordmark + blurb
    expect(flat).toContain('since 2001')
    expect(flat).toContain('aria-label="Footer navigation"')
    expect(flat).toContain('aria-label="Footer services"')
    expect(count(flat, '>Interior</a>')).toBe(1)
    expect(count(flat, '>Exterior</a>')).toBe(1)
    expect(count(flat, '>Bridge</a>')).toBe(1)
    for (const name of ['Twitter', 'Instagram', 'Facebook', 'LinkedIn']) {
      expect(count(flat, `aria-label="${name}"`)).toBe(1)
    }
    expect(flat).toContain(
      '© 2026 Atrium. All rights reserved | More templates at <a href="https://www.componentdock.com/"',
    )
    expect(count(flat, '>Component Dock</a>')).toBe(1)
    expect(flat).toContain('underline underline-offset-4')
  })

  it('ships exactly two React islands (Navbar, ContactForm)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // All 14 photos ship as `src` attributes (no island carries an image).
    expect(html.match(/src="https:\/\/picsum\.photos\//g)).toHaveLength(14)
    expect(html.match(/alt=""/g)).toHaveLength(5)
  })

  it('generates the atrium tokens, orange ramp and Roboto/Playfair stack', () => {
    expect(css).not.toBe('')
    // App palette: brand orange + hover orange + ink + paper + mist + fog + line.
    expect(css).toContain('#ff5e13')
    expect(css).toContain('#e04e0a')
    expect(hasHex(css, '#131313')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    // lightningcss minifies #808080 to the named colour `gray`.
    expect(css.includes('--color-mist:gray') || hasHex(css, '#808080')).toBe(true)
    expect(hasHex(css, '#9e9e9e')).toBe(true)
    expect(hasHex(css, '#c9c9c9')).toBe(true)
    expect(css).toContain('--color-line')
    // The orange primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(css).toContain('#fff4ee')
    expect(css).toContain('#933306')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Roboto (sans) + Playfair Display (serif) declared; shared Inter pruned.
    expect(css).toContain('Roboto')
    expect(css).toContain('Playfair Display')
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The green bullet dot and the hover-brand social rule exist.
    expect(css).toContain('#02c856')
    expect(css).toContain('.hover\\:bg-brand:hover')
  })
})
