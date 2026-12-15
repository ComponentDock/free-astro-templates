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
    expect(html).toContain('<title>Girder — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typefaces ship via Google Fonts (one link, two families).
    expect(html).toContain('family=Montserrat:wght@400;600;700;800')
    expect(html).toContain('family=Roboto:wght@300;400;500;700')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, phone, toggle)', () => {
    expect(tight).toContain('>Girder<span class="text-brand">.</span>')
    expect(count(tight, '>Girder<span class="text-brand">.</span>')).toBe(1)
    expect(tight).toContain('aria-label="Primary"')
    // Navbar links ship once each in the closed island; the footer
    // duplicates Home, Services and Contact (asserted in the footer test).
    expect(count(tight, '>Home</a>')).toBe(2)
    expect(count(tight, '>Projects</a>')).toBe(1)
    expect(count(tight, '>Services</a>')).toBe(2)
    expect(count(tight, '>About</a>')).toBe(1)
    expect(count(tight, '>Contact</a>')).toBe(2)
    expect(flat).toContain('+ 2 292 4392 327')
    expect(tight).toContain('>Dark mode</button>')
    expect(html).toContain('aria-label="Open menu"')
    // The lucide Menu glyph ships once; the mobile menu is closed in the
    // static HTML (so the X glyph and #mobile-menu are absent too).
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(tight).not.toContain('aria-label="Mobile menu"')
    expect(tight).not.toContain('Close menu')
  })

  it('renders the split hero with photo, headline and both CTAs', () => {
    expect(tight).toContain('id="home"')
    expect(count(tight, '>We Are Girder</h1>')).toBe(1)
    expect(flat).toContain(
      'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.',
    )
    expect(count(tight, '>See our projects</a>')).toBe(1)
    // The outline CTA carries the Play glyph, so its text is followed by
    // the svg, not `</a>` — count the text node itself.
    expect(count(tight, '>Watch our video')).toBe(1)
    expect(html).toContain('src="https://picsum.photos/seed/girder-hero/1200/900"')
    expect(html).toContain('alt="Sweeping metallic curves of a modern building facade"')
    // The red primary CTA resolved from the shared ButtonLink
    // (tailwind-merge: rounded-lg → rounded-[5px], bg-primary-600 →
    // bg-brand, px-4 → px-8, text-sm font-medium → font-semibold uppercase).
    expect(
      count(
        html,
        'h-10 rounded-[5px] bg-brand px-8 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(2)
    // The outline CTA kept the shared border + the reference's overrides.
    expect(count(html, 'border bg-transparent h-10 rounded-[5px] border-ink/30 px-8')).toBe(1)
    // The lucide Play glyph inside the outline CTA (stroked, fill none).
    expect(
      count(
        html,
        'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
      ),
    ).toBe(1)
  })

  it('renders the six service cards with their lucide glyphs', () => {
    expect(tight).toContain('id="services"')
    expect(count(tight, '>Our Services</h2>')).toBe(1)
    for (const title of [
      'Pre-Construction Services',
      'General Construction',
      'Expert Engineer',
      'Design Build',
      'Modeling',
      'Industrial',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // The ArrowRight glyph sits inside each link, so count the text node.
    expect(count(tight, '>Learn more')).toBe(6)
    // Compass (circle r=10 + needle path) ×1.
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
    expect(
      count(
        html,
        'd="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"',
      ),
    ).toBe(1)
    // Building2 (office block) ×1.
    expect(
      count(html, 'd="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"'),
    ).toBe(1)
    // HardHat (helmet + brim rect) ×1.
    expect(count(html, '<rect x="2" y="15" width="20" height="4" rx="1"')).toBe(1)
    // DraftingCompass (arc + circle r=2 apex) ×1.
    expect(count(html, '<circle cx="12" cy="5" r="2"')).toBe(1)
    // Ruler (diagonal body path) ×1.
    expect(
      count(
        html,
        'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"',
      ),
    ).toBe(1)
    // Factory (smokestack body) ×1.
    expect(
      count(html, 'd="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844'),
    ).toBe(1)
    // All six glyphs paint the brand red at lucide's default weight.
    expect(count(html, 'h-12 w-12 text-brand')).toBe(6)
  })

  it('renders the six-project gallery with captions and portfolio CTA', () => {
    expect(tight).toContain('id="projects"')
    expect(count(tight, '>Recent Projects</h2>')).toBe(1)
    for (let index = 1; index <= 6; index += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/girder-project-${index}/700/500"`)
    }
    for (const caption of ['Project One — Construction', 'Project Two — Construction']) {
      expect(count(tight, `>${caption}</figcaption>`)).toBe(3)
    }
    expect(count(tight, '>See all portfolio')).toBe(1)
    // The ArrowRight glyph: hero? no — services (×6) + projects CTA (×1).
    expect(count(html, 'd="M5 12h14"')).toBe(7)
  })

  it('renders the four attributed testimonials', () => {
    expect(tight).toContain('id="about"')
    expect(count(tight, '>People Says</h2>')).toBe(1)
    for (const name of ['Alan Crew', 'Jean Doe', 'Jessica Smith', 'Ben Miller']) {
      expect(count(tight, `>${name}</h3>`)).toBe(1)
    }
    // hero blurb + six service blurbs + four testimonial quotes + the
    // footer About blurb.
    expect(count(flat, 'Far far away, behind the word mountains')).toBe(12)
    // The lucide Quote glyph — one path each, two per card.
    expect(
      count(html, 'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2'),
    ).toBe(4)
    expect(count(html, 'd="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2')).toBe(
      4,
    )
  })

  it('renders the coal CTA banner with its quote button', () => {
    expect(count(tight, '>The road of success is always under construction</h2>')).toBe(1)
    expect(count(tight, '>Get a free quote</a>')).toBe(1)
    // The CTA resolves px-8 → px-10 + the mt-8 stack margin.
    expect(
      count(
        html,
        'mt-8 rounded-[5px] bg-brand px-10 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(1)
  })

  it('renders the footer columns, island newsletter form, socials and credit', () => {
    expect(tight).toContain('id="contact"')
    for (const heading of ['About', 'Navigations', 'Resources', 'Connect with us']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    // Footer link columns (all → #home): Navigations ×5, Resources ×5.
    for (const label of ['Work', 'Process', 'Press', 'Blog', 'Support', 'Privacy']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    expect(count(tight, '>About Us</a>')).toBe(1)
    // The SubscribeForm island server-renders its input + button.
    expect(html).toContain('id="newsletter-email"')
    expect(html).toContain('placeholder="Email Address"')
    expect(html).toContain('for="newsletter-email"')
    expect(count(tight, '>Email address</label>')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    for (const social of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${social}"`)).toBe(1)
    }
    expect(flat).toContain('© 2026 Girder. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly two React islands and seven seeded photos', () => {
    // Navbar (dark flip + mobile menu) and SubscribeForm (clear on submit).
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // hero photo + six project photos (all in static bands).
    expect(count(html, 'src="https://picsum.photos/')).toBe(7)
    // Every photo carries alt text.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the girder tokens, red ramp and Roboto/Montserrat stack', () => {
    expect(css).not.toBe('')
    // App palette: brand red + hover red + ink + mist + paper + coal.
    expect(hasHex(css, '#eb1c24')).toBe(true)
    expect(hasHex(css, '#ee3e45')).toBe(true)
    expect(hasHex(css, '#212529')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    expect(hasHex(css, '#252837')).toBe(true)
    // The red primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(hasHex(css, '#fef2f2')).toBe(true)
    expect(hasHex(css, '#7a151a')).toBe(true)
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Montserrat declared (display) + Roboto (body); shared Inter pruned.
    expect(css).toMatch(/--font-display:\s*['"]?Montserrat['"]?/)
    expect(css).toMatch(/--font-sans:\s*['"]?Roboto['"]?,/)
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
  })
})
