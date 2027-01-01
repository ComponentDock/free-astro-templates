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
 *
 * Every assertion below was measured against the real `dist/` output with
 * scratch census scripts (`terra-census.mjs`, `terra-census2.mjs`) before
 * this file was written.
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

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&ldquo;/g, '"')
      .replace(/&rdquo;/g, '"')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The page ships the reference's default state: light. The Navbar
    // island flips `.dark` on the client; there is no head theme script.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(count(html, '<title>Terra — Beauty &amp; Spa Wellness</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'a free beauty &amp; spa wellness template')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'Poppins:wght@300;400;500;600;700&family=Prata')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the navbar island's Primary nav
    expect(count(html, 'aria-label="Primary"')).toBe(1)

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script; the island reads no storage on the server.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly three client:load islands in their SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, '</astro-island>')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // neither island takes props
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;AppointmentForm&quot;')).toBe(1)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Testimony&quot;')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Appointment.')).toBe(1)
    expect(count(html, '/_astro/Testimony.')).toBe(1)

    // Navbar SSR default: drawer closed, light mode. The form card ships
    // untouched; the testimony slider ships its first slide.
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(text, 'Dark mode')).toBe(1)
    expect(count(text, 'Light mode')).toBe(0)

    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<textarea')).toBe(1)
    expect(count(html, '<option')).toBe(5)
    expect(count(html, '<label')).toBe(4)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(text, 'Send Message')).toBe(1)

    expect(count(html, 'aria-live="polite"')).toBe(1)
    expect(count(flat, 'Elizabeth Anderson')).toBe(1)
    expect(count(flat, 'Nathan Harris')).toBe(0) // slide 2 ships in the JS chunk
    expect(count(flat, 'Sophia Miller')).toBe(0)

    // Every aria-label in the export, in document order (measured):
    // navbar (Primary + 3 socials + hamburger), the stats band, the four
    // team cards' socials, the appointment form, the testimony band's
    // slider controls and the footer socials.
    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'Primary',
      'Twitter',
      'Facebook',
      'Instagram',
      'Open menu',
      'Our numbers',
      'Twitter',
      'Facebook',
      'Instagram',
      'Twitter',
      'Facebook',
      'Instagram',
      'Twitter',
      'Facebook',
      'Instagram',
      'Twitter',
      'Facebook',
      'Instagram',
      'Appointment form',
      'What Customers Saying',
      'Previous testimonial',
      'Next testimonial',
      'Twitter',
      'Facebook',
      'Instagram',
    ])
    expect(count(flat, 'aria-hidden="true"')).toBe(55) // every icon SVG root
  })

  it('composes the bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(11)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'featured',
      'team',
      'gallery',
      'pricing',
      'contact',
      'blog',
    ])
    // The stats and testimony bands carry aria-labels instead of ids, as in
    // the reference.
    expect(
      [...html.matchAll(/<section[^>]*aria-label="([^"]+)"/g)].map((match) => match[1]),
    ).toEqual(['Our numbers', 'What Customers Saying'])

    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/. The island's own link
    // labels ("Home", "Services", …) repeat band prose, so only band-unique
    // markers appear here.
    const markers = [
      'Welcome to Terra', // hero eyebrow (nav says "Home")
      'Beauty Anywhere Anytime', // intro h2
      'Our Beauty & Spa Services', // services h2
      'Discover the Best Beauty Salon Center', // featured h2
      'Beauticians', // stats label (aria-labelled band)
      'Our Expert Makeup & Beautician Artist', // team h2
      'Get Our Package Pricing', // pricing h2
      'Beauty Appointment', // appointment eyebrow (island form card follows)
      'What Customers Saying', // testimony h2 (island)
      'Recent From Blog', // blog h2
      'Have a Questions?', // footer column
      `© ${new Date().getFullYear()}`, // year resolved at build time
      'Component Dock', // marketplace credit
    ]
    const positions = markers.map((marker) => text.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure and content', () => {
    const texts = (tag: string) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) =>
        (match[1] ?? '')
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/&ldquo;/g, '"')
          .replace(/&rdquo;/g, '"')
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['Beauty & Spa Wellness'])

    // Nine band headings + the three footer column headings.
    expect(html.match(/<h2[ >]/g)).toHaveLength(12)
    expect(texts('h2')).toEqual([
      'Beauty Anywhere Anytime',
      'Our Beauty & Spa Services',
      'Discover the Best Beauty Salon Center',
      'Our Expert Makeup & Beautician Artist',
      'Beauty & Massage',
      'Get Our Package Pricing',
      'Make An Appointment',
      'What Customers Saying',
      'Recent From Blog',
      'Services',
      'Recent Posts',
      'Have a Questions?',
    ])

    // 8 services + 6 featured + 4 team + 3 plans + 3 posts.
    expect(html.match(/<h3[ >]/g)).toHaveLength(24)
    expect(texts('h3')).toEqual([
      'Beauty Massage',
      'Facial Therapy',
      'Skin Care',
      'Parlor & Beauty',
      'Eye Shadow',
      'Relaxation Room',
      'MakeUp',
      'Aroma Therapy',
      'Massage',
      'Tea Therapy',
      'Hand & Foot Spa',
      'Body Treatments',
      'Facials',
      'Waxing',
      'Kaye Bruce',
      'Lanie William',
      'Catherine Smith',
      'Sonya Lopez',
      'Basic',
      'Standard',
      'Premium',
      'Tips for Perfect Makeup',
      'Tips for Perfect Makeup',
      'Tips for Perfect Makeup',
    ])
  })

  it('carries the full content census measured against the real dist/', () => {
    // Section copy — band headings and unique prose.
    expect(count(text, 'Welcome to Terra')).toBe(1)
    expect(count(text, 'Beauty Anywhere Anytime')).toBe(1)
    expect(count(text, 'Our Beauty & Spa Services')).toBe(1)
    expect(count(text, 'Discover the Best Beauty Salon Center')).toBe(1)
    expect(count(text, 'Our Expert Makeup & Beautician Artist')).toBe(1)
    expect(count(text, 'Get Our Package Pricing')).toBe(1)
    expect(count(text, 'Make An Appointment')).toBe(3) // hero + intro + band h2
    expect(count(text, 'What Customers Saying')).toBe(1) // h2 (the band label is an aria-label)
    expect(count(text, 'Recent From Blog')).toBe(1)
    expect(count(text, 'Beauty Appointment')).toBe(1)

    // Stats band.
    expect(count(text, '60')).toBe(1) // "60 Beauticians"
    expect(count(text, '9,200')).toBe(1)
    expect(count(text, '5,800')).toBe(1)
    expect(count(text, 'Awards Won')).toBe(1)

    // Pricing.
    expect(count(text, 'Get Started')).toBe(3)
    expect(count(text, '/session')).toBe(3)
    expect(count(text, '$49')).toBe(1)
    expect(count(text, '$79')).toBe(1)
    expect(count(text, '$109')).toBe(1)
    expect(count(text, 'Full Body Massage')).toBe(3)

    // Blog + footer posts.
    expect(count(html, 'Tips for Perfect Makeup')).toBe(6) // 3 h3 + 3 img alt
    expect(count(html, 'Tips For Perfect Makeup')).toBe(2) // footer recent posts
    expect(count(html, 'Mar. 31, 2021')).toBe(5) // 3 meta rows + 2 footer dates
    expect(count(html, '3 Comments')).toBe(3)

    // Gallery heading + tiles (h2 + 4 alt attrs + 4 figcaptions, all
    // &amp;-escaped in the export).
    expect(count(html, 'Beauty &amp; Massage')).toBe(9)

    // Team names ship twice each (h3 + portrait alt).
    for (const name of ['Kaye Bruce', 'Lanie William', 'Catherine Smith', 'Sonya Lopez']) {
      expect(count(html, name)).toBe(2)
    }

    // Footer contact rows.
    expect(count(text, 'info@yourdomain.com')).toBe(1)
    expect(count(text, '+2 392 3929 210')).toBe(1)
    expect(count(text, '203 Fake St. Mountain View')).toBe(1)

    // © bar + credit.
    expect(count(text, `© ${new Date().getFullYear()}`)).toBe(1)
    expect(count(text, 'Free Astro Template')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)

    // Anchor map (measured, 45 anchors): navbar logo + Home + 3 socials,
    // the seven nav links, intro + hero CTAs, the three pricing CTAs, the
    // four team cards' socials, the blog title links, the footer wordmark,
    // 8 service links, 3 footer socials and the credit. Nothing links to
    // `/` or `#` and nothing opens a new tab (the reference's own shape).
    expect(count(html, 'href="#home"')).toBe(9)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#gallery"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(10)
    expect(count(html, 'href="#pricing"')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(4)
    expect(count(html, 'href="#contact"')).toBe(6)
    expect(count(html, 'href="#team"')).toBe(12)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (README rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0) // the space between "at" and the link ships
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN or the marketplace footer.
    const externals = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map(
      (match) => match[1],
    )
    expect([...new Set(externals)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the brand tokens, the fonts and the twelve photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of [
      '#e95b3a',
      '#d14a2c',
      '#f8ebe6',
      '#111111',
      '#6c757d',
      '#fdf1ec',
      '#ad3a21',
    ]) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-primary-500:#e95b3a')
    expect(css).toContain('--color-primary-600:#d14a2c')
    expect(css).toContain('--font-sans:"Poppins"')
    expect(css).toContain('--font-display:"Prata"')
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (brand wins)
    // Class-based dark variant compiled in (parity with the reference's
    // dark: variants — the toggle ships in the island, the export stays
    // light).
    expect(count(css, ':where(.dark')).toBe(25)

    // Photography: twelve seeded photos — the hero, four team portraits,
    // four gallery tiles and three post cards. No preload ships (the
    // reference's hero is a static img, not an island slide).
    expect(count(html, '<img')).toBe(12)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'loading="eager"')).toBe(1) // the hero photo
    expect(count(html, 'loading="lazy"')).toBe(11)
    expect(count(html, 'background-image')).toBe(0)
    expect(count(html, 'src="/')).toBe(0)
    expect([...html.matchAll(/<img[^>]*seed\/(terra-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'terra-hero',
      'terra-team-1',
      'terra-team-2',
      'terra-team-3',
      'terra-team-4',
      'terra-gallery-1',
      'terra-gallery-2',
      'terra-gallery-3',
      'terra-gallery-4',
      'terra-blog-1',
      'terra-blog-2',
      'terra-blog-3',
    ])
    expect([...html.matchAll(/<img[^>]*alt="([^"]*)"/g)].map((match) => match[1])).toEqual([
      'Spa wellness treatment',
      'Kaye Bruce',
      'Lanie William',
      'Catherine Smith',
      'Sonya Lopez',
      'Beauty &amp; Massage',
      'Beauty &amp; Massage',
      'Beauty &amp; Massage',
      'Beauty &amp; Massage',
      'Tips for Perfect Makeup',
      'Tips for Perfect Makeup',
      'Tips for Perfect Makeup',
    ])

    // Icon geometry in the export: 55 svg roots (1 hero arrow + 8 services
    // + 6 featured + 15 pricing checks + 12 team socials + 3 footer
    // socials + 3 footer contact marks + the navbar's 3 socials and
    // hamburger + the testimony star and two chevrons), 92 paths, 6
    // circles (Sparkles dot, Flower2 center, Eye pupil, Smile face ×2,
    // MapPin dot), 1 rect (the Mail envelope) and 18 fill="currentColor"
    // brand marks.
    expect(count(html, '<svg')).toBe(55)
    expect(count(html, '<path')).toBe(92)
    expect(count(html, '<circle')).toBe(6)
    expect(count(html, '<rect')).toBe(1)
    expect(count(html, 'fill="currentColor"')).toBe(18)

    // Entity profile: 20 &amp; (copy + attrs), 18 &quot; (the three
    // islands' opts JSON, 6 each), no encoded apostrophes, one raw
    // &display=swap in the fonts URL; the testimony quote marks ship as
    // raw “ ” characters.
    expect(count(html, '&amp;')).toBe(20)
    expect(count(html, '&quot;')).toBe(18)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '“')).toBe(1)
    expect(count(html, '”')).toBe(1)
  })
})
