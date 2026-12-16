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
    expect(html).toContain('<title>Mint — Architecture &amp; Interior Design Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, services, why-us, testimonials, works, blog.
    expect(html.match(/<section/g)).toHaveLength(6)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // services, why-us, testimonials, works, blog.
    expect(html.match(/<h2/g)).toHaveLength(5)
    // 3 services + 4 FAQ + 4 testimonials + 4 works + 3 posts + 4 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(22)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // The reference's typeface ships via Google Fonts (Nunito Sans).
    expect(count(html, 'family=Nunito+Sans')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (wordmark, links, toggle, menu)', () => {
    // "Mint." wordmark (header island; the mobile copy ships only while open).
    expect(count(tight, '>Mint<span class="text-brand-dark">.</span>')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // The six nav labels also appear in the footer's Navigation column —
    // header island + footer = 2 each.
    expect(count(tight, '>Home</a>')).toBe(2)
    expect(count(tight, '>About</a>')).toBe(2)
    expect(count(tight, '>Services</a>')).toBe(2)
    expect(count(tight, '>Projects</a>')).toBe(2)
    expect(count(tight, '>Blog</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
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

  it('renders the hero with photo, eyebrow, headline, teal wash and CTA', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(tight, '>Interior Design Studio</p>')).toBe(1)
    expect(count(tight, '>Experience Interior Design</h1>')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/mint-hero/1600/900"')).toBe(1)
    expect(count(html, 'alt="Bright living room with teal accents"')).toBe(1)
    expect(count(html, 'object-cover opacity-80')).toBe(1)
    expect(count(html, 'absolute inset-0 bg-brand/30 mix-blend-multiply')).toBe(1)
    expect(count(flat, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit')).toBe(1)
    // The shared ButtonLink class set, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-10 rounded-full bg-brand px-10 py-4 font-sans text-sm font-bold uppercase tracking-wide text-ink hover:bg-brand-dark hover:text-white',
      ),
    ).toBe(1)
    expect(count(tight, '>Get Started</a>')).toBe(1)
    // nav "Services" link + hero CTA.
    expect(count(html, 'href="#service"')).toBe(2)
  })

  it('renders the services grid with three glyph cards', () => {
    expect(count(html, 'id="service"')).toBe(1)
    expect(count(tight, '>Our services</p>')).toBe(1)
    expect(count(tight, '>What we offer</h2>')).toBe(1)
    // The shared blurb ships on all three cards.
    expect(
      count(
        flat,
        'Magnam iure fugit recusandae nobis a amet, officiis laboriosam repudiandae? Quis nostrum numquam ducimus quo ab laboriosam.',
      ),
    ).toBe(3)
    for (const title of ['Interior Architecture', 'Interior Design', 'Furniture']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // lucide Ruler / Sofa / Armchair geometries.
    expect(
      count(html, 'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7'),
    ).toBe(1)
    expect(count(html, 'd="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"')).toBe(1)
    expect(count(html, 'd="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"')).toBe(1)
  })

  it('renders the why-us FAQ grid with four check glyphs', () => {
    expect(count(html, 'id="why-us"')).toBe(1)
    expect(count(tight, '>Why choose us</p>')).toBe(1)
    expect(count(tight, '>Why Us</h2>')).toBe(1)
    for (const question of [
      '1. What Should I Do If My Interior Broken?',
      '2. What Is Your Location?',
      '3. Robus Building',
      '4. What Is Your Main Services?',
    ]) {
      expect(count(tight, `>${question}</h3>`)).toBe(1)
    }
    // lucide CheckCircle2 (circle-check-big) — one per FAQ card.
    expect(count(html, 'd="M21.801 10A10 10 0 1 1 17 3.335"')).toBe(4)
    expect(count(html, 'd="m9 11 3 3L22 4"')).toBe(4)
    // The answer sentence: 4 FAQ cards + the footer's About blurb.
    expect(
      count(
        flat,
        'Magnam iure fugit recusandae nobis a amet, officiis laboriosam repudiandae? Quis nostrum numquam ducimus quo ab laboriosam qui expedita.',
      ),
    ).toBe(9)
  })

  it('renders the testimonials with quoted text and initial avatars', () => {
    expect(count(html, 'id="testimonials"')).toBe(1)
    expect(count(tight, '>Happy clients</p>')).toBe(1)
    expect(count(tight, '>Testimonials</h2>')).toBe(1)
    // The opening curly quote marks the four figure blockquotes only.
    expect(count(flat, '“Magnam iure fugit recusandae nobis a amet')).toBe(4)
    for (const author of ['Cloe Marena', 'Nathalie Channie', 'Will Turner', 'Nicolas Stainer']) {
      expect(count(tight, `>${author}</h3>`)).toBe(1)
    }
    for (const role of [
      'Homeowner',
      'Interior Architect',
      'Property Developer',
      'Design Consultant',
    ]) {
      expect(count(tight, `>${role}</p>`)).toBe(1)
    }
    // Brand-teal initial avatars (aria-hidden spans).
    expect(count(html, 'flex h-11 w-11 items-center justify-center rounded-full bg-brand')).toBe(4)
  })

  it('renders the works gallery with four seeded cards', () => {
    expect(count(html, 'id="works"')).toBe(1)
    expect(count(tight, '>Portfolio</p>')).toBe(1)
    expect(count(tight, '>Our Works</h2>')).toBe(1)
    for (const title of ['Pool Decor', 'Seat Decor', 'Intuitive Idea', 'Decorations']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    for (let index = 1; index <= 4; index += 1) {
      expect(count(html, `src="https://picsum.photos/seed/mint-work-${index}/800/560"`)).toBe(1)
    }
    expect(count(html, 'alt="Indoor pool with teal mosaic tiles"')).toBe(1)
    expect(count(html, 'alt="Lounge seating with soft fabrics"')).toBe(1)
    expect(count(html, 'alt="Bright open-plan interior concept"')).toBe(1)
    expect(count(html, 'alt="Stylish decorative accents in a living room"')).toBe(1)
    expect(count(html, 'bg-gradient-to-t from-black/80 to-transparent')).toBe(4)
  })

  it('renders the blog with three posts, seeded covers and date lines', () => {
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(tight, '>Latest news</p>')).toBe(1)
    expect(count(tight, '>Our Blog Posts</h2>')).toBe(1)
    expect(count(tight, '>Architecture is ready to take the world to the next level</h3>')).toBe(3)
    expect(count(flat, 'May 02 2019')).toBe(3)
    for (let index = 1; index <= 3; index += 1) {
      expect(count(html, `src="https://picsum.photos/seed/mint-blog-${index}/700/420"`)).toBe(1)
    }
    expect(count(html, 'alt="Modern architecture with clean lines"')).toBe(1)
    expect(count(html, 'alt="Interior staircase with natural light"')).toBe(1)
    expect(count(html, 'alt="Minimalist facade detail"')).toBe(1)
  })

  it('renders the footer columns, newsletter island, socials and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    for (const heading of ['About', 'Navigation', 'Recent News', 'Newsletter']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(flat, 'Architecture trends in 2026')).toBe(1)
    expect(count(flat, 'New studio location announced')).toBe(1)
    expect(count(flat, 'Sustainable materials guide')).toBe(1)
    expect(count(flat, 'Sign up for our newsletter to get the latest design updates.')).toBe(1)
    // The SubscribeForm island's SSR'd markup.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'placeholder="Your Email Address"')).toBe(1)
    expect(count(html, 'type="email"')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    // The shared Button class set, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 shrink-0 rounded-full bg-brand px-5 font-sans text-sm font-bold uppercase text-ink hover:bg-brand-dark hover:text-white',
      ),
    ).toBe(1)
    // Four social circles with the brand SVG paths 1:1.
    for (const label of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
    expect(count(tight, '>© 2026 Mint. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly two React islands and eight seeded photos', () => {
    // Navbar (dark flip + mobile menu) and the footer's SubscribeForm
    // (controlled newsletter input) — nothing else needs client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // hero + 4 works + 3 blog covers.
    expect(count(html, 'src="https://picsum.photos/')).toBe(8)
    // Every photo carries alt text (no empty alts ship).
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the mint tokens, Nunito Sans stack and teal ramp', () => {
    expect(css).not.toBe('')
    // App palette: teal brand + hover teal + ink + mist + paper + coal.
    expect(hasHex(css, '#98ccd3')).toBe(true)
    expect(hasHex(css, '#7dbfc8')).toBe(true)
    expect(hasHex(css, '#212529')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#edf0f5')).toBe(true)
    // The teal primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#f0f9fa')).toBe(true)
    expect(hasHex(css, '#d9f0f2')).toBe(true)
    expect(hasHex(css, '#b6e2e6')).toBe(true)
    expect(hasHex(css, '#6fb3bd')).toBe(true)
    expect(hasHex(css, '#559aa6')).toBe(true)
    expect(hasHex(css, '#447e89')).toBe(true)
    expect(hasHex(css, '#3a6871')).toBe(true)
    expect(hasHex(css, '#33565d')).toBe(true)
    expect(hasHex(css, '#2e484f')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // Nunito Sans replaces the shared Inter stack; Inter is pruned.
    expect(css).toMatch(/--font-sans:\s*['"]?Nunito Sans['"]?,/)
    expect(css).toMatch(/--font-display:\s*['"]?Nunito Sans['"]?,/)
    expect(css).not.toContain('Inter')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
