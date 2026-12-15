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
    expect(html).toContain('<title>Elevation — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typefaces ship via Google Fonts (one link, two families).
    expect(html).toContain('family=Heebo:wght@300;400;500;700;800')
    expect(html).toContain('family=Roboto:wght@300;400;500;700')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, toggle, hamburger)', () => {
    expect(tight).toContain('>Elevation<span class="text-brand">.</span>')
    expect(count(tight, '>Elevation<span class="text-brand">.</span>')).toBe(1)
    expect(tight).toContain('aria-label="Primary"')
    for (const label of ['Home', 'About Us', 'Services', 'Projects', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    expect(tight).toContain('>Dark mode</button>')
    expect(html).toContain('aria-label="Open menu"')
    // The lucide Menu glyph ships once; the mobile menu is closed in the
    // static HTML (so the X glyph is absent too).
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(tight).not.toContain('aria-label="Mobile menu"')
    expect(tight).not.toContain('Close menu')
  })

  it('renders the hero with the photo, frame, headline and Get Started CTA', () => {
    expect(tight).toContain('id="home"')
    expect(count(tight, '>Precise Concept</h1>')).toBe(1)
    expect(flat).toContain(
      'If you are looking at blank cassettes on the web, you may be very confused at the difference in price.',
    )
    expect(count(tight, '>Get Started</a>')).toBe(1)
    expect(html).toContain('src="https://picsum.photos/seed/elevation-hero/1600/900"')
    expect(html).toContain('alt="City skyline rising above the fog"')
    // The offset white frame behind the centered content box.
    expect(html).toContain(
      'class="absolute -bottom-5 -right-5 hidden h-full w-full border-4 border-white sm:block"',
    )
    // The lime CTA resolved from the shared ButtonLink (tailwind-merge:
    // rounded-lg → rounded-[5px], bg-primary-600 → bg-brand, px-4 → px-10).
    expect(count(html, 'h-10 mt-8 rounded-[5px] bg-brand px-10 font-sans text-sm')).toBe(2)
  })

  it('renders the concept split with the black panel and More About Us CTA', () => {
    expect(tight).toContain('id="about"')
    expect(count(tight, '>Precise Concept Design for Stylish Living</h2>')).toBe(1)
    expect(html).toContain('src="https://picsum.photos/seed/elevation-concept/800/600"')
    expect(html).toContain('alt="Elevation concept — modern architecture model"')
    expect(html).toContain('class="flex items-center bg-ink px-8 py-12 text-white sm:px-14"')
    expect(count(tight, '>More About Us</a>')).toBe(1)
  })

  it('renders the three Architecture features with the Building2 glyph', () => {
    expect(tight).toContain('id="services"')
    expect(count(tight, '>Architecture</h3>')).toBe(3)
    // The shared blurb opens the hero, all three features, and the concept panel.
    expect(count(flat, 'you may be very confused at the difference in price.')).toBe(5)
    // Building2 (office block) — distinctive long path, once per item.
    expect(
      count(html, 'd="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"'),
    ).toBe(3)
    // The feature glyphs ship at lucide's per-icon weight (stroke 1.5).
    expect(count(html, 'stroke-width="1.5"')).toBe(3)
    expect(html).toContain('src="https://picsum.photos/seed/elevation-feature/640/800"')
    expect(html).toContain('alt="Elevation feature — architectural detail"')
  })

  it('renders the Quick Facts counters', () => {
    expect(count(tight, '>CAREER OVERVIEW</p>')).toBe(2)
    expect(count(tight, '>Quick Facts</h2>')).toBe(1)
    for (const [value, label] of [
      ['596', 'Projects Completed'],
      ['552', 'Really Happy Clients'],
      ['1009', 'Cups of Coffee Taken'],
      ['435', 'In House Professionals'],
    ]) {
      expect(count(tight, `>${value}</p>`)).toBe(1)
      expect(count(tight, `>${label}</p>`)).toBe(1)
    }
  })

  it('renders the Fanny Spencer testimonial with the 4.5 star rating', () => {
    expect(count(tight, '>Fanny Spencer</h3>')).toBe(1)
    expect(flat).toContain(
      'As conscious traveling Paupers we must always be concerned about our dear Mother Earth.',
    )
    expect(html).toContain('src="https://picsum.photos/seed/elevation-testimonial/1400/800"')
    expect(html).toContain('src="https://picsum.photos/seed/elevation-avatar/96/96"')
    expect(html).toContain('alt="Portrait of Fanny Spencer"')
    expect(tight).toContain('aria-label="Rated 4.5 out of 5"')
    // Four filled Stars + one StarHalf, all painted `text-sun`.
    expect(count(html, 'a.53.53 0 0 1 .95 0l2.31 4.679')).toBe(4)
    expect(count(html, 'M12 18.338a2.1 2.1 0 0 0-.987.244')).toBe(1)
  })

  it('renders the Recent Projects gallery with hover expand links', () => {
    expect(count(tight, '>Recent Projects</h2>')).toBe(1)
    for (const caption of [
      'Riverside Residence',
      'Glass Pavilion',
      'Courtyard House',
      'Sawtooth Studio',
    ]) {
      expect(html).toContain(caption)
    }
    for (let index = 1; index <= 4; index += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/elevation-project-${index}/600/450"`)
      expect(html).toContain(`aria-label="View project ${index} —`)
    }
    // The lucide Maximize2 glyph — four paths, once per project.
    expect(count(html, 'd="M15 3h6v6"')).toBe(4)
  })

  it('renders the four client names', () => {
    for (const client of ['Vertex &amp; Co', 'Arcform Studio', 'Skyline Works', 'Granite Group']) {
      expect(count(tight, `>${client}</p>`)).toBe(1)
    }
  })

  it('renders the footer newsletter island, socials and credit', () => {
    expect(tight).toContain('id="contact"')
    expect(count(tight, '>Newsletter</h3>')).toBe(1)
    expect(flat).toContain('Stay updated with our latest trends')
    // The SubscribeForm island server-renders its input + button.
    expect(html).toContain('id="newsletter-email"')
    expect(html).toContain('placeholder="Email Address"')
    expect(html).toContain('for="newsletter-email"')
    expect(count(tight, '>Email address</label>')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    for (const social of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${social}"`)).toBe(1)
    }
    expect(flat).toContain('© 2026 Elevation. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly two React islands and nine seeded photos', () => {
    // Navbar (dark flip + mobile menu) and SubscribeForm (clear on submit).
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // hero, concept, feature, testimonial backdrop, avatar + four projects.
    expect(count(html, 'src="https://picsum.photos/')).toBe(9)
    // Only the decorative testimonial backdrop ships an empty alt.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(1)
  })

  it('generates the elevation tokens, lime ramp and Roboto/Heebo stack', () => {
    expect(css).not.toBe('')
    // App palette: brand lime + hover lime + sun + mist + paper + coal.
    expect(hasHex(css, '#a7cb00')).toBe(true)
    expect(hasHex(css, '#8fae00')).toBe(true)
    expect(hasHex(css, '#f8b600')).toBe(true)
    expect(hasHex(css, '#777777')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#000410')).toBe(true)
    // Ink is declared black (shortened to #000 by the minifier).
    expect(css).toMatch(/--color-ink:\s*#000\b/)
    // The lime primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(hasHex(css, '#fbfee6')).toBe(true)
    expect(hasHex(css, '#48570c')).toBe(true)
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Heebo declared (display) + Roboto (body); shared Inter pruned.
    expect(css).toMatch(/--font-display:\s*['"]?Heebo['"]?/)
    expect(css).toMatch(/--font-sans:\s*['"]?Roboto['"]?,/)
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
  })
})
