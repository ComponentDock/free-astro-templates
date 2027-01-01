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
 * scratch census scripts before this file was written.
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

  it('exports the static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Coursely — Learning Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'an online learning platform template')).toBe(1)
    expect(count(flat, 'min-h-screen')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // hero, categories, courses, why-us, instructors, testimonials,
    // pricing (island), cta — the footer is a <footer>.
    expect(html.match(/<section[ >]/g)).toHaveLength(8)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(tight, '>Learn Without <span')).toBe(1)
    expect(count(tight, 'Limits</span></h1>')).toBe(1)
    // categories, courses, why-us, instructors, testimonials — the pricing
    // island and the CTA band; the hero owns the only h1.
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    for (const heading of [
      '>Browse by category</h2>',
      '>Courses for every skill level</h2>',
      '>The Best Platform to Learn New Skills</h2>',
      '>Learn From the Best</h2>',
      '>What Our Students Say</h2>',
      '>Choose Your Learning Path</h2>',
      '>Ready to Start Learning?</h2>',
    ]) {
      expect(count(tight, heading)).toBe(1)
    }
    // courses 4 + why-us 4 + instructors 4 + pricing island 3 +
    // footer columns 3.
    expect(html.match(/<h3[ >]/g)).toHaveLength(18)
    expect(html.match(/<h4[ >]/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5[ >]/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6[ >]/g) ?? []).toHaveLength(0)
    // hero trust 1 + pricing island 3 + footer 3.
    expect(html.match(/<ul[ >]/g)).toHaveLength(7)
    // hero trust 3 + pricing island 14 (4 + 5 + 5) + footer 12.
    expect(html.match(/<li[ >]/g)).toHaveLength(29)
    // The three static testimonial figures.
    expect(html.match(/<figure[ >]/g)).toHaveLength(3)
    expect(html.match(/<blockquote[ >]/g)).toHaveLength(3)
    // One stylesheet with two families + both preconnects: one raw
    // `&family=` separator between them, a single raw `&display=swap`.
    expect(count(html, 'https://fonts.googleapis.com')).toBe(2)
    expect(count(html, 'https://fonts.gstatic.com')).toBe(1)
    expect(count(html, 'Plus+Jakarta+Sans')).toBe(1)
    expect(count(html, 'family=Inter')).toBe(1)
    expect(count(html, '&family=')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
  })

  it('ships exactly two client:load islands, each SSR-rendered', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, 'opts="')).toBe(2)
    expect(count(html, ' ssr ')).toBe(2)
    // Nothing stateful has run at build time.
    expect(count(html, 'role="status"')).toBe(0)
    // One referenced chunk per island.
    expect(count(html, '_astro/Navbar.')).toBe(1)
    expect(count(html, '_astro/Pricing.')).toBe(1)
    // Island names in the opts JSON (`&quot;`-escaped): 2 × 6 = 12 of the
    // document's 12 `&quot;`.
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Pricing&quot;')).toBe(1)
  })

  it('ships the expected SSR states for every island', () => {
    // Navbar: transparent variant, closed drawer, light state (Moon glyph).
    expect(count(html, 'data-variant="transparent"')).toBe(1)
    expect(count(html, 'data-variant="solid"')).toBe(0)
    expect(count(html, 'id="mobile-menu" class')).toBe(1)
    // twMerge keeps both display classes on the closed drawer.
    expect(count(tight, 'lg:hidden hidden')).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // The Moon path ships once; the Sun's centre circle never does (light
    // state).
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // Only the hamburger reports aria-expanded (no accordion on this page).
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    // Pricing: monthly SSR state.
    expect(count(html, 'role="switch"')).toBe(1)
    expect(count(html, 'aria-label="Toggle yearly billing"')).toBe(1)
    expect(count(html, 'aria-checked="false"')).toBe(1)
    expect(count(html, 'aria-checked="true"')).toBe(0)
    expect(count(html, '$<!-- -->0')).toBe(1)
    expect(count(html, '$<!-- -->29')).toBe(1)
    expect(count(html, '$<!-- -->49')).toBe(1)
    expect(count(html, '$<!-- -->232')).toBe(0)
    expect(count(html, '$<!-- -->392')).toBe(0)
    expect(count(html, '/<!-- -->mo')).toBe(3)
    expect(count(html, '/<!-- -->year')).toBe(0)
    expect(count(tight, '>Most Popular</span>')).toBe(1)
    expect(count(html, 'Save 20%')).toBe(1)
    expect(count(html, 'Save $58/year')).toBe(1)
    expect(count(html, 'Save $118/year')).toBe(1)
    expect(count(tight, '>Get Started Free</a>')).toBe(1)
    expect(count(tight, '>Start Learning</a>')).toBe(2)
  })

  it('anchors every section and matches the reference anchor census', () => {
    for (const id of [
      'home',
      'categories',
      'courses',
      'why-us',
      'instructors',
      'testimonials',
      'pricing',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // navbar wordmark + footer brand + 12 footer column links.
    expect(count(html, 'href="#home"')).toBe(14)
    // The reference has no decorative dead anchors.
    expect(count(html, 'href="#"')).toBe(0)
    // navbar (desktop + drawer) + hero Explore Courses.
    expect(count(html, 'href="#categories"')).toBe(3)
    // navbar + drawer + hero + 8 category cards + 3 pricing CTAs + CTA band.
    expect(count(html, 'href="#courses"')).toBe(15)
    // navbar (desktop + drawer) + hero View Pricing.
    expect(count(html, 'href="#pricing"')).toBe(5)
    // navbar About, desktop + drawer.
    expect(count(html, 'href="#why-us"')).toBe(2)
    // navbar only.
    expect(count(html, 'href="#instructors"')).toBe(2)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
  })

  it('ships the reference copy, CTAs and provenance-clean branding', () => {
    expect(count(flat, 'Trusted by 50,000+ learners worldwide')).toBe(1)
    expect(count(tight, '>Explore Courses</a>')).toBe(1)
    expect(count(tight, '>View Pricing</a>')).toBe(1)
    // nav desktop + drawer.
    expect(count(tight, '>Get Started</a>')).toBe(2)
    expect(count(tight, '>Browse Categories')).toBe(1)
    expect(count(tight, '>Browse Courses</a>')).toBe(1)
    // icon/text adjacency, exactly like the JSX: icon before Browse
    // Courses, text before the SVG in the hero pill.
    expect(count(html, '</svg>Browse Courses')).toBe(1)
    expect(count(html, 'Browse Categories<svg')).toBe(1)
    expect(count(html, '</svg>4.8 average rating')).toBe(1)
    expect(count(html, '</svg>30-day money-back guarantee')).toBe(1)
    expect(count(html, '</svg>Lifetime access')).toBe(1)
    // Hero stat row (tight needles — '500+' is a substring of '2,500+').
    for (const stat of ['>50K+</p>', '>500+</p>', '>2,500+</p>', '>95%</p>']) {
      expect(count(tight, stat)).toBe(1)
    }
    for (const label of [
      '>Active Students</p>',
      '>Expert Instructors</p>',
      '>Quality Courses</p>',
      '>Success Rate</p>',
    ]) {
      expect(count(tight, label)).toBe(1)
    }
    // Category cards: 8 titles with their counts, each once (the ampersand
    // in "Cloud & DevOps" ships escaped through the expression).
    for (const [title, countText] of [
      ['Web Development', '156 courses'],
      ['Data Science', '98 courses'],
      ['UI/UX Design', '124 courses'],
      ['Business', '87 courses'],
      ['Digital Marketing', '76 courses'],
      ['Mobile Development', '64 courses'],
      ['Photography', '43 courses'],
    ]) {
      expect(count(tight, `>${title}</span>`)).toBe(1)
      expect(count(tight, `>${countText}</span>`)).toBe(1)
    }
    expect(count(tight, '>Cloud &amp; DevOps</span>')).toBe(1)
    expect(count(tight, '>112 courses</span>')).toBe(1)
    // Course cards.
    expect(count(tight, '>The Complete Web Development Bootcamp 2032</h3>')).toBe(1)
    expect(count(html, 'BESTSELLER')).toBe(2)
    expect(count(html, '55% OFF')).toBe(2)
    // Why-us + instructor cards.
    for (const feature of [
      '>Learn at Your Pace</h3>',
      '>Expert Instructors</h3>',
      '>Hands-on Projects</h3>',
      '>Certificates</h3>',
    ]) {
      expect(count(tight, feature)).toBe(1)
    }
    for (const person of [
      '>Sarah Johnson</h3>',
      '>Michael Chen</h3>',
      '>Emily Rodriguez</h3>',
      '>David Kim</h3>',
    ]) {
      expect(count(tight, person)).toBe(1)
    }
    for (const role of [
      'Senior Engineer at Google',
      'ML Engineer at Netflix',
      'Product Designer at Airbnb',
      'Cloud Architect at AWS',
    ]) {
      expect(count(flat, role)).toBe(1)
    }
    // Testimonials: each name once in figcaption + once in the alt text.
    for (const name of ['Alex Thompson', 'Sofia Martinez', 'James Wright']) {
      expect(count(html, name)).toBe(2)
    }
    // Pricing tiers.
    for (const tier of ['>Free</h3>', '>Pro</h3>', '>Team</h3>']) {
      expect(count(tight, tier)).toBe(1)
    }
    // CTA band prose.
    expect(count(flat, 'Join 50,000+ students already learning on Coursely today.')).toBe(1)
    expect(count(flat, 'No credit card required. 7-day free Pro trial. Cancel anytime.')).toBe(1)
    // Footer columns + cookie notice + copyright.
    for (const heading of ['>Categories</h3>', '>Company</h3>', '>Support</h3>']) {
      expect(count(tight, heading)).toBe(1)
    }
    expect(count(flat, 'We use cookies to improve your experience on our site.')).toBe(1)
    expect(count(tight, `>© ${new Date().getFullYear()} Coursely. All rights reserved.</p>`)).toBe(
      1,
    )
    // Brand chrome: navbar island + footer home links.
    expect(count(html, 'aria-label="Coursely home"')).toBe(2)
    // Provenance: the source site's name/slug never ship — and never
    // appear in this file either (assembled from parts, so even the test
    // carries no literal provenance string; docs/conventions.md).
    const sourceStrings = ['color' + 'lib', 'learn' + 'hub']
    const lower = flat.toLowerCase()
    for (const source of sourceStrings) {
      expect(count(lower, source)).toBe(0)
    }
  })

  it('ships the seeded placeholder photos with the reference loading hint', () => {
    // 4 course thumbnails + 4 instructor avatars + 4 course instructor
    // avatars + 3 testimonial avatars — all lazy, none eager.
    expect(html.match(/<img/g)).toHaveLength(15)
    expect(count(html, 'loading="lazy"')).toBe(15)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'picsum.photos/seed/coursely-')).toBe(15)
    expect(count(html, '/400/225')).toBe(4)
    expect(count(html, '/32/32')).toBe(4)
    expect(count(html, '/96/96')).toBe(4)
    expect(count(html, '/48/48')).toBe(3)
    // No copied assets: no picture elements, no preloads.
    expect(count(html, '<picture')).toBe(0)
    expect(count(html, 'preload')).toBe(0)
  })

  it('escapes entities exactly like the reference JSX', () => {
    // Five authored ampersands: "Cloud & DevOps" in the category card and
    // the course card, "Python & R" in the thumbnail alt and the card
    // title, and the Team tier's "Analytics & reporting" feature — all
    // ship through escaping expressions.
    expect(count(html, '&amp;')).toBe(5)
    expect(count(html, 'Cloud &amp; DevOps')).toBe(2)
    expect(count(html, 'Python &amp; R')).toBe(2)
    expect(count(html, 'Analytics &amp; reporting')).toBe(1)
    // 12 from the two island opts JSONs (2 × 6).
    expect(count(html, '&quot;')).toBe(12)
    expect(count(html, '&#39;')).toBe(0)
    // The authored testimonial quotes.
    expect(count(html, '&ldquo;')).toBe(3)
    expect(count(html, '&rdquo;')).toBe(3)
  })

  it('carries the brand tokens and fonts in the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(0)
    // The full indigo ramp ships (the app's `@theme static` block).
    expect(count(css, '#eef2ff')).toBe(1)
    expect(count(css, '#4f46e5')).toBe(2)
    expect(count(css, '#4338ca')).toBe(1)
    expect(count(css, '#312e81')).toBe(3)
    // Both reference typefaces ride the sheet.
    expect(count(css, 'Inter')).toBe(1)
    expect(count(css, 'Plus Jakarta Sans')).toBe(1)
    // Class-based dark rules are active (the toggle flips `.dark`).
    expect(css.split('.dark\\:').length - 1).toBeGreaterThan(0)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(tight, 'More templates at <a')).toBe(1)
    expect(count(tight, 'More templates at<a')).toBe(0)
    expect(count(html, '>Component Dock</a>')).toBe(1)
  })
})
