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
  /** the bundled reveal script */
  let pageScript = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
    const moduleScript = html.match(/<script type="module">([\s\S]*?)<\/script>/)
    pageScript = moduleScript?.[1] ?? ''
  }, 240_000)

  it('exports the static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Sentient — AI Platform Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'an AI platform template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // Skip link.
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(tight, '>Skip to main content</a>')).toBe(1)
    // hero, capabilities, how-it-works, use-cases, pricing, developers,
    // testimonials, faq, cta + the footer's newsletter section; the stats
    // strip is a section too — 11 in total (the footer itself is a
    // <footer>).
    expect(html.match(/<section[ >]/g)).toHaveLength(11)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    // 8 section headings + 3 footer columns + "Stay Updated".
    expect(html.match(/<h2[ >]/g)).toHaveLength(12)
    // capabilities 6 + steps 3 + use cases 4 + tiers 3 + developers 4 +
    // faq 5.
    expect(html.match(/<h3[ >]/g)).toHaveLength(25)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'AI That Actually Works',
      'From Data to Intelligence in Minutes',
      'AI for Every Industry',
      'Usage-based pricing that scales',
      'Built by Developers, for Developers',
      'Trusted by AI-first teams',
      'Frequently Asked Questions',
      'The Future of AI is Here',
      'Product',
      'Resources',
      'Company',
      'Stay Updated',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Natural Language Processing',
      'Computer Vision',
      'Predictive Analytics',
      'Voice AI',
      'Code Generation',
      'Custom Models',
      'Connect Your Data',
      'Train &amp; Fine-tune',
      'Deploy &amp; Scale',
      'Healthcare',
      'Finance',
      'E-commerce',
      'Manufacturing',
      'Free',
      'Pro',
      'Enterprise',
      'SDKs in 8 Languages',
      'OpenAPI Spec',
      'Webhooks &amp; Streaming',
      '99.99% Uptime SLA',
      'How does the free trial work?',
      'Is my data secure?',
      'What are the API rate limits?',
      'Can I train custom models?',
      'Do you offer enterprise solutions?',
    ])
    // The stats strip's section carries no id, exactly like the reference.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'capabilities',
      'how-it-works',
      'use-cases',
      'pricing',
      'developers',
      'testimonials',
      'faq',
      'cta',
    ])
  })

  it('ships exactly seven client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(7)
    expect(count(html, 'client="load"')).toBe(7)
    expect(count(html, 'props="{}"')).toBe(7)
    expect(count(html, 'component-export="default"')).toBe(7)
    // One named chunk per island (plus the shared React runtime chunk).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Typewriter.')).toBe(1)
    expect(count(html, '/_astro/StatsStrip.')).toBe(1)
    expect(count(html, '/_astro/Pricing.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/NewsletterForm.')).toBe(1)
    // The Reveal / Glyph chunks are pulled by island JS only (0 HTML hits).
    expect(count(html, '/_astro/Reveal.')).toBe(0)
    expect(count(html, '/_astro/Glyph.')).toBe(0)
    // Seven opts JSONs × 6 escaped quotes each + the authored code-window
    // `&quot;` entities (hero 6 + developers 4).
    expect(count(html, '&quot;')).toBe(52)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'Thanks for subscribing')).toBe(0)
    expect(count(flat, 'billed annually')).toBe(0)
    // The hamburger ships closed, the drawer hidden, light mode ships.
    expect(count(flat, 'aria-expanded="false"')).toBe(6) // hamburger + 5 FAQ triggers
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(0) // no Sun circle
    // Pricing: monthly ships, `aria-checked="false"`, yearly state absent.
    expect(count(html, 'role="switch"')).toBe(1)
    expect(count(html, 'aria-checked="false"')).toBe(1)
    expect(count(html, 'aria-checked="true"')).toBe(0)
    expect(count(flat, 'billed monthly')).toBe(3)
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Save 20%')).toBe(1)
    // Stats strip SSRs its formatted zero values.
    expect(count(html, '>0K+<')).toBe(1)
    expect(count(html, '>0.00%<')).toBe(1)
    expect(count(html, '>0.0M+<')).toBe(1)
    expect(count(html, '>0.0<')).toBe(1)
    expect(count(html, 'data-counter=')).toBe(4)
    // FAQ: all collapsed, no answer panel ships.
    expect(count(html, 'rotate-180')).toBe(0)
    // Testimonials: SSR slide 1 with its controls.
    expect(count(flat, 'aria-live="polite"')).toBe(1)
    expect(count(html, 'aria-current=')).toBe(1)
    expect(count(flat, 'Go to slide')).toBe(6)
    expect(count(flat, 'Previous testimonial')).toBe(1)
    expect(count(flat, 'Dr. Sarah Chen')).toBe(2) // heading-less caption + alt
    // The typewriter ships its first phrase.
    expect(count(flat, 'in Half the Time')).toBe(1)
    expect(count(flat, 'at Any Scale')).toBe(0)
    expect(count(flat, 'Build Intelligent Apps')).toBe(1)
  })

  it('wires the static bands’ scroll-reveal (data-reveal + bundled script)', () => {
    // 29 static Reveal wrappers: hero 6 + capabilities 7 + how-it-works 4 +
    // use-cases 5 + developers 6 + cta 1.
    expect(count(html, '<div data-reveal')).toBe(29)
    // …plus the selector inside the one bundled page script = 30 total.
    expect(count(html, 'data-reveal')).toBe(30)
    expect(count(html, '<script type="module">')).toBe(1)
    expect(count(pageScript, '[data-reveal]')).toBe(1)
    expect(count(pageScript, 'translate-y-0')).toBe(1)
    expect(count(pageScript, 'IntersectionObserver')).toBe(2)
    // 29 static wrappers + 6 island-internal React Reveals SSR hidden.
    expect(count(flat, 'translate-y-6 opacity-0')).toBe(35)
    expect(count(flat, 'translate-y-0 opacity-100')).toBe(0) // nothing revealed yet
    // Authored delays, in document order (no-delay blocks ship none).
    expect([...html.matchAll(/transition-delay: (\d+)ms/g)].map((match) => match[1])).toEqual([
      '100',
      '200',
      '300',
      '400',
      '500',
      '100',
      '200',
      '100',
      '200',
      '100',
      '200',
      '100',
      '200',
      '300',
      '100',
      '100',
    ])
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island
    expect(count(flat, 'Sentient home')).toBe(2) // navbar island + footer brand
    expect(count(flat, 'Try Free')).toBe(2) // desktop + drawer
    expect(count(flat, '>How It Works</a>')).toBe(2) // desktop + drawer
    expect(count(flat, '>Use Cases</a>')).toBe(2)
    // Hero
    expect(count(flat, 'Powered by GPT-5 Architecture')).toBe(1)
    expect(count(flat, 'Start Building Free')).toBe(1)
    expect(count(flat, 'View Documentation')).toBe(1)
    expect(count(flat, 'Watch Demo')).toBe(1)
    expect(count(flat, '1M+')).toBe(1)
    expect(count(flat, '99.99% Uptime')).toBe(1)
    expect(count(flat, '10,000+')).toBe(1)
    expect(count(flat, 'api_example.py')).toBe(1)
    expect(count(html, 'aria-label="Python code example"')).toBe(1)
    // Capabilities / how-it-works / use-cases
    expect(count(flat, 'AI That Actually Works')).toBe(1)
    expect(count(flat, 'From Data to Intelligence in Minutes')).toBe(1)
    expect(count(flat, 'AI for Every Industry')).toBe(1)
    expect(count(flat, 'Voice AI')).toBe(1)
    expect(count(flat, 'Custom Models')).toBe(1) // the capability card (the Enterprise tier ships "Custom models")
    // Pricing
    expect(count(flat, 'Usage-based pricing that scales')).toBe(1)
    expect(count(flat, 'Start Pro Trial')).toBe(1)
    expect(count(flat, 'Contact Sales')).toBe(1)
    expect(count(flat, 'Start Free')).toBe(2) // CTA band + the Free tier
    // Developers
    expect(count(flat, 'Built by Developers, for Developers')).toBe(1)
    expect(count(flat, 'aria-label="Python model example"')).toBe(1)
    expect(count(flat, 'SDKs in 8 Languages')).toBe(1)
    expect(count(flat, '99.99% Uptime SLA')).toBe(1)
    // Testimonials / faq / cta
    expect(count(flat, 'Trusted by AI-first teams')).toBe(1)
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'The Future of AI is Here')).toBe(1)
    expect(count(flat, 'Talk to Sales')).toBe(1)
    // Footer
    expect(count(flat, 'Stay Updated')).toBe(1)
    expect(count(flat, 'you@example.com')).toBe(1)
    expect(count(flat, 'Subscribe')).toBe(1)
    expect(count(flat, '© 2026 Sentient. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'Style Guide')).toBe(1)
    expect(count(flat, 'More templates at <a')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    // Anchors: the reference's dead footer links stay `#`, no external links.
    expect(count(html, 'href="#"')).toBe(15) // 12 column links + 3 legal
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'href="#pricing"')).toBe(6) // nav ×2 + Try Free ×2 + hero + CTA
    expect(count(html, 'href="#home"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(6) // nav ×2 + 3 tiers + CTA
    expect(count(html, 'href="#testimonials"')).toBe(0) // the reference never links it
  })

  it('ships the seeded placeholder images, entities and font link', () => {
    expect(count(html, '<img')).toBe(5)
    expect(count(html, 'loading="lazy"')).toBe(5)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(5)
    expect([...html.matchAll(/picsum\.photos\/seed\/[^"]+/g)].map((match) => match[0])).toEqual([
      'picsum.photos/seed/sentient-4/640/400',
      'picsum.photos/seed/sentient-5/640/400',
      'picsum.photos/seed/sentient-6/640/400',
      'picsum.photos/seed/sentient-7/640/400',
      'picsum.photos/seed/sentient-t1/96/96',
    ])
    // Exactly four `&amp;` ship: three authored-in-expression static
    // headings and the island's "SSO & audit logs".
    expect(count(html, '&amp;')).toBe(4)
    expect(count(flat, 'Train &amp; Fine-tune')).toBe(1)
    expect(count(flat, 'Deploy &amp; Scale')).toBe(1)
    expect(count(flat, 'Webhooks &amp; Streaming')).toBe(1)
    expect(count(flat, 'SSO &amp; audit logs')).toBe(1)
    // The carousel quote ships React's decoded smart quotes; no apostrophe
    // exists in the SSR'd slide.
    expect(count(html, '“')).toBe(1)
    expect(count(html, '”')).toBe(1)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, "'")).toBe(0)
    // One Google Fonts link with three families, raw `&family=` ×2.
    expect(count(html, '&family=')).toBe(2)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, 'display=swap')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(html).toContain(
      'family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap',
    )
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
  })

  it('ships the brand tokens, hero grid and caret in the built stylesheet', () => {
    // Violet + cyan ramps are declared `static`, so they survive Tailwind's
    // pruning even where no class references them.
    expect(count(css, '#f5f3ff')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#7c3aed')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#2e1065')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#06b6d4')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#22d3ee')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#083344')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like the
    // React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Space Grotesk')
    expect(css).toContain('Inter')
    expect(css).toContain('JetBrains Mono')
    // The hero grid utility (60px, #8b5cf60d) and the blinking caret.
    expect(css).toContain('.hero-grid{')
    expect(css).toContain('60px 60px')
    expect(css).toContain('#8b5cf60d')
    expect(css).toContain('.animate-caret{')
    expect(css).toContain('caret-blink')
    expect(css).toContain('glow-pulse')
    expect(css).toContain('.text-gradient{')
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // The markup carries the utilities too.
    expect(count(html, 'hero-grid')).toBe(1)
    expect(count(html, 'animate-caret')).toBe(1)
    expect(count(html, 'text-gradient')).toBe(1)
    expect(count(html, 'animate-glow-pulse')).toBe(3)
  })
})
