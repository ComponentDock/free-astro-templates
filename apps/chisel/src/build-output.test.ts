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
    expect(html).toContain('<title>Chisel — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // Seven bands: hero, stats, about, services, portfolio,
    // testimonials, blog.
    expect(html.match(/<section/g)).toHaveLength(7)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // about / services / portfolio / blog.
    expect(html.match(/<h2/g)).toHaveLength(4)
    // 6 services + 4 blog cards + 1 portfolio slide + 5 footer
    // column headings.
    expect(html.match(/<h3/g)).toHaveLength(16)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar + the footer's three link columns (the mobile
    // menu ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // This design ships the Mulish webfont link (preconnect +
    // stylesheet).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    // Section ids from the reference's anchor map.
    for (const id of ['home', 'about', 'services', 'portfolio', 'blog', 'contact']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
  })

  it('renders the navbar with the wordmark, desktop links and island shell', () => {
    expect(count(flat, 'Chisel<span class="text-brand">.</span>')).toBe(1)
    // The wordmark (the portfolio island's slide h3 shares the
    // text-2xl font-bold text-ink classes, so scope by the brand
    // dot).
    expect(count(flat, 'text-ink dark:text-white">Chisel<span')).toBe(1)
    expect(count(flat, 'hidden items-center gap-7 lg:flex')).toBe(1)
    // Five desktop links.
    expect(count(flat, 'text-sm font-medium text-ink/80 transition-colors hover:text-brand')).toBe(
      5,
    )
    for (const label of ['Home', 'About us', 'Our services', 'Portfolio', 'Contact us']) {
      expect(count(tight, `>${label}</a>`)).toBeGreaterThanOrEqual(1)
    }
    // Island SSR: the toggle renders idle, the hamburger carries its
    // lucide Menu glyph, and the mobile menu ships closed.
    expect(count(tight, '>Dark mode</button>')).toBe(1)
    expect(count(tight, '>Light mode</button>')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    expect(count(html, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
  })

  it('renders the hero with the h1, both CTAs and the photo', () => {
    expect(count(html, 'aria-label="Hero"')).toBe(1)
    expect(count(tight, '>We are Chisel, and we shape buildings.</h1>')).toBe(1)
    expect(
      count(
        flat,
        'Separated they live in. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.',
      ),
    ).toBeGreaterThanOrEqual(1)
    // The shared ButtonLink's primary classes, rendered as plain
    // markup (static pages do not ship React components).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm',
      ),
    ).toBe(1)
    // The hero's CTA (navbar / about / footer also link "About us").
    expect(count(flat, 'h-10 px-4 text-sm">About us')).toBe(1)
    expect(count(flat, 'hover:bg-ink/80')).toBe(1)
    expect(count(flat, 'hover:bg-ink/80">Our services')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/chisel-hero/800/1000"')).toBe(1)
    expect(count(html, 'alt="Modern architecture building"')).toBe(1)
  })

  it('renders the stats band, about and services bands', () => {
    // Stats
    expect(count(html, 'aria-label="Company stats"')).toBe(1)
    expect(count(flat, 'bg-charcoal py-16')).toBe(1)
    for (const [value, label] of [
      ['1087', 'Number of Projects'],
      ['57', 'Year of Experience'],
      ['670', 'Number of Employees'],
      ['900', 'Number of Clients'],
    ] as const) {
      expect(count(tight, `>${value}<`)).toBe(1)
      expect(count(flat, label)).toBe(1)
    }
    // About
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(html, 'aria-label="About us"')).toBe(1)
    expect(count(html, 'alt="About us — architectural design"')).toBe(1)
    expect(count(tight, '>About us</p>')).toBe(1)
    expect(count(tight, '>Chisel shapes buildings from concept to completion.</h2>')).toBe(1)
    // The about link is the only "About us" with the underline
    // treatment (navbar/hero/footer links differ).
    expect(count(flat, 'underline-offset-4 hover:underline">About us')).toBe(1)
    // Services
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(html, 'aria-label="Our services"')).toBe(1)
    expect(count(tight, '>Our services</p>')).toBe(1)
    for (const title of [
      'Construction Consultation',
      'House Renovation',
      'Planning',
      'Interior Design',
      'Architecture',
      'Installation Works',
    ]) {
      // Three titles (House Renovation, Interior Design,
      // Installation Works) repeat in the footer's Services column.
      expect(count(tight, `>${title}</a>`)).toBeGreaterThanOrEqual(1)
    }
    expect(count(tight, '>Construction Consultation</a>')).toBe(1)
    expect(count(tight, '>Planning</a>')).toBe(1)
    expect(count(tight, '>Architecture</a>')).toBe(1)
    expect(count(tight, '>Learn more</a>')).toBe(6)
    // Six 64px brand icon circles.
    expect(
      count(flat, 'flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white'),
    ).toBe(6)
    // lucide HardHat / Wrench / DraftingCompass / PencilRuler /
    // Building2 / Ruler geometries.
    expect(count(html, 'd="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"')).toBe(1)
    expect(count(html, 'd="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0')).toBe(1)
    expect(count(html, 'd="m12.99 6.74 1.93 3.44"')).toBe(1)
    expect(count(html, 'd="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3')).toBe(1)
    expect(count(html, 'd="M10 12h4"')).toBe(1)
    expect(count(html, 'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6')).toBe(1)
    expect(count(html, '<circle cx="12" cy="5" r="2"')).toBe(1)
    expect(count(html, '<rect x="2" y="15" width="20" height="4" rx="1"')).toBe(1)
  })

  it('renders the portfolio island with the first slide and controls', () => {
    expect(count(html, 'id="portfolio"')).toBe(1)
    expect(count(html, 'aria-label="Portfolio"')).toBe(1)
    expect(count(tight, '>Portfolio</h2>')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/chisel-project-1/800/600"')).toBe(1)
    expect(count(html, 'alt="Project Title One"')).toBe(1)
    expect(count(tight, '>Project Title One</h3>')).toBe(1)
    // Slide two exists only after hydration (SSR ships slide one).
    expect(count(flat, 'Project Title Two')).toBe(0)
    expect(count(tight, '>See Case Study</a>')).toBe(1)
    expect(count(html, 'aria-label="Previous project"')).toBe(1)
    expect(count(html, 'aria-label="Next project"')).toBe(1)
    // lucide ArrowLeft / ArrowRight geometries.
    expect(count(html, 'd="m12 19-7-7 7-7"')).toBe(1)
    expect(count(html, 'd="M19 12H5"')).toBe(1)
    expect(count(html, 'd="M5 12h14"')).toBe(1)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(1)
  })

  it('renders the testimonials and blog bands', () => {
    // Testimonials
    expect(count(html, 'aria-label="Testimonials"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/chisel-client/96/96"')).toBe(1)
    expect(count(html, 'alt="James Anderson"')).toBe(1)
    expect(count(flat, '&ldquo;')).toBe(1)
    expect(count(flat, 'James Anderson')).toBe(2) // alt + caption
    expect(count(flat, 'the Semantics, a large language ocean.&rdquo;')).toBe(1)
    // Blog
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(html, 'aria-label="Blog posts"')).toBe(1)
    expect(count(tight, '>Blog Posts</h2>')).toBe(1)
    expect(count(tight, '>Separated they live in</a>')).toBe(4)
    expect(count(flat, 'Aug 4, 2020 by')).toBe(4)
    expect(count(flat, 'alt="Blog post"')).toBe(4)
    expect(count(html, 'aria-label="Blog post image"')).toBe(4)
    for (let i = 1; i <= 4; i++) {
      expect(count(html, `src="https://picsum.photos/seed/chisel-blog-${i}/600/400"`)).toBe(1)
    }
    expect(count(flat, '>Admin</a>')).toBe(4)
    // Four blog categories + the footer's Practice Area "Architect"
    // link.
    expect(count(flat, '>Architect</a>')).toBe(5)
  })

  it('renders the footer columns, contact block, socials and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(flat, 'bg-charcoal text-white/70')).toBe(1)
    // Five column headings: Home / Practice Area / Services /
    // Contact / Connect.
    for (const heading of ['Home', 'Practice Area', 'Services', 'Contact', 'Connect']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(html, 'aria-label="Home links"')).toBe(1)
    expect(count(html, 'aria-label="Practice area links"')).toBe(1)
    expect(count(html, 'aria-label="Service links"')).toBe(1)
    // Contact block.
    expect(count(flat, '43 Raymouth Rd. Baltemoer, London 3910')).toBe(1)
    expect(count(flat, '+1(123)-456-7890')).toBe(1)
    // The mailto href repeats the address, so scope to the link text.
    expect(count(flat, '>info@mydomain.com</a>')).toBe(1)
    // Four social circles with the inline brand paths.
    for (const label of ['Facebook', 'X', 'Instagram', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(flat, 'flex h-9 w-9 items-center justify-center rounded-full bg-brand')).toBe(4)
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57')).toBe(1)
    // Copyright bar + Component Dock credit (the footer link columns
    // also link the marketplace, so the href appears four times).
    expect(count(flat, 'bg-black py-5')).toBe(1)
    expect(count(tight, '>© 2026 Chisel. All rights reserved.</p>')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(4)
    expect(count(flat, 'href="https://www.componentdock.com/"')).toBe(4)
    expect(count(flat, 'More templates at')).toBe(1)
  })

  it('ships exactly two React islands and eight lazy photos', () => {
    // NavControls and Portfolio — both client:load; every other band
    // is static `.astro` markup.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    // hero, about, portfolio slide, testimonial avatar, 4 blog covers.
    expect(html.match(/<img/g)).toHaveLength(8)
    expect(count(html, 'src="https://picsum.photos/')).toBe(8)
    expect(count(html, 'loading="lazy"')).toBe(8)
    // No decorative alt="" in this design.
    expect(count(html, 'alt=""')).toBe(0)
  })

  it('generates the chisel tokens, Mulish stack and blue ramp', () => {
    expect(css).not.toBe('')
    // App palette: blue brand + brand-dark + ink + mist + paper +
    // charcoal.
    expect(hasHex(css, '#0779e4')).toBe(true)
    expect(hasHex(css, '#0883f7')).toBe(true)
    expect(hasHex(css, '#000000')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    // The blue primary ramp replaces the shared scale.
    expect(hasHex(css, '#eef6fe')).toBe(true)
    expect(hasHex(css, '#d8ebfd')).toBe(true)
    expect(hasHex(css, '#b3d6fb')).toBe(true)
    expect(hasHex(css, '#85bdf8')).toBe(true)
    expect(hasHex(css, '#4d9ef3')).toBe(true)
    expect(hasHex(css, '#0779e4')).toBe(true)
    expect(hasHex(css, '#066ecf')).toBe(true)
    expect(hasHex(css, '#055fb2')).toBe(true)
    expect(hasHex(css, '#044f93')).toBe(true)
    expect(hasHex(css, '#033d72')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface: Mulish on both axes (lightningcss
    // normalises the quotes to double).
    expect(css).toMatch(/--font-sans:\s*"Mulish"/)
    expect(css).toMatch(/--font-display:\s*"Mulish"/)
    // The brand hover/active rules and the class-based dark variant
    // exist (this design's hovers resolve to brand-dark and
    // text-brand — no bare hover:bg-brand class ships).
    expect(css).toContain('.group-hover\\:bg-brand-dark')
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
