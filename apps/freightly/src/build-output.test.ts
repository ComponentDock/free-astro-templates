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
    expect(html).toContain('<title>Freightly — Logistics Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a logistics template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // hero, services, why-us, calculator, testimonials, cta, contact — the
    // footer is a <footer>.
    expect(html.match(/<section[ >]/g)).toHaveLength(7)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(flat, 'Ship Anywhere')).toBe(1)
    expect(count(flat, 'Anytime')).toBe(1)
    // services, why-us, calculator, testimonials, cta, contact — 6 h2.
    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    // hero card + 6 services + 4 features + 4 contact cards + form heading
    // + 3 footer columns — 19 h3.
    expect(html.match(/<h3[ >]/g)).toHaveLength(19)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Complete Logistics Solutions',
      'Shipping Made Simple',
      'Calculate Your Shipping Cost',
      'Trusted by Industry Leaders',
      'Ready to Ship?',
      // React SSR escapes the apostrophe in the contact island's heading.
      'Let&#x27;s Discuss Your Shipping Needs',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Track Your Shipment',
      'Air Freight',
      'Ocean Freight',
      'Ground Transport',
      'Warehousing',
      'Customs Brokerage',
      'Express Delivery',
      'On-Time Delivery',
      'Global Network',
      'Cargo Insurance',
      '24/7 Support',
      'Phone',
      'Email',
      'Headquarters',
      'Business Hours',
      'Send us a message',
      'Services',
      'Quick Links',
      'Contact',
    ])
    // The CTA band carries no id, exactly like the reference.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'services',
      'why-us',
      'calculator',
      'testimonials',
      'contact',
    ])
  })

  it('ships exactly three client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, 'component-export="default"')).toBe(3)
    // One named chunk per island (plus the shared React runtime chunk).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Calculator.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
    // Three opts JSONs × 6 escaped quotes each.
    expect(count(html, '&quot;')).toBe(18)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'Estimated Total')).toBe(0)
    expect(count(flat, 'Message sent!')).toBe(0)
    // The hamburger ships closed, the drawer hidden, light mode ships.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(0) // no Sun circle
    // Calculator: four radios, Standard preselected, no aria-checked.
    expect(count(html, 'type="radio"')).toBe(4)
    expect(count(html, 'checked=""')).toBe(1)
    expect(count(html, 'aria-checked')).toBe(0)
    expect(count(html, 'Most Popular')).toBe(1)
    expect(count(flat, 'Select destination')).toBe(1)
    // The navbar SSRs its unscrolled chrome (border-transparent).
    expect(count(html, 'border-transparent')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island
    expect(count(flat, 'Freightly home')).toBe(2) // navbar + footer brand
    expect(count(flat, '1-800-SWIFT-GO')).toBe(6) // navbar ×2 + CTA ×2 + contact + footer
    expect(count(flat, 'Get a Quote')).toBe(4) // navbar ×2 + CTA band + footer
    expect(count(flat, 'Get Quote')).toBe(6) // the six service cards
    expect(count(flat, 'tel:+180****3846')).toBe(3)
    // Hero
    expect(count(flat, 'Explore Services')).toBe(1)
    expect(count(flat, 'Free tracking')).toBe(2) // hero badge + CTA bullet
    expect(count(flat, 'Insured shipments')).toBe(1)
    expect(count(flat, '24/7 support')).toBe(1)
    expect(count(flat, 'Track Your Shipment')).toBe(1)
    expect(count(flat, 'Track Package')).toBe(1)
    expect(count(flat, 'In Transit')).toBe(1)
    expect(count(flat, 'Est. delivery: Tomorrow, 2:00 PM')).toBe(1)
    expect(count(flat, 'placeholder="Enter tracking number"')).toBe(1)
    expect(count(flat, 'onsubmit="return false"')).toBe(1)
    // Services + why-us
    expect(count(flat, 'Complete Logistics Solutions')).toBe(1)
    expect(count(flat, 'Shipping Made Simple')).toBe(1)
    expect(count(flat, 'FCL &amp; LCL')).toBe(1)
    expect(count(flat, 'FTL &amp; LTL')).toBe(1)
    expect(count(flat, '98.5%')).toBe(1)
    expect(count(flat, '2,847')).toBe(1)
    expect(count(flat, '3,247')).toBe(1)
    // Calculator
    expect(count(flat, 'Calculate Your Shipping Cost')).toBe(1)
    expect(count(flat, 'Instant Pricing')).toBe(1)
    expect(count(flat, 'New York, USA')).toBe(2) // value attr + option text
    expect(count(flat, 'Dubai, UAE')).toBe(2)
    expect(count(flat, '7–10 days')).toBe(1)
    expect(count(flat, 'Calculate Shipping Cost')).toBe(1)
    expect(count(flat, 'noValidate')).toBe(2) // calculator + contact forms
    // Testimonials
    expect(count(flat, 'Trusted by Industry Leaders')).toBe(1)
    expect(count(flat, 'Michael Chen')).toBe(1)
    expect(count(flat, 'Sarah Martinez')).toBe(1)
    expect(count(flat, 'David Okonkwo')).toBe(1)
    expect(count(flat, 'ISO 9001 Certified')).toBe(1)
    expect(count(flat, 'WCA Member')).toBe(1)
    // CTA
    expect(count(flat, 'Ready to Ship?')).toBe(1)
    expect(count(flat, 'Cancel anytime')).toBe(1)
    expect(count(flat, 'No hidden fees')).toBe(1) // CTA bullet (the calculator's copy is client-only)
    // Contact island
    expect(count(flat, 'Let&#x27;s Discuss Your Shipping Needs')).toBe(1)
    expect(count(flat, 'hello@freightly.com')).toBe(2) // contact card + footer
    expect(count(flat, '1250 Logistics Way, Suite 500')).toBe(1)
    expect(count(flat, '8:00 AM – 6:00 PM CT')).toBe(1)
    expect(count(flat, 'Send us a message')).toBe(1)
    expect(count(flat, 'Send Message')).toBe(1)
    // Footer
    expect(count(flat, 'Track Shipment')).toBe(1)
    expect(count(flat, 'Freightly. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
  })

  it('ships no photographs (the reference design is markup-only)', () => {
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    // No dead anchors, no external links — the reference ships neither.
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // Blue + amber ramps are declared `static`, so they survive Tailwind's
    // pruning even where no class references them.
    expect(count(css, '#2563eb')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#3b82f6')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#1e3a8a')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#172554')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#f59e0b')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fbbf24')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#00c758')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like the
    // React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(css).toContain('Inter')
    expect(count(html, 'family=Inter:wght@400;500;600;700;800&display=swap')).toBe(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
  })
})
