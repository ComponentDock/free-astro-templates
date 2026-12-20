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
    expect(html).toContain('<title>Coverly — Insurance Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'an insurance company landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to main content')).toBe(1)
    // home, coverage, why-us, process, calculator, testimonials, faq,
    // contact — the stats band carries aria-label="Key numbers" and no id,
    // exactly like the reference; the footer is a <footer>.
    expect(html.match(/<section[ >]/g)).toHaveLength(9)
    expect(count(html, 'aria-label="Key numbers"')).toBe(1)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'coverage',
      'why-us',
      'process',
      'calculator',
      'testimonials',
      'faq',
      'contact',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(flat, 'Protection You Can')).toBe(1)
    // coverage + why-us + process (static) + calculator + testimonials +
    // faq + contact (islands) — 7 h2.
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    // 6 coverage + 4 why-us + 3 process + 6 faq + Contact Information +
    // 3 footer columns + Contact Us — 24 h3.
    expect(html.match(/<h3[ >]/g)).toHaveLength(24)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Insurance for Every Need',
      'The Smart Choice for Coverage',
      'Getting Covered is Easy',
      'See How Much You Could Save',
      'What Our Clients Say',
      'Common Questions',
      'Request Your Free Quote',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Auto Insurance',
      'Home Insurance',
      'Life Insurance',
      'Health Insurance',
      'Business Insurance',
      'Umbrella Insurance',
      'Save Up to 35%',
      'Claims in 24 Hours',
      'Personal Advisors',
      'Digital First',
      'Get a Quote',
      'Choose Your Plan',
      // Astro escapes the literal apostrophe in the static Process step.
      'You&#39;re Covered',
      'What types of insurance coverage do you offer?',
      'How do I file a claim?',
      'Can I bundle multiple policies for a discount?',
      'What happens if I need to cancel my policy?',
      'How are my insurance premiums calculated?',
      'Do you offer coverage for new drivers or first-time homebuyers?',
      'Contact Information',
      'Coverage',
      'Resources',
      'Company',
      'Contact Us',
    ])
  })

  it('ships exactly seven client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(7)
    expect(count(html, 'client="load"')).toBe(7)
    expect(count(html, 'props="{}"')).toBe(6) // Typewriter carries its words prop
    expect(count(html, 'component-export="default"')).toBe(7)
    // One named chunk per island (plus the shared React runtime chunk).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Typewriter.')).toBe(1)
    expect(count(html, '/_astro/StatsBand.')).toBe(1)
    expect(count(html, '/_astro/Calculator.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
    // Seven island opts/props JSONs: six empty-props islands × 6 escaped
    // quotes each + the Typewriter's words array ({&quot;words&quot;: +
    // four quoted phrases = 10).
    expect(count(html, '&quot;')).toBe(52)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'Estimated Annual Savings')).toBe(0)
    expect(count(flat, 'Please enter your current monthly premium')).toBe(0)
    expect(count(flat, 'Request received!')).toBe(0)
    // The hamburger ships closed; light mode ships; Moon ships (no Sun).
    expect(count(flat, 'aria-expanded="false"')).toBe(6)
    expect(count(flat, 'aria-expanded="true"')).toBe(1) // the first FAQ ships open
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(0) // no Sun circle
    // Stats band ships the reference's final figures (the count-up guard
    // is true while Astro prerenders — disclosed in PIPELINE.md), with
    // React's text-node separators between the prefix / figure / suffix.
    expect(count(html, '$<!-- -->2.5<!-- -->M+')).toBe(1)
    expect(count(html, '50<!-- -->K+')).toBe(1)
    expect(count(html, '99<!-- -->%')).toBe(1)
    expect(count(html, '30<!-- -->+')).toBe(1)
    expect(count(html, 'id="counter-')).toBe(4)
    // Typewriter ships the first word fully rendered + the gradient class.
    expect(count(flat, 'Count On')).toBe(2) // heading text + the words prop
    expect(count(flat, 'Depend On')).toBe(1) // the words prop only
    expect(count(html, 'text-gradient')).toBe(1)
    // Testimonials ship page 1 of 4 with React's text-node separators.
    expect(count(flat, 'Jennifer Martinez')).toBe(1)
    expect(count(flat, 'Michael Rodriguez')).toBe(0)
    expect(count(html, '1<!-- --> / <!-- -->4')).toBe(1)
    // The calculator / contact forms ship unvalidated shells.
    expect(count(html, 'noValidate')).toBe(2)
    expect(count(html, '<select')).toBe(3)
    expect(count(html, 'rows="4"')).toBe(1)
    expect(count(html, 'type="number"')).toBe(1)
    expect(count(flat, 'placeholder="e.g., 150"')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island
    expect(count(flat, 'ShieldGuard home')).toBe(2) // navbar + footer brand
    expect(count(html, '>ShieldGuard<')).toBe(2)
    expect(count(flat, 'Get a Quote')).toBe(2) // navbar pill + process step title
    expect(count(flat, 'Get Free Quote')).toBe(1)
    // Hero
    expect(count(flat, 'Trusted by 50,000+ Families')).toBe(1)
    expect(count(flat, 'Clients Protected')).toBe(2) // sr-only dt + dd label
    expect(count(flat, 'Claim Approval')).toBe(2)
    expect(count(flat, 'AM Best Rating')).toBe(2) // sr-only dt + dd label
    expect(count(flat, 'Support Available')).toBe(2) // sr-only dt + dd label
    expect(count(flat, 'BBB Accredited')).toBe(1)
    expect(count(flat, 'AM Best Rated')).toBe(1)
    expect(count(flat, 'Licensed in 50 States')).toBe(1)
    expect(count(flat, 'href="tel:+155****8901"')).toBe(3) // hero + contact card + footer
    // Coverage + why-us + process (static bands)
    expect(count(flat, 'Insurance for Every Need')).toBe(1)
    expect(count(flat, 'The Smart Choice for Coverage')).toBe(1)
    expect(count(flat, 'Getting Covered is Easy')).toBe(1)
    expect(count(flat, 'Learn More')).toBe(6)
    expect(count(flat, 'Bundle and save up to 25%')).toBe(1)
    expect(count(flat, '$15/month')).toBe(1)
    // Calculator island
    expect(count(flat, 'See How Much You Could Save')).toBe(1)
    expect(count(tight, '>Savings<')).toBe(1)
    expect(count(flat, 'Calculate Savings')).toBe(1)
    expect(count(flat, 'Select a coverage type')).toBe(1)
    // Testimonials island
    expect(count(flat, 'What Our Clients Say')).toBe(1)
    expect(count(flat, 'David Thompson')).toBe(1)
    expect(count(flat, 'Patricia Chen')).toBe(1)
    // FAQ island
    expect(count(flat, 'Common Questions')).toBe(1)
    expect(count(flat, 'bundled packages that combine multiple policies')).toBe(1) // only the first answer ships open
    // Contact island
    expect(count(flat, 'Request Your Free Quote')).toBe(1)
    expect(count(flat, 'Request Free Quote')).toBe(1)
    expect(count(flat, 'info@shieldguard.com')).toBe(4) // 2 links × href + text
    expect(count(flat, 'Licensed in All 50 States')).toBe(1)
    expect(count(flat, 'Mon-Fri 8am-6pm')).toBe(1)
    expect(count(flat, 'Sat 9am-1pm')).toBe(1)
    // Footer
    expect(count(flat, 'Comprehensive insurance solutions')).toBe(1)
    expect(count(flat, 'ShieldGuard. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'Style Guide')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
  })

  it('ships no photographs and no dead anchors (the reference is icon-driven)', () => {
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'href="mailto:info@shieldguard.com"')).toBe(2)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, '<a href="https://')).toBe(1) // the credit is the only external anchor
    // Anchor census: navbar brand + About + footer brand + 4 company +
    // 3 legal = 10; navbar Coverage + Services + 5 footer = 7; navbar
    // Contact + nav CTA + hero CTA + 6 Learn More = 9; navbar Blog + FAQ
    // + 4 footer = 6; why-us / process / testimonials / calculator carry
    // exactly their single navbar link each; #main = the skip link.
    const anchors = [...html.matchAll(/href="#([\w-]+)"/g)].reduce<Record<string, number>>(
      (acc, match) => {
        const key = match[1] ?? ''
        acc[key] = (acc[key] ?? 0) + 1
        return acc
      },
      {},
    )
    expect(anchors).toEqual({
      main: 1,
      home: 10,
      coverage: 7,
      'why-us': 1,
      process: 1,
      testimonials: 1,
      calculator: 1,
      faq: 6,
      contact: 9,
    })
  })

  it('ships the reference entity profile and the Manrope fonts link', () => {
    // No ampersand-bearing copy exists on the shipped page (page 1 has no
    // "Tom & Lisa Park", the meta description carries none).
    expect(count(html, '&amp;')).toBe(0)
    // The testimonial island's React SSR decodes the authored entities →
    // three raw curly pairs (page 1 only), no &ldquo;/&rdquo; left.
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(flat, '“')).toBe(3)
    expect(count(flat, '”')).toBe(3)
    // Astro escapes the static apostrophe (You&#39;re Covered); no raw
    // apostrophe and no React &#x27; ship.
    expect(count(html, '&#39;')).toBe(1)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(flat, "'")).toBe(0)
    // One family param — the raw & in the fonts URL is a display param.
    expect(count(html, '&family=')).toBe(0)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(tight, '>More templates at <a')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The blue and green ramps are declared `static`, so they survive
    // Tailwind's pruning even where no class references them.
    expect(count(css, '#2563eb')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#1d4ed8')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#1e3a8a')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#172554')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#eff6ff')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#16a34a')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#15803d')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#dcfce7')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Manrope')
    expect(count(html, 'family=Manrope:wght@400;500;600;700;800&display=swap')).toBe(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // The typewriter's gradient utility ships.
    expect(count(css, '.text-gradient')).toBe(1)
  })
})
