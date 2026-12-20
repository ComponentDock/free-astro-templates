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
    expect(html).toContain('<title>Gleam — Cleaning Services</title>')
    // Light by default: no dark class ships until the toggle flips it (the
    // inline head script only adds it in the browser, from localStorage).
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        flat,
        'a free professional cleaning services landing template with an instant quote calculator, pricing packages, before/after showcase, testimonials, and contact form',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> + the footer's three column <nav>s.
    expect(html.match(/<nav[ >]/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    // 10 <section> tags; six carry ids (trust row, stats band, services
    // grid aside, before/after and CTA band carry none).
    expect(html.match(/<section[ >]/g)).toHaveLength(10)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'services',
      'pricing',
      'testimonials',
      'faq',
      'contact',
    ])
    expect(count(html, 'id="quote"')).toBe(1)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Professional Cleaning, Guaranteed Spotless'])
    // The eight h2s, in the reference's section order.
    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Get your estimated price in seconds',
      'Cleaning Services for Every Need',
      'Choose Your Clean',
      'See the Difference',
      'What Our Clients Say',
      'Ready for a Spotless Space?',
      'Frequently Asked Questions',
      'Get in Touch',
    ])
    // 4 trust + 6 services + 4 packages + 2 comparisons + 3 footer columns.
    expect(html.match(/<h3[ >]/g)).toHaveLength(23)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Fully Insured',
      'Background Checked',
      'Eco-Friendly',
      'Satisfaction Guaranteed',
      'Regular Cleaning',
      'Deep Cleaning',
      'Move-In/Out Cleaning',
      'Commercial Cleaning',
      'Post-Construction',
      'Green Cleaning',
      'Basic Clean',
      'Deep Clean',
      'Move-In/Out',
      'Commercial',
      'Kitchen Deep Clean',
      'Bathroom Restoration',
      'Visit Us',
      'Call Us',
      'Email Us',
      'Office Hours',
      'Services',
      'Resources',
      'Company',
    ])
  })

  it('ships exactly nine client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(9)
    expect(count(html, 'client="load"')).toBe(9)
    expect(count(html, 'props="{}"')).toBe(9) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(9)
    // One named chunk per island (plus the shared React runtime chunks).
    for (const name of [
      'Navbar',
      'QuoteCalculator',
      'StatsBand',
      'Pricing',
      'BeforeAfter',
      'Faq',
      'Contact',
      'CookieConsent',
      'BackToTop',
    ]) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Nine island opts/props JSONs × 6 quotes each = 54 (no authored
    // entity inside an island's props).
    expect(count(html, '&quot;')).toBe(54)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    // The hamburger ships closed, the drawer ships hidden in the DOM, and
    // light mode ships with the Moon icon (no Sun).
    expect(count(flat, 'aria-expanded="false"')).toBe(5) // menu button + 4 closed FAQ panels
    expect(count(flat, 'aria-expanded="true"')).toBe(1) // FAQ panel 0 ships expanded
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'M20.985 12.486')).toBe(1) // Moon ships
    expect(count(html, 'M12 2v2')).toBe(0) // no Sun in light mode
    expect(count(html, 'M4 5h16')).toBe(1) // hamburger lines
    expect(count(html, 'M18 6 6 18')).toBe(0) // no X while closed
    // Both frequency toggles ship One-Time pressed; the FAQ's first panel
    // is expanded and the rest are hidden.
    expect(count(flat, 'aria-pressed="true"')).toBe(2)
    expect(count(flat, 'aria-pressed="false"')).toBe(6)
    expect(count(html, 'id="faq-panel-1" class="px-5 hidden"')).toBe(1)
    expect(count(html, 'id="faq-panel-4" class="px-5 hidden"')).toBe(1)
    // The quote calculator ships its demo default; the pricing caption
    // ships its default frequency (React SSR text nodes render as
    // `<!-- -->` separators between the authored segments).
    expect(count(html, '$<!-- -->315')).toBe(1)
    expect(count(html, 'Showing <!-- -->One-Time<!-- --> pricing')).toBe(1)
    // The contact form ships unsubmitted; the cookie dialog ships visible.
    expect(count(html, 'aria-label="Cookie consent"')).toBe(1)
    expect(count(html, 'aria-label="Back to top"')).toBe(1)
    // The prevent-flash head script ships inline (one reference).
    expect(count(html, "localStorage.getItem('gleam-dark')")).toBe(1)
    expect(count(html, 'gleam-dark')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island + footer brand
    expect(count(flat, 'Gleam home')).toBe(2)
    expect(count(tight, '>Gleam<')).toBe(2)
    expect(count(tight, '>Get Free Quote<')).toBe(4) // desktop + drawer + hero + CTA band
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Toggle mobile menu')).toBe(1)
    // Hero
    expect(count(flat, 'Instant Quote')).toBe(2) // badge + calculator label
    expect(count(flat, 'Call (555) 867-5309')).toBe(1)
    expect(count(flat, '5000+')).toBe(1)
    expect(count(flat, '4.9★')).toBe(1)
    expect(count(flat, '200+')).toBe(1)
    expect(count(flat, 'Book Now')).toBe(1)
    expect(count(flat, 'Estimated Price')).toBe(1)
    // Trust row
    expect(count(flat, 'Fully Insured')).toBe(1)
    expect(count(flat, 'Background Checked')).toBe(1)
    expect(count(flat, 'Eco-Friendly')).toBe(1)
    expect(count(flat, 'Satisfaction Guaranteed')).toBe(1)
    // Stats band (counters SSR at 0; the labels ship)
    expect(count(flat, 'Homes Cleaned')).toBe(2) // hero stat + stats band
    expect(count(flat, 'Five-Star Reviews')).toBe(1)
    expect(count(flat, 'Years Experience')).toBe(1)
    expect(count(flat, 'Satisfaction Rate')).toBe(1)
    // Services
    expect(count(flat, 'Our Services')).toBe(1)
    expect(count(flat, 'Cleaning Services for Every Need')).toBe(1)
    expect(count(flat, 'Post-Construction')).toBe(3) // card heading + contact option value/label
    // Pricing
    expect(count(flat, 'Packages')).toBe(1)
    expect(count(flat, 'Choose Your Clean')).toBe(1)
    expect(count(flat, 'Transparent pricing with no hidden fees')).toBe(1)
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Book Basic')).toBe(1)
    expect(count(flat, 'Book Deep Clean')).toBe(1)
    expect(count(flat, 'Book Move Clean')).toBe(1)
    expect(count(flat, 'Get Quote')).toBe(1)
    expect(count(flat, 'Dedicated account manager')).toBe(1)
    // Before/After
    expect(count(flat, 'See the Difference')).toBe(1)
    expect(count(flat, 'Drag to compare')).toBe(2)
    expect(count(flat, 'Kitchen Deep Clean')).toBe(2) // heading + slider label
    expect(count(flat, 'Bathroom Restoration')).toBe(2)
    // Testimonials
    expect(count(flat, 'What Our Clients Say')).toBe(1)
    expect(count(flat, 'Hear from real clients')).toBe(1)
    expect(count(flat, 'Sarah Mitchell')).toBe(1)
    expect(count(flat, 'Linda Park')).toBe(1)
    // CTA band
    expect(count(flat, 'Ready for a Spotless Space?')).toBe(1)
    expect(count(flat, '20% off their initial cleaning')).toBe(1)
    expect(count(flat, 'Call Now')).toBe(1)
    // FAQ
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'How long does a typical cleaning take')).toBe(1)
    expect(count(flat, 'Can I reschedule or cancel a cleaning')).toBe(1)
    // Contact
    expect(count(flat, 'Get in Touch')).toBe(1)
    expect(count(flat, 'Request Cleaning')).toBe(1)
    expect(count(flat, 'Visit Us')).toBe(1)
    expect(count(flat, 'Office Hours')).toBe(1)
    expect(count(flat, 'Interactive map coming soon')).toBe(1)
    expect(count(flat, 'hello@gleamclean.com')).toBe(2) // info card + footer
    expect(count(flat, '456 Clean Street')).toBe(2) // info card + footer
    // Footer
    expect(count(flat, 'Professional cleaning services for homes and offices')).toBe(1)
    expect(count(flat, '© 2026 Gleam. All rights reserved.')).toBe(1)
    expect(count(tight, '>Privacy Policy<')).toBe(1)
    expect(count(tight, '>Terms of Service<')).toBe(1)
    expect(count(tight, '>Style Guide<')).toBe(1)
    // Cookie consent + back to top
    expect(count(flat, 'We use cookies to enhance your experience')).toBe(1)
    expect(count(tight, '>Decline<')).toBe(1)
    expect(count(tight, '>Accept All<')).toBe(1)
    expect(count(flat, 'Back to top')).toBe(1)
  })

  it('ships the reference photography, anchors and entity profile', () => {
    // 4 seeded photos: two before/after pairs. The reference authors no
    // lazy loading; the same URLs also appear in the island's props JSON.
    expect(count(html, '<img')).toBe(4)
    expect(count(html, 'picsum.photos')).toBe(8)
    expect(count(html, 'loading="lazy"')).toBe(0)
    for (const seed of ['gleam-1', 'gleam-2', 'gleam-3', 'gleam-4']) {
      expect(count(html, `seed/${seed}/`)).toBe(2)
    }
    // No dead `#` hrefs (the reference anchors every link at a section id)
    // and no external links besides the fonts + the Component Dock credit.
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    const anchors = [...html.matchAll(/href="#([\w-]+)"/g)].reduce<Record<string, number>>(
      (acc, match) => {
        const key = match[1] ?? ''
        acc[key] = (acc[key] ?? 0) + 1
        return acc
      },
      {},
    )
    expect(anchors).toEqual({
      main: 1, // skip link
      about: 2, // desktop + drawer
      services: 2,
      pricing: 2,
      testimonials: 2, // Blog nav
      contact: 2,
      quote: 4, // navbar CTA ×2 + hero + CTA band
      home: 17, // 2 brands + 12 column links + 3 legal links
    })
    // Entity profile: the seven authored ampersands all ship inside the
    // Pricing island's feature lists; the fonts URL's `&display=swap`
    // ships raw, exactly as authored.
    expect(count(html, '&amp;')).toBe(7)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    // The testimonial quotes' curly quotes ship as authored entities in
    // the static band (Astro keeps markup entities intact).
    expect(count(html, '&ldquo;')).toBe(6)
    expect(count(html, '&rdquo;')).toBe(6)
    // The trust row's apostrophe ships escaped by the static renderer;
    // the six plain apostrophes are the inline head script's literals.
    expect(count(html, '&#39;')).toBe(1)
    expect(count(html, "'")).toBe(6)
    // One family in the fonts URL (Inter 300–800), two preconnects.
    expect(count(html, 'family=Inter:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(count(html, 'tel:')).toBe(2) // hero call button + CTA band
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    // Astro trims the line-break whitespace between the text node and the
    // anchor, so the credit line ships joined: "More templates at<a …".
    expect(count(flat, 'More templates at<a')).toBe(1)
  })

  it('ships the reference scroll reveal on the static bands', () => {
    // 20 Reveal.astro blocks (hero 1 + trust row 4 + services 7 +
    // testimonials 7 + CTA 1) + the selector inside the page script.
    expect(count(html, 'data-reveal')).toBe(21)
    // 20 static blocks + the islands' 12 SSR'd React Reveal wrappers
    // (pricing 4 + before/after 3 + FAQ 1 + contact 4); island internals
    // carry no data-reveal — the page script never touches hydrated DOM.
    expect(count(flat, 'translate-y-6 opacity-0')).toBe(32)
    expect(count(flat, 'translate-y-0 opacity-100')).toBe(0)
    // 18 authored delays (trust row 3, services 5, testimonials 5,
    // pricing 3, before/after 1, contact 1); blocks with delay 0 render
    // no style.
    expect(count(flat, 'transition-delay:')).toBe(18)
    expect(count(flat, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The teal ramp is declared `static`, so it survives Tailwind's
    // pruning even where no class references it.
    expect(count(css, '#0d9488')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#14b8a6')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#f0fdfa')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#134e4a')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#042f2e')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#ccfbf1')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Inter')
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // Geometry census: 63 inline svgs, 104 paths, 5 circles, 1 rect body
    // (the Contact Mail icon). Every geometry comes from glyphs.ts.
    expect(count(html, '<svg')).toBe(63)
    expect(count(html, '<path')).toBe(104)
    expect(count(html, '<circle')).toBe(5)
    expect(count(html, '<rect')).toBe(1)
  })
})
