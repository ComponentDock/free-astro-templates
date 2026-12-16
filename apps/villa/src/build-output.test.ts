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
    expect(html).toContain('<title>Villa — Interior Design Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, features (#about), services, projects, newsletter (#contact)
    // — the footer is a `<footer>`, not a section.
    expect(html.match(/<section/g)).toHaveLength(5)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // 3 feature steps + Our Offred Services + Our latest Projects +
    // Subscribe Us.
    expect(html.match(/<h2/g)).toHaveLength(6)
    // 2 service cards + 3 project cards + 4 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(9)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // The reference's typeface ships via Google Fonts (Poppins).
    expect(count(html, 'family=Poppins')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (wordmark, links, toggle, menu)', () => {
    // "Villa." wordmark (header island; the mobile copy ships only while open).
    expect(count(tight, '>Villa<span class="text-brand">.</span>')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // Home ships twice (navbar + footer Company column); the other four
    // labels are navbar-only.
    expect(count(tight, '>Home</a>')).toBe(2)
    expect(count(tight, '>About</a>')).toBe(1)
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Projects</a>')).toBe(1)
    expect(count(tight, '>Contact</a>')).toBe(1)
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

  it('renders the hero with the photo, headline, eyebrow and static CTA', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/villa-1/720/640"')).toBe(1)
    expect(count(html, 'alt="Villa featured design"')).toBe(1)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(tight, '>Villa Interior Studio</p>')).toBe(1)
    expect(count(tight, '>Design with <span class="text-brand">love</span></h1>')).toBe(1)
    expect(count(flat, 'Inappropriate behavior is often laughed off')).toBe(1)
    expect(count(flat, 'especially in the workplace.')).toBe(1)
    // The static "Get Started" button (no handler, no island) carries the
    // ArrowRight glyph inline; the island's button ships `<!-- -->` between
    // the text node and the icon, so the raw join is unique per source.
    expect(count(html, '>Get Started <svg')).toBe(1)
    expect(count(html, 'Get Started<!-- --> <svg')).toBe(1)
    expect(count(flat, 'Get Started')).toBe(2)
    // The ArrowRight geometry ships twice (hero + newsletter island).
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    // The shared Button class set resolved by the real tailwind-merge.
    expect(
      count(html, 'h-12 mt-8 rounded-full bg-brand px-8 text-sm font-bold uppercase text-white'),
    ).toBe(1)
    expect(count(html, 'href="#home"')).toBe(17)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(1)
    expect(count(html, 'href="#projects"')).toBe(1)
    // nav Contact + the two service "Learn More" links.
    expect(count(html, 'href="#contact"')).toBe(3)
  })

  it('renders the features band with the numbered steps and lightbulb panel', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(flat, 'Becoming A Dvd Repair Expert Online')).toBe(3)
    expect(count(tight, '>01</span>')).toBe(1)
    expect(count(tight, '>02</span>')).toBe(1)
    expect(count(tight, '>03</span>')).toBe(1)
    expect(count(flat, 'Ut enim ad minim veniam.')).toBe(3)
    expect(count(html, 'from-brand/40 to-pink-500/40')).toBe(1)
    // lucide Lightbulb geometry (first path prefix).
    expect(
      count(
        html,
        'd="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"',
      ),
    ).toBe(1)
  })

  it('renders the services grid with two cards and Learn More links', () => {
    expect(count(html, 'id="services"')).toBe(1)
    // Asserted on `flat`: `tight` collapses `> ` and would eat the space
    // after `</span>`.
    expect(
      count(flat, '>Our <span class="font-bold text-brand-dark">Offred</span> Services</h2>'),
    ).toBe(1)
    expect(count(tight, '>Reasons To <span class="font-bold">Choose Notebook</span></h3>')).toBe(2)
    expect(count(flat, 'Learn More')).toBe(2)
    // The reference's two card bodies differ in their tails.
    expect(
      count(
        flat,
        'Such as Coca Cola. Dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      ),
    ).toBe(1)
    expect(count(flat, 'Such as Coca Cola. Dolor sit amet, consectetur.')).toBe(1)
    // The shared ButtonLink class set resolved by the real tailwind-merge.
    expect(
      count(html, 'h-10 mt-6 rounded-full bg-brand px-6 text-sm font-bold uppercase text-white'),
    ).toBe(2)
  })

  it('renders the projects gallery over the photo backdrop', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(
      count(tight, '>Our latest <span class="font-bold text-brand">Projects</span></h2>'),
    ).toBe(1)
    // Three cards, each: heading + decorative preview alt (title counts
    // twice per card — h3 text and alt text).
    expect(count(tight, '>Download Free Song For Ipod</h3>')).toBe(3)
    expect(count(html, 'alt="Download Free Song For Ipod preview"')).toBe(3)
    for (const seed of ['villa-2', 'villa-3', 'villa-4']) {
      expect(count(html, `src="https://picsum.photos/seed/${seed}/480/320"`)).toBe(1)
    }
    expect(count(flat, 'LCD screens are uniquely modern in style')).toBe(3)
    // The seeded CSS backdrop under the black wash.
    expect(count(html, 'bg-[url(https://picsum.photos/seed/villa-bg/1600/900)]')).toBe(1)
    expect(count(html, 'opacity-40')).toBe(1)
    expect(count(html, 'bg-black/80')).toBe(1)
    expect(count(html, 'aspect-[3/2]')).toBe(3)
  })

  it('renders the newsletter island with an idle form', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(tight, '>Subscribe <span class="font-bold text-brand-dark">Us</span></h2>')).toBe(
      1,
    )
    // React SSR escapes the apostrophe in the island's blurb.
    expect(count(flat, 'We won&#x27;t send any kind of spam')).toBe(1)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, '<label for="newsletter-email"')).toBe(1)
    expect(count(html, 'placeholder="Email address"')).toBe(1)
    expect(count(html, 'type="submit"')).toBe(1)
    // Idle form: no alert, no status message in the static HTML.
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    // The island's shared Button class set resolved by the real tailwind-merge.
    expect(
      count(html, 'h-10 rounded-full bg-brand px-8 text-sm font-bold uppercase text-white'),
    ).toBe(1)
  })

  it('renders the footer columns, socials, contact details and credit', () => {
    for (const heading of ['Top Products', 'Company', 'Support', 'Quick Contact']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(tight, '>Managed Website</a>')).toBe(1)
    expect(count(flat, 'Lorem ipsum dolor sit amet, consectetur adipiscing elit')).toBe(1)
    expect(count(flat, '+00 012 6325 98 6542')).toBe(1)
    expect(count(flat, 'hello@componentdock.com')).toBe(1)
    expect(count(tight, '>© 2026 Villa. All rights reserved.</p>')).toBe(1)
    // Four social circles with the brand SVG paths 1:1 (prefixes — the
    // `d` attributes continue past the probed text).
    for (const label of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly two React islands and four seeded photos', () => {
    // Navbar (dark flip + mobile menu) and the newsletter form — nothing
    // else needs client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // hero + three project cards; the backdrop is a CSS url, not an img.
    expect(count(html, 'src="https://picsum.photos/')).toBe(4)
    expect(count(html, 'url(https://picsum.photos/seed/villa-bg/1600/900)')).toBe(1)
    // Every photo carries a descriptive alt — no empty alts ship.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the villa tokens, Poppins stack and sky-blue ramp', () => {
    expect(css).not.toBe('')
    // App palette: sky-blue brand + indigo partner + ink + mist + paper + coal.
    expect(hasHex(css, '#77d5f7')).toBe(true)
    expect(hasHex(css, '#3c50ca')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#777777')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#000000')).toBe(true)
    // The sky-blue primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#f0faff')).toBe(true)
    expect(hasHex(css, '#dcf3fd')).toBe(true)
    expect(hasHex(css, '#bceafc')).toBe(true)
    expect(hasHex(css, '#8ddcf8')).toBe(true)
    expect(hasHex(css, '#38b9ec')).toBe(true)
    expect(hasHex(css, '#1b9fd9')).toBe(true)
    expect(hasHex(css, '#1780b0')).toBe(true)
    expect(hasHex(css, '#19698f')).toBe(true)
    expect(hasHex(css, '#1a5776')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface on both axes (Poppins replaces Inter).
    expect(css).toMatch(/--font-sans:\s*['"]?Poppins/)
    expect(css).toMatch(/--font-display:\s*['"]?Poppins/)
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
