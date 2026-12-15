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

/** lightningcss shortens repeated-triplet hex (#e6e6e6 → #e6e) in some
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
    expect(html).toContain('<title>Keystone — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typefaces ship via Google Fonts.
    expect(html).toContain('family=Poppins:wght@400;500;600')
    expect(html).toContain('family=Rajdhani:wght@500;600;700')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, toggle, hamburger)', () => {
    expect(tight).toContain('>Keystone<span class="text-brand">.</span></a>')
    expect(count(tight, '>Keystone<span class="text-brand">.</span>')).toBe(2) // navbar + footer
    expect(tight).toContain('aria-label="Primary"')
    expect(count(tight, '>Home</a>')).toBe(2) // navbar + footer Quick Links
    expect(count(tight, '>About</a>')).toBe(2) // navbar + footer Quick Links
    expect(count(tight, '>Services</a>')).toBe(2) // navbar + footer Quick Links
    expect(count(tight, '>Work</a>')).toBe(2) // navbar + footer Quick Links
    expect(count(tight, '>Team</a>')).toBe(1) // navbar only
    expect(count(tight, '>Blog</a>')).toBe(2) // navbar + footer Quick Links
    expect(count(tight, '>Contact</a>')).toBe(2) // navbar + footer Support
    expect(tight).toContain('>Dark mode</button>')
    expect(tight).toContain('aria-label="Open menu"')
    // The mobile menu is closed in the static HTML.
    expect(tight).not.toContain('aria-label="Mobile menu"')
    expect(tight).not.toContain('Close menu')
  })

  it('renders the hero with the headline, blurb, CTA and slide marker', () => {
    expect(tight).toContain('id="home"')
    expect(flat).toContain('#1 Architecture Studio in United State')
    expect(tight).toContain('>Focus on Design Quality</h1>')
    expect(flat).toContain('We create lasting impressions through architecture design.')
    expect(tight).toContain('>Contact Us</a>')
    expect(count(tight, '>Contact Us</a>')).toBe(1) // hero only — about/experience say "About Us"
    expect(html).toContain('src="https://picsum.photos/seed/keystone-hero/1600/900"')
    expect(html).toContain('alt="Modern building facade against a dark sky"')
    expect(tight).toContain('>01</span>')
  })

  it('renders the about split with the heading, blurb, CTA and two photos', () => {
    expect(tight).toContain('id="about"')
    expect(tight).toContain('>About Us</p>')
    expect(tight).toContain('>52 Years of Experience in This Area</h2>')
    expect(flat).toContain('Every project starts with a conversation and ends with a space')
    expect(count(tight, '>About Us</a>')).toBe(2) // about CTA + experience CTA
    expect(html).toContain('src="https://picsum.photos/seed/keystone-about-1/500/700"')
    expect(html).toContain('alt="High-rise building at dusk"')
    expect(html).toContain('src="https://picsum.photos/seed/keystone-about-2/500/500"')
    expect(html).toContain('alt="Architecture detail with red accent line"')
  })

  it('renders the services band with the three cards and lucide tiles', () => {
    expect(tight).toContain('id="services"')
    expect(tight).toContain('>Our Services</p>')
    expect(tight).toContain('>We Provide the Best Interior Solution for You</h2>')
    expect(count(tight, '>Architecture</h3>')).toBe(1)
    expect(count(tight, '>Interior Design</h3>')).toBe(1)
    expect(count(tight, '>Urban Design</h3>')).toBe(1)
    expect(
      count(html, 'inline-flex h-14 w-14 items-center justify-center bg-brand text-white'),
    ).toBe(3)
    // DraftingCompass / Sofa / Map geometries (from the reference's lucide-react).
    expect(html).toContain('d="m12.99 6.74 1.93 3.44"')
    expect(html).toContain('d="M19.136 12a10 10 0 0 1-14.271 0"')
    expect(html).toContain('d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"')
    expect(html).toContain('M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619')
  })

  it('renders the popular work grid and the three project cards', () => {
    expect(tight).toContain('id="work"')
    expect(tight).toContain('>Popular Work</p>')
    expect(tight).toContain('>Our Best Recent Popular Work</h2>')
    for (const n of [1, 2, 3, 4]) {
      expect(html).toContain(`src="https://picsum.photos/seed/keystone-work-${n}/400/500"`)
    }
    expect(tight).toContain('>Downside Low House</h3>')
    expect(tight).toContain('>Top Commercial Building</h3>')
    expect(tight).toContain('>Big Building Concept</h3>')
    expect(count(flat, 'Melbourne, Australia')).toBe(3)
  })

  it('renders the experience band with the labelled heading and CTA', () => {
    expect(tight).toContain('id="experience"')
    expect(html).toContain('aria-labelledby="experience-heading"')
    expect(html).toContain('id="experience-heading"')
    expect(tight).toContain('>Built on Half a Century of Craft</h2>')
    expect(flat).toContain('We present our services with flexible, convenient and reusable layouts')
    expect(tight).toContain('<a href="#about"')
  })

  it('renders the team section with the three members', () => {
    expect(tight).toContain('id="team"')
    expect(tight).toContain('>Our Team</p>')
    expect(tight).toContain('>The Best Team We Have Ever Had</h2>')
    const members = ['Jhon Sunsa', 'Smith J White', 'Jayson Brouni']
    for (const name of members) {
      expect(count(tight, `>${name}</h3>`)).toBe(1)
      expect(html).toContain(`alt="Portrait of ${name}"`)
    }
    expect(count(tight, '>Designer</p>')).toBe(1)
    expect(count(tight, '>Architect</p>')).toBe(1)
    expect(count(tight, '>Engineer</p>')).toBe(1)
    for (const n of [1, 2, 3]) {
      expect(html).toContain(`src="https://picsum.photos/seed/keystone-team-${n}/400/420"`)
    }
  })

  it('renders the blog section with the two article cards', () => {
    expect(tight).toContain('id="blog"')
    expect(tight).toContain('>From the Blog</p>')
    expect(tight).toContain('>All Recent Articles From Us</h2>')
    expect(tight).toContain('>Footprints in Time Is a Perfect House in Kurashiki</h3>')
    expect(tight).toContain('>Concrete Poetry: Building With Light and Shadow</h3>')
    expect(flat).toContain('Design | Insights')
    expect(flat).toContain('Materials | Process')
    expect(count(flat, 'Read More')).toBe(2) // the arrow glyph sits inside the link
    // lucide ArrowRight on both cards.
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    expect(html).toContain('src="https://picsum.photos/seed/keystone-blog-1/600/380"')
    expect(html).toContain('src="https://picsum.photos/seed/keystone-blog-2/600/380"')
    expect(count(html, 'alt=""')).toBe(2) // both blog photos carry an empty alt
  })

  it('renders the footer columns, socials, copyright and credit', () => {
    expect(tight).toContain('id="contact"')
    expect(flat).toContain(
      'An architecture studio creating lasting impressions through design — from single houses to whole districts.',
    )
    for (const name of ['Facebook', 'Twitter', 'LinkedIn', 'YouTube']) {
      expect(count(html, `aria-label="${name}"`)).toBe(1)
    }
    expect(html).toContain('href="https://facebook.com"')
    expect(html).toContain('href="https://youtube.com"')
    expect(tight).toContain('>Quick Links</h3>')
    expect(tight).toContain('>New Products</h3>')
    expect(tight).toContain('>Support</h3>')
    expect(tight).toContain('>3D Visuals</a>')
    expect(tight).toContain('>Privacy Policy</a>')
    expect(flat).toContain('© 2026 Keystone. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly one React island (Navbar) and twelve photos', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    // All photos ship as `src` attributes in static bands (no island carries one).
    expect(count(html, 'src="https://picsum.photos/')).toBe(12)
    expect(count(html, 'alt=""')).toBe(2) // counted with the blog cards above
  })

  it('generates the keystone tokens, red ramp and Rajdhani/Poppins stack', () => {
    expect(css).not.toBe('')
    // App palette: brand red + hover red + navy + ink + paper + lilac + mist + coal.
    expect(css).toContain('#ff1f1f')
    expect(css).toContain('#d91818')
    expect(hasHex(css, '#1f2b7b')).toBe(true)
    expect(hasHex(css, '#1d2434')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#f0e9ff')).toBe(true)
    expect(hasHex(css, '#888888')).toBe(true)
    expect(hasHex(css, '#292c37')).toBe(true)
    // The red primary ramp replaced the shared indigo one (declared after
    // the tokens.css import, so later @theme wins).
    expect(css).toContain('#fff1f1')
    expect(css).toContain('#7d1010')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Rajdhani + Poppins declared; shared Inter pruned.
    expect(css).toContain('Rajdhani')
    expect(css).toContain('Poppins')
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The red hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    // Fidelity: the reference stylesheet declares no `--color-line` token,
    // so `border-line` ships as a bare class on Tailwind's default border
    // colour — exactly like the React build (no `.border-line` rule).
    expect(css).not.toContain('.border-line')
  })
})
