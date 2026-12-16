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
    expect(html).toContain('<title>Gable — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, about, projects.
    expect(html.match(/<section/g)).toHaveLength(3)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // about, projects.
    expect(html.match(/<h2/g)).toHaveLength(2)
    // 3 features + 6 project cards + 4 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(13)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // The reference's typefaces ship via Google Fonts (Poppins + Work Sans).
    expect(count(html, 'family=Poppins')).toBe(1)
    expect(count(html, 'family=Work+Sans')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (wordmark, links, toggle, menu)', () => {
    // "Gable." wordmark (header island; the mobile copy ships only while open).
    expect(count(tight, '>Gable<span class="text-brand-dark">.</span>')).toBe(1)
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

  it('renders the hero with the eyebrow, headline and supporting copy', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(tight, '>Gable Architecture Studio</p>')).toBe(1)
    expect(count(tight, '>Architects with need a different design</h1>')).toBe(1)
    expect(count(flat, 'Far far away, behind the word mountains')).toBe(1)
    // The right-aligned intro column ships the reference's class set.
    expect(count(html, 'ml-auto max-w-3xl')).toBe(1)
    // The hero carries no photo and no call to action (as in React).
    expect(count(html, 'src="https://picsum.photos/seed/gable-1/1600/700"')).toBe(0)
  })

  it('renders the about band with the photo panel, counters and feature cards', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(tight, '>Who we are</p>')).toBe(1)
    expect(count(tight, '>About Gable Architecture</h2>')).toBe(1)
    expect(count(flat, 'We design buildings that balance craft, light, and structure')).toBe(1)
    // The seeded full-bleed backdrop sits behind the black panel.
    expect(count(html, 'https://picsum.photos/seed/gable-1/1600/700')).toBe(1)
    expect(count(html, 'bg-black/70')).toBe(1)
    // The four stat counters.
    expect(count(tight, '>18</strong>')).toBe(1)
    expect(count(tight, '>351</strong>')).toBe(1)
    expect(count(tight, '>564</strong>')).toBe(1)
    expect(count(tight, '>300</strong>')).toBe(1)
    expect(count(tight, '>Years of Experienced</span>')).toBe(1)
    expect(count(tight, '>Happy Clients</span>')).toBe(1)
    expect(count(tight, '>Finished Projects</span>')).toBe(1)
    expect(count(tight, '>Working Days</span>')).toBe(1)
    // The three feature cards share one byte-identical blurb.
    for (const title of ['Perfectly Design', 'Carefully Planned', 'Smartly Execute']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(
      count(
        flat,
        'Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic.',
      ),
    ).toBe(3)
    // lucide Lightbulb / Compass / Layers geometries (one card each).
    expect(
      count(html, 'd="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1'),
    ).toBe(1)
    expect(count(html, 'd="M9 18h6"')).toBe(1)
    expect(count(html, 'd="M10 22h4"')).toBe(1)
    expect(count(html, 'cx="12" cy="12" r="10"')).toBe(1)
    expect(count(html, 'd="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24')).toBe(1)
    expect(count(html, 'd="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83')).toBe(1)
  })

  it('renders the projects grid with six seeded cards and the gold CTA', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(tight, '>Selected work</p>')).toBe(1)
    expect(count(tight, '>Our Projects</h2>')).toBe(1)
    for (const title of [
      'Home Interior Design',
      'Office Interior Design',
      'Apartment Design',
      'Dining Table',
      'Workspace Design',
      'Lounge Design',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Every card carries the same caption line.
    expect(count(flat, 'Interior Architecture')).toBe(6)
    for (let index = 2; index <= 7; index += 1) {
      expect(count(html, `src="https://picsum.photos/seed/gable-${index}/600/450"`)).toBe(1)
    }
    // The shared ButtonLink class set, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 rounded-full px-6 py-3 font-sans text-sm font-bold uppercase',
      ),
    ).toBe(1)
    expect(count(flat, 'View All Projects')).toBe(1)
    // nav "Contact" link + the CTA.
    expect(count(html, 'href="#contact"')).toBe(2)
  })

  it('renders the footer columns, newsletter island, socials and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    for (const heading of ['About', 'Navigation', 'Archives', 'Have a Questions?']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(
      count(flat, 'Gable is an architecture studio crafting measured, light-filled spaces'),
    ).toBe(1)
    expect(count(flat, 'Sign up for our newsletter to get the latest project updates.')).toBe(1)
    expect(count(flat, 'January 2026')).toBe(1)
    expect(count(flat, 'December 2025')).toBe(1)
    expect(count(flat, 'November 2025')).toBe(1)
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
    // Four social circles with the brand SVG paths 1:1 (prefixes — the
    // `d` attributes continue past the probed text).
    for (const label of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
    expect(count(tight, '>© 2026 Gable. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly two React islands and six seeded photos', () => {
    // Navbar (dark flip + mobile menu) and the footer's SubscribeForm
    // (controlled newsletter input) — nothing else needs client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // the six gallery covers (the about backdrop is a CSS background).
    expect(count(html, 'src="https://picsum.photos/')).toBe(6)
    expect(count(html, 'https://picsum.photos/seed/gable-1/1600/700')).toBe(1)
    // The gallery covers are decorative (titles sit beside them) — they
    // ship empty alt text like the React port; nothing else is unlabelled.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(6)
  })

  it('generates the gable tokens, Poppins/Work Sans stack and gold ramp', () => {
    expect(css).not.toBe('')
    // App palette: gold brand + hover gold + ink + mist + paper + coal.
    expect(hasHex(css, '#ccb78f')).toBe(true)
    expect(hasHex(css, '#b59a68')).toBe(true)
    expect(hasHex(css, '#212529')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    expect(hasHex(css, '#000000')).toBe(true)
    // The gold primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#faf6ef')).toBe(true)
    expect(hasHex(css, '#f3ead9')).toBe(true)
    expect(hasHex(css, '#e6d4b1')).toBe(true)
    expect(hasHex(css, '#c0a474')).toBe(true)
    expect(hasHex(css, '#b28f58')).toBe(true)
    expect(hasHex(css, '#a17b49')).toBe(true)
    expect(hasHex(css, '#86633e')).toBe(true)
    expect(hasHex(css, '#6e5037')).toBe(true)
    expect(hasHex(css, '#5a432f')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // Poppins (body) + Work Sans (display) replace the shared Inter stack;
    // Inter is pruned.
    expect(css).toMatch(/--font-sans:\s*['"]?Poppins['"]?,/)
    expect(css).toMatch(/--font-display:\s*['"]?Work Sans['"]?,/)
    expect(css).not.toContain('Inter')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
