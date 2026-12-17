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

  it('exports a light static page with the template title, description and landmarks', () => {
    // This design ships light by default (the reference is a light theme
    // and the island toggle starts in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Facet — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // Eight bands: hero, services, cta, stats, projects, team, blog,
    // contact.
    expect(html.match(/<section/g)).toHaveLength(8)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // cta / stats / projects / team / blog / contact.
    expect(html.match(/<h2/g)).toHaveLength(6)
    // services 3 + projects 4 + team 5 + blog 3 + contact 3 + footer 4.
    expect(html.match(/<h3/g)).toHaveLength(22)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar + the footer's two link navs (the mobile menu
    // ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(3)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // This design ships the Rubik webfont link (preconnect + stylesheet).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    // Section ids from the reference's anchor map.
    for (const id of ['home', 'about', 'projects', 'team', 'blog', 'contact']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
  })

  it('renders the navbar with the wordmark, desktop links, quote link and island shell', () => {
    expect(count(flat, 'Facet<span class="text-brand">.</span>')).toBe(2) // header + footer
    expect(count(flat, 'font-display text-2xl font-bold text-ink')).toBe(1)
    expect(
      count(
        html,
        'text-sm font-medium text-ink/80 transition-colors hover:text-brand dark:text-white/80 dark:hover:text-brand',
      ),
    ).toBe(6)
    for (const label of ['Home', 'About', 'Projects', 'Team', 'Blog', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBeGreaterThanOrEqual(1)
    }
    // The desktop quote link ships; the island SSR starts in light mode
    // (label offers "Dark mode"), carries its lucide Menu glyph and
    // ships the mobile menu closed.
    expect(count(tight, '>Request a quote</a>')).toBe(2) // header + hero
    expect(count(tight, '>Dark mode</button>')).toBe(1)
    expect(count(tight, '>Light mode</button>')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    expect(count(html, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
  })

  it('renders the hero with the eyebrow, headline, subtext and actions', () => {
    expect(count(html, 'aria-label="Hero"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/facet-hero/1600/900"')).toBe(1)
    expect(count(html, 'alt=""')).toBe(1)
    expect(count(tight, '>Square — Free Bootstrap 4 Template</p>')).toBe(1)
    expect(count(tight, '>We have a passion in creating new and unique spaces</h1>')).toBe(1)
    expect(
      count(flat, 'Travel to the any corner of the world, without going around in circles'),
    ).toBe(1)
    expect(count(flat, '>Watch Video</a>')).toBe(1)
    // lucide Play glyph on the video link.
    expect(
      count(
        html,
        'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
      ),
    ).toBe(1)
  })

  it('renders the services band with three feature cards', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(html, 'aria-label="Our services"')).toBe(1)
    for (const title of ['Perfectly Design', 'Carefully Planned', 'Smartly Execute']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(count(tight, '>Read more</a>')).toBe(3)
    expect(count(flat, 'Even the all-powerful Pointing has no control about the blind texts')).toBe(
      1,
    )
    // lucide PencilRuler / DraftingCompass / Ruler geometries on the
    // three icon chips (the chip fills green on group hover).
    expect(
      count(html, 'd="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"'),
    ).toBe(1)
    expect(count(html, 'd="M19.136 12a10 10 0 0 1-14.271 0"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="5" r="2"')).toBe(1)
    expect(
      count(
        html,
        'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'flex h-16 w-16 items-center justify-center rounded bg-paper text-brand transition-colors group-hover:bg-brand group-hover:text-white',
      ),
    ).toBe(3)
  })

  it('renders the CTA band and the stats section', () => {
    // CTA
    expect(count(html, 'aria-label="Call to action"')).toBe(1)
    expect(count(tight, '>Be Part of our Business</h2>')).toBe(1)
    expect(count(tight, '>Request A Quote</a>')).toBe(1)
    expect(count(flat, 'Select your services and let us build the space you dream about.')).toBe(1)
    expect(count(flat, 'bg-brand py-16')).toBe(1)
    // Stats
    expect(count(html, 'aria-label="Company stats"')).toBe(1)
    expect(count(tight, '>Accomplishments</p>')).toBe(1)
    expect(count(tight, '>Since we started work in 1980</h2>')).toBe(1)
    for (const [value, label] of [
      ['42', 'Years of experience'],
      ['740', 'Project Done'],
      ['86', 'Our Architect'],
      ['1200', 'Happy Customers'],
    ] as const) {
      expect(count(tight, `>${value}</p>`)).toBe(1)
      expect(count(flat, label)).toBe(1)
    }
  })

  it('renders the projects gallery and the team row', () => {
    // Projects
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(html, 'aria-label="Our projects"')).toBe(1)
    expect(count(tight, '>Portfolio</p>')).toBe(1)
    expect(count(tight, '>Our Projects</h2>')).toBe(1)
    for (const [seed, title] of [
      ['facet-project-1', 'Office Interior Design'],
      ['facet-project-2', 'Modern House Architecture'],
      ['facet-project-3', 'Commercial Building Exterior'],
      ['facet-project-4', 'Creative Studio Renovation'],
    ] as const) {
      expect(count(html, `src="https://picsum.photos/seed/${seed}/800/600"`)).toBe(1)
      expect(count(html, `alt="${title}"`)).toBe(1)
      expect(count(flat, title)).toBeGreaterThanOrEqual(2) // alt + h3 link
    }
    // Team
    expect(count(html, 'id="team"')).toBe(1)
    expect(count(html, 'aria-label="Our team"')).toBe(1)
    expect(count(tight, '>Our Team</p>')).toBe(1)
    expect(count(tight, '>Behind those Beautiful Works</h2>')).toBe(1)
    for (const [seed, name, role] of [
      ['facet-team-1', 'Lloyd Wilson', 'CEO, Founder'],
      ['facet-team-2', 'Rachel Parker', 'Senior Architect'],
      ['facet-team-3', 'Ian Smith', 'Interior Designer'],
      ['facet-team-4', 'Alicia Henderson', 'Project Manager'],
      ['facet-team-5', 'Jacob Bolton', 'Structural Engineer'],
    ] as const) {
      expect(count(html, `src="https://picsum.photos/seed/${seed}/300/300"`)).toBe(1)
      expect(count(html, `alt="${name}"`)).toBe(1)
      expect(count(flat, role)).toBe(1)
    }
  })

  it('renders the blog grid and the contact cards', () => {
    // Blog
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(html, 'aria-label="Blog posts"')).toBe(1)
    expect(count(tight, '>Blog</p>')).toBe(1)
    expect(count(tight, '>Read Our Stories</h2>')).toBe(1)
    expect(count(flat, 'News, ideas, and stories from the Facet studio.')).toBe(1)
    expect(count(tight, '>Read More</a>')).toBe(3)
    for (const [seed, title] of [
      ['facet-blog-1', 'Why Lead Generation is Key for Business Growth'],
      ['facet-blog-2', 'Interior Trends That Define the Modern Office'],
      ['facet-blog-3', 'How to Plan a Renovation on a Budget'],
    ] as const) {
      expect(count(html, `src="https://picsum.photos/seed/${seed}/600/400"`)).toBe(1)
      expect(count(flat, title)).toBe(1)
    }
    for (const date of ['March 2019', 'February 2019', 'January 2019']) {
      expect(count(flat, date)).toBe(1)
    }
    // Contact
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(html, 'aria-label="Contact us"')).toBe(1)
    expect(count(tight, '>Get in touch</p>')).toBe(1)
    expect(count(tight, '>Contact Us</h2>')).toBe(1)
    expect(count(flat, '198 West 21th Street, Suite 721 New York NY 10016')).toBe(1)
    expect(count(flat, 'href="tel:+123****5598"')).toBe(1)
    expect(count(flat, 'href="mailto:info@yoursite.com"')).toBe(1)
    expect(count(flat, '>+ 1235 2355 98</a>')).toBe(1)
    // lucide MapPin / Phone / Mail geometries on the green circles.
    expect(
      count(
        html,
        'd="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"',
      ),
    ).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
  })

  it('renders the footer columns, socials and credit', () => {
    expect(count(flat, 'bg-charcoal text-white/70')).toBe(1)
    for (const heading of ['Connect', 'Links', 'Services', 'Have a Questions?']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(html, 'aria-label="Links"')).toBe(1)
    expect(count(html, 'aria-label="Services"')).toBe(1)
    expect(
      count(
        flat,
        'We have a passion in creating new and unique spaces, from concept to completion.',
      ),
    ).toBe(1)
    expect(count(flat, '203 Fake St. Mountain View, San Francisco, California, USA')).toBe(1)
    expect(count(flat, 'href="tel:+239****2210"')).toBe(1)
    expect(count(flat, 'href="mailto:info@yourdomain.com"')).toBe(1)
    // Copyright bar + Component Dock credit.
    expect(count(tight, '>© 2026 Facet. All rights reserved.</p>')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // Four social circles with the inline brand paths.
    for (const label of ['Facebook', 'X', 'Instagram', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(
      count(flat, 'flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white'),
    ).toBe(4)
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57')).toBe(1)
  })

  it('ships exactly one React island, thirteen photos and twelve lazy ones', () => {
    // NavControls (dark flip + mobile menu) — the only client:load
    // island; every other band is static `.astro` markup.
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(count(html, 'client="load"')).toBe(1)
    // 1 hero + 4 projects + 5 team + 3 blog. The hero photo is the LCP
    // image and ships eager; the twelve below-fold photos are lazy.
    expect(html.match(/<img/g)).toHaveLength(13)
    expect(count(html, 'loading="lazy"')).toBe(12)
    expect(count(html, 'https://picsum.photos/')).toBe(13)
  })

  it('generates the facet tokens, Rubik stack and green ramp', () => {
    expect(css).not.toBe('')
    // App palette: green brand + brand-dark + accent + ink + mist +
    // paper + charcoal.
    expect(hasHex(css, '#2e9e5b')).toBe(true)
    expect(hasHex(css, '#268a4f')).toBe(true)
    expect(hasHex(css, '#fdb72c')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    expect(hasHex(css, '#212529')).toBe(true)
    // The green primary ramp replaces the shared scale.
    expect(hasHex(css, '#eef8f1')).toBe(true)
    expect(hasHex(css, '#d7efe0')).toBe(true)
    expect(hasHex(css, '#aedec1')).toBe(true)
    expect(hasHex(css, '#7fd29d')).toBe(true)
    expect(hasHex(css, '#4db878')).toBe(true)
    expect(hasHex(css, '#1f7042')).toBe(true)
    expect(hasHex(css, '#185834')).toBe(true)
    expect(hasHex(css, '#114125')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface: Rubik on both axes (lightningcss
    // normalises the quotes to double).
    expect(css).toMatch(/--font-sans:\s*"Rubik"/)
    expect(css).toMatch(/--font-display:\s*"Rubik"/)
    // The brand hovers and the class-based dark variant exist.
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    // the services icon chip fills green on group hover (no plain
    // hover:bg-brand anywhere in this design).
    expect(css).toContain('group-hover\\:bg-brand')
    expect(css).toContain('group-hover\\:text-white')
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
