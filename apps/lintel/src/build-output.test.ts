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
    expect(html).toContain('<title>Lintel — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, about, services, projects, testimonials, blog — the footer is
    // a `<footer>`.
    expect(html.match(/<section/g)).toHaveLength(6)
    expect(html.match(/<h1/g)).toHaveLength(1)
    // About + Services + Projects + Blog.
    expect(html.match(/<h2/g)).toHaveLength(4)
    // 6 service + 4 project + 4 blog + 4 footer columns.
    expect(html.match(/<h3/g)).toHaveLength(18)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    // This design's typeface ships via Google Fonts (DM Sans).
    expect(count(html, 'family=DM+Sans')).toBe(1)
    expect(count(html, 'rel="preconnect" href="https://fonts.googleapis.com"')).toBe(1)
  })

  it('renders the navbar island shell (split nav, wordmark, toggle, menu)', () => {
    // "Lintel." wordmark (header island; the mobile copy ships only while open).
    expect(count(tight, '>Lintel<span class="text-brand">.</span>')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Secondary"')).toBe(1)
    // Each nav label ships once — the footer's links are column items.
    expect(count(tight, '>Home</a>')).toBe(1)
    expect(count(tight, '>Projects</a>')).toBe(1) // nav only — the card titles read "Downside Up House"
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>About</a>')).toBe(1)
    expect(count(tight, '>Blog</a>')).toBe(1)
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

  it('renders the hero carousel with three seeded slides and the Contact Us CTA', () => {
    expect(count(html, 'id="home"')).toBe(1)
    for (let i = 1; i <= 3; i++) {
      expect(count(html, `src="https://picsum.photos/seed/lintel-hero-${i}/1600/900"`)).toBe(1)
    }
    expect(count(html, 'alt="We Are Specialist In The Field of Architect"')).toBe(1)
    expect(count(html, 'alt="Design That Makes You Feel At Home"')).toBe(1)
    expect(count(html, 'alt="Ready To Start Your Home"')).toBe(1)
    // Only the active slide of each carousel is visible in the SSR output
    // (hero 1 + about 1).
    expect(count(html, 'aria-hidden="false"')).toBe(2)
    expect(count(tight, '>We Are Specialist In The Field of Architect</h1>')).toBe(1)
    expect(count(flat, 'Accusamus harum, error minima?')).toBe(1)
    // Hero CTA + the footer Features column item.
    expect(count(flat, 'Contact Us')).toBe(2)
    // The shared ButtonLink class set resolved by the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-8 rounded-none bg-brand px-8 py-4 text-xs font-bold uppercase text-white transition-colors hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide ')).toBe(3)
    expect(count(html, 'aria-current="true"')).toBe(3) // one active dot per carousel
    expect(count(html, 'aria-current="false"')).toBe(6)
  })

  it('renders the about band with the static text card and photo carousel', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(flat, 'Welcome To')).toBe(1)
    expect(count(flat, 'Our Company')).toBe(1)
    expect(count(flat, 'Quo mollitia id ea ab in!')).toBe(1)
    expect(count(flat, 'Alias odit ipsam quas unde obcaecati')).toBe(1)
    expect(count(flat, 'Bruce Smith')).toBe(1)
    expect(count(flat, 'Founder, CEO')).toBe(1)
    for (let i = 1; i <= 3; i++) {
      expect(count(html, `src="https://picsum.photos/seed/lintel-about-${i}/960/600"`)).toBe(1)
    }
    expect(count(html, 'alt="Architectural interior view one"')).toBe(1)
    expect(count(html, 'alt="Architectural interior view two"')).toBe(1)
    expect(count(html, 'alt="Architectural interior view three"')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(7) // 3 about + 4 project photos
    expect(count(html, 'aria-label="Previous about photo"')).toBe(1)
    expect(count(html, 'aria-label="Next about photo"')).toBe(1)
    expect(count(html, 'aria-label="Go to about photo ')).toBe(3)
  })

  it('renders the services grid with six cards and glyphs', () => {
    expect(count(html, 'id="services"')).toBe(1)
    expect(count(tight, '>What We Do</h2>')).toBe(1)
    for (const title of [
      'Creative Stairs',
      'Kitchen Design',
      'Lamp Decoration',
      'Interior Blueprint',
      'Dinning Table',
      'Modern Design',
    ]) {
      expect(count(tight, `>${title}</a>`)).toBe(1)
    }
    // The shared blurb ships once per card.
    expect(count(flat, 'Perspiciatis incidunt distinctio voluptate.')).toBe(6)
    // lucide glyphs (first path each): Layers / ChefHat / Lamp /
    // PencilRuler / UtensilsCrossed / Palette.
    expect(
      count(
        html,
        'd="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"',
      ),
    ).toBe(1)
    expect(
      count(html, 'd="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589'),
    ).toBe(1)
    expect(count(html, 'd="M12 12v6"')).toBe(1)
    expect(
      count(html, 'd="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"'),
    ).toBe(1)
    expect(count(html, 'd="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"')).toBe(1)
    expect(
      count(
        html,
        'd="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"',
      ),
    ).toBe(1)
    // Palette dots (four filled circles) + the four brand SVG roots.
    expect(count(html, 'cx="13.5"')).toBe(1)
    expect(count(html, 'cx="17.5"')).toBe(1)
    expect(count(html, 'cx="6.5"')).toBe(1)
    expect(count(html, 'cx="8.5"')).toBe(1)
    expect(count(html, 'fill="currentColor"')).toBe(8)
    expect(count(html, 'href="#services"')).toBe(7) // nav + six card titles
  })

  it('renders the projects grid with four cards', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(tight, '>Our Projects</h2>')).toBe(1)
    expect(count(flat, 'View All Projects')).toBe(1)
    for (let i = 1; i <= 4; i++) {
      expect(count(html, `src="https://picsum.photos/seed/lintel-proj-${i}/640/480"`)).toBe(1)
    }
    expect(count(html, 'alt="Downside Up House project photo"')).toBe(4)
    expect(count(tight, '>Downside Up House</a>')).toBe(4)
    expect(count(flat, 'Melbourne, Australia')).toBe(4)
    // Cards 1 and 4 are portrait, cards 2 and 3 landscape.
    expect(count(html, 'aspect-[4/5]')).toBe(2)
    expect(count(html, 'aspect-[4/3]')).toBe(2)
    expect(count(html, 'href="#projects"')).toBe(10) // nav + view-all + 4 imgs + 4 titles
    // ArrowRight ships in View All Projects + the four Read More links.
    expect(count(html, 'd="M5 12h14"')).toBe(5)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(5)
  })

  it('renders the testimonial carousel figure', () => {
    expect(count(html, 'id="testimonials"')).toBe(1)
    expect(count(flat, 'Ducimus totam sit delectus earum facere ex ea sunt, eos?')).toBe(1)
    expect(count(flat, 'Mike Dorney')).toBe(1) // only the first quote ships in SSR
    expect(count(flat, 'CEO and Co-Founder')).toBe(1)
    expect(
      count(
        html,
        'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
      ),
    ).toBe(1)
    expect(count(html, 'aria-label="Previous quote"')).toBe(1)
    expect(count(html, 'aria-label="Next quote"')).toBe(1)
    expect(count(html, 'aria-label="Go to quote ')).toBe(3)
    // ChevronLeft / ChevronRight ship once per carousel (hero, about, testimonials).
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(3)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(3)
  })

  it('renders the blog grid with four posts', () => {
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(tight, '>Blog and Updates</h2>')).toBe(1)
    expect(count(flat, 'Iusto quos veniam magni totam, architecto earum dolor id obcaecati!')).toBe(
      1,
    )
    expect(count(flat, 'September 30, 2019')).toBe(4)
    expect(count(tight, '>Iusto quos veniam magni totam</a>')).toBe(4)
    expect(count(flat, 'Read More')).toBe(4)
    expect(count(html, 'href="#blog"')).toBe(9) // nav + 4 titles + 4 read-more
  })

  it('renders the footer columns, socials, newsletter island and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    for (const heading of ['About Us', 'Features', 'Subscribe to Newsletter', 'Follow Us']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(flat, 'behind the word mountains')).toBe(1)
    expect(count(flat, 'Stay in touch with our latest projects and updates.')).toBe(1)
    expect(count(flat, 'Follow our work on social media for behind-the-scenes looks')).toBe(1)
    // Five feature links → #home, four labelled social circles → #home.
    expect(count(html, 'href="#home"')).toBe(11) // wordmark + nav + 5 features + 4 socials
    for (const label of ['Facebook', 'X', 'Instagram', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // The four brand SVG paths ship once each.
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04')).toBe(1)
    // Newsletter island (idle controlled input in the static HTML).
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, '<label for="newsletter-email"')).toBe(1)
    expect(count(html, 'placeholder="Enter Email"')).toBe(1)
    expect(count(html, 'type="submit"')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    // The island's shared Button class set resolved by the real tailwind-merge.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 rounded-none bg-brand px-5 py-3 text-xs font-bold uppercase text-white transition-colors hover:bg-brand-dark',
      ),
    ).toBe(1)
    expect(count(tight, '>© 2026 Lintel. All rights reserved.</p>')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships exactly five React islands and ten seeded photos', () => {
    // Navbar, Hero, AboutGallery, Testimonials and the footer form —
    // nothing else needs client JS.
    expect(html.match(/<astro-island/g)).toHaveLength(5)
    expect(html.match(/client="load"/g)).toHaveLength(5)
    // 3 hero + 3 about + 4 project photos.
    expect(count(html, 'src="https://picsum.photos/')).toBe(10)
    // Every photo carries a descriptive alt — no empty alts ship.
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
    expect(html.match(/<img/g)).toHaveLength(10)
    // Anchors to sections: #home 11, #projects 10, #blog 9, #services 7,
    // #contact 2, #about 1 (wordmark + nav + column links).
    expect(count(html, 'href="#contact"')).toBe(2) // nav + hero CTA
    expect(count(html, 'href="#about"')).toBe(1) // nav only
  })

  it('generates the lintel tokens, DM Sans stack and teal ramp', () => {
    expect(css).not.toBe('')
    // App palette: teal brand + brand-dark + ink + mist + paper + coal + slate.
    expect(hasHex(css, '#43ab92')).toBe(true)
    expect(hasHex(css, '#36907b')).toBe(true)
    expect(hasHex(css, '#212529')).toBe(true)
    expect(hasHex(css, '#666666')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    expect(hasHex(css, '#c9ccd4')).toBe(true)
    expect(hasHex(css, '#364d59')).toBe(true)
    // The teal primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#effaf7')).toBe(true)
    expect(hasHex(css, '#d7f2ea')).toBe(true)
    expect(hasHex(css, '#b3e4d6')).toBe(true)
    expect(hasHex(css, '#85d1bd')).toBe(true)
    expect(hasHex(css, '#5cbda5')).toBe(true)
    expect(hasHex(css, '#2d7464')).toBe(true)
    expect(hasHex(css, '#285d52')).toBe(true)
    expect(hasHex(css, '#234d45')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface on both axes (DM Sans).
    expect(css).toMatch(/--font-sans:\s*['"]?DM Sans/)
    expect(css).toMatch(/--font-display:\s*['"]?DM Sans/)
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
