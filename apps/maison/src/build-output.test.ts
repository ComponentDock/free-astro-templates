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
    expect(html).toContain('<title>Maison — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, projects, services, testimonials, counters, blog, cta —
    // the divider is a `<div>` and the footer a `<footer>`.
    expect(html.match(/<section/g)).toHaveLength(7)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // Projects + Services + Testimonials + Blog + Cta.
    expect(html.match(/<h2/g)).toHaveLength(5)
    // 3 service cards + 3 project cards + 3 blog cards + 3 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(12)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // The reference's typefaces ship via Google Fonts (Rajdhani + Roboto).
    expect(count(html, 'family=Rajdhani')).toBe(1)
    expect(count(html, 'family=Roboto')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (wordmark, links, toggle, menu)', () => {
    // "Maison." wordmark (header island; the mobile copy ships only while open).
    expect(count(tight, '>Maison<span class="text-brand">.</span>')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // Each nav label ships once — the footer uses social labels, not nav links.
    expect(count(tight, '>Home</a>')).toBe(1)
    expect(count(tight, '>Projects</a>')).toBe(1)
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Blog</a>')).toBe(1)
    expect(count(tight, '>Contact</a>')).toBe(1)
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

  it('renders the hero with the photo, headline, eyebrow and static CTA', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/maison-hero/720/640"')).toBe(1)
    expect(count(html, 'alt="Maison featured design"')).toBe(1)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(tight, '>Precise Concept design</p>')).toBe(1)
    expect(
      count(tight, '>Precise Concept design for <span class="text-brand">Posh living</span></h1>'),
    ).toBe(1)
    // The shared blurb sentence appears in the hero, the projects intro
    // and the first service card.
    expect(count(flat, 'If you are looking at blank cassettes on the web')).toBe(3)
    expect(count(flat, 'You may see some for as low as $17 each.')).toBe(1)
    // The static CTA (no handler, no island) carries the ArrowRight glyph.
    expect(count(flat, 'Learn More About Precise Design')).toBe(1)
    // The ArrowRight geometry ships 8× (hero + 3 services + 3 projects + cta).
    expect(count(html, 'd="M5 12h14"')).toBe(8)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(8)
    // The shared ButtonLink class set resolved by the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-8 rounded-none bg-brand px-8 py-4 text-sm font-bold uppercase text-ink transition-colors hover:bg-brand-dark',
      ),
    ).toBe(1)
    // Anchor census: wordmark + nav Home + cta + 4 circles + 4 grid links.
    expect(count(html, 'href="#home"')).toBe(11)
    expect(count(html, 'href="#projects"')).toBe(5)
    expect(count(html, 'href="#services"')).toBe(4)
    expect(count(html, 'href="#blog"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(1)
  })

  it('renders the gold divider band between hero and projects', () => {
    expect(count(html, '<div aria-hidden="true" class="h-3 w-full bg-brand"></div>')).toBe(1)
  })

  it('renders the projects grid with three cards', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(tight, '>Here are some of Our Latest Works</h2>')).toBe(1)
    expect(count(flat, 'Here are some of Our Latest Works')).toBe(1)
    for (const seed of ['maison-proj-1', 'maison-proj-2', 'maison-proj-3']) {
      expect(count(html, `src="https://picsum.photos/seed/${seed}/640/480"`)).toBe(1)
    }
    expect(count(html, 'alt="Smart Kitchen Setup with Vintage Style"')).toBe(1)
    expect(count(html, 'alt="Minimal Living Room Concept"')).toBe(1)
    expect(count(html, 'alt="Loft Renovation for Posh Living"')).toBe(1)
    expect(count(tight, '>Smart Kitchen Setup with Vintage Style</h3>')).toBe(1)
    expect(count(tight, '>Minimal Living Room Concept</h3>')).toBe(1)
    expect(count(tight, '>Loft Renovation for Posh Living</h3>')).toBe(1)
    expect(count(flat, 'A modern kitchen reimagined with vintage materials')).toBe(1)
    // "View Details" ships 3× here + 3× in services.
    expect(count(flat, 'View Details')).toBe(6)
    // The shared ButtonLink class set resolved by the real tailwind-merge.
    expect(
      count(
        html,
        'focus-visible:ring-primary-500/40 h-10 mt-4 rounded-none bg-brand px-6 py-3 text-xs font-bold uppercase text-ink transition-colors hover:bg-brand-dark',
      ),
    ).toBe(3)
  })

  it('renders the services grid with three cards and glyphs', () => {
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(tight, '>Top Services That We Offers</h2>')).toBe(1)
    expect(count(tight, '>Smart Kitchen Setup</h3>')).toBe(1)
    expect(count(tight, '>Space Planning</h3>')).toBe(1)
    expect(count(tight, '>Lighting Design</h3>')).toBe(1)
    // lucide glyphs: UtensilsCrossed / Ruler / Lightbulb (first path each).
    expect(count(html, 'd="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"')).toBe(1)
    expect(
      count(
        html,
        'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'd="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"',
      ),
    ).toBe(1)
    // The shared ButtonLink class set resolved by the real tailwind-merge.
    expect(
      count(
        html,
        'focus-visible:ring-primary-500/40 h-10 mt-5 rounded-none bg-brand px-6 py-3 text-xs font-bold uppercase text-ink transition-colors hover:bg-brand-dark',
      ),
    ).toBe(3)
  })

  it('renders the testimonials figure', () => {
    expect(count(html, 'id="testimonials"')).toBe(1)
    expect(count(tight, ">What Our Priority Client's Say</h2>")).toBe(1)
    expect(
      count(flat, 'Maison translated our brief into a home that feels beautifully balanced'),
    ).toBe(1)
    expect(count(flat, 'Olivia Carter — Homeowner')).toBe(1)
  })

  it('renders the counter strip', () => {
    expect(count(html, 'aria-label="Project counters"')).toBe(1)
    expect(count(tight, '>1990</span>')).toBe(1)
    expect(count(tight, '>Projects done</span>')).toBe(1)
    expect(count(tight, '>50+</span>')).toBe(1)
    expect(count(tight, '>Expert Members</span>')).toBe(1)
    expect(count(tight, '>25+</span>')).toBe(1)
    expect(count(tight, '>Achievements</span>')).toBe(1)
  })

  it('renders the blog grid with three posts and meta rows', () => {
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(tight, '>A Glimpse from Our Latest Blog</h2>')).toBe(1)
    for (const seed of ['maison-blog-1', 'maison-blog-2', 'maison-blog-3']) {
      expect(count(html, `src="https://picsum.photos/seed/${seed}/640/400"`)).toBe(1)
    }
    expect(count(html, 'alt="Kitchen of the Future"')).toBe(1)
    expect(count(html, 'alt="Lighting a Loft, Room by Room"')).toBe(1)
    expect(count(html, 'alt="Materials That Age Beautifully"')).toBe(1)
    expect(count(flat, 'Maison Studio on 29th Oct, 2018')).toBe(3)
    expect(count(flat, '121 Likes')).toBe(3)
    expect(count(flat, '05 Comments')).toBe(3)
    expect(count(tight, '>Kitchen of the Future</h3>')).toBe(1)
    expect(count(tight, '>Lighting a Loft, Room by Room</h3>')).toBe(1)
    expect(count(tight, '>Materials That Age Beautifully</h3>')).toBe(1)
    // CalendarDays rect (one per card) + Heart + MessageCircle paths.
    expect(count(html, '<rect x="3" y="3" width="18" height="18" rx="2"')).toBe(3)
    expect(
      count(
        html,
        'd="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"',
      ),
    ).toBe(3)
    expect(
      count(
        html,
        'd="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"',
      ),
    ).toBe(3)
  })

  it('renders the gold call-to-action band', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(tight, '>Join us today without any hesitation</h2>')).toBe(1)
    expect(count(flat, 'Learn More')).toBe(2)
    // The shared ButtonLink class set resolved by the real tailwind-merge.
    expect(
      count(
        html,
        'focus-visible:ring-primary-500/40 h-10 rounded-none bg-ink px-8 py-4 text-sm font-bold uppercase text-white transition-colors hover:bg-black',
      ),
    ).toBe(1)
  })

  it('renders the footer columns, socials, newsletter island and credit', () => {
    for (const heading of ['About Me', 'Newsletter', 'Follow Me']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(flat, 'Learn to love learning and growth')).toBe(1)
    expect(count(flat, 'Stay updated with our latest projects and design notes.')).toBe(1)
    expect(count(flat, 'Follow our work on social media for behind-the-scenes looks')).toBe(1)
    // Four labelled circles (About Me) — the Follow Me grid links carry
    // visible text instead.
    for (const label of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    // The four brand SVG paths ship twice each (circle + grid link) —
    // prefixes, the `d` attributes continue past the probed text.
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(2)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(2)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(2)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(2)
    // Newsletter island (idle form in the static HTML).
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, '<label for="newsletter-email"')).toBe(1)
    expect(count(html, 'placeholder="Your email address"')).toBe(1)
    expect(count(html, 'type="submit"')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    // The island's shared Button class set resolved by the real tailwind-merge.
    expect(
      count(
        html,
        'disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 rounded-none bg-brand px-6 py-3 text-xs font-bold uppercase text-ink transition-colors hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(count(tight, '>© 2026 Maison. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly two React islands and seven seeded photos', () => {
    // Navbar (dark flip + mobile menu) and the footer newsletter form —
    // nothing else needs client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // hero + three project cards + three blog cards.
    expect(count(html, 'src="https://picsum.photos/')).toBe(7)
    // Every photo carries a descriptive alt — no empty alts ship.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the maison tokens, Roboto/Rajdhani stack and gold ramp', () => {
    expect(css).not.toBe('')
    // App palette: gold brand + ink + mist + paper + coal.
    expect(hasHex(css, '#f5ca56')).toBe(true)
    expect(hasHex(css, '#f8b600')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#777777')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#000410')).toBe(true)
    // The gold primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#fdf8e8')).toBe(true)
    expect(hasHex(css, '#fbf0c9')).toBe(true)
    expect(hasHex(css, '#f8e19a')).toBe(true)
    expect(hasHex(css, '#f0b22b')).toBe(true)
    expect(hasHex(css, '#d99a17')).toBe(true)
    expect(hasHex(css, '#b87d12')).toBe(true)
    expect(hasHex(css, '#946113')).toBe(true)
    expect(hasHex(css, '#7a4e16')).toBe(true)
    expect(hasHex(css, '#684118')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typefaces on both axes (Roboto + Rajdhani).
    expect(css).toMatch(/--font-sans:\s*['"]?Roboto/)
    expect(css).toMatch(/--font-display:\s*['"]?Rajdhani/)
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
