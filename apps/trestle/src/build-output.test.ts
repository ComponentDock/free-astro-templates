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

/** Count occurrences in the whitespace-normalised HTML (source line breaks
 *  survive into exported text nodes, so `>Text</tag>` never matches raw). */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    // Whitespace-normalised copy for text assertions: source line breaks
    // survive into the exported HTML, so match text against this.
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Trestle — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(html).toContain('free architecture &amp; studio template')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typeface ships via Google Fonts.
    expect(html).toContain('fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (top bar, wordmark, links, toggle)', () => {
    expect(flat).toContain('+675 334 567 223')
    expect(count(flat, '+675 334 567 223')).toBe(2) // top bar + footer phone row
    expect(flat).toContain('Architecture &amp; Interior Studio')
    expect(flat).toContain('text-ink dark:text-white">Trestle')
    expect(flat).toContain('aria-label="Primary"')
    expect(count(flat, '>Home</a>')).toBe(2) // navbar + footer Company column
    expect(flat).toContain('>About us</a>')
    expect(count(flat, '>Services</a>')).toBe(2) // navbar + footer Company column
    expect(count(flat, '>Portfolio</a>')).toBe(2) // navbar + footer Company column
    expect(flat).toContain('>Contact</a>')
    expect(flat).toContain('>Dark mode</button>')
    expect(flat).toContain('aria-label="Open menu"')
    // The mobile menu is closed in the static HTML.
    expect(flat).not.toContain('aria-label="Mobile menu"')
    expect(flat).not.toContain('Close menu')
  })

  it('renders the hero with the headline, blurb, CTA and badge', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Architecture Studio</span>')
    expect(flat).toContain('Minimalistic Architecture <span class="text-brand">and more</span>')
    expect(flat).toContain(
      'We design clean, functional spaces that speak for themselves — from private homes to landmark towers.',
    )
    expect(flat).toContain('src="https://picsum.photos/seed/trestle-hero/640/720"')
    expect(flat).toContain('alt="Minimal concrete architecture with warm light"')
    expect(flat).toContain('>15+</span>')
    expect(flat).toContain('Years of craft')
    // Hand-merged ButtonLink class set (resolved with the real tailwind-merge).
    expect(count(flat, '>See Project</a>')).toBe(8) // hero + studio + six project cards
    expect(flat).toContain(
      'class="inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 border-4 border-ink bg-brand px-10 py-4 text-sm font-black uppercase tracking-wide text-ink hover:bg-transparent"',
    )
  })

  it('renders the studio split with the kicker, heading, blurbs and CTA', () => {
    expect(flat).toContain('id="studio"')
    expect(flat).toContain('Who we are</span>')
    expect(flat).toContain('We are a creative Architecture Studio</h2>')
    expect(flat).toContain('Pellentesque lorem dolor')
    expect(flat).toContain('Curabitur finibus dolor vel lectus pretium interdum a eget ante.')
    expect(flat).toContain('src="https://picsum.photos/seed/trestle-studio/640/520"')
    expect(flat).toContain('alt="Studio team reviewing architectural models"')
    expect(flat).toContain(
      'class="inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 border-4 border-ink bg-transparent px-10 py-4 text-sm font-black uppercase tracking-wide text-ink hover:bg-brand dark:border-white dark:text-white dark:hover:border-brand"',
    )
  })

  it('renders the services band with the six cards', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('What we do</span>')
    expect(flat).toContain('>Services</h2>')
    for (const title of [
      'Plans and Projects',
      'Conceptual Architecture',
      'Apartment Buildings',
      'Skyscrapers Buildings',
      'Documentation',
      'Restauration Projects',
    ]) {
      expect(count(flat, `>${title}</h3>`)).toBe(1)
    }
    expect(count(flat, '>Read More</a>')).toBe(6)
    // Six lime-tiled lucide glyphs.
    expect(count(flat, 'h-12 w-12 rounded-sm bg-brand p-2.5 text-ink')).toBe(6)
    expect(flat).toContain('d="M15.707 21.293a1 1 0 0 1-1.414 0') // PenTool
    expect(flat).toContain('d="M8.3 10a.7.7 0 0 1-.626-1.079') // Shapes
    expect(flat).toContain('d="M10 12h4"') // Building2
    expect(flat).toContain('d="M9 22v-3a1 1 0 0 1 1-1h4') // Building
    expect(flat).toContain('d="M6 22a2 2 0 0 1-2-2V4') // FileText
    expect(flat).toContain('d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3') // Hammer
  })

  it('renders the CTA band and the milestone counters', () => {
    expect(flat).toContain('Dare to dream of a <span class="text-brand">modern home</span>')
    expect(flat).toContain('>14</span>')
    expect(flat).toContain('>237</span>')
    expect(flat).toContain('>11k</span>')
    expect(flat).toContain('>12</span>')
    expect(flat).toContain('Years of Experience')
    expect(flat).toContain('Projects Taken')
    expect(flat).toContain('Twitter Followers')
    expect(flat).toContain('Awards Won')
  })

  it('renders the projects island shell with filters and six cards', () => {
    expect(flat).toContain('id="projects"')
    expect(flat).toContain('Our work</span>')
    expect(flat).toContain('>Projects</h2>')
    expect(flat).toContain('aria-label="Filter projects"')
    // All is pressed initially; the other three are not.
    expect(count(flat, 'aria-pressed="true"')).toBe(1)
    expect(count(flat, 'aria-pressed="false"')).toBe(3)
    expect(count(flat, '>See Project</a>')).toBe(8) // counted with hero/studio above
    for (const n of [1, 2, 3, 4, 5, 6]) {
      expect(flat).toContain(`src="https://picsum.photos/seed/trestle-proj-${n}/640/480"`)
    }
    expect(flat).toContain('>Biggest Restaurations</h3>')
    expect(flat).toContain('>Office Building</h3>')
    expect(flat).toContain('>Metro Tower</h3>')
    expect(count(flat, 'Jan 19, 2018')).toBe(6)
    // Idle state: no card is hidden yet.
    expect(flat).not.toContain('class="group relative overflow-hidden hidden"')
  })

  it('renders the clients strip with five placeholders', () => {
    for (const client of ['ARQ', 'STL', 'NOVA', 'VERT', 'KOMO']) {
      expect(count(flat, `>${client}</li>`)).toBe(1)
    }
  })

  it('renders the footer columns, socials, newsletter island and credit', () => {
    expect(flat).toContain('id="footer"')
    expect(count(flat, 'href="#footer"')).toBe(12) // navbar Contact + Support ×5 + Site Map ×5 + Company Contact
    expect(flat).toContain('A creative architecture studio crafting minimal, functional spaces')
    for (const name of ['Pinterest', 'LinkedIn', 'Instagram', 'Facebook', 'Twitter']) {
      expect(count(flat, `aria-label="${name}"`)).toBe(1)
    }
    expect(flat).toContain('>Company</h3>')
    expect(flat).toContain('>Support</h3>')
    expect(flat).toContain('>Site Map</h3>')
    expect(flat).toContain('>Newsletter</h3>')
    expect(flat).toContain('Subscribe to get the latest studio news and project updates.')
    expect(flat).toContain('placeholder="Enter your email"')
    expect(count(flat, 'sr-only')).toBe(1) // the newsletter label
    expect(count(flat, 'aria-label="Subscribe"')).toBe(1)
    // Idle state ships: no validation messages in the static HTML.
    expect(flat).not.toContain('role="status"')
    expect(flat).not.toContain('role="alert"')
    expect(flat).not.toContain('Thanks for subscribing')
    expect(flat).toContain('© 2026 Trestle. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(flat, '>Component Dock</a>')).toBe(1)
    expect(flat).toContain('underline underline-offset-4')
  })

  it('ships exactly three React islands (Navbar, Projects, NewsletterForm)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    // All eight photos ship as `src` attributes (no island carries an image).
    expect(html.match(/src="https:\/\/picsum\.photos\//g)).toHaveLength(8)
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the trestle tokens, lime ramp and Roboto stack', () => {
    expect(css).not.toBe('')
    // App palette: brand lime + hover lime + ink + coal + paper + mist + line.
    expect(css).toContain('#baff00')
    expect(css).toContain('#a8e600')
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#121212')).toBe(true)
    expect(hasHex(css, '#ededed')).toBe(true)
    expect(hasHex(css, '#727272')).toBe(true)
    expect(hasHex(css, '#e6e6e6')).toBe(true)
    expect(css).toContain('--color-line')
    // The lime primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(css).toContain('#fcffe9')
    expect(css).toContain('#4b670c')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Roboto declared; shared Inter pruned.
    expect(css).toContain('Roboto')
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The lime hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
  })
})
