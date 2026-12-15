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
    // Tight: drop the whitespace the .astro bands put inside tags —
    // `> text </tag>` → `>text</tag>` — without touching prose spaces
    // (the `More templates at <a …` credit relies on those).
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Foundry — Construction Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typeface ships via Google Fonts.
    expect(html).toContain('family=Montserrat:wght@400;500;600;700;800')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, toggle, hamburger)', () => {
    expect(tight).toContain('>Foundry<span class="text-brand">.</span></a>')
    expect(count(tight, '>Foundry<span class="text-brand">.</span>')).toBe(2) // navbar + footer
    expect(tight).toContain('aria-label="Primary"')
    // The six primary links ship once each (the footer columns use
    // different labels — no duplicate anchors).
    expect(count(tight, '>Home</a>')).toBe(1)
    expect(count(tight, '>Projects</a>')).toBe(1)
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Blog</a>')).toBe(1)
    expect(count(tight, '>About</a>')).toBe(1)
    expect(count(tight, '>Contact</a>')).toBe(1)
    expect(tight).toContain('>Dark mode</button>')
    expect(tight).toContain('aria-label="Open menu"')
    // The mobile menu is closed in the static HTML.
    expect(tight).not.toContain('aria-label="Mobile menu"')
    expect(tight).not.toContain('Close menu')
  })

  it('renders the hero with the headline, first tagline, CTA and controls', () => {
    expect(tight).toContain('id="home"')
    expect(tight).toContain('>Providing all Kinds of Construction Services</h1>')
    expect(tight).toContain('Constructing Spaces For You')
    expect(tight).toContain('>View Projects</a>')
    expect(html).toContain('src="https://picsum.photos/seed/foundry-hero-1/1600/900"')
    expect(html).toContain('alt="Construction worker walking through a concrete tunnel"')
    expect(html).toContain('aria-label="Previous slide"')
    expect(html).toContain('aria-label="Next slide"')
    // Three dots: the active brand one + two inactive.
    expect(count(tight, 'h-2 w-2 rounded-full bg-brand')).toBe(1)
    expect(count(tight, 'h-2 w-2 rounded-full bg-white/40')).toBe(2)
  })

  it('renders the welcome split with the stat box, heading and blurb', () => {
    expect(tight).toContain('id="about"')
    expect(tight).toContain('>Welcome!</p>')
    expect(tight).toContain('>Secrets of Success of Our Projects</h2>')
    expect(flat).toContain('Since 1980 our team has been planning, designing, and building')
    // The stat box ships "25" immediately followed by the span (JSX trims
    // the newline the React reference authors; the .astro band matches it).
    expect(html).toContain('>25<span class="mt-2 block text-2xl font-semibold tracking-[0.2em]">')
    expect(tight).toContain('>Years Experience</span>')
  })

  it('renders the works section with the three project cards and CTA', () => {
    expect(tight).toContain('id="work"')
    expect(tight).toContain('>Works</p>')
    expect(tight).toContain('>Our Done Projects</h2>')
    for (const n of [1, 2, 3]) {
      expect(html).toContain(`src="https://picsum.photos/seed/foundry-work-${n}/600/400"`)
    }
    expect(tight).toContain('>California Mega Mall</h3>')
    expect(tight).toContain('>Commercial Building</h3>')
    expect(tight).toContain('>Miami Private Apartment</h3>')
    expect(flat).toContain('Los Angeles, USA')
    expect(flat).toContain('New York, USA')
    expect(flat).toContain('Miami, USA')
    expect(tight).toContain('>01</span>')
    expect(tight).toContain('>02</span>')
    expect(tight).toContain('>03</span>')
    expect(count(tight, '>View All Projects</a>')).toBe(1)
    // The shared ButtonLink `primary` class set, merged with the real
    // tailwind-merge — identical for the hero, works and blog CTAs.
    expect(
      count(
        html,
        'class="inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-10 rounded-none bg-brand px-10 py-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink hover:bg-brand-dark hover:text-ink"',
      ),
    ).toBe(3)
  })

  it('renders the counters band with the four stats over the photo', () => {
    expect(html).toContain('src="https://picsum.photos/seed/foundry-counters/1600/600"')
    const stats: [string, string][] = [
      ['120', 'Projects'],
      ['80', 'Employees'],
      ['35', 'Constructor'],
      ['200', 'Partners'],
    ]
    for (const [value, label] of stats) {
      expect(tight).toContain(`>${value}</p>`)
      expect(tight).toContain(`>${label}</p>`)
    }
  })

  it('renders the services band with the six cards and lucide tiles', () => {
    expect(tight).toContain('id="services"')
    expect(tight).toContain('>What We Do</p>')
    expect(tight).toContain('>We Offer Services</h2>')
    const titles = [
      'General Constructing',
      'Building Modeling',
      'Design Build',
      'Construction Services',
      'Pre-Construction Design',
      'Construction Management',
    ]
    for (const title of titles) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(count(html, 'h-10 w-10 text-brand')).toBe(6)
    // Hammer / DraftingCompass / Ruler / Building2 / PencilRuler /
    // ClipboardCheck geometries (from the reference's lucide-react).
    expect(html).toContain('d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"')
    expect(html).toContain('d="M19.136 12a10 10 0 0 1-14.271 0"')
    expect(html).toContain('d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6')
    expect(html).toContain(
      'd="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"',
    )
    expect(html).toContain('d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3')
    expect(html).toContain('d="m9 14 2 2 4-4"')
  })

  it('renders the blog section with the three post cards and CTA', () => {
    expect(tight).toContain('id="blog"')
    expect(tight).toContain('>News</p>')
    expect(tight).toContain('>Read Our Blog</h2>')
    expect(tight).toContain(
      '>Construction was awarded with &quot;The Best Construction Company&quot; prize</h3>',
    )
    expect(tight).toContain(
      '>New Doublered Residence Facility Occupied and Second to Begin this Month</h3>',
    )
    expect(tight).toContain(
      '>New Saint Michael&#39;s College Residence Hall Buzzing with Student Activity</h3>',
    )
    expect(count(flat, '— 20 Jan, 2017')).toBe(3)
    expect(count(tight, '>View All Blog Post</a>')).toBe(1)
    for (const n of [1, 2, 3]) {
      expect(html).toContain(`src="https://picsum.photos/seed/foundry-blog-${n}/600/400"`)
    }
  })

  it('renders the engineers section with the two members', () => {
    expect(tight).toContain('id="engineers"')
    expect(tight).toContain('>Team</p>')
    expect(tight).toContain('>Our Engineers</h2>')
    const members = [
      ['John Miller', 'Chief Structural Engineer', 'foundry-engineer-1'],
      ['Brian Smith', 'Lead Project Engineer', 'foundry-engineer-2'],
    ] as const
    for (const [name, role, seed] of members) {
      expect(count(tight, `>${name}</h3>`)).toBe(1)
      expect(tight).toContain(`>${role}</p>`)
      expect(html).toContain(`src="https://picsum.photos/seed/${seed}/400/400"`)
      expect(html).toContain(`alt="${name}"`)
    }
  })

  it('renders the testimonials with the three quotes and quote glyphs', () => {
    expect(tight).toContain('id="testimonials"')
    expect(tight).toContain('>Clients</p>')
    expect(tight).toContain('>What Our Client Says</h2>')
    for (const name of ['Andrew Field', 'Mark Bubble', 'Adam Smith']) {
      expect(tight).toContain(`>${name}</figcaption>`)
    }
    expect(flat).toContain('Far far away, behind the word mountains')
    // The lucide Quote geometry ships once per figure.
    expect(count(html, 'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1')).toBe(3)
  })

  it('renders the newsletter island shell idle (no status messages)', () => {
    expect(tight).toContain('id="newsletter"')
    expect(tight).toContain('>Sign up for a Newsletter</h2>')
    expect(html).toContain('placeholder="Enter your email"')
    expect(tight).toContain('>Subscribe</button>')
    expect(html).toContain('src="https://picsum.photos/seed/foundry-newsletter/1600/500"')
    // Idle: neither feedback message ships in the static HTML.
    expect(html).not.toContain('role="alert"')
    expect(html).not.toContain('role="status"')
    expect(html).not.toContain('Please enter a valid email address.')
    expect(html).not.toContain('You have subscribed successfully!')
  })

  it('renders the footer columns, socials, copyright and credit', () => {
    expect(tight).toContain('id="contact"')
    expect(flat).toContain(
      'A construction company building all kinds of structures — from private apartments to mega malls — since 1980.',
    )
    for (const label of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(html).toContain('href="https://github.com"')
    expect(html).toContain('href="https://x.com"')
    expect(html).toContain('href="https://linkedin.com"')
    for (const heading of ['Contact Info', 'About Company', 'Recent Blog', 'Information']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(flat).toContain('291 South 21th Street, Suite 721, New York NY 10016')
    expect(flat).toContain('+ 1235 2355 98')
    expect(flat).toContain('Our Story')
    expect(flat).toContain('Best Construction Company Prize')
    expect(flat).toContain('Privacy Policy')
    expect(flat).toContain('© 2026 Foundry. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly three React islands (Navbar, Hero, Newsletter) and eleven photos', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    // All photos ship as `src` attributes (islands are server-rendered).
    expect(count(html, 'src="https://picsum.photos/')).toBe(11)
    // Empty alts: counters + three blog photos + newsletter band.
    expect(count(html, 'alt=""')).toBe(5)
  })

  it('generates the foundry tokens, yellow ramp and Montserrat stack', () => {
    expect(css).not.toBe('')
    // App palette: brand yellow + hover yellow + ink + paper + mist + coal.
    expect(hasHex(css, '#ffcd00')).toBe(true)
    expect(hasHex(css, '#f7af1d')).toBe(true)
    expect(hasHex(css, '#252525')).toBe(true)
    expect(hasHex(css, '#fafafa')).toBe(true)
    expect(hasHex(css, '#999999')).toBe(true)
    expect(hasHex(css, '#1e2022')).toBe(true)
    // The yellow primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(hasHex(css, '#fffbe6')).toBe(true)
    expect(hasHex(css, '#755a00')).toBe(true)
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Montserrat declared; shared Inter pruned.
    expect(css).toContain('Montserrat')
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    // Fidelity: the reference stylesheet declares no `--color-line` token,
    // so `border-line` ships as a bare class on Tailwind's default border
    // colour — exactly like the React build (no `.border-line` rule).
    expect(css).not.toContain('.border-line')
  })
})
