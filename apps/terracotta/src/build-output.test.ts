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
    expect(html).toContain('<title>Terracotta — Architecture &amp; Design Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html.match(/<h2/g)).toHaveLength(5)
    // 3 innovative + 6 services + 6 projects + 6 blog authors +
    // 3 contact + 4 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(28)
    // The six blog titles are level 4 in the reference.
    expect(html.match(/<h4/g)).toHaveLength(6)
    // The reference's typeface ships via Google Fonts (one link, Poppins).
    expect(html).toContain('family=Poppins:wght@300;400;500;600;700;800')
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (wordmark, links, toggle, menu toggle)', () => {
    expect(count(tight, '>Terracotta<span class="text-brand">.</span>')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    for (const label of ['Home', 'About', 'Service', 'Project', 'Blog', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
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

  it('renders the hero with photo, eyebrow, headline and gradient', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(tight, '>Architecture + Design</p>')).toBe(1)
    expect(count(tight, '>Terracotta Latest Project</h1>')).toBe(1)
    // The hero blurb shares its sentence with the six service cards.
    expect(
      count(
        flat,
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      ),
    ).toBe(7)
    expect(count(html, 'src="https://picsum.photos/seed/terracotta-hero/1600/900"')).toBe(1)
    expect(count(html, 'alt="Modern building facade with angular white geometry"')).toBe(1)
    expect(count(html, 'bg-gradient-to-r from-black/80 via-black/50 to-transparent')).toBe(1)
    // The shared ButtonLink class set, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 mt-10 rounded-[5px] bg-brand px-8 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(count(tight, '>Learn More</a>')).toBe(2)
  })

  it('renders the innovative strip with three cards and lucide glyphs', () => {
    for (const title of ['Innovative Design', 'Smart Planning', 'Creative Build']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(
      count(flat, 'Living over the god living creature that appear place creeping upon.'),
    ).toBe(3)
    // lucide Lightbulb / PenTool / Layers body paths ×1 each.
    expect(
      count(
        html,
        'd="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"',
      ),
    ).toBe(1)
    expect(count(html, 'd="m18 13-1.375-6.874a1 1 0 0 0-.746-.776')).toBe(1)
    expect(
      count(
        html,
        'd="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"',
      ),
    ).toBe(1)
    // The PenTool centre circle (stroke only).
    expect(count(html, 'cx="11" cy="11" r="2" fill="none"')).toBe(1)
  })

  it('renders the about band with its heading, blurb and CTA', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(tight, '>About Us</h2>')).toBe(1)
    expect(count(flat, 'saying light greater.')).toBe(1)
    // The apostrophe ships raw (Astro does not escape it in text nodes).
    expect(count(flat, "They're cattle creepeth void given rule")).toBe(1)
    // The shared ButtonLink class set, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 mt-8 rounded-[5px] bg-brand px-8 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(1)
  })

  it('renders the services grid with the watermark and six glyph cards', () => {
    expect(count(html, 'id="service"')).toBe(1)
    expect(count(tight, '>Our Service</h2>')).toBe(1)
    // The giant faint watermark div (decorative, aria-hidden).
    expect(count(tight, '>Our Service</div>')).toBe(1)
    for (const title of [
      'Home Decor',
      'Landscape Design',
      'Interior Styling',
      'Furniture Layout',
      'Lighting Setup',
      'Space Remodel',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // lucide House / Ruler / Palette / Sofa / Lamp / Armchair paths ×1 each.
    expect(count(html, 'd="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"')).toBe(1)
    expect(count(html, 'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0')).toBe(1)
    expect(count(html, 'd="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25')).toBe(1)
    expect(count(html, 'd="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"')).toBe(1)
    expect(count(html, 'd="M12 12v6"')).toBe(1)
    expect(count(html, 'd="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"')).toBe(1)
    // The Palette's four filled dots.
    expect(count(html, 'r="0.5" fill="currentColor"')).toBe(4)
  })

  it('renders the project grid with six cards and both CTAs', () => {
    expect(count(html, 'id="project"')).toBe(1)
    expect(count(tight, '>Our Project</h2>')).toBe(1)
    for (let index = 1; index <= 6; index += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/terracotta-project-${index}/700/520"`)
    }
    expect(count(tight, '>John Doe</p>')).toBe(6)
    for (const title of [
      'City Villa',
      'Lake House',
      'Skyline Tower',
      'Garden Court',
      'Loft Studio',
      'Urban Terrace',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // lucide ArrowRight — one per card.
    expect(count(html, 'd="M5 12h14"')).toBe(6)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(6)
    expect(count(tight, '>Learn More<svg')).toBe(6)
    // The shared ButtonLink class set (no margin) — projects + blog CTAs.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 rounded-[5px] bg-brand px-8 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(2)
    expect(count(tight, '>View All Projects</a>')).toBe(1)
    // nav Project + hero CTA + about CTA + 6 card links + 5 footer links.
    expect(count(html, 'href="#project"')).toBe(14)
  })

  it('renders the blog grid with six posts and the Next CTA', () => {
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(tight, '>Blog Post</h2>')).toBe(1)
    for (let index = 1; index <= 6; index += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/terracotta-blog-${index}/700/420"`)
    }
    expect(count(tight, '>John Deo</h3>')).toBe(6)
    expect(count(tight, '>May 02 2019</p>')).toBe(6)
    expect(count(flat, 'Frost &amp; Sullivan')).toBe(6)
    // The first excerpt differs from the other five.
    expect(
      count(
        flat,
        'the estimated size of the North American used test and measurement equipment market was $446.4 million in 2004.',
      ),
    ).toBe(1)
    expect(count(tight, '>Next</a>')).toBe(1)
  })

  it('renders the orange contact band with its four blocks', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(tight, '>Melbourne</h2>')).toBe(1)
    expect(count(flat, 'Email: info@terracotta.example<br>Phone no: 23 113 6456 888')).toBe(1)
    expect(count(tight, '>Call Directly</h3>')).toBe(1)
    expect(count(tight, '>Brand Office</h3>')).toBe(1)
    expect(count(tight, '>Working Hours</h3>')).toBe(1)
    expect(count(tight, '>(23 131 65465 54)</p>')).toBe(1)
    expect(
      count(
        flat,
        '324 King Terracotta tower, House no, 15 King building, Melbourne VIC-222, Australia',
      ),
    ).toBe(1)
    expect(count(flat, 'Monday – Friday / 9.00 AM – 5.00 PM')).toBe(1)
    // lucide MapPin / Phone / Clock geometries ×1 each.
    expect(count(html, 'd="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0')).toBe(1)
    expect(count(html, 'cx="12" cy="10" r="3" fill="none"')).toBe(1)
    expect(
      count(
        html,
        'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3',
      ),
    ).toBe(1)
    expect(count(html, 'cx="12" cy="12" r="10" fill="none"')).toBe(1)
  })

  it('renders the footer columns, island newsletter form and credit', () => {
    for (const heading of ['About Us', 'Projects', 'Contact us', 'Newsletter']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    // The footer wordmark heading "About Us" is the h3; the band heading
    // "About Us" is the h2 — one of each.
    expect(count(tight, '>About Us</h2>')).toBe(1)
    for (const label of [
      'WHMCS-bridge',
      'Search Domain',
      'My Account',
      'Shopping Cart',
      'Our Shop',
    ]) {
      expect(count(flat, `>${label}</a>`)).toBe(1)
    }
    expect(count(flat, 'Address: Hath of it fly signs bear be one blessed after')).toBe(1)
    expect(count(flat, 'Phone: +2 36 265 (8060)')).toBe(1)
    expect(count(flat, 'Email: info@terracotta.example')).toBe(2)
    expect(count(flat, 'Sign up for our newsletter to get the latest project updates.')).toBe(1)
    // The NewsletterForm island server-renders its input + button; it is
    // idle (no status roles) in the static HTML.
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'type="email"')).toBe(1)
    expect(count(html, 'required=""')).toBe(1)
    expect(count(html, 'placeholder="Your Email Address"')).toBe(1)
    expect(count(html, 'class="sr-only"')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    // Four social circles with the brand SVG paths 1:1.
    for (const label of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(tight, '>© 2026 Terracotta. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly two React islands and thirteen seeded photos', () => {
    // Navbar (dark flip + mobile menu) and NewsletterForm (controlled
    // newsletter input).
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // hero + 6 projects + 6 blog cards.
    expect(count(html, 'src="https://picsum.photos/')).toBe(13)
    // Every photo carries alt text (no empty alts ship).
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the terracotta tokens, Poppins stack and orange ramp', () => {
    expect(css).not.toBe('')
    // App palette: orange brand + hover orange + ink + mist + paper + coal.
    expect(hasHex(css, '#ff7e00')).toBe(true)
    expect(hasHex(css, '#e56f00')).toBe(true)
    expect(hasHex(css, '#2c2c2c')).toBe(true)
    expect(hasHex(css, '#999999')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#242429')).toBe(true)
    // The orange primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#fff7ed')).toBe(true)
    expect(hasHex(css, '#ffedd5')).toBe(true)
    expect(hasHex(css, '#fed7aa')).toBe(true)
    expect(hasHex(css, '#fdba74')).toBe(true)
    expect(hasHex(css, '#fb923c')).toBe(true)
    expect(hasHex(css, '#ea6a00')).toBe(true)
    expect(hasHex(css, '#c2570a')).toBe(true)
    expect(hasHex(css, '#9a4610')).toBe(true)
    expect(hasHex(css, '#7c3a12')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // Poppins replaces the shared Inter stack; Inter is pruned.
    expect(css).toMatch(/--font-sans:\s*['"]?Poppins['"]?,/)
    expect(css).toMatch(/--font-display:\s*['"]?Poppins['"]?,/)
    expect(css).not.toContain('Inter')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
