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
    // Astro escapes `&` in the title expression.
    expect(html).toContain('<title>Anvil — Industrial &amp; Technical Solutions Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats, services, growth, projects, promo bands.
    expect(html.match(/<section/g)).toHaveLength(6)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // stats, services, growth, projects, promo.
    expect(html.match(/<h2/g)).toHaveLength(5)
    // 4 service cards + 5 footer column headings.
    expect(html.match(/<h3/g)).toHaveLength(9)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // The reference's typefaces ship via Google Fonts (Nunito Sans + Roboto Mono).
    expect(count(html, 'family=Nunito+Sans')).toBe(1)
    expect(count(html, 'family=Roboto+Mono')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (contact strip, wordmark, links, toggle, menu)', () => {
    // The sticky header's contact top strip (sm and up) with the lucide
    // Mail / Phone geometries inlined in the island.
    expect(count(html, 'href="mailto:youremail@domain.com"')).toBe(1)
    expect(count(html, 'href="tel:+129****0302"')).toBe(1)
    expect(count(html, '+1 291 2830 302')).toBe(1)
    expect(count(html, 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7')).toBe(1)
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    // "Anvil." wordmark: header island + footer.
    expect(count(tight, '>Anvil<span class="text-brand">.</span>')).toBe(2)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // The six nav labels also appear in the footer's Navigations list —
    // header island + footer = 2 each ("About" adds the Company column).
    expect(count(tight, '>Home</a>')).toBe(2)
    expect(count(tight, '>About</a>')).toBe(3)
    expect(count(tight, '>Services</a>')).toBe(2)
    expect(count(tight, '>Projects</a>')).toBe(2)
    expect(count(tight, '>News</a>')).toBe(2)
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

  it('renders the hero with photo, eyebrow, headline, gradient and both CTAs', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(tight, '>Anvil / Industrial Solutions</p>')).toBe(1)
    expect(count(tight, '>Specialized Technical Solutions</h1>')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/anvil-hero/1600/900"')).toBe(1)
    expect(count(html, 'alt="Industrial site with steel structures"')).toBe(1)
    expect(count(html, 'object-cover opacity-60')).toBe(1)
    expect(count(html, 'bg-gradient-to-r from-black/85 via-black/60 to-black/30')).toBe(1)
    // The shared ButtonLink class sets, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-[5px] bg-brand px-8 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 rounded-[5px] border-white/40 bg-transparent px-8 font-sans text-sm font-semibold uppercase text-white hover:border-white hover:bg-white hover:text-coal',
      ),
    ).toBe(1)
    expect(count(tight, '>Get In Touch</a>')).toBe(2)
    expect(count(tight, '>Download</a>')).toBe(1)
  })

  it('renders the stats band with its heading and three counters', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(tight, '>Let the number speaks for us.</h2>')).toBe(1)
    expect(count(tight, '>7000+</p>')).toBe(1)
    expect(count(tight, '>90+</p>')).toBe(1)
    expect(count(tight, '>2900+</p>')).toBe(1)
    expect(count(tight, '>Highly Especialized Employees</p>')).toBe(1)
    expect(count(tight, '>Countries World Wide</p>')).toBe(1)
    expect(count(tight, '>Finished Projects</p>')).toBe(1)
  })

  it('renders the services grid with four glyph cards', () => {
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(tight, '>Our Specialty</h2>')).toBe(1)
    expect(count(tight, '>What we do</p>')).toBe(1)
    for (const title of [
      'Automative Manufacturing',
      'Mechanical Engineering',
      'Oil &amp; Gas Energy',
      'Industrial Construction',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // lucide Cog (outer circle) / CircleCheck geometry from the growth
    // checklist, Fuel / Factory / HardHat paths.
    expect(count(html, 'cx="12" cy="12" r="8"')).toBe(1)
    expect(count(html, 'd="M3 9h11"')).toBe(1)
    expect(count(html, 'd="M12 16h.01"')).toBe(1)
    expect(count(html, '<rect x="2" y="15" width="20" height="4" rx="1"')).toBe(1)
    // lucide ArrowRight — one per "Read More" link.
    expect(count(html, 'd="M5 12h14"')).toBe(4)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(4)
    expect(count(tight, '>Read More<svg')).toBe(4)
  })

  it('renders the growth band with checklist, testimonial and attribution', () => {
    expect(count(html, 'id="news"')).toBe(1)
    expect(count(tight, ">Let's grow together</h2>")).toBe(1)
    // The apostrophe ships raw (Astro does not escape it in text nodes).
    expect(count(flat, 'Magnam iure fugit recusandae nobis a amet')).toBe(2)
    expect(count(tight, '>Magnam iure fugit recusandae</span>')).toBe(1)
    expect(count(tight, '>Officiis laboriosam repudiandae</span>')).toBe(1)
    expect(count(tight, '>Quis nostrum numquam</span>')).toBe(1)
    expect(count(tight, '>John doe</p>')).toBe(1)
    expect(count(tight, '>CEO, XYZ Inc</p>')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/anvil-john/64/64"')).toBe(1)
    expect(count(html, 'alt="Portrait of John Doe"')).toBe(1)
    // lucide CircleCheck ×3 (checklist) and the Quote glyph ×1.
    expect(count(html, '<circle cx="12" cy="12" r="10" fill="none">')).toBe(3)
    expect(count(html, 'd="m16 9-5.5 5.5L8 12"')).toBe(3)
    expect(count(html, 'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2')).toBe(1)
  })

  it('renders the projects band with the video cover and four gallery cards', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(tight, '>See Our Video</h2>')).toBe(1)
    expect(count(html, 'aria-label="Play the Anvil company video"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/anvil-video/800/450"')).toBe(1)
    // The filled lucide Play geometry.
    expect(count(html, 'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458')).toBe(1)
    expect(count(html, 'fill-current')).toBe(1)
    expect(count(flat, 'Dolores perferendis ipsam animi fuga, dolor pariatur aliquam esse.')).toBe(
      1,
    )
    for (let index = 1; index <= 4; index += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/anvil-p${index}/600/400"`)
    }
    // Each caption text also ships as the image's alt attribute.
    expect(count(html, 'Steel plant with cranes at dusk')).toBe(2)
    expect(count(html, 'Pipeline crossing a river valley')).toBe(2)
    expect(count(html, 'Construction site with scaffolding')).toBe(2)
    expect(count(html, 'Turbine hall interior')).toBe(2)
    expect(count(tight, '>Steel plant with cranes at dusk</figcaption>')).toBe(1)
  })

  it('renders the orange quotation band and its call to action', () => {
    // The band carries id="contact" — the target every `#contact` link
    // points at (deliberate deviation, see the spec).
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(tight, '>Contact us for quotations</h2>')).toBe(1)
    // The shared ButtonLink class set (shrink-0 + border-2 override).
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 shrink-0 rounded-[5px] border-2 border-white bg-transparent px-8 font-sans text-sm font-semibold uppercase text-white transition-colors hover:bg-white hover:text-brand',
      ),
    ).toBe(1)
    // hero + promo + 4 service cards + nav Contact + footer Contact.
    expect(count(html, 'href="#contact"')).toBe(8)
  })

  it('renders the footer columns, office lists, socials and credit', () => {
    for (const heading of ['Company', 'Navigations', 'Quick Menu', 'Europe', 'USA']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    for (const label of ['Approach', 'Sustainability', 'Careers']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    for (const label of ['Manufacturing', 'Engineering', 'Energy', 'Construction']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    expect(count(tight, '>London - 2398</li>')).toBe(1)
    expect(count(tight, '>Tel. + (123) 3240-345-9348</li>')).toBe(1)
    expect(count(tight, '>Mail. europe@youdomain.com</li>')).toBe(1)
    expect(count(tight, '>New York - 2398</li>')).toBe(1)
    expect(count(tight, '>Mail. usa@youdomain.com</li>')).toBe(1)
    // Four social circles with the brand SVG paths 1:1.
    for (const label of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(tight, '>Copyright © 2026 Anvil. All Rights Reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly one React island and seven seeded photos', () => {
    // Navbar (contact strip + dark flip + mobile menu) — the footer has
    // no form, so nothing else needs client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    // hero + testimonial avatar + video cover + 4 gallery cards.
    expect(count(html, 'src="https://picsum.photos/')).toBe(7)
    // Every photo carries alt text (no empty alts ship).
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the anvil tokens, Nunito Sans stack and red ramp', () => {
    expect(css).not.toBe('')
    // App palette: red brand + hover red + ink + mist + paper + coal.
    expect(hasHex(css, '#f23a2e')).toBe(true)
    expect(hasHex(css, '#d92a1f')).toBe(true)
    expect(hasHex(css, '#343a40')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#edf0f5')).toBe(true)
    expect(hasHex(css, '#25262a')).toBe(true)
    // The red primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#fef2f2')).toBe(true)
    expect(hasHex(css, '#fde4e3')).toBe(true)
    expect(hasHex(css, '#fbcdcb')).toBe(true)
    expect(hasHex(css, '#f7a7a3')).toBe(true)
    expect(hasHex(css, '#f2736d')).toBe(true)
    expect(hasHex(css, '#e02b20')).toBe(true)
    expect(hasHex(css, '#bc2117')).toBe(true)
    expect(hasHex(css, '#9b2018')).toBe(true)
    expect(hasHex(css, '#802019')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // Nunito Sans replaces the shared Inter stack; Inter is pruned.
    expect(css).toMatch(/--font-sans:\s*['"]?Nunito Sans['"]?,/)
    expect(css).toMatch(/--font-display:\s*['"]?Nunito Sans['"]?,/)
    expect(css).toMatch(/--font-mono:\s*['"]?Roboto Mono['"]?,/)
    expect(css).not.toContain('Inter')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
