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
    expect(html).toContain('<title>Tessera — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // Ten bands: hero, about, stats, workflow, services, projects,
    // testimonials, team, blog, clients.
    expect(html.match(/<section/g)).toHaveLength(10)
    // The hero island carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // about / workflow / services / projects / testimonials / team /
    // blog / clients.
    expect(html.match(/<h2/g)).toHaveLength(8)
    // 3 workflow + 4 services + 8 project cards + 3 team + 3 blog +
    // 3 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(24)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar + the footer's Links and Services columns (the
    // mobile menu ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(3)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // This design ships the Poppins webfont link (preconnect + stylesheet).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
  })

  it('renders the sticky navbar with the wordmark, desktop links and island shell', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'sticky top-0 z-50 border-b border-black/5 bg-white')).toBe(1)
    // The navbar wordmark (the mobile copy ships only while open) and
    // the footer wordmark.
    expect(count(html, 'Tessera<span class="text-brand">.</span>')).toBe(2)
    expect(count(html, 'font-display text-2xl font-bold uppercase tracking-tight text-ink')).toBe(1)
    expect(count(html, 'hidden items-center gap-1 lg:flex')).toBe(1)
    // Seven desktop links; Home/About/Services/Contact repeat in the
    // footer's Links column, Project/Team/Blog are navbar-only.
    const navClass =
      'text-sm font-medium uppercase tracking-wide text-mist transition-colors hover:text-brand'
    expect(count(html, navClass)).toBe(7)
    for (const label of ['Home', 'About', 'Project', 'Services', 'Team', 'Blog', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBeGreaterThanOrEqual(1)
    }
    expect(count(tight, '>Project</a>')).toBe(1)
    expect(count(tight, '>Team</a>')).toBe(1)
    expect(count(tight, '>Blog</a>')).toBe(1)
    expect(count(tight, '>Home</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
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
    expect(
      count(
        html,
        'rounded border border-black/10 px-4 py-2 text-sm font-medium uppercase text-ink',
      ),
    ).toBe(1)
  })

  it('renders the hero slider island with the first slide, CTA and controls', () => {
    expect(count(html, 'aria-label="Featured"')).toBe(1)
    // The island server-renders the seeded backdrop (React style
    // serialisation drops the space after the colon).
    expect(
      count(html, 'background-image:url(https://picsum.photos/seed/tessera-hero/1600/750)'),
    ).toBe(1)
    expect(count(html, 'bg-black/55')).toBe(1)
    expect(count(html, 'min-h-[600px]')).toBe(1)
    expect(count(html, 'lg:min-h-[750px]')).toBe(1)
    expect(count(html, 'text-sm font-medium uppercase tracking-[2px] text-white/80')).toBe(1)
    expect(count(tight, '>Architecture Firm</p>')).toBe(1)
    expect(count(tight, '>We Love Modern Designs</h1>')).toBe(1)
    // Slide two exists only after hydration (SSR ships slide one).
    expect(count(flat, 'We Create Amazing Architecture Designs')).toBe(0)
    // The shared ButtonLink, merged with the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm mt-10 px-8',
      ),
    ).toBe(1)
    expect(count(tight, '>View our works</a>')).toBe(1)
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'aria-label="Slides"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide 1"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide 2"')).toBe(1)
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'aria-current="false"')).toBe(1)
    expect(count(html, 'h-2.5 w-2.5 rounded-full transition-colors bg-brand')).toBe(1)
    expect(
      count(html, 'h-2.5 w-2.5 rounded-full transition-colors bg-white/40 hover:bg-white/70'),
    ).toBe(1)
    expect(count(html, 'rounded-full bg-white/10 p-3 text-white backdrop-blur')).toBe(2)
  })

  it('renders the about, stats, workflow and services bands', () => {
    // About
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(html, 'aria-label="About"')).toBe(1)
    expect(count(tight, '>About</p>')).toBe(1)
    expect(count(html, 'alt="Architecture studio workspace"')).toBe(1)
    expect(count(html, 'h-72 w-full rounded-lg object-cover lg:h-96')).toBe(1)
    expect(count(flat, 'We are the best Interior, Exterior &amp; Architecture Firm')).toBe(1)
    expect(count(tight, '>Read more <svg')).toBe(1)
    // lucide ArrowRight in the read-more link.
    expect(count(html, 'd="M5 12h14"')).toBe(1)
    // Stats
    expect(count(html, 'aria-label="Company stats"')).toBe(1)
    expect(
      count(html, 'background-image: url(https://picsum.photos/seed/tessera-stats/1600/500)'),
    ).toBe(1)
    expect(count(html, 'absolute inset-0 bg-brand/90')).toBe(1)
    for (const [value, label] of [
      ['25', 'Years of Experience'],
      ['600', 'Happy Clients'],
      ['1200', 'Finished Projects'],
      ['300', 'Working Days'],
    ] as const) {
      expect(count(tight, `>${value}<`)).toBe(1)
      expect(count(flat, label)).toBe(1)
    }
    // Workflow
    expect(count(html, 'aria-label="Work flow"')).toBe(1)
    expect(count(tight, '>Our Work Flow</h2>')).toBe(1)
    for (const step of ['Perfectly Design', 'Carefully Planned', 'Smartly Execute']) {
      expect(count(tight, `>${step}</h3>`)).toBe(1)
    }
    expect(
      count(
        flat,
        'Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life.',
      ),
    ).toBe(3)
    // The seven 100px brand circles (3 workflow + 4 services).
    expect(count(html, 'h-[100px]')).toBe(7)
    expect(count(html, 'rounded-full bg-brand')).toBe(7)
    // lucide PenTool / ClipboardList / Rocket geometries.
    expect(count(html, 'd="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586')).toBe(1)
    expect(count(html, 'd="M16 4h2a2 2 0 0 1 2 2v14')).toBe(1)
    expect(count(html, 'd="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"')).toBe(1)
    // Services
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(tight, '>Our Services</h2>')).toBe(1)
    expect(count(tight, '>Design</h3>')).toBe(1)
    for (const title of ['Industrial Design', 'Architecture Support', 'Renovation']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(
      count(
        flat,
        'Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic.',
      ),
    ).toBe(4)
    // lucide PencilRuler / Factory / HardHat / Hammer geometries.
    expect(count(html, 'd="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3')).toBe(1)
    expect(count(html, 'd="M3 19a2 2 0 0 0 2 2h14')).toBe(1)
    expect(count(html, 'd="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"')).toBe(1)
    expect(count(html, 'd="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"')).toBe(1)
    expect(count(html, '<rect x="2" y="15" width="20" height="4" rx="1"')).toBe(1)
  })

  it('renders the projects island with filter tabs and eight seeded cards', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(html, 'aria-label="Featured projects"')).toBe(1)
    expect(count(tight, '>Featured Projects</h2>')).toBe(1)
    expect(count(html, 'aria-label="Project categories"')).toBe(1)
    // One active tab + three inactive pills.
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'aria-pressed="false"')).toBe(3)
    expect(count(html, 'bg-paper text-mist hover:text-brand')).toBe(3)
    // Eight cards, each with its seeded cover and alt = card title.
    expect(count(html, 'group relative overflow-hidden rounded-lg')).toBe(8)
    expect(count(html, 'from-black/70 to-transparent')).toBe(8)
    expect(count(html, 'h-56 w-full object-cover')).toBe(8)
    for (let i = 1; i <= 8; i++) {
      expect(count(html, `src="https://picsum.photos/seed/tessera-work-${i}/600/450"`)).toBe(1)
    }
    expect(count(html, 'alt="Office Interior Design"')).toBe(4)
    expect(count(html, 'alt="Interior Design"')).toBe(1)
    expect(count(html, 'alt="Exterior Design"')).toBe(2)
    expect(count(html, 'alt="Landscape Design"')).toBe(1)
    expect(count(html, 'mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4')).toBe(1)
  })

  it('renders the testimonials island with the quote carousel', () => {
    expect(count(html, 'aria-label="Testimonials"')).toBe(1)
    expect(count(tight, '>Our satisfied customer says</h2>')).toBe(1)
    expect(count(html, 'aria-live="polite"')).toBe(3) // hero + figure + newsletter status
    expect(count(html, '&ldquo;')).toBe(1)
    expect(count(flat, 'Garreth Smith')).toBe(1)
    expect(count(flat, 'CEO, Founder of Commercial Building')).toBe(1)
    expect(count(html, 'aria-label="Previous testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Next testimonial"')).toBe(1)
    expect(count(html, 'rounded-full bg-white p-3 text-ink shadow-sm')).toBe(2)
    // The two chevron geometries ship twice each (hero + testimonials).
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(2)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(2)
  })

  it('renders the team, blog and clients bands', () => {
    // Team
    expect(count(html, 'id="team"')).toBe(1)
    expect(count(tight, '>Expert Team</p>')).toBe(1)
    expect(count(tight, '>Our Architect Team</h2>')).toBe(1)
    expect(count(html, 'alt="John Wilson"')).toBe(1)
    expect(count(html, 'alt="David Smith"')).toBe(2)
    expect(count(flat, 'John Wilson')).toBe(2)
    expect(count(flat, 'David Smith')).toBe(4)
    expect(count(flat, 'Co-Founder / CEO')).toBe(1)
    expect(count(html, 'mx-auto h-48 w-48 rounded-full object-cover')).toBe(3)
    expect(
      count(flat, 'I am an ambitious workaholic, but apart from that, pretty simple person.'),
    ).toBe(3)
    // Blog
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(tight, '>Recent Blog</h2>')).toBe(1)
    expect(count(flat, 'Jan. 20, 2019')).toBe(3)
    expect(count(flat, 'Admin')).toBe(3)
    expect(
      count(tight, '>Even the all-powerful Pointing has no control about the blind texts</h3>'),
    ).toBe(3)
    expect(count(html, 'h-52 w-full object-cover')).toBe(3)
    for (let i = 1; i <= 3; i++) {
      expect(count(html, `src="https://picsum.photos/seed/tessera-blog-${i}/600/400"`)).toBe(1)
    }
    // The blog covers are decorative (alt="") like the reference.
    expect(count(html, 'alt=""')).toBe(3)
    // lucide Calendar / User / MessageSquare geometries (3 each).
    expect(count(html, 'd="M8 2v3"')).toBe(3)
    expect(count(html, '<rect x="3" y="3" width="18" height="18" rx="2"')).toBe(3)
    expect(count(html, 'd="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"')).toBe(3)
    expect(count(html, '<circle cx="12" cy="7" r="4"')).toBe(3)
    expect(count(html, 'd="M22 17a2 2 0 0 1-2 2H6.828')).toBe(3)
    // Clients
    expect(count(html, 'aria-label="Clients"')).toBe(1)
    expect(count(tight, '>Our Clients</h2>')).toBe(1)
    for (let i = 1; i <= 7; i++) {
      expect(count(flat, `Client Logo ${i}`)).toBe(1)
    }
    expect(count(html, 'mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7')).toBe(1)
  })

  it('renders the footer columns, newsletter island and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(html, 'bg-charcoal text-white')).toBe(1)
    expect(count(html, 'lg:grid-cols-[4fr_2fr_2fr_3fr]')).toBe(1)
    // Blurb + three social circles.
    expect(
      count(
        flat,
        'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
      ),
    ).toBeGreaterThan(0)
    for (const label of ['Facebook', 'X', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'flex h-10 w-10 items-center justify-center rounded-full bg-white/10')).toBe(
      3,
    )
    // The three brand SVG paths ship once each (LinkedIn ships only in
    // the BrandIcon record, not on the page).
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57')).toBe(0)
    // The two link columns.
    expect(count(tight, '>Links</h3>')).toBe(1)
    expect(count(tight, '>Services</h3>')).toBe(1)
    for (const label of ['Home', 'About', 'Services', 'Projects', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBeGreaterThanOrEqual(1)
    }
    expect(count(tight, '>Projects</a>')).toBe(1)
    for (const label of [
      'Architectural Design',
      'Interior Design',
      'Exterior Design',
      'Lighting Design',
      'AutoCAD Service',
    ]) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    expect(count(html, 'text-sm text-white/60 transition-colors hover:text-brand')).toBe(10)
    // Newsletter island (idle state: no status message rendered).
    expect(count(tight, '>Newsletter</h3>')).toBe(1)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'placeholder="Email address"')).toBe(1)
    expect(count(html, 'noValidate=""')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    expect(count(html, 'h-11 shrink-0 rounded-md bg-brand px-5')).toBe(1)
    expect(count(html, 'text-red-400')).toBe(0)
    expect(count(html, 'text-green-400')).toBe(0)
    // Copyright bar + Component Dock credit.
    expect(count(html, 'border-t border-white/10 py-5')).toBe(1)
    expect(count(tight, '>© 2026 Tessera. All rights reserved.</p>')).toBe(1)
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly five React islands, fifteen seeded photos and lazy images', () => {
    // NavControls, Hero, Projects, Testimonials, NewsletterForm — all
    // client:load; every other band is static `.astro` markup.
    expect(html.match(/<astro-island/g)).toHaveLength(5)
    expect(count(html, 'client="load"')).toBe(5)
    // 15 <img> photos + the two CSS background backdrops.
    expect(html.match(/<img/g)).toHaveLength(15)
    expect(count(html, 'src="https://picsum.photos/')).toBe(15)
    expect(count(html, 'background-image:url(https://picsum.photos/')).toBe(1)
    expect(count(html, 'background-image: url(https://picsum.photos/')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(15)
    // Only the three blog covers are decorative.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(3)
  })

  it('generates the tessera tokens, Poppins stack and blue ramp', () => {
    expect(css).not.toBe('')
    // App palette: blue brand + brand-dark + ink + mist + paper + charcoal.
    expect(hasHex(css, '#0033c7')).toBe(true)
    expect(hasHex(css, '#00299e')).toBe(true)
    expect(hasHex(css, '#212529')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    expect(hasHex(css, '#141313')).toBe(true)
    // The Bootstrap action-blue primary ramp replaces the shared scale.
    expect(hasHex(css, '#e8f1ff')).toBe(true)
    expect(hasHex(css, '#cfe2ff')).toBe(true)
    expect(hasHex(css, '#9dc2ff')).toBe(true)
    expect(hasHex(css, '#66a0ff')).toBe(true)
    expect(hasHex(css, '#3380ff')).toBe(true)
    expect(hasHex(css, '#0f63f2')).toBe(true)
    expect(hasHex(css, '#007bff')).toBe(true)
    expect(hasHex(css, '#0069d9')).toBe(true)
    expect(hasHex(css, '#0052a3')).toBe(true)
    expect(hasHex(css, '#00337a')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface: Poppins on both axes (lightningcss
    // normalises the quotes to double).
    expect(css).toMatch(/--font-sans:\s*"Poppins"/)
    expect(css).toMatch(/--font-display:\s*"Poppins"/)
    // The brand hover/active rules and the class-based dark variant exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
