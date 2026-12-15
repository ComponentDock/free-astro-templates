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
    expect(html).toContain('<title>Edifice — Construction Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typeface ships via Google Fonts (one link, Poppins).
    expect(html).toContain('family=Poppins:wght@300;400;500;600;700;800')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, phone, toggle)', () => {
    expect(tight).toContain('>Edifice<span class="text-brand">.</span>')
    expect(count(tight, '>Edifice<span class="text-brand">.</span>')).toBe(1)
    expect(tight).toContain('aria-label="Primary"')
    // Every primary link also ships in the footer Navigations column.
    for (const label of ['Home', 'Feature', 'Project', 'Service', 'Blog', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBe(2)
    }
    // The phone appears once as the tel href and once as the text node.
    expect(count(flat, '+1 234 567 8910')).toBe(2)
    expect(tight).toContain('>Dark mode</button>')
    expect(html).toContain('aria-label="Open menu"')
    // The lucide Menu glyph ships once; the mobile menu is closed in the
    // static HTML (so the X glyph and #mobile-menu are absent too).
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(tight).not.toContain('aria-label="Mobile menu"')
    expect(tight).not.toContain('Close menu')
  })

  it('renders the banner hero with photo, eyebrow, headline and CTA', () => {
    expect(tight).toContain('id="home"')
    expect(count(tight, '>Discover the Colorful World</p>')).toBe(1)
    expect(count(tight, '>Build Your Dream</h1>')).toBe(1)
    expect(flat).toContain(
      'Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics.',
    )
    expect(count(tight, '>Discover Now</a>')).toBe(1)
    expect(html).toContain('src="https://picsum.photos/seed/edifice-hero/1600/900"')
    // The yellow primary CTA resolved from the shared ButtonLink
    // (tailwind-merge: rounded-lg → rounded-[5px], bg-primary-600 →
    // bg-brand, px-4 → px-10, mt-8 kept).
    expect(
      count(
        html,
        'h-10 mt-8 rounded-[5px] bg-brand px-10 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(1)
  })

  it('renders the three feature cards with their lucide glyphs', () => {
    expect(tight).toContain('id="feature"')
    expect(count(tight, '>Building Drawings</h2>')).toBe(3)
    // DraftingCompass apex circle (cx 12, cy 5, r 2) ×1.
    expect(count(html, '<circle cx="12" cy="5" r="2"')).toBe(1)
    expect(count(html, 'd="m12.99 6.74 1.93 3.44"')).toBe(1)
    // PencilRuler body path ×1.
    expect(
      count(
        html,
        'd="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"',
      ),
    ).toBe(1)
    // Ruler body path ×1.
    expect(
      count(
        html,
        'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"',
      ),
    ).toBe(1)
    // All six glyphs (three features + three services) paint the brand
    // yellow at lucide's default weight.
    expect(count(html, 'h-12 w-12 text-brand')).toBe(6)
  })

  it('renders the six-project gallery with captions', () => {
    expect(tight).toContain('id="project"')
    expect(count(tight, '>Alex Complex for residence</h2>')).toBe(1)
    expect(count(tight, '>Alex Complex for residence</figcaption>')).toBe(6)
    for (let index = 1; index <= 6; index += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/edifice-project-${index}/700/500"`)
    }
  })

  it('renders the facts band with its four counters', () => {
    for (const value of ['2536', '6784', '1059', '2239']) {
      expect(count(tight, `>${value}</p>`)).toBe(1)
    }
    for (const label of ['Projects Completed', 'Happy Clients', 'Expert Workers', 'Awards Won']) {
      expect(count(tight, `>${label}</p>`)).toBe(1)
    }
  })

  it('renders the services section with heading, subline and three cards', () => {
    expect(tight).toContain('id="service"')
    expect(count(tight, '>Some Features that Made us Unique</h2>')).toBe(1)
    expect(count(flat, 'Who are in extremely love with eco friendly system.')).toBe(1)
    expect(count(tight, '>Basic &amp; Common Repairs</h3>')).toBe(1)
    expect(count(tight, '>Brake Repairs &amp; Services</h3>')).toBe(1)
    expect(count(tight, '>Preventive Maintenance</h3>')).toBe(1)
    // Wrench body path ×1.
    expect(
      count(
        html,
        'd="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"',
      ),
    ).toBe(1)
    // CarFront body rect ×1 (18×8 at y 10 — distinct from the blog
    // calendar's 18×18 rect).
    expect(count(html, '<rect x="3" y="10" width="18" height="8" rx="2"')).toBe(1)
    // ShieldCheck body path ×1.
    expect(
      count(
        html,
        'd="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"',
      ),
    ).toBe(1)
  })

  it('renders the testimonial island with its first quote and counter', () => {
    expect(count(tight, '>Why we are the best</h2>')).toBe(1)
    expect(count(tight, '>Alan Crew</h3>')).toBe(1)
    expect(count(tight, '>Partner at XYZ Co.</p>')).toBe(1)
    // React SSR emits `<!-- -->` between the counter's text children;
    // asserted on `flat` (the tight normaliser would eat the "> " inside
    // the comments).
    expect(flat).toContain('>1<!-- --> / <!-- -->3</span>')
    // The two-path lucide Quote glyph, one instance.
    expect(
      count(
        html,
        'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
    // The other two quotes only exist after hydration.
    expect(tight).not.toContain('>Jean Doe<')
    expect(tight).not.toContain('>Jessica Smith<')
  })

  it('renders the blog section with three post cards', () => {
    expect(tight).toContain('id="blog"')
    expect(count(tight, '>Latest From Blog</h2>')).toBe(1)
    for (const title of [
      'Smart City Construction',
      'Green Building Materials',
      'Safe Site Operations',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    for (const date of ['Jan 12, 2026', 'Jan 08, 2026', 'Dec 30, 2025']) {
      expect(count(flat, date)).toBe(1)
    }
    for (const tag of ['Construction', 'Materials', 'Safety']) {
      expect(count(tight, `>${tag}</p>`)).toBe(1)
    }
    // CalendarDays body rect ×1 per post (18×18 at y 3) — three posts.
    expect(count(html, '<rect x="3" y="3" width="18" height="18" rx="2"')).toBe(3)
  })

  it('renders the footer columns, island newsletter form, socials and credit', () => {
    expect(tight).toContain('id="contact"')
    for (const heading of ['About', 'Navigations', 'Resources', 'Connect with us']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    // Footer-only links ship once each; Press / Careers / Support /
    // Privacy live only in the Resources column.
    for (const label of ['Press', 'Careers', 'Support', 'Privacy']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    // The SubscribeForm island server-renders its input + button.
    expect(html).toContain('id="newsletter-email"')
    expect(html).toContain('placeholder="Email Address"')
    expect(html).toContain('for="newsletter-email"')
    expect(count(tight, '>Email address</label>')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    for (const social of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${social}"`)).toBe(1)
    }
    expect(flat).toContain('© 2026 Edifice. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly three React islands and ten seeded photos', () => {
    // Navbar (dark flip + mobile menu), Testimonials (prev/next slider)
    // and SubscribeForm (clear on submit).
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    // hero photo + six project photos + three blog photos.
    expect(count(html, 'src="https://picsum.photos/')).toBe(10)
    // Only the decorative hero photo carries an empty alt.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(1)
  })

  it('generates the edifice tokens, yellow ramp and Poppins stack', () => {
    expect(css).not.toBe('')
    // App palette: brand yellow + hover amber + ink + mist + paper + coal.
    expect(hasHex(css, '#fab700')).toBe(true)
    expect(hasHex(css, '#e6a500')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#777777')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#1a1a1a')).toBe(true)
    // The yellow primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(hasHex(css, '#fefce8')).toBe(true)
    expect(hasHex(css, '#755100')).toBe(true)
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Poppins declared for both sans and display; shared Inter pruned.
    expect(css).toMatch(/--font-display:\s*['"]?Poppins['"]?/)
    expect(css).toMatch(/--font-sans:\s*['"]?Poppins['"]?,/)
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
  })
})
