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
    expect(html).toContain('<title>Cantilever — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, about, services, projects, testimonials, clients, blog —
    // the footer is a `<footer>`.
    expect(html.match(/<section/g)).toHaveLength(7)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // About + Services + Projects + Testimonials + Blog.
    expect(html.match(/<h2/g)).toHaveLength(5)
    // 3 services + 6 projects + 3 blog + 3 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(15)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // The about eyebrow.
    expect(html.match(/<h6/g)).toHaveLength(1)
    // This design's typefaces ship via Google Fonts (Heebo + Roboto).
    expect(count(html, 'family=Heebo:wght@400;500;700')).toBe(1)
    expect(count(html, 'family=Roboto:wght@400;500;700')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (split nav, wordmark, toggle, menu)', () => {
    // "Cantilever." wordmark (header island; the mobile copy ships only while open).
    expect(count(tight, '>Cantilever<span class="text-brand">.</span>')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Secondary"')).toBe(1)
    // Each nav label ships once in the header — Work/Services/Blog also
    // occur in section copy, so the nav links are asserted via the
    // wordmark + the split navs.
    expect(count(html, 'href="#home"')).toBe(6) // wordmark + nav Home + 4 socials
    expect(count(html, 'href="#about"')).toBe(1) // nav only
    expect(count(html, 'href="#contact"')).toBe(2) // nav + hero CTA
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

  it('renders the static hero with the seeded photo and Get Started CTA', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/cantilever-hero-1/1600/900"')).toBe(1)
    expect(count(html, 'alt="Modern architecture concept design"')).toBe(1)
    expect(count(tight, '>Precise Concept Design for Stylish Living</h1>')).toBe(1)
    expect(count(flat, 'We craft precise, elegant architecture and interiors')).toBe(1)
    expect(count(flat, 'Get Started')).toBe(1)
    // The shared ButtonLink class set resolved by the real tailwind-merge
    // (hero CTA + about CTA ship the identical merged class).
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-8 rounded bg-brand px-8 py-4 text-xs font-bold uppercase text-white transition-colors hover:bg-brand-dark',
      ),
    ).toBe(2)
  })

  it('renders the about band with the seeded studio photo and copy', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/cantilever-about-1/800/600"')).toBe(1)
    expect(count(html, 'alt="Inside the Cantilever studio"')).toBe(1)
    expect(count(flat, 'Welcome to Cantilever')).toBe(1)
    expect(count(tight, '>Precise Concept Design for Unique Stylish Living Alone</h2>')).toBe(1)
    expect(
      count(flat, 'From first sketch to final build, our studio pairs structural precision'),
    ).toBe(1)
    expect(count(flat, 'We believe good architecture is quiet')).toBe(1)
    expect(count(flat, 'More About Us')).toBe(1)
  })

  it('renders the services grid with three cards and lucide glyphs', () => {
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(tight, '>What We Offer to Our Clients</h2>')).toBe(1)
    for (const title of ['Architecture', 'Interior Design', 'Concept Design']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(count(flat, 'Complete building design — from site strategy and structure')).toBe(1)
    expect(count(flat, 'Material palettes, joinery, and spatial composition')).toBe(1)
    expect(count(flat, 'Early-stage ideation and feasibility')).toBe(1)
    // View Details: 3 service cards + 6 project cards.
    expect(count(flat, 'View Details')).toBe(9)
    expect(count(html, 'href="#services"')).toBe(5) // nav + about CTA + 3 cards
    // lucide Building2 (first path) + Sofa (first path) + Compass circle.
    expect(count(html, 'd="M10 12h4"')).toBe(1)
    expect(count(html, 'd="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
  })

  it('renders the projects grid with six cards', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(tight, '>Our Recent Completed Projects</h2>')).toBe(1)
    for (let i = 1; i <= 6; i++) {
      expect(count(html, `src="https://picsum.photos/seed/cantilever-proj-${i}/640/480"`)).toBe(1)
    }
    for (const name of [
      'Riverside Villa',
      'Glass Courtyard House',
      'Urban Loft Renovation',
      'Hillside Retreat',
      'Minimalist Townhouse',
      'Civic Library',
    ]) {
      expect(count(tight, `>${name}</h3>`)).toBe(1)
    }
    expect(count(html, 'aspect-[4/3]')).toBe(6)
    expect(count(html, 'href="#projects"')).toBe(13) // nav + 6 imgs + 6 titles
  })

  it('renders the testimonial carousel figure (island SSR)', () => {
    expect(count(html, 'id="testimonials"')).toBe(1)
    expect(count(tight, '>What Customer Say About Us</h2>')).toBe(1)
    expect(count(html, 'data-testid="quote-text"')).toBe(1)
    // Only the first quote ships in SSR.
    expect(count(flat, 'Cantilever turned a difficult hillside plot')).toBe(1)
    expect(count(flat, 'Mark Alviro Wiens')).toBe(1)
    expect(count(flat, 'Homeowner, Hillside Retreat')).toBe(1)
    expect(count(html, 'aria-label="5 star rating"')).toBe(1)
    expect(count(html, 'd="M11.525 2.295')).toBe(5) // lucide Star ×5
    expect(count(html, 'aria-label="Previous quote"')).toBe(1)
    expect(count(html, 'aria-label="Next quote"')).toBe(1)
    expect(count(html, 'aria-label="Go to quote ')).toBe(3)
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'aria-current="false"')).toBe(2)
    // ChevronLeft / ChevronRight ship once (this band's carousel only).
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
  })

  it('renders the clients strip with five wordmarks', () => {
    expect(count(html, 'aria-label="Trusted by"')).toBe(1)
    for (const client of ['Vantage', 'Northline', 'Arclight', 'Forma', 'Kestrel']) {
      expect(count(tight, `>${client}</span>`)).toBe(1)
    }
  })

  it('renders the blog grid with three posts', () => {
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(tight, '>Recent From Our Blog</h2>')).toBe(1)
    for (let i = 1; i <= 3; i++) {
      expect(count(html, `src="https://picsum.photos/seed/cantilever-blog-${i}/640/400"`)).toBe(1)
    }
    expect(count(flat, 'January 31, 2018')).toBe(3)
    for (const title of [
      'Designing for Natural Light',
      'Materials for Modern Living',
      'The Art of Space Planning',
    ]) {
      expect(count(tight, `>${title}</a>`)).toBe(1)
    }
    // Tag chips ship once each (the "Architecture" chip shares its word
    // with the services card title).
    expect(count(tight, '>Architecture</span>')).toBe(1)
    expect(count(tight, '>Interior</span>')).toBe(1)
    expect(count(tight, '>Design</span>')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(7) // nav + 3 imgs + 3 titles
    expect(count(html, 'aspect-[8/5]')).toBe(3)
  })

  it('renders the footer columns, socials, newsletter island and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    for (const heading of ['About Me', 'Newsletter', 'Follow Me']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(flat, 'crafting precise, stylish living')).toBe(1)
    expect(count(flat, 'Stay updated with our latest trends.')).toBe(1)
    expect(count(flat, 'Let us be social.')).toBe(1)
    for (const label of ['Facebook', 'X', 'Instagram', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // The four brand SVG paths ship once each.
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
    // Newsletter island (idle controlled input in the static HTML).
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, '<label for="newsletter-email"')).toBe(1)
    expect(count(html, 'placeholder="Enter email address"')).toBe(1)
    expect(count(html, 'type="submit"')).toBe(1)
    expect(count(html, 'aria-label="Subscribe to newsletter"')).toBe(1)
    expect(count(html, 'd="M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1) // lucide Send
    // The island's shared Button class set resolved by the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 text-sm rounded-l-none rounded-r bg-brand px-5 text-white transition-colors hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(count(tight, '>© 2026 Cantilever. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly three React islands and eleven seeded photos', () => {
    // Navbar, Testimonials and the footer newsletter form — nothing
    // else needs client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    // hero + about + 6 projects + 3 blog photos.
    expect(count(html, 'src="https://picsum.photos/')).toBe(11)
    expect(html.match(/<img/g)).toHaveLength(11)
    // Every photo carries a descriptive alt — no empty alts ship.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
    // All photos but the hero ship lazy.
    expect(count(html, 'loading="lazy"')).toBe(10)
    // Anchor census: #home 6, #projects 13, #blog 7, #services 5,
    // #contact 2, #about 1 (wordmark + nav + socials + card links).
    expect(count(html, 'href="#home"')).toBe(6)
    expect(count(html, 'href="#about"')).toBe(1)
  })

  it('generates the cantilever tokens, Roboto/Heebo stack and lime ramp', () => {
    expect(css).not.toBe('')
    // App palette: lime brand + brand-dark + ink + mist + paper + charcoal.
    expect(hasHex(css, '#a7cb00')).toBe(true)
    expect(hasHex(css, '#8fae00')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#777777')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#1f1f1f')).toBe(true)
    // The lime primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#f8fceb')).toBe(true)
    expect(hasHex(css, '#eef8cd')).toBe(true)
    expect(hasHex(css, '#ddef9c')).toBe(true)
    expect(hasHex(css, '#c8e45f')).toBe(true)
    expect(hasHex(css, '#b2d92f')).toBe(true)
    expect(hasHex(css, '#778f00')).toBe(true)
    expect(hasHex(css, '#5c7000')).toBe(true)
    expect(hasHex(css, '#495800')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typefaces: Roboto body + Heebo display.
    expect(css).toMatch(/--font-sans:\s*['"]?Roboto/)
    expect(css).toMatch(/--font-display:\s*['"]?Heebo/)
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
