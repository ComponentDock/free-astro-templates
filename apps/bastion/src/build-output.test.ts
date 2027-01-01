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
    // and the island toggle starts in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Bastion — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // Hero, counter, services, quote band, portfolio, testimonials, pricing.
    expect(html.match(/<section/g)).toHaveLength(7)
    // The hero carousel carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // services, quote band, portfolio, testimonials, pricing, footer contact.
    expect(html.match(/<h2/g)).toHaveLength(6)
    // services 4 + portfolio 8 + pricing 3 + footer quick links.
    expect(html.match(/<h3/g)).toHaveLength(16)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's quick-links nav (the mobile menu
    // ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(2)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Quick links"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    // This design ships the Montserrat webfont link (preconnect + stylesheet).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    // Section ids from the reference's anchor map.
    for (const id of ['home', 'about', 'services', 'pricing', 'portfolio', 'testimonials']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // The footer doubles as the contact anchor.
    expect(count(html, 'id="contact"')).toBe(1)
  })

  it('renders the navbar island with the wordmark, numbered links and closed menu', () => {
    // Header wordmark + footer wordmark.
    expect(count(flat, '>Bastion</span>')).toBe(2)
    for (const num of ['01', '02', '03', '04', '05', '06', '07']) {
      expect(count(tight, `>${num}`)).toBe(1)
    }
    // Blog anchors to the testimonials band (reference anchor map).
    for (const [label, href] of [
      ['Home', '#home'],
      ['About', '#about'],
      ['Services', '#services'],
      ['Pricing', '#pricing'],
      ['Portfolio', '#portfolio'],
      ['Blog', '#testimonials'],
      ['Contact', '#contact'],
    ] as const) {
      expect(count(html, `href="${href}"`)).toBeGreaterThanOrEqual(1)
      expect(count(html, `>${label}</a>`)).toBeGreaterThanOrEqual(1)
    }
    // The island SSR starts in light mode (toggle offers the dark switch),
    // carries the lucide Moon glyph, the hamburger, and ships the mobile
    // menu closed.
    expect(count(html, 'aria-label="Switch to dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Switch to light mode"')).toBe(0)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
  })

  it('renders the hero carousel island with slide one, dots and controls', () => {
    expect(count(html, 'aria-label="Featured projects"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/bastion-1/1920/1080"')).toBe(1)
    expect(count(flat, 'Featured Projects')).toBe(1)
    expect(count(flat, '#01</span>')).toBe(1)
    expect(count(flat, 'Exterior Building')).toBe(1)
    expect(flat).toContain('Modern architecture for bold businesses')
    expect(count(flat, '>View our work<')).toBe(1)
    // lucide ArrowRight glyph on the hero link (also on the 4 service
    // "Learn More" links → 5 total).
    expect(count(html, 'd="M5 12h14"')).toBe(5)
    // Four dot indicators, the first is current.
    for (const n of [1, 2, 3, 4]) {
      expect(count(html, `aria-label="Go to slide ${n}"`)).toBe(1)
    }
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
  })

  it('renders the counter band and the services cards', () => {
    // Counter band
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/bastion-5/1920/600"')).toBe(1)
    for (const [value, label] of [
      ['250', 'Finished Projects'],
      ['1,200', 'Happy Customers'],
      ['9,500', 'Working Hours'],
      ['750', 'Cups of Coffee'],
    ] as const) {
      expect(count(flat, `>${value}<`)).toBe(1)
      expect(count(flat, label)).toBe(1)
    }
    expect(count(flat, '>Explore Further</a>')).toBe(1)
    // Services
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(tight, '>Services</h2>')).toBe(1)
    expect(flat, 'From first sketch to final handover').toContain(
      'From first sketch to final handover',
    )
    for (const title of [
      'Interior Design',
      'Concept Design',
      'Residential Design',
      'Hospitality Design',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(count(flat, '>Learn More<')).toBe(4)
    expect(
      count(
        flat,
        'flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-charcoal',
      ),
    ).toBe(4)
    // lucide DraftingCompass / Lightbulb / Home / Building2 geometries.
    expect(count(html, 'd="M19.136 12a10 10 0 0 1-14.271 0"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="5" r="2"')).toBe(1)
    expect(count(html, 'd="M15 14c.2-1 .7-1.7 1.5-2.5')).toBe(1)
    expect(count(html, 'd="M9 18h6"')).toBe(1)
    expect(count(html, 'd="M10 22h4"')).toBe(1)
    expect(count(html, 'd="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"')).toBe(1)
    expect(count(html, 'd="M10 12h4"')).toBe(1)
    expect(count(html, 'd="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"')).toBe(1)
  })

  it('renders the quote band, the portfolio grid and the testimonials', () => {
    // Quote band
    expect(count(tight, '>Get started</h2>')).toBe(1)
    expect(flat).toContain('Tell us about your project and we')
    expect(count(flat, '>Request a quote</a>')).toBe(3) // hero + quote band + premium plan
    // Portfolio
    expect(count(html, 'id="portfolio"')).toBe(1)
    expect(count(tight, '>Portfolio</h2>')).toBe(1)
    expect(flat).toContain('Far far away, behind the word mountains')
    for (let i = 1; i <= 8; i++) {
      const title = `Residence Work 0${i}`
      expect(count(html, `src="https://picsum.photos/seed/bastion-${i + 5}/800/600"`)).toBe(1)
      expect(count(html, `alt="${title}"`)).toBe(1)
      expect(count(flat, title)).toBe(2) // alt + heading
    }
    // Testimonials
    expect(count(html, 'id="testimonials"')).toBe(1)
    expect(count(tight, '>Clients Says</h2>')).toBe(1)
    for (const [author, role] of [
      ['Dennis Green', 'Architect'],
      ['Sarah Mitchell', 'Interior Designer'],
      ['James Carter', 'Retail Owner'],
    ] as const) {
      expect(count(flat, author)).toBe(1)
      // The title tag also contains the word "Architecture" — assert the
      // role as its own closing element.
      expect(count(tight, `>${role}</p>`)).toBe(1)
    }
    // lucide Quote glyph — two paths per card, three cards.
    expect(count(html, 'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2')).toBe(3)
    expect(count(html, 'd="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2')).toBe(3)
  })

  it('renders the pricing plans and the footer columns', () => {
    // Pricing
    expect(count(html, 'id="pricing"')).toBe(1)
    expect(count(tight, '>Choose your plan</h2>')).toBe(1)
    expect(flat).toContain('Simple, transparent pricing for projects of every size')
    for (const plan of ['Basic Plan', 'Standard Plan', 'Premium Plan']) {
      expect(count(tight, `>${plan}</h3>`)).toBe(1)
    }
    expect(count(flat, '$29')).toBe(3)
    expect(count(flat, 'per month')).toBe(3)
    expect(count(tight, '>Get started</a>')).toBe(2)
    expect(count(flat, 'Free 30 Day Trial')).toBe(1)
    // lucide Check glyph — 4 features per plan × 3 plans.
    expect(count(html, 'd="M20 6 9 17l-5-5"')).toBe(12)
    // The featured plan carries the mint ring.
    expect(count(flat, 'border-brand/60 ring-2 ring-brand/40')).toBe(1)
    // Footer
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(tight, '>Contact Us</h2>')).toBe(1)
    expect(count(flat, 'href="mailto:hello@bastion.studio"')).toBe(1)
    expect(flat, 'Have a project in mind').toContain('Have a project in mind')
    expect(count(tight, `>© ${new Date().getFullYear()} Bastion. All rights reserved.</`)).toBe(1)
    // Copyright bar + Component Dock credit.
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // Four socials with the inline brand paths.
    for (const label of ['X', 'Facebook', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19')).toBe(1)
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    // Quick links nav.
    for (const href of ['#home', '#about', '#services', '#portfolio', '#pricing', '#contact']) {
      expect(count(html, `href="${href}"`)).toBeGreaterThanOrEqual(1)
    }
  })

  it('ships exactly two React islands and ten photos (nine lazy)', () => {
    // Navbar (dark flip + mobile menu) and HeroSlider (4-slide carousel)
    // are the only client:load islands; every other band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    // 1 hero + 1 counter band + 8 portfolio. The hero photo is the LCP
    // image: Astro emits an image preload link for it inside the island,
    // so its URL appears twice (preload + <img>) → 11 refs total. The
    // nine below-fold photos are lazy.
    expect(html.match(/<img/g)).toHaveLength(10)
    expect(count(html, 'loading="lazy"')).toBe(9)
    expect(count(html, 'https://picsum.photos/')).toBe(11)
    expect(count(html, '<link rel="preload" as="image"')).toBe(1)
  })

  it('generates the bastion mint tokens, Montserrat stack and ramp', () => {
    expect(css).not.toBe('')
    // App palette: mint brand + brand-dark + accent + ink/mist/paper/charcoal.
    expect(hasHex(css, '#53d397')).toBe(true)
    expect(hasHex(css, '#3fbf82')).toBe(true)
    expect(hasHex(css, '#79efb4')).toBe(true)
    expect(hasHex(css, '#1b212c')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    // The mint primary ramp replaces the shared scale.
    expect(hasHex(css, '#eefaf3')).toBe(true)
    expect(hasHex(css, '#d5f3e2')).toBe(true)
    expect(hasHex(css, '#aee8c8')).toBe(true)
    expect(hasHex(css, '#7fdaa9')).toBe(true)
    expect(hasHex(css, '#53d397')).toBe(true)
    expect(hasHex(css, '#185438')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface: Montserrat on both axes (lightningcss
    // normalises the quotes to double).
    expect(css).toMatch(/--font-sans:\s*"Montserrat"/)
    expect(css).toMatch(/--font-display:\s*"Montserrat"/)
    // The brand hovers and the class-based dark variant exist.
    expect(css).toContain('.hover\\:bg-accent:hover')
    expect(css).toContain('.hover\\:text-brand-dark:hover')
    // the services icon chip fills mint on group hover.
    expect(css).toContain('group-hover\\:bg-brand')
    expect(css).toContain('group-hover\\:text-charcoal')
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
