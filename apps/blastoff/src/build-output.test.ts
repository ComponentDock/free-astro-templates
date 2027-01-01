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
    expect(html).toContain('<title>Blastoff — Startup Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a startup landing template')).toBe(1)
    expect(count(flat, 'min-h-screen')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // hero, stats, features, how-it-works, integrations, pricing,
    // testimonials, faq, waitlist — the footer is a <footer>.
    expect(html.match(/<section[ >]/g)).toHaveLength(9)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(flat, 'Ship products <span')).toBe(1)
    expect(count(tight, '>10x faster</span></h1>')).toBe(1)
    // features, how-it-works, integrations, pricing (island),
    // testimonials (island), faq (island), waitlist — the hero owns the
    // only h1, the stats band has none.
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    for (const heading of [
      '>Everything you need to ship</h2>',
      '>From idea to production in minutes</h2>',
      '>Works with your favorite tools</h2>',
      '>Simple, transparent pricing</h2>',
      '>Trusted by fast-moving startups</h2>',
      '>Frequently Asked Questions</h2>',
      '>Ready to launch faster?</h2>',
    ]) {
      expect(count(tight, heading)).toBe(1)
    }
    // features 6 + how-it-works 3 + pricing island 3 + faq island 4 +
    // footer columns 4 (Product / Resources / Company / Stay Updated).
    expect(html.match(/<h3[ >]/g)).toHaveLength(20)
    expect(html.match(/<h4[ >]/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5[ >]/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6[ >]/g) ?? []).toHaveLength(0)
    // pricing island 3 + footer 3.
    expect(html.match(/<ul[ >]/g)).toHaveLength(6)
    // pricing island 10 (3 + 4 + 3) + footer 12.
    expect(html.match(/<li[ >]/g)).toHaveLength(22)
    // The single carousel figure + blockquote.
    expect(html.match(/<figure[ >]/g)).toHaveLength(1)
    expect(html.match(/<blockquote[ >]/g)).toHaveLength(1)
    // One stylesheet with one family + both preconnects; a single family
    // means no `&family=` separator, and the lone `&display=swap` keeps
    // its raw form (raw `&amp;display` never ships).
    expect(count(html, 'https://fonts.googleapis.com')).toBe(2)
    expect(count(html, 'https://fonts.gstatic.com')).toBe(1)
    expect(count(html, 'Manrope')).toBe(1)
    expect(count(html, '&family=')).toBe(0)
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
      '_astro/StatsBand.',
      '_astro/Pricing.',
      '_astro/Testimonials.',
      '_astro/Faq.',
      '_astro/NewsletterForm.',
    ]) {
      expect(count(html, island)).toBe(1)
    }
    // Island names in the opts JSON (`&quot;`-escaped): 6 × 6 = 36 of the
    // document's 36 `&quot;`.
    for (const name of [
      'Navbar',
      'StatsBand',
      'Pricing',
      'Testimonials',
      'Faq',
      'NewsletterForm',
    ]) {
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
    // The Moon path ships once; the Sun's centre circle never does (light
    // state) — the `cx="12" cy="12" r="4"` discriminator stays at zero
    // even though the Team Collaboration glyph carries an r="4" circle.
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // StatsBand: zeroed SSR values (single text nodes — no React comment
    // separators inside the formatted strings).
    expect(count(html, 'aria-label="Key statistics"')).toBe(1)
    expect(count(tight, '>0+</p>')).toBe(1)
    expect(count(tight, '>0.0%</p>')).toBe(1)
    expect(count(tight, '>$0.0M</p>')).toBe(1)
    expect(count(tight, '>0.0</p>')).toBe(1)
    expect(count(tight, '>Active Users</p>')).toBe(1)
    // The hero row owns the finished values: '2,000+' also appears in the
    // badge and the waitlist note; '4.9' ships exactly once (hero).
    expect(count(html, '4.9')).toBe(1)
    // Pricing: monthly SSR state.
    expect(count(html, 'role="switch"')).toBe(1)
    expect(count(html, 'aria-label="Toggle yearly billing"')).toBe(1)
    expect(count(html, 'aria-checked="false"')).toBe(1)
    expect(count(html, 'aria-checked="true"')).toBe(0)
    expect(count(html, '$<!-- -->0')).toBe(1)
    expect(count(html, '$<!-- -->49')).toBe(1)
    expect(count(html, '$<!-- -->149')).toBe(1)
    expect(count(html, '$<!-- -->468')).toBe(0)
    expect(count(html, '$<!-- -->1428')).toBe(0)
    expect(count(html, '/<!-- -->mo')).toBe(3)
    expect(count(html, '/<!-- -->year')).toBe(0)
    expect(count(html, 'Most Popular')).toBe(1)
    expect(count(html, 'Save 20%')).toBe(1)
    // Testimonials: slide 1 with the first dot active.
    expect(count(flat, 'We went from idea to production')).toBe(1)
    expect(count(html, 'Alex Rivera')).toBe(1)
    expect(count(html, 'CTO<!-- --> · <!-- -->NexaFlow')).toBe(1)
    expect(count(html, 'aria-label="Testimonial 1 of 6"')).toBe(1)
    expect(count(html, 'aria-label="Previous testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Next testimonial"')).toBe(1)
    expect(count(html, 'bg-primary-600 dark:bg-primary-400')).toBe(1)
    // 5 inactive dots + the pricing switch's off-state track.
    expect(count(html, 'bg-gray-300 dark:bg-gray-700')).toBe(6)
    // FAQ: first answer open, three closed (+ the navbar hamburger makes
    // four aria-expanded=false).
    expect(count(html, 'aria-expanded="false"')).toBe(4)
    expect(count(html, 'aria-expanded="true"')).toBe(1)
    expect(count(html, 'rotate-180')).toBe(1)
    expect(count(html, 'role="region"')).toBe(4)
    expect(count(html, 'aria-controls="faq-panel-')).toBe(4)
    expect(count(html, 'id="faq-panel-0"')).toBe(1)
    // Newsletter: the form ships, the confirmation is client-only.
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
    expect(count(html, 'novalidate')).toBe(0)
  })

  it('anchors every section and matches the reference anchor census', () => {
    for (const id of [
      'home',
      'features',
      'how-it-works',
      'pricing',
      'testimonials',
      'faq',
      'integrations',
      'waitlist',
      'contact',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // navbar logo + footer brand + 2 socials + 12 column links + 3 legal.
    expect(count(html, 'href="#home"')).toBe(19)
    // Blog + Changelog (desktop + drawer) — the reference's decorative
    // dead anchors.
    expect(count(html, 'href="#"')).toBe(4)
    // About + Features, desktop + drawer.
    expect(count(html, 'href="#features"')).toBe(4)
    // navbar link + drawer + hero "See it in action".
    expect(count(html, 'href="#how-it-works"')).toBe(3)
    // navbar link + drawer only — every tier CTA points at the waitlist.
    expect(count(html, 'href="#pricing"')).toBe(2)
    expect(count(html, 'href="#testimonials"')).toBe(2)
    expect(count(html, 'href="#faq"')).toBe(2)
    expect(count(html, 'href="#integrations"')).toBe(2)
    // navbar Contact + drawer + the waitlist button.
    expect(count(html, 'href="#contact"')).toBe(3)
    // nav CTAs (2) + hero Join + 3 tier CTAs.
    expect(count(html, 'href="#waitlist"')).toBe(6)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
  })

  it('ships the reference copy, CTAs and provenance-clean branding', () => {
    expect(count(flat, 'Now in Beta — 2,000+ on the waitlist')).toBe(1)
    expect(count(tight, '>Join the Waitlist</a>')).toBe(1)
    expect(count(tight, '</svg>See it in action')).toBe(1)
    // nav desktop + drawer + the waitlist band button.
    expect(count(tight, '>Get Early Access</a>')).toBe(3)
    expect(count(tight, '>Start for Free</a>')).toBe(1)
    expect(count(tight, '>Get Started</a>')).toBe(2)
    // Hero stat row: Beta Users appears once; Uptime/Raised/Rating each
    // appear twice (hero row + the counters band's labels).
    expect(count(html, 'Beta Users')).toBe(1)
    expect(count(html, 'Uptime')).toBe(2)
    expect(count(html, 'Raised')).toBe(2)
    expect(count(html, 'Rating')).toBe(2)
    expect(count(html, '$2.5M')).toBe(1)
    // Integrations: 8 Connected badges + "Connect the tools…" prose.
    expect(count(html, '</svg>Connected')).toBe(8)
    // How It Works steps.
    for (const step of ['>Connect</h3>', '>Build</h3>', '>Deploy</h3>']) {
      expect(count(tight, step)).toBe(1)
    }
    // Feature cards.
    for (const feature of [
      '>CI/CD Pipeline</h3>',
      '>Real-time Analytics</h3>',
      '>Team Collaboration</h3>',
      '>Auto-scaling</h3>',
      '>Security First</h3>',
      '>Developer API</h3>',
    ]) {
      expect(count(tight, feature)).toBe(1)
    }
    // Integration names, each once as the card label.
    for (const tool of ['GitHub', 'GitLab', 'Slack', 'AWS', 'Vercel', 'Docker', 'Jira', 'Figma']) {
      expect(count(html, `>${tool}</span>`)).toBe(1)
    }
    // Footer columns + waitlist note + legal.
    expect(count(tight, '>Product</h3>')).toBe(1)
    expect(count(tight, '>Resources</h3>')).toBe(1)
    expect(count(tight, '>Company</h3>')).toBe(1)
    expect(count(tight, '>Stay Updated</h3>')).toBe(1)
    expect(
      count(flat, 'Join 2,000+ developers already on the waitlist. No credit card required.'),
    ).toBe(1)
    expect(count(tight, `>© ${new Date().getFullYear()} Blastoff. All rights reserved.</p>`)).toBe(
      1,
    )
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
    expect(count(tight, '>Style Guide</a>')).toBe(1)
    // Brand chrome: navbar + footer home links, the two social marks.
    expect(count(html, 'aria-label="Blastoff home"')).toBe(2)
    expect(count(html, 'aria-label="GitHub"')).toBe(1)
    expect(count(html, 'aria-label="LinkedIn"')).toBe(1)
    // Provenance: the source site's name/slug never ship — and never
    // appear in this file either (assembled from parts, so even the test
    // carries no literal provenance string; docs/conventions.md).
    const sourceStrings = ['color' + 'lib', 'launch' + 'pad']
    const lower = flat.toLowerCase()
    for (const source of sourceStrings) {
      expect(count(lower, source)).toBe(0)
    }
  })

  it('ships the seeded placeholder photo with the reference loading hint', () => {
    expect(html.match(/<img/g)).toHaveLength(1)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'picsum.photos/seed/blastoff-1/1200/675')).toBe(1)
    // No copied assets: no picture elements, no preloads.
    expect(count(html, '<picture')).toBe(0)
    expect(count(html, 'preload')).toBe(0)
  })

  it('escapes entities exactly like the reference JSX', () => {
    // One authored ampersand: the Scale tier's "SLA & SSO" feature.
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, 'SLA &amp; SSO')).toBe(1)
    // 36 from the six island opts JSONs (6 × 6).
    expect(count(html, '&quot;')).toBe(36)
    expect(count(html, '&#39;')).toBe(0)
  })

  it('carries the brand tokens and fonts in the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(0)
    // The full indigo ramp ships (the app's `@theme static` block).
    expect(count(css, '#eef2ff')).toBe(1)
    expect(count(css, '#4f46e5')).toBe(3)
    expect(count(css, '#4338ca')).toBe(1)
    expect(count(css, '#312e81')).toBe(2)
    // Manrope rides the sheet; the shared Inter default is replaced away.
    expect(count(css, 'Manrope')).toBe(1)
    expect(count(css, 'Inter')).toBe(0)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(tight, 'More templates at <a')).toBe(1)
    expect(count(tight, 'More templates at<a')).toBe(0)
    expect(count(html, '>Component Dock</a>')).toBe(1)
  })
})
