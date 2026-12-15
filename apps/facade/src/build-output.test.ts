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
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Facade — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(2)
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typefaces ship via Google Fonts (one link, two families).
    expect(html).toContain('family=Roboto:wght@300;400;500;700')
    expect(html).toContain('family=Roboto+Condensed:wght@400;700')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, toggle, hamburger)', () => {
    expect(tight).toContain('>Facade<span class="text-brand">.</span></a>')
    // Wordmark ships twice (navbar + footer).
    expect(count(tight, '>Facade<span class="text-brand">.</span>')).toBe(2)
    expect(tight).toContain('aria-label="Primary"')
    for (const label of ['Home', 'About', 'Services', 'Projects', 'Blog', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    expect(tight).toContain('>Dark mode</button>')
    expect(tight).toContain('aria-label="Open menu"')
    // The mobile menu is closed in the static HTML.
    expect(tight).not.toContain('aria-label="Mobile menu"')
    expect(tight).not.toContain('Close menu')
  })

  it('renders the hero with the kicker, headline, CTA and socials', () => {
    expect(tight).toContain('id="home"')
    expect(tight).toContain('>Building for Society</p>')
    expect(tight).toContain('>Future Architechure</h1>')
    expect(tight).toContain('>View project</a>')
    expect(html).toContain('src="https://picsum.photos/seed/facade-hero/1600/900"')
    expect(html).toContain('alt="City skyline at dusk with modern architecture"')
    expect(html).toContain('class="absolute inset-0 bg-[#050a34]/60"')
    // The three hero social circles (footer circles use a dimmer border).
    expect(count(html, 'border border-white/40')).toBe(3)
  })

  it('renders the four feature tiles with their lucide glyphs', () => {
    expect(tight).toContain('id="services"')
    for (const title of [
      'Creative Design',
      'Experienced Style',
      'Product Research',
      'Affordable Price',
    ]) {
      expect(count(tight, `>${title}</h2>`)).toBe(1)
    }
    // PenTool (path + r=2 circle) / Award (path + r=6 circle) /
    // Search (path + r=8 circle) / BadgeDollarSign (three paths).
    expect(html).toContain(
      'd="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"',
    )
    expect(html).toContain(
      'd="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"',
    )
    expect(html).toContain('d="m21 21-4.34-4.34"')
    expect(html).toContain(
      'd="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"',
    )
    expect(count(html, '<circle cx="11" cy="11" r="2"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="8" r="6"')).toBe(1)
    expect(count(html, '<circle cx="11" cy="11" r="8"')).toBe(1)
  })

  it('renders the about section with the heading, blurb and CTA', () => {
    expect(tight).toContain('id="about"')
    expect(tight).toContain('>About Us</p>')
    expect(tight).toContain('>We are world number one Company</h2>')
    expect(tight).toContain('>Read More</a>')
    expect(html).toContain('src="https://picsum.photos/seed/facade-about/640/480"')
    expect(html).toContain('alt="Architects reviewing a building model"')
    // The offset brand square behind the photo.
    expect(html).toContain('class="absolute -bottom-4 -right-4 hidden h-28 w-28 bg-brand lg:block"')
    expect(flat).toContain('Face male he light it moveth darkness winged eveni seas')
  })

  it('renders the projects island shell with the filter bar and four cards', () => {
    expect(tight).toContain('id="projects"')
    expect(tight).toContain('>Recent Work</p>')
    expect(count(tight, '>View Our Project</h2>')).toBe(2) // projects + video CTA
    for (const filter of ['All', 'Popular', 'Latest', 'Following', 'Upcoming']) {
      expect(count(tight, `>${filter}</button>`)).toBe(1)
    }
    expect(count(tight, '>Dell Villa, New York</h3>')).toBe(2)
    expect(count(tight, '>Eedn Park, Singapore</h3>')).toBe(1)
    expect(count(tight, '>Sky Build, Paris</h3>')).toBe(1)
    expect(count(flat, 'Architecture, Modern Design')).toBe(4)
    for (const n of [1, 2, 3, 4]) {
      expect(html).toContain(`src="https://picsum.photos/seed/facade-project-${n}/600/400"`)
    }
    // "All" is the active filter in the server-rendered HTML (brand fill);
    // the four inactive ones keep the transparent outline.
    expect(count(html, 'border-brand bg-brand text-white')).toBe(1)
    expect(count(html, 'border-gray-300 bg-transparent text-ink')).toBe(4)
  })

  it('renders the video call-to-action with the play button and duration', () => {
    expect(tight).toContain('>05:35</p>')
    expect(html).toContain('aria-label="Play video"')
    expect(html).toContain('src="https://picsum.photos/seed/facade-callto/1600/500"')
    expect(html).toContain('alt="Modern building facade at night"')
    // The filled lucide Play geometry.
    expect(html).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
  })

  it('renders the testimonials with the three authors and quote glyphs', () => {
    expect(tight).toContain('id="testimonial"')
    expect(tight).toContain('>Happy Clients</h2>')
    for (const name of ['Danyel Yarde', 'Manel djuice', 'Mark Alviro Wiens']) {
      expect(count(tight, `>${name}</h3>`)).toBe(1)
    }
    expect(count(flat, 'CEO &amp; Founder')).toBe(3)
    expect(flat).toContain('Far far away, behind the word mountains')
    // The lucide Quote geometry ships once per card.
    expect(
      count(
        html,
        'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
      ),
    ).toBe(3)
  })

  it('renders the brand logo strip with five placeholders', () => {
    const brands = ['Vertex Build', 'Structura', 'Apex Design', 'BluePlan', 'Nexus Arch']
    for (const [i, brand] of brands.entries()) {
      expect(html).toContain(`src="https://picsum.photos/seed/facade-brand-${i + 1}/180/60"`)
      expect(html).toContain(`alt="${brand} logo"`)
    }
  })

  it('renders the footer columns, newsletter, socials and credit', () => {
    expect(tight).toContain('id="contact"')
    for (const heading of ['Top Products', 'Quick Links', 'Features', 'Resources']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(html).toContain('placeholder="Your Email Address"')
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    // Hero (Facebook/X/Instagram) + footer (Facebook/X/LinkedIn).
    expect(count(html, 'aria-label="Facebook"')).toBe(2)
    expect(count(html, 'aria-label="X"')).toBe(2)
    expect(count(html, 'aria-label="Instagram"')).toBe(1)
    expect(count(html, 'aria-label="LinkedIn"')).toBe(1)
    expect(flat).toContain('© 2026 Facade. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly three React islands (Navbar, Projects, SubscribeForm) and twelve photos', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    // All photos ship as `src` attributes (islands are server-rendered).
    expect(count(html, 'src="https://picsum.photos/')).toBe(12)
  })

  it('generates the facade tokens, tan ramp and Roboto stack', () => {
    expect(css).not.toBe('')
    // App palette: brand tan + hover tan + navy ink + mist + paper + coal.
    expect(hasHex(css, '#cea06c')).toBe(true)
    expect(hasHex(css, '#b98a55')).toBe(true)
    expect(hasHex(css, '#263a4e')).toBe(true)
    expect(hasHex(css, '#87898f')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#0e1424')).toBe(true)
    // The tan primary ramp replaced the shared indigo one (declared after
    // the tokens.css import, so later @theme wins).
    expect(hasHex(css, '#faf3ea')).toBe(true)
    expect(hasHex(css, '#46311f')).toBe(true)
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Roboto declared (body + display stack); shared Inter pruned.
    expect(css).toMatch(/--font-display:\s*['"]?Roboto Condensed['"]?/)
    expect(css).toMatch(/--font-sans:\s*['"]?Roboto['"]?,/)
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
  })
})
