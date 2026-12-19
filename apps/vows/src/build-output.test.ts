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
 * scratch census scripts before this file was written.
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

  it('exports the static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Vows — Wedding Planner Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'wedding planner landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats band, services, portfolio, transformations, planner,
    // packages, testimonials, faq, contact CTA (the footer is a <footer>).
    expect(html.match(/<section/g)).toHaveLength(10)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(count(tight, '>Your Dream Wedding Begins Here</h1>')).toBe(1)
    // services, portfolio, transformations, planner, packages, testimonials,
    // faq, contact CTA — the hero owns the only h1.
    expect(html.match(/<h2/g)).toHaveLength(8)
    // services 6 + portfolio 6 + packages 3 + planner 1 + footer columns 4
    // + FAQ accordion 5.
    expect(html.match(/<h3/g)).toHaveLength(25)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The Navbar island only.
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    // footer Services/Information/Connect columns, mailing list, legal bar,
    // accordion card list.
    expect(html.match(/<ul/g)).toHaveLength(6)
    expect(html.match(/<li[ >]/g)).toHaveLength(26)
    // The three testimonial figures.
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // One Playfair Display + Lora stylesheet + both preconnects; the href
    // keeps its raw `&family=` / `&display=swap` separators.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, '&family=')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(
      count(
        html,
        'family=Playfair+Display:wght@400;500;600;700;800&family=Lora:wght@400;500;600;700&display=swap',
      ),
    ).toBe(1)
  })

  it('ships the seeded lazy images of the reference (no preloads)', () => {
    expect(html.match(/<img/g)).toHaveLength(12)
    expect(count(html, 'src="https://picsum.photos/')).toBe(12)
    // The hero image is the only eager one.
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(11)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, '/seed/vows-venue/1200/600')).toBe(1)
    // 6 portfolio cards + 4 transformation photos.
    expect(count(html, '/600/600')).toBe(6)
    expect(count(html, '/800/600')).toBe(4)
    // The planner portrait.
    expect(count(html, '/600/750')).toBe(1)
  })

  it('ships exactly three client:load islands in their empty SSR states', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    // No subscribed confirmation ships — the newsletter form is SSR'd empty.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
    // Navbar island SSR: light mode, closed drawer.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    // 5 accordion questions + the mobile menu toggle, all collapsed.
    expect(count(html, 'aria-expanded="false"')).toBe(6)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    // Closed hamburger ships the Menu geometry, never the X.
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // Light mode ships the Moon glyph (the Sun circle only after toggle).
    expect(count(html, 'M20.985 12.486a9 9 0 1 1')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // The footer newsletter ships its required email input + rose pill.
    expect(count(html, 'id="footer-email"')).toBe(1)
    expect(count(html, 'aria-label="Subscribe"')).toBe(1)
  })

  it('renders the hero, stats band and services with their content', () => {
    // Hero — the line + ampersand mark, headline, sub, both CTAs, stats.
    expect(count(html, '&amp;</span>')).toBe(1)
    expect(count(flat, 'We craft unforgettable celebrations')).toBe(1)
    // navbar island ×2 (desktop + drawer) + hero primary.
    expect(count(tight, '>Start Planning</a>')).toBe(3)
    expect(count(tight, '>View Our Work</a>')).toBe(1)
    expect(count(flat, '500+')).toBe(2) // hero stats row + stats band
    expect(count(tight, '>12</div>')).toBe(1) // the hero "Years" stat
    expect(count(tight, '>12+</div>')).toBe(1) // the stats band value
    expect(count(flat, '5-Star')).toBe(1)
    // The wave divider into the stats band.
    expect(count(html, 'd="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"')).toBe(1)
    // Stats band — four statistics.
    expect(count(flat, 'Weddings Planned')).toBe(1)
    expect(count(flat, 'Years Experience')).toBe(1)
    expect(count(flat, 'Happy Couples')).toBe(1)
    expect(count(flat, 'Venue Partners')).toBe(1)
    // Services — eyebrow, heading and the six cards.
    expect(count(flat, 'What We Do')).toBe(1)
    expect(count(tight, '>Our Services</h2>')).toBe(1)
    for (const title of [
      'Full Planning',
      'Day-of Coordination',
      'Design &amp; Decor',
      'Venue Selection',
      'Catering &amp; Cake',
      'Entertainment',
    ]) {
      expect(count(flat, title)).toBeGreaterThanOrEqual(1)
    }
    expect(count(flat, 'comprehensive wedding planning services')).toBe(1)
  })

  it('renders the portfolio, transformations and planner bands', () => {
    expect(count(tight, '>Our Work</p>')).toBe(1) // the eyebrow (the hero
    // CTA's "View Our Work" carries the same substring)
    expect(count(tight, '>Our Portfolio</h2>')).toBe(1)
    // 6 couple cards: name + venue + alt text each.
    for (const names of [
      'Sarah &amp; Michael',
      'Emma &amp; James',
      'Olivia &amp; William',
      'Grace &amp; Thomas',
      'Isabella &amp; Alexander',
      'Charlotte &amp; Benjamin',
    ]) {
      expect(count(flat, names)).toBeGreaterThanOrEqual(2)
    }
    expect(count(flat, 'The Grand Estate, Napa Valley')).toBe(1)
    expect(count(flat, 'Lakeside Resort, Lake Como')).toBe(1)
    // Transformations — pill eyebrow, heading, two titled cards, badges.
    expect(count(flat, 'Venue Styling')).toBe(1)
    expect(count(tight, '>Venue Transformations</h2>')).toBe(1)
    expect(count(flat, 'Ceremony Setup')).toBe(1)
    expect(count(flat, 'Reception Design')).toBe(1)
    expect(count(tight, '>Before</span>')).toBe(2)
    expect(count(tight, '>After</span>')).toBe(2)
    expect(count(html, 'style="width: 50%"')).toBe(2)
    // Planner — portrait, name, bio, credentials, pull-quote.
    expect(count(flat, 'Meet Your Planner')).toBe(1)
    expect(count(flat, 'Isabella Sterling')).toBe(2) // heading + image alt
    expect(count(flat, 'Featured in Vogue Weddings')).toBe(1)
    expect(count(flat, 'A wedding should feel like the couple')).toBe(1)
    expect(count(html, 'alt="Isabella Sterling"')).toBe(1)
  })

  it('renders the packages with prices, badge and feature checks', () => {
    expect(count(flat, 'Investment')).toBe(1)
    expect(count(tight, '>Wedding Packages</h2>')).toBe(1)
    expect(count(flat, '$3,500')).toBe(1)
    expect(count(flat, '$7,500')).toBe(1)
    expect(count(flat, '$15,000')).toBe(1)
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, '>Inquire</a>')).toBe(3)
    // 15 feature rows, each with the Check geometry.
    expect(count(html, 'M20 6 9 17l-5-5')).toBe(15)
    expect(count(flat, 'one-time investment')).toBe(3)
    expect(count(flat, 'Up to 50 guests')).toBe(1)
    expect(count(flat, 'Unlimited guests')).toBe(1)
  })

  it('renders the testimonials with the star rows', () => {
    expect(count(flat, 'Love Letters')).toBe(1)
    expect(count(tight, '>What Our Couples Say</h2>')).toBe(1)
    expect(count(flat, 'June 2025 Wedding')).toBe(1)
    expect(count(flat, 'September 2024 Wedding')).toBe(1)
    expect(count(flat, 'May 2025 Wedding')).toBe(1)
    expect(count(html, 'aria-label="Rated 5 out of 5 stars"')).toBe(3)
    // 5 stars × 3 figures.
    expect(count(html, 'M11.525 2.295a.53.53 0 0 1 .95 0')).toBe(15)
    expect(count(html, 'fill-primary-500')).toBe(15)
  })

  it('renders the FAQ shell and the accordion island', () => {
    expect(count(tight, '>FAQ</div>')).toBe(1)
    expect(count(tight, '>Frequently Asked Questions</h2>')).toBe(1)
    expect(count(flat, 'Everything you need to know before your big day.')).toBe(1)
    // Five collapsed question buttons; answers only ship after hydration.
    expect(count(html, 'm6 9 6 6 6-6')).toBe(5)
    expect(count(flat, 'We recommend booking 12–18 months ahead')).toBe(0)
  })

  it('renders the contact CTA band and both buttons', () => {
    expect(count(tight, ">Let's Create Your Perfect Day</h2>")).toBe(1)
    expect(count(flat, 'Schedule your complimentary consultation')).toBe(1)
    expect(count(tight, '>Schedule Consultation</a>')).toBe(1)
    expect(count(tight, '>Call Us</a>')).toBe(1)
    expect(count(html, 'href="mailto:hello@vows.example.com"')).toBe(1)
    expect(count(html, 'href="tel:+155****4567"')).toBe(1)
  })

  it('renders the footer columns, newsletter, copyright and Component Dock credit', () => {
    expect(count(flat, 'Crafting unforgettable wedding experiences')).toBe(1)
    expect(count(flat, '>Services</h3>')).toBe(1)
    expect(count(flat, '>Information</h3>')).toBe(1)
    expect(count(flat, '>Connect</h3>')).toBe(1)
    expect(count(flat, '>Mailing List</h3>')).toBe(1)
    expect(count(flat, 'Stay Inspired')).toBe(1)
    for (const link of [
      'Full Planning',
      'Day-of Coordination',
      'Design &amp; Decor',
      'Venue Selection',
      'FAQ',
      'Testimonials',
      'Press',
      'Blog',
      'Instagram',
      'Pinterest',
      'Contact',
    ]) {
      expect(count(flat, link)).toBeGreaterThanOrEqual(1)
    }
    expect(count(flat, '© 2026 Vows. All rights reserved.')).toBe(1)
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    expect(count(tight, '>Style Guide</a>')).toBe(1)
    // The credit line ships its space: "More templates at <a …>".
    expect(count(flat, 'More templates at <a')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(flat, 'Component Dock')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    // The Heart glyph: navbar island + footer brand.
    expect(count(html, 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676')).toBe(2)
    // The newsletter island's Send glyph.
    expect(count(html, 'M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1)
  })

  it('keeps the anchor map of the reference', () => {
    // Blog + Gallery are decorative dead anchors (desktop + drawer).
    expect(count(html, 'href="#"')).toBe(4)
    expect(count(html, 'href="#home"')).toBe(16)
    expect(count(html, 'href="#services"')).toBe(2)
    expect(count(html, 'href="#portfolio"')).toBe(3)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#packages"')).toBe(2)
    expect(count(html, 'href="#testimonials"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(8)
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(html, 'id="portfolio"')).toBe(1)
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(html, 'id="packages"')).toBe(1)
    expect(count(html, 'id="testimonials"')).toBe(1)
    expect(count(html, 'id="faq"')).toBe(1)
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(html, 'id="results"')).toBe(1)
    // No skip link, no external links besides the fonts + credit.
    expect(count(html, 'href="#main"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('ships the vows tokens, fonts and dark variants in the built CSS', () => {
    // Full rose primary ramp (50 → 950).
    for (const hex of [
      '#fff1f2',
      '#ffe4e6',
      '#fecdd3',
      '#fda4af',
      '#fb7185',
      '#f43f5e',
      '#e11d48',
      '#be123c',
      '#9f1239',
      '#881337',
      '#82181a',
    ]) {
      expect(css.includes(hex), `${hex} should ship`).toBe(true)
    }
    // The shared indigo primary scale is fully overridden → absent.
    for (const hex of ['#6366f1', '#4f46e5', '#4338ca', '#eef2ff']) {
      expect(css.includes(hex), `${hex} should be absent`).toBe(false)
    }
    // Both families + the serif utility.
    expect(css).toContain('Lora')
    expect(css).toContain('Playfair Display')
    expect(css).toContain('.font-serif')
    // Smooth scrolling (the reference's base rule) and the floating-hero
    // keyframes.
    expect(css).toContain('scroll-behavior')
    expect(css).toContain('hero-float')
    // The class-based dark variants the reference design flips through.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:text-gray-400')
  })
})
