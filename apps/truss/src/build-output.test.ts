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

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Truss — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // home (wraps the nested #about div), services, testimonials
    // (island), projects — as in the React reference.
    expect(html.match(/<section/g)).toHaveLength(4)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // mission, Our Services, Our Projects.
    expect(html.match(/<h2/g)).toHaveLength(3)
    // 4 services + 5 projects + 5 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(14)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // The reference's typeface ships via Google Fonts (Inter).
    expect(count(html, 'family=Inter')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (wordmark, links, toggle, menu)', () => {
    // "Truss." wordmark (header island; the mobile copy ships only while open).
    expect(count(tight, '>Truss<span class="text-brand">.</span>')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // The five nav labels appear once each (the footer columns link the
    // project/service titles instead).
    expect(count(tight, '>Home</a>')).toBe(1)
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Projects</a>')).toBe(1)
    expect(count(tight, '>About</a>')).toBe(1)
    expect(count(tight, '>Contact Us</a>')).toBe(1)
    expect(count(tight, '>Dark mode</button>')).toBe(1)
    expect(count(tight, '>Light mode</button>')).toBe(0)
    // The hamburger renders its lucide Menu glyph in the static HTML.
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    // The mobile menu and the X glyph are absent while closed.
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    expect(count(html, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
  })

  it('renders the hero with the headline, intro column, CTA and counters', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(tight, '>Intro</p>')).toBe(1)
    expect(count(tight, '>Creates Smart Architecture.</h1>')).toBe(1)
    // The long lorem paragraph ships in the hero, the mission block and
    // the island's first testimonial quote.
    expect(
      count(
        flat,
        'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.',
      ),
    ).toBe(3)
    // The square ArrowRight CTA (icon-only, accessible name) → #about.
    expect(count(html, 'aria-label="Read more"')).toBe(1)
    expect(count(html, 'href="#about"')).toBe(2)
    // The ArrowRight glyph ships on the hero CTA, the mission link and
    // the four service cards.
    expect(count(html, 'd="M5 12h14"')).toBe(6)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(6)
    // The three stat counters.
    expect(count(tight, '>25</span>')).toBe(1)
    expect(count(tight, '>159</span>')).toBe(1)
    expect(count(tight, '>298</span>')).toBe(1)
    expect(count(tight, '>Years</span>')).toBe(1)
    expect(count(tight, '>Projects</span>')).toBe(1)
    expect(count(tight, '>Number</span>')).toBe(1)
    expect(count(tight, '>experience</span>')).toBe(1)
    expect(count(tight, '>build</span>')).toBe(1)
    expect(count(tight, '>people</span>')).toBe(1)
  })

  it('renders the about band with the overlapping photos and mission block', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(html, 'https://picsum.photos/seed/truss-1/900/650')).toBe(1)
    expect(count(html, 'https://picsum.photos/seed/truss-2/500/700')).toBe(1)
    // Descriptive alt text on both photos (content images).
    expect(count(html, 'alt="Modern living space designed by Truss"')).toBe(1)
    expect(count(html, 'alt="Bright reading corner with a wooden chair"')).toBe(1)
    expect(count(tight, '>Mission</p>')).toBe(1)
    expect(count(tight, '>Architectures for Complex Projects</h2>')).toBe(1)
    // "Read more" text: mission link (1) + four service cards (4); the
    // hero CTA's accessible name adds one more occurrence overall.
    expect(count(tight, '>Read more<svg')).toBe(5)
    expect(count(flat, 'Read more')).toBe(6)
    // nav About link + mission "Read more" link.
    expect(count(html, 'href="#services"')).toBe(6)
  })

  it('renders the services grid with four cards and the offset rhythm', () => {
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(tight, '>Services</p>')).toBe(1)
    expect(count(tight, '>Our Services</h2>')).toBe(1)
    for (const title of ['Architect', 'Interior Design', 'Landscape Design', 'Consultancy']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
      expect(count(tight, `>${title}</a>`)).toBe(1)
    }
    // Cards 2 and 4 carry the reference's offset.
    expect(count(html, 'lg:mt-28')).toBe(2)
    for (let index = 3; index <= 6; index += 1) {
      expect(count(html, `src="https://picsum.photos/seed/truss-${index}/600/450"`)).toBe(1)
    }
    // The shared service blurb ships 4×, the footer's About blurb 1×
    // and the long lorem paragraph (hero + mission + island quote) 3×.
    expect(count(flat, 'there live the blind texts.')).toBe(8)
    // nav Services link + mission link + four service cards.
    expect(count(html, 'href="#contact"')).toBe(10)
  })

  it('renders the testimonials island with the first slide and controls', () => {
    // The island server-renders slide 1.
    expect(count(html, 'Carl Anderson')).toBe(1)
    expect(count(html, 'CEO, Co-Founder')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/truss-7/200/200"')).toBe(1)
    // Curly-quoted quote — the only “…” text on the page. React SSR
    // emits `<!-- -->` between the quote character and the text node.
    expect(count(flat, '“<!-- -->Far far away')).toBe(1)
    expect(count(flat, 'ocean.<!-- -->”')).toBe(1)
    // Dot tablist + prev/next controls with lucide chevron geometry.
    expect(count(html, 'role="tablist"')).toBe(1)
    expect(count(html, 'aria-label="Testimonial slides"')).toBe(1)
    expect(html.match(/role="tab"/g) ?? []).toHaveLength(4)
    expect(count(html, 'aria-selected="true"')).toBe(1)
    expect(count(html, 'aria-label="Previous testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Next testimonial"')).toBe(1)
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
    // The warm band token ships in the stylesheet.
    expect(css).toContain('#fff9f6')
  })

  it('renders the projects grid with five seeded cards', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(tight, '>Projects</p>')).toBe(1)
    expect(count(tight, '>Our Projects</h2>')).toBe(1)
    const cards = [
      ['La Lega Stadium', 'Madrid, Spain'],
      ['France Building', 'Paris, France'],
      ['22 New Homes', 'Berlin, Germany'],
      ['Manage Center', 'London, UK'],
      ['Sports Hall', 'Milan, Italy'],
    ] as const
    for (const [title, place] of cards) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
      expect(count(tight, `>${title}</a>`)).toBe(1)
      expect(count(tight, `>${place}</span>`)).toBe(1)
    }
    for (let index = 11; index <= 15; index += 1) {
      expect(count(html, `src="https://picsum.photos/seed/truss-${index}/600/450"`)).toBe(1)
    }
  })

  it('renders the footer columns, socials, contact details and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    for (const heading of ['About Truss.', 'Connect', 'Projects', 'Services', 'Contact']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(flat, 'Far far away, behind the word mountains')).toBe(8)
    expect(count(flat, '43 Raymouth Rd. Baltemoer, London 3910')).toBe(1)
    // Two identical phone links (href + text node each).
    expect(count(html, 'href="tel:+112****7890"')).toBe(2)
    expect(count(tight, '>+1(123)-456-7890</a>')).toBe(2)
    expect(count(html, 'href="mailto:info@mydomain.com"')).toBe(1)
    expect(count(tight, '>info@mydomain.com</a>')).toBe(1)
    // Six social circles with the brand SVG paths 1:1 (prefixes — the
    // `d` attributes continue past the probed text).
    for (const label of ['Instagram', 'X', 'Facebook', 'LinkedIn', 'Pinterest', 'Dribbble']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
    expect(count(html, 'd="M12.017 0C5.396 0 .029 5.367.029 11.987')).toBe(1)
    expect(count(html, 'd="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0')).toBe(1)
    expect(count(tight, '>© 2026 Truss. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly two React islands and twelve seeded photos', () => {
    // Navbar (dark flip + mobile menu) and the testimonial slider —
    // nothing else needs client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // 2 hero + 4 services + 5 projects + the island's first avatar.
    expect(count(html, 'src="https://picsum.photos/')).toBe(12)
    // Decorative covers ship empty alt text: 4 services + 5 projects +
    // the avatar; the two hero photos carry descriptive alts.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(10)
  })

  it('generates the truss tokens, Inter stack and orange ramp', () => {
    expect(css).not.toBe('')
    // App palette: orange brand + hover orange + ink + mist + faint +
    // paper + coal.
    expect(hasHex(css, '#ff5200')).toBe(true)
    expect(hasHex(css, '#ff6014')).toBe(true)
    expect(hasHex(css, '#000000')).toBe(true)
    expect(hasHex(css, '#888888')).toBe(true)
    expect(hasHex(css, '#bfbfbf')).toBe(true)
    expect(hasHex(css, '#efefef')).toBe(true)
    // The orange primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#fff6f2')).toBe(true)
    expect(hasHex(css, '#ffe9df')).toBe(true)
    expect(hasHex(css, '#ffd0bd')).toBe(true)
    expect(hasHex(css, '#ffab8a')).toBe(true)
    expect(hasHex(css, '#ff7d4d')).toBe(true)
    expect(hasHex(css, '#ff5c1f')).toBe(true)
    expect(hasHex(css, '#e04700')).toBe(true)
    expect(hasHex(css, '#b83a00')).toBe(true)
    expect(hasHex(css, '#8f2d00')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design IS the shared Inter stack — both axes stay Inter.
    expect(css).toMatch(/--font-sans:\s*['"]?Inter['"]?,/)
    expect(css).toMatch(/--font-display:\s*['"]?Inter['"]?,/)
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand-hover:hover')
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
