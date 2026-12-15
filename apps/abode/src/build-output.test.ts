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
    expect(html).toContain('<title>Abode — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(2)
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typefaces ship via Google Fonts (one link, two families).
    expect(html).toContain('family=Cabin:wght@400;500;600;700')
    expect(html).toContain('family=Questrial&display=swap')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, toggle, hamburger)', () => {
    expect(tight).toContain('>Abode<span class="text-brand">.</span>')
    // Wordmark ships twice (navbar + footer).
    expect(count(tight, '>Abode<span class="text-brand">.</span>')).toBe(2)
    expect(tight).toContain('aria-label="Primary"')
    for (const label of ['Home', 'About', 'Services', 'Projects', 'Why Us', 'Contact']) {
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

  it('renders the hero with the location, headline, play button and photo', () => {
    expect(tight).toContain('id="home"')
    expect(count(tight, '>Salt Lake City, United States</p>')).toBe(1)
    expect(tight).toContain('>Homeownership never looked so affordable</h1>')
    expect(tight).toContain('Play Reel</button>')
    // The lucide Play glyph (filled triangle).
    expect(html).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
    expect(html).toContain('src="https://picsum.photos/seed/abode-hero/1600/900"')
    expect(html).toContain('alt="Modern residential architecture at dusk"')
    // The gold CTA resolved from the shared Button (rounded-none + px-10).
    expect(html).toContain('rounded-none bg-brand px-10 font-display text-sm')
  })

  it('renders the about section with the heading, photo and offset square', () => {
    expect(tight).toContain('id="about"')
    expect(count(tight, '>Who We Are</p>')).toBe(1)
    expect(count(tight, '>About Us</h2>')).toBe(1)
    expect(flat).toContain('we shape homes that feel like yours from the first key turn')
    expect(html).toContain('src="https://picsum.photos/seed/abode-about/640/480"')
    expect(html).toContain('alt="About Abode — architects at work"')
    expect(html).toContain('class="absolute -bottom-4 -right-4 hidden h-28 w-28 bg-brand lg:block"')
    // "Learn More" ships twice (about + projects), each with the
    // lucide ArrowRight glyph (shaft + head) — 2× each path.
    expect(count(tight, '>Learn More')).toBe(2)
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    // The shared Button's outline resolution (mt-8 + gold border).
    expect(count(html, 'h-12 mt-8 rounded-none border border-brand')).toBe(2)
  })

  it('renders the three service cards with lucide glyphs', () => {
    expect(tight).toContain('id="services"')
    expect(count(tight, '>Our Expertise</p>')).toBe(1)
    expect(tight).toContain('>What We Do?</h2>')
    for (const title of [
      'Commercial Architecture Design',
      'Residential Architecture Design',
      'Architecture Design',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Building glyph (complex office block) — distinctive long path.
    expect(html).toContain(
      'd="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"',
    )
    // House glyph — roof + door.
    expect(html).toContain(
      'd="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"',
    )
    // Ruler glyph — outline + four tick strokes.
    expect(html).toContain(
      'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"',
    )
    // Three glyphs sit in brand-tinted circles.
    expect(count(html, 'h-16 w-16 items-center justify-center rounded-full bg-brand/10')).toBe(3)
  })

  it('renders the featured project with the heading, photo and CTA', () => {
    expect(tight).toContain('id="projects"')
    expect(count(tight, '>Featured Work</p>')).toBe(1)
    expect(count(tight, '>Projects</h2>')).toBe(1)
    expect(tight).toContain('>Casa la perla nera residential interior design</h3>')
    expect(flat).toContain('curated materials, custom joinery, and rooms that flow into the garden')
    expect(html).toContain('src="https://picsum.photos/seed/abode-project-1/720/520"')
    expect(html).toContain('alt="Casa la perla nera — residential interior"')
  })

  it('renders the why-us band with the heading and three reason rows', () => {
    expect(tight).toContain('id="why-us"')
    expect(count(tight, '>Why Abode</p>')).toBe(1)
    expect(tight).toContain('>Curating a workplace that inspires all of us</h2>')
    for (const title of ['People first', 'Timely delivery', 'Sustainable materials']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Three royal-tinted glyph circles.
    expect(
      count(html, 'flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-royal'),
    ).toBe(3)
    // Award (medal path + circle), Clock (circle + hands), Leaf (2 paths).
    expect(html).toContain(
      'd="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"',
    )
    expect(html).toContain('d="M12 6v6l4 2"')
    expect(html).toContain('d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281')
  })

  it('renders the footer columns, newsletter island, socials and credit', () => {
    expect(tight).toContain('id="contact"')
    for (const heading of ['Quick Links', 'Services', 'Newsletter']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    for (const link of ['About Us', 'Our Projects', 'Careers', 'Press', 'Consulting']) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // The SubscribeForm island server-renders its input + button.
    expect(html).toContain('id="newsletter-email"')
    expect(html).toContain('placeholder="Email Address"')
    expect(html).toContain('for="newsletter-email"')
    expect(count(tight, '>Email address</label>')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    for (const social of ['Facebook', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${social}"`)).toBe(1)
    }
    expect(flat).toContain('© 2026 Abode. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly two React islands and three seeded photos', () => {
    // Navbar (dark flip + mobile menu) and SubscribeForm (clear on submit).
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // All photos ship as `src` attributes (islands are server-rendered).
    expect(count(html, 'src="https://picsum.photos/')).toBe(3)
    // Every photo carries alt text.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the abode tokens, gold ramp and Questrial/Cabin stack', () => {
    expect(css).not.toBe('')
    // App palette: brand gold + hover gold + royal + ink + mist + paper.
    expect(hasHex(css, '#d6a04c')).toBe(true)
    expect(hasHex(css, '#b98a3c')).toBe(true)
    expect(hasHex(css, '#415094')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#999999')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    // Section backgrounds: lavender, cream and the coal footer/hero base.
    expect(hasHex(css, '#f0e9ff')).toBe(true)
    expect(hasHex(css, '#e9e3d9')).toBe(true)
    expect(hasHex(css, '#10142a')).toBe(true)
    // The gold primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(hasHex(css, '#fdf8ef')).toBe(true)
    expect(hasHex(css, '#5a3d20')).toBe(true)
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Questrial declared (display) + Cabin (body); shared Inter pruned.
    expect(css).toMatch(/--font-display:\s*['"]?Questrial['"]?/)
    expect(css).toMatch(/--font-sans:\s*['"]?Cabin['"]?,/)
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
  })
})
