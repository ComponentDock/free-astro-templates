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
 * a scratch census script before this file was written.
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
    expect(html).toContain('<title>Zenith — SaaS Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a SaaS product landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // home, features, pricing, testimonials, cta (5 sections; the footer
    // is a <footer> and the navbar is the island header).
    expect(html.match(/<section[ >]/g)).toHaveLength(5)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'features',
      'pricing',
      'testimonials',
      'cta',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(flat, 'Build better products,')).toBe(1)
    expect(count(flat, 'faster than ever')).toBe(1)
    expect(count(flat, 'New with AI-powered automation')).toBe(1)
    // 4 section headings + the 4 footer column headings.
    expect(html.match(/<h2[ >]/g)).toHaveLength(4)
    // 6 feature cards + 3 pricing tiers + 4 footer headings.
    expect(html.match(/<h3[ >]/g)).toHaveLength(13)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Everything you need to ship faster',
      'Simple, transparent pricing',
      'Loved by teams worldwide',
      'Ready to transform your workflow?',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Workflow Automation',
      'Real-time Collaboration',
      'Advanced Analytics',
      'Enterprise Security',
      'API &amp; Integrations',
      '24/7 Support',
      'Starter',
      'Pro',
      'Enterprise',
      'Product',
      'Company',
      'Legal',
      'Stay Updated',
    ])
  })

  it('ships exactly three client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, 'component-export="default"')).toBe(3)
    // One named chunk per island (plus the shared React runtime chunk).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Pricing.')).toBe(1)
    expect(count(html, '/_astro/NewsletterForm.')).toBe(1)
    expect(count(html, '/_astro/client.')).toBe(3)
    // Three opts JSONs × 6 escaped quotes each; no authored &quot; anywhere.
    expect(count(html, '&quot;')).toBe(18)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'Thanks for subscribing!')).toBe(0)
    // The hamburger ships closed, the drawer hidden, light mode ships.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0) // no Sun circle
    // The billing switch SSRs monthly with every price un-repriced.
    expect(count(flat, 'role="switch"')).toBe(1)
    expect(count(flat, 'aria-checked="false"')).toBe(1)
    expect(count(flat, 'aria-checked="true"')).toBe(0)
    expect(count(flat, 'Billed monthly')).toBe(3)
    expect(count(flat, 'Billed annually')).toBe(0)
    // React SSR splits the interpolated price: `$<!-- -->29`.
    expect(count(flat, '$<!-- -->29')).toBe(1)
    expect(count(flat, '$<!-- -->79')).toBe(1)
    expect(count(flat, '$<!-- -->199')).toBe(1)
    expect(count(flat, '$<!-- -->23')).toBe(0)
    expect(count(flat, '$<!-- -->63')).toBe(0)
    expect(count(flat, '$<!-- -->159')).toBe(0)
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Save 20%')).toBe(1)
    // The newsletter ships its unsubmitted form.
    expect(count(flat, 'Enter your email')).toBe(1)
    expect(count(flat, '>Subscribe')).toBe(1)
    expect(count(html, 'required')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island
    expect(count(flat, 'Zenith home')).toBe(2) // navbar + footer brand
    expect(count(flat, '>Zenith<')).toBe(3) // navbar + dashboard sidebar + footer
    expect(count(flat, '>Get Started<')).toBe(2) // desktop + drawer
    expect(count(flat, 'Skip to main content')).toBe(1)
    for (const label of [
      'Features',
      'Pricing',
      'Testimonials',
      'Resources',
      'Documentation',
      'Blog',
      'Help Center',
      'Contact',
    ]) {
      expect(tight).toContain(`>${label}</a>`)
    }
    // Hero
    expect(count(flat, 'The all-in-one platform that helps teams ship quality software')).toBe(1)
    expect(count(flat, 'Start free trial')).toBe(2) // hero + CTA band
    expect(count(flat, 'Watch demo')).toBe(1)
    expect(count(flat, '10k+')).toBe(1)
    expect(count(flat, '99.9%')).toBe(2) // stat + the dashboard uptime note
    expect(count(flat, '50+')).toBe(2) // stat + the features blurb
    expect(count(flat, '4.9★')).toBe(1)
    expect(count(flat, 'Active users')).toBe(2) // sr-only dt + visible label
    expect(count(flat, 'Uptime SLA')).toBe(2)
    expect(count(flat, 'User rating')).toBe(2)
    expect(count(flat, 'Product dashboard preview')).toBe(1)
    expect(count(flat, '$24,563')).toBe(1)
    expect(count(flat, '1,234')).toBe(1)
    expect(count(flat, '98.5%')).toBe(1)
    expect(count(flat, 'Monthly growth')).toBe(1)
    // Features
    expect(count(flat, 'Everything you need to ship faster')).toBe(1)
    expect(count(flat, 'Workflow Automation')).toBe(1)
    expect(count(flat, 'Enterprise Security')).toBe(1)
    expect(count(flat, 'API &amp; Integrations')).toBe(1)
    expect(count(flat, '24/7 Support')).toBe(1)
    // Pricing island
    expect(count(flat, 'Simple, transparent pricing')).toBe(1)
    expect(count(flat, 'All plans include a 14-day free trial')).toBe(1)
    // Testimonials (static — no carousel in the reference)
    expect(count(flat, 'Loved by teams worldwide')).toBe(1)
    expect(count(flat, 'Sarah Chen')).toBe(1)
    expect(count(flat, 'Marcus Johnson')).toBe(1)
    expect(count(flat, 'Emily Rodriguez')).toBe(1)
    expect(count(flat, '5 out of 5 stars')).toBe(3)
    // CTA band
    expect(count(flat, 'Ready to transform your workflow?')).toBe(1)
    expect(count(flat, 'Join thousands of teams already using Zenith')).toBe(1)
    expect(count(flat, '>Contact sales<')).toBe(2) // Enterprise tier + CTA band
    // Footer
    expect(count(flat, 'The modern platform for scaling your business')).toBe(1)
    expect(count(flat, 'Stay Updated')).toBe(1)
    expect(count(flat, '© 2026 Zenith. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit keeps its authored inline space (Astro trims newline-only
    // whitespace between tags — see the sentient iteration's disclosure).
    expect(count(tight, '>More templates at <a')).toBe(1)
    expect(count(tight, '>More templates at<a')).toBe(0)
  })

  it('ships no photographs and only the reference anchors', () => {
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    // The reference carries no dead `#` anchors: the footer links are
    // generated `#slug` anchors and the nav links name real sections.
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="#home"')).toBe(7) // nav + footer brand + 3 socials + 2 legal
    expect(count(html, 'href="#features"')).toBe(7) // nav ×3 ×2 + footer Product
    expect(count(html, 'href="#pricing"')).toBe(7) // nav ×2 + CTA ×2 + hero + CTA band + footer
    expect(count(html, 'href="#testimonials"')).toBe(4) // Testimonials + Blog, desktop + drawer
    expect(count(html, 'href="#cta"')).toBe(7) // Help Center + Contact ×2 + 3 tier CTAs
    expect(count(html, 'href="#demo"')).toBe(1) // Watch demo (nothing carries #demo)
    expect(count(html, 'href="#contact"')).toBe(2) // CTA band + footer Company
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#integrations"')).toBe(1)
    expect(count(html, 'href="#changelog"')).toBe(1)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(1)
    expect(count(html, 'href="#careers"')).toBe(1)
    expect(count(html, 'href="#privacy"')).toBe(1)
    expect(count(html, 'href="#terms"')).toBe(1)
    expect(count(html, 'href="#security"')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'href="tel:')).toBe(0)
    // Entity census: one authored ampersand (the API & Integrations card),
    // three authored quote pairs, two expression-escaped apostrophes.
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, '&ldquo;')).toBe(3)
    expect(count(html, '&rdquo;')).toBe(3)
    expect(count(html, '“')).toBe(0)
    expect(count(html, '&#39;')).toBe(2)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(flat, "'")).toBe(0)
    // The credit link is the only external href.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
  })

  it('ships the scroll-reveal wiring the reference animates with', () => {
    // 18 static Reveal.astro blocks + the `[data-reveal]` selector inside
    // the inlined page script = 19 hits.
    expect(count(html, 'data-reveal')).toBe(19)
    // 18 static blocks + the Pricing island's 4 React Reveal wrappers.
    expect(count(html, 'translate-y-6 opacity-0')).toBe(22)
    expect(count(html, 'translate-y-0 opacity-100')).toBe(0)
    // 12 static delays (Hero 5 + Features 5 + Testimonials 2 — index 0
    // renders no delay) + 2 island delays (React SSR, no space after `:`).
    expect(count(html, 'transition-delay:')).toBe(14)
    expect(count(html, 'transition-delay: 100ms')).toBe(3) // static ×3
    expect(count(html, 'transition-delay:100ms')).toBe(1) // island card
    expect(count(html, 'transition-delay:200ms')).toBe(1) // island card
    // The page script's selector (minified to backticks) — exactly one.
    expect(count(html, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The violet ramp is declared `static`, so it survives Tailwind's
    // pruning even where no class references it.
    expect(count(css, '#7c3aed')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#6d28d9')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#5b21b6')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#f5f3ff')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#ede9fe')).toBeGreaterThanOrEqual(1)
    // The headline gradient's cyan endpoint ships too.
    expect(count(css, '#06b6d4')).toBeGreaterThanOrEqual(1)
    // The shared indigo default primary is fully re-declared away.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Inter')
    expect(count(css, '0 2px 12px')).toBeGreaterThanOrEqual(1) // shadow-soft
    expect(count(css, '.text-gradient')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'animate-ping')).toBeGreaterThanOrEqual(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // One Google Fonts link with the raw ampersand and two preconnects.
    expect(count(html, 'family=Inter:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('inlines the reference icon geometry (no icon package)', () => {
    // The Rocket brand tile ships in the navbar island + the footer.
    expect(count(html, 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5')).toBe(2)
    // Fifteen testimonial stars (3 cards × 5), seventeen pricing checks.
    expect(count(html, 'M11.525 2.295a.53.53 0 0 1 .95 0')).toBe(15)
    expect(count(html, 'M20 6 9 17l-5-5')).toBe(17)
    // Newsletter Send glyph and the hero's Play / ArrowRight.
    expect(count(html, 'M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1)
    expect(count(html, 'M5 5a2 2 0 0 1 3.008-1.728')).toBe(1)
    expect(count(html, 'M5 12h14')).toBe(1)
    // Static feature/hero icons.
    expect(count(html, 'M7 11v4a2 2 0 0 0 2 2h4')).toBe(1) // Workflow (features)
    expect(count(html, 'M3 3v16a2 2 0 0 0 2 2h16')).toBe(2) // BarChart3 hero + features
    expect(count(html, 'm9 12 2 2 4-4')).toBe(1) // ShieldCheck
    expect(
      count(html, 'M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z'),
    ).toBe(1)
    expect(count(html, 'M3 14h3a2 2 0 0 1 2 2v3')).toBe(1) // Headphones
    // Footer social brand marks.
    expect(count(html, 'M18.244 2.25h3.308l-7.227 8.26')).toBe(1)
    expect(count(html, 'M12 2C6.477 2 2 6.484 2 12.017')).toBe(1)
    expect(count(html, 'M20.447 20.452h-3.554v-5.569')).toBe(1)
    // Users circle (hero + features) and the Workflow rect bodies.
    expect(count(html, 'cx="9" cy="7" r="4"')).toBe(2)
    expect(count(html, 'width="8" height="8" x="13" y="13"')).toBe(1)
    expect(html.match(/<svg/g)).toHaveLength(50)
  })
})
