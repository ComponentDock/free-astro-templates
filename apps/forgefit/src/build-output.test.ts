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
    expect(html).toContain('<title>Forgefit — Fitness Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a fitness center template')).toBe(1)
    expect(count(flat, 'min-h-screen')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // hero, counters, programs, schedule, trainers, pricing, testimonials,
    // faq, cta — the footer is a <footer>.
    expect(html.match(/<section[ >]/g)).toHaveLength(9)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(tight, 'Push Beyond Your <span')).toBe(1)
    expect(count(tight, '>Limits</span></h1>')).toBe(1)
    // programs, schedule, trainers, pricing (island), testimonials (island),
    // faq (island), cta — the hero owns the only h1, counters has none.
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    for (const heading of [
      '>Training Programs for Every Goal</h2>',
      ">This Week's Classes</h2>",
      '>Expert Trainers</h2>',
      '>Choose Your Plan</h2>',
      '>Real Results, Real People</h2>',
      '>Frequently Asked Questions</h2>',
      '>Your Transformation Starts Today</h2>',
    ]) {
      expect(count(tight, heading)).toBe(1)
    }
    // programs 6 + schedule days 5 + trainers 4 + pricing island 3 + faq
    // island 5 + footer columns 4 (3 + Stay Updated).
    expect(html.match(/<h3[ >]/g)).toHaveLength(27)
    expect(html.match(/<h4[ >]/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5[ >]/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6[ >]/g) ?? []).toHaveLength(0)
    // schedule 5 + pricing island 3 + footer 3.
    expect(html.match(/<ul[ >]/g)).toHaveLength(11)
    // schedule 25 + pricing island 16 + footer 12.
    expect(html.match(/<li[ >]/g)).toHaveLength(53)
    // The single carousel figure.
    expect(html.match(/<figure[ >]/g)).toHaveLength(1)
    expect(html.match(/<blockquote[ >]/g)).toHaveLength(1)
    // One stylesheet with two families + both preconnects; the href keeps
    // its raw `&family=` separator (raw `&amp;family=` form = 0).
    expect(count(html, 'https://fonts.googleapis.com')).toBe(2)
    expect(count(html, 'https://fonts.gstatic.com')).toBe(1)
    expect(count(html, 'Space+Grotesk')).toBe(1)
    expect(count(html, 'DM+Sans')).toBe(1)
    expect(count(html, '&family=')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
  })

  it('ships exactly six client:load islands, each SSR-rendered', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(6)
    expect(count(html, 'client="load"')).toBe(6)
    expect(count(html, 'props="{}"')).toBe(6)
    expect(count(html, 'component-export="default"')).toBe(6)
    expect(count(html, 'opts="')).toBe(6)
    expect(count(html, ' ssr ')).toBe(6)
    // Nothing stateful has run at build time.
    expect(count(html, 'role="status"')).toBe(0)
    // One referenced chunk per island.
    for (const island of [
      '_astro/Navbar.',
      '_astro/Counters.',
      '_astro/Pricing.',
      '_astro/Testimonials.',
      '_astro/Faq.',
      '_astro/NewsletterForm.',
    ]) {
      expect(count(html, island)).toBe(1)
    }
    // Island names in the opts JSON (`&quot;`-escaped): 6 × 6 = 36 of the
    // document's 38 `&quot;` (the other two are the carousel quote marks).
    for (const name of ['Navbar', 'Counters', 'Pricing', 'Testimonials', 'Faq', 'NewsletterForm']) {
      expect(count(html, `&quot;name&quot;:&quot;${name}&quot;`)).toBe(1)
    }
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
    // Moon path ships once; the Sun's r="4" circle never does (light state).
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'r="4"')).toBe(0)
    // Counters: zeroed SSR values (React text-node separators intact).
    expect(count(html, 'aria-label="Gym statistics"')).toBe(1)
    expect(count(html, '0<!-- -->+</p>')).toBe(3)
    expect(count(tight, '>0</p>')).toBe(1)
    // The only `5,000+` <p> ships from the hero stat row — the counters
    // band itself is zeroed at build time.
    expect(count(tight, '>5,000+</p>')).toBe(1)
    expect(count(tight, '>24/7</p>')).toBe(1)
    // Pricing: monthly SSR state.
    expect(count(html, 'role="switch"')).toBe(1)
    expect(count(html, 'aria-label="Toggle annual billing"')).toBe(1)
    expect(count(html, 'aria-checked="false"')).toBe(1)
    expect(count(html, 'aria-checked="true"')).toBe(0)
    expect(count(html, '$<!-- -->29')).toBe(1)
    expect(count(html, '$<!-- -->59')).toBe(1)
    expect(count(html, '$<!-- -->99')).toBe(1)
    expect(count(html, '$<!-- -->276')).toBe(0)
    expect(count(tight, 'Billed monthly</p>')).toBe(3)
    expect(count(html, 'Billed annually')).toBe(0)
    expect(count(html, 'Most Popular')).toBe(1)
    expect(count(html, 'Save 20%')).toBe(1)
    // Testimonials: slide 1 with the first dot active.
    expect(count(tight, '>Rachel Kim</p>')).toBe(1)
    expect(count(html, 'Rachel Kim')).toBe(2) // figcaption + first dot label
    expect(count(html, 'Show testimonial from')).toBe(6)
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'aria-current="false"')).toBe(5)
    // FAQ: first answer open, four closed.
    expect(count(html, 'aria-expanded="false"')).toBe(5) // 4 FAQ + hamburger
    expect(count(html, 'aria-expanded="true"')).toBe(1)
    expect(count(html, 'rotate-180')).toBe(1)
    expect(count(html, 'role="region"')).toBe(5)
    expect(count(html, 'aria-controls="faq-panel-')).toBe(5)
    expect(count(html, 'id="faq-panel-0"')).toBe(1)
    // Newsletter: the form ships, the confirmation is client-only.
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
    expect(count(html, 'novalidate')).toBe(0)
  })

  it('anchors every section and matches the reference anchor census', () => {
    for (const id of ['home', 'programs', 'schedule', 'trainers', 'pricing', 'faq', 'contact']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'href="#home"')).toBe(22)
    // Blog (desktop + drawer) — the reference's decorative dead anchors.
    expect(count(html, 'href="#"')).toBe(2)
    expect(count(html, 'href="#pricing"')).toBe(9)
    expect(count(html, 'href="#programs"')).toBe(3)
    expect(count(html, 'href="#trainers"')).toBe(11)
    expect(count(html, 'href="#schedule"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(3)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
  })

  it('ships the reference copy, CTAs and provenance-clean branding', () => {
    expect(count(html, 'Now Open 24/7')).toBe(1)
    expect(count(tight, '>Start Free Trial</a>')).toBe(4) // hero + 3 tiers
    expect(count(tight, '>Join Now</a>')).toBe(2) // desktop + drawer
    expect(count(tight, '>View Programs</a>')).toBe(1)
    expect(count(tight, '</svg>Watch Demo')).toBe(1)
    expect(count(tight, '>Claim Free Week</a>')).toBe(1)
    expect(count(tight, '</svg>Talk to a Trainer')).toBe(1)
    expect(count(tight, '>Programs</p>')).toBe(1) // section eyebrow
    expect(count(tight, '>Programs</h3>')).toBe(1) // footer column
    expect(count(tight, '>Stay Updated</h3>')).toBe(1)
    expect(count(flat, 'Get the latest fitness tips')).toBe(1)
    expect(count(tight, '>5,000+</p>')).toBe(1) // hero stat row
    expect(count(html, 'Forgefit app access')).toBe(1)
    expect(count(html, 'aria-label="Forgefit home"')).toBe(2) // navbar + footer
    expect(count(html, ' aria-label="Twitter"')).toBe(1) // footer social
    expect(count(html, 'aria-label="Instagram"')).toBe(1)
    expect(count(html, 'aria-label="YouTube"')).toBe(1)
    expect(count(html, 'on Twitter')).toBe(4) // trainer overlays
    expect(count(html, 'on Instagram')).toBe(4)
    expect(count(tight, '>Marcus Johnson</h3>')).toBe(1)
    expect(count(html, 'Marcus Johnson')).toBe(4) // h3 + alt + 2 labels
    expect(count(tight, '>© 2026 Forgefit. All rights reserved.</p>')).toBe(1)
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    expect(count(tight, '>Style Guide</a>')).toBe(1)
    // Provenance: the source site's name/domain never ship — and never
    // appear in this file either (assembled from parts, so even the test
    // carries no literal provenance string; docs/conventions.md).
    const sourceStrings = ['color' + 'lib', 'iron' + 'forge']
    const lower = flat.toLowerCase()
    for (const source of sourceStrings) {
      expect(count(lower, source)).toBe(0)
    }
  })

  it('ships the seeded placeholder photos with reference loading hints', () => {
    expect(html.match(/<img/g)).toHaveLength(5)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(4)
    expect(count(html, 'picsum.photos/seed/forgefit-1/1920/1080')).toBe(1)
    expect(count(html, 'picsum.photos/seed/forgefit-trainer-1/600/700')).toBe(1)
    expect(count(html, 'picsum.photos/seed/forgefit-trainer-4/600/700')).toBe(1)
    expect(count(html, 'alt="" aria-hidden="true"')).toBe(1)
    // No copied assets: no picture elements, no preloads.
    expect(count(html, '<picture')).toBe(0)
    expect(count(html, 'preload')).toBe(0)
  })

  it('escapes entities exactly like the reference JSX', () => {
    // 15 authored/interpolated ampersands (programs titles, schedule names,
    // trainer alt/specialties, three pricing features).
    expect(count(html, '&amp;')).toBe(15)
    expect(count(html, 'Yoga &amp; Flexibility')).toBe(3)
    expect(count(html, 'Boxing &amp; MMA')).toBe(3)
    expect(count(html, 'Stretch &amp; Recover')).toBe(1)
    expect(count(html, 'Strength &amp; Power')).toBe(1)
    expect(count(html, 'Strength &amp; Conditioning')).toBe(2)
    // 36 from the six island opts JSONs + 2 carousel quote marks.
    expect(count(html, '&quot;')).toBe(38)
    expect(count(tight, '&quot;<!-- -->I lost 30 pounds')).toBe(1)
    expect(count(html, '&#39;')).toBe(0)
    // The .astro literal heading keeps its raw apostrophe (JSX does too).
    expect(count(tight, ">This Week's Classes</h2>")).toBe(1)
    expect(count(html, 'This Week&#39;s')).toBe(0)
  })

  it('carries the brand tokens and fonts in the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(0)
    // The full orange ramp ships (the app's `@theme static` block).
    expect(count(css, '#fff7ed')).toBe(1)
    expect(count(css, '#ea580c')).toBe(5)
    expect(count(css, '#f97316')).toBe(3)
    expect(count(css, '#c2410c')).toBe(1)
    expect(count(css, '#7c2d12')).toBe(2)
    // The shared indigo primary is re-declared away 1:1 by the brand scale.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // Fonts: both families present, the shared Inter absent.
    expect(count(css, 'Space Grotesk')).toBe(1)
    expect(count(css, 'DM Sans')).toBe(1)
    expect(count(css, 'Inter')).toBe(0)
    // The hero badge pulse + display utility ride the shipped CSS.
    expect(count(css, 'animate-pulse')).toBeGreaterThan(0)
    expect(count(css, 'font-display')).toBeGreaterThan(0)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(tight, 'More templates at <a')).toBe(1)
    expect(count(tight, 'More templates at<a')).toBe(0)
    expect(count(html, '>Component Dock</a>')).toBe(1)
  })
})
