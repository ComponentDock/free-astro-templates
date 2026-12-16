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
    expect(html).toContain('<title>Foyer — Interior Design Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, services, gallery, features, testimonials, cta, blog.
    expect(html.match(/<section/g)).toHaveLength(7)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // services, gallery, features, testimonials, cta, blog.
    expect(html.match(/<h2/g)).toHaveLength(6)
    // 3 services + 6 features + 2 posts + 3 footer column headings.
    expect(html.match(/<h3/g)).toHaveLength(14)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // The reference's typeface ships via Google Fonts (Poppins).
    expect(count(html, 'family=Poppins')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (contact strip, wordmark, links, toggle, menu)', () => {
    // The sticky header's contact top strip (sm and up): phone + mail.
    expect(count(html, 'href="tel:+953****4896"')).toBe(1)
    expect(count(html, 'href="mailto:hello@componentdock.com"')).toBe(1)
    expect(count(flat, '+953 012 3654 896')).toBe(1) // visible text (the href is tel:+953****4896)
    expect(count(flat, 'hello@componentdock.com')).toBe(2) // href + visible text
    // lucide Phone / Mail geometries inlined in the island.
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    expect(count(html, 'd="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')).toBe(1)
    // "Foyer." wordmark (header island; the footer carries no wordmark).
    expect(count(tight, '>Foyer<span class="text-brand">.</span>')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // The six nav labels also appear in the footer's quick-link list —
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

  it('renders the hero with photo, eyebrow, headline, overlay and CTA', () => {
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(tight, '>Foyer / Interior Design</p>')).toBe(1)
    expect(count(tight, '>Precise concept design for stylish living</h1>')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/foyer-hero/1600/900"')).toBe(1)
    expect(count(html, 'alt="Elegant living room with designer furniture"')).toBe(1)
    expect(count(html, 'object-cover opacity-60')).toBe(1)
    expect(count(html, 'absolute inset-0 bg-black/60')).toBe(1)
    expect(count(flat, 'You may see some for as low as $.17 each.')).toBe(1)
    // The shared ButtonLink class set, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-10 rounded-[5px] bg-brand px-8 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(count(tight, '>Get Started</a>')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(3) // hero + nav + footer
  })

  it('renders the services grid with three glyph cards', () => {
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(tight, '>Our services</p>')).toBe(1)
    expect(count(tight, '>What we offer to our clients</h2>')).toBe(1)
    expect(count(flat, 'Who are in extremely love with eco friendly system..')).toBe(1)
    for (const title of ['Interior Design', 'Architecture Design', 'Concept Design']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // lucide House / Compass / PenTool geometries.
    expect(count(html, 'd="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
    expect(count(html, 'd="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265')).toBe(1)
    expect(count(html, 'd="m18 13-1.375-6.874a1 1 0 0 0-.746-.776')).toBe(1)
    expect(count(html, '<circle cx="11" cy="11" r="2"')).toBe(1)
    expect(count(html, 'd="m2.3 2.3 7.286 7.286"')).toBe(1)
  })

  it('renders the gallery with three figures whose alt matches the caption', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(tight, '>Our works</p>')).toBe(1)
    expect(count(tight, '>Our Recent Works may impress you</h2>')).toBe(1)
    // services ("system..") + gallery + features ("system.").
    expect(count(flat, 'Who are in extremely love with eco friendly system.')).toBe(3)
    const captions = ['Lavendar ambient interior', 'Ambient interior', 'Modern living room']
    for (const caption of captions) {
      // alt text + figcaption text.
      expect(count(html, caption)).toBe(2)
    }
    for (const seed of ['foyer-g1', 'foyer-g2', 'foyer-g3']) {
      expect(count(html, `src="https://picsum.photos/seed/${seed}/600/400"`)).toBe(1)
    }
    // lucide ArrowRight — one per "More Details" link.
    expect(count(html, 'd="M5 12h14"')).toBe(3)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(3)
    expect(count(tight, '>More Details<svg')).toBe(3)
    expect(count(html, 'href="#projects"')).toBe(5) // 3 cards + nav + footer
  })

  it('renders the features grid with six glyph cards', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(tight, '>Why choose us</p>')).toBe(1)
    expect(count(tight, '>Some Features that Made us Unique</h2>')).toBe(1)
    for (const title of [
      'Expert Technicians',
      'Professional Service',
      'Great Support',
      'Technical Skills',
      'Highly Recomended',
      'Positive Reviews',
    ]) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // lucide Users / Wrench / Headset / Star / ThumbsUp / Award.
    expect(count(html, 'd="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"')).toBe(1)
    expect(count(html, '<circle cx="9" cy="7" r="4"')).toBe(1)
    expect(count(html, 'd="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6')).toBe(1)
    expect(
      count(
        html,
        'd="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0',
      ),
    ).toBe(1)
    expect(count(html, 'd="M11.525 2.295a.53.53 0 0 1 .95 0')).toBe(1)
    expect(count(html, 'd="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8')).toBe(1)
    expect(count(html, 'd="M7 10v12"')).toBe(1)
    expect(count(html, 'd="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47')).toBe(1)
    expect(count(html, '<circle cx="12" cy="8" r="6"')).toBe(1)
  })

  it('renders the testimonials with quote glyphs and seeded avatars', () => {
    expect(count(tight, '>Reviews</p>')).toBe(1)
    expect(count(tight, '>Testimonial from our Clients</h2>')).toBe(1)
    // lucide Quote ×2 (two paths each).
    expect(count(html, 'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1')).toBe(2)
    expect(count(html, 'd="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1')).toBe(2)
    expect(count(html, 'src="https://picsum.photos/seed/foyer-mark-alviro-wiens/64/64"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/foyer-lina-harrington/64/64"')).toBe(1)
    expect(count(html, 'alt="Portrait of Mark Alviro Wiens"')).toBe(1)
    expect(count(html, 'alt="Portrait of Lina Harrington"')).toBe(1)
    expect(count(tight, '>Mark Alviro Wiens</p>')).toBe(1)
    expect(count(tight, '>CEO, Interior Co.</p>')).toBe(1)
    expect(count(tight, '>Lina Harrington</p>')).toBe(1)
    expect(count(tight, '>Client, Dream Home</p>')).toBe(1)
  })

  it('renders the call-to-action band with its quote and CTA', () => {
    expect(count(tight, '>Looking for a quality and affordable interior design?</h2>')).toBe(1)
    // The shared ButtonLink class set (shrink-0 variant), resolved with
    // the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 shrink-0 rounded-[5px] bg-brand px-8 font-sans text-sm font-semibold uppercase text-white hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(count(tight, '>Request quote now</a>')).toBe(1)
    // nav Contact + CTA + footer quick link.
    expect(count(html, 'href="#contact"')).toBe(3)
  })

  it('renders the blog with two posts, seeded covers and date lines', () => {
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(tight, '>Our blog</p>')).toBe(1)
    expect(count(tight, '>Ongoing Exhibitions from the scratch</h2>')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/foyer-b1/800/400"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/foyer-b2/800/400"')).toBe(1)
    expect(count(html, 'alt="Low Cost Advertising cover"')).toBe(1)
    expect(count(html, 'alt="Creative Outdoor Ads cover"')).toBe(1)
    expect(count(tight, '>Low Cost Advertising</h3>')).toBe(1)
    expect(count(tight, '>Creative Outdoor Ads</h3>')).toBe(1)
    expect(count(flat, 'Travel / Life Style')).toBe(1)
    expect(count(tight, '>Interior</p>')).toBe(1) // blog category
    expect(count(flat, '31st January, 2018')).toBe(2)
    // lucide Calendar ×2 (paths + rect).
    expect(count(html, 'd="M8 2v3"')).toBe(2)
    expect(count(html, 'd="M16 2v3"')).toBe(2)
    expect(count(html, '<rect x="3" y="3" width="18" height="18" rx="2"')).toBe(2)
    expect(count(html, 'd="M3 9h18"')).toBe(2)
  })

  it('renders the footer columns, newsletter island, socials and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    for (const heading of ['About Us', 'Newsletter', 'Follow Us']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(flat, 'If you own an Iphone')).toBe(1)
    expect(count(flat, 'Stay update with our latest')).toBe(1)
    expect(count(flat, 'Let us be social')).toBe(1)
    // The SubscribeForm island's SSR'd markup.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'placeholder="Email Address"')).toBe(1)
    expect(count(html, 'type="email"')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    // Four social circles with the brand SVG paths 1:1.
    for (const label of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
    expect(count(tight, '>Copyright © 2026 Foyer. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly two React islands and eight seeded photos', () => {
    // Navbar (contact strip + dark flip + mobile menu) and the footer's
    // SubscribeForm (controlled newsletter input) — nothing else needs
    // client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // hero + 3 gallery + 2 avatars + 2 blog covers.
    expect(count(html, 'src="https://picsum.photos/')).toBe(8)
    // Every photo carries alt text (no empty alts ship).
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the foyer tokens, Poppins stack and gold ramp', () => {
    expect(css).not.toBe('')
    // App palette: gold brand + hover gold + ink + mist + paper + coal.
    expect(hasHex(css, '#c6b069')).toBe(true)
    expect(hasHex(css, '#a8914f')).toBe(true)
    expect(hasHex(css, '#222222')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#04091e')).toBe(true)
    // The gold primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#fbf8ef')).toBe(true)
    expect(hasHex(css, '#f5eed6')).toBe(true)
    expect(hasHex(css, '#eadbab')).toBe(true)
    expect(hasHex(css, '#ddc47b')).toBe(true)
    expect(hasHex(css, '#d1b257')).toBe(true)
    expect(hasHex(css, '#b49d51')).toBe(true)
    expect(hasHex(css, '#9a853f')).toBe(true)
    expect(hasHex(css, '#7f6d33')).toBe(true)
    expect(hasHex(css, '#66572a')).toBe(true)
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
