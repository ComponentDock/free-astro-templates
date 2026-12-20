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
    expect(html).toContain('<title>Helios — Solar Energy Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        flat,
        'a solar energy company landing template with a savings calculator, product showcase, financing comparisons and a quote form',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> + the footer's three column <nav>s.
    expect(html.match(/<nav[ >]/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to main content')).toBe(1)
    // 11 <section> tags; seven carry ids (stats, impact, process and the
    // CTA band have none, exactly like the reference).
    expect(html.match(/<section[ >]/g)).toHaveLength(11)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'services',
      'products',
      'pricing',
      'testimonials',
      'faq',
      'contact',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Power Your Home With Clean Energy'])
    expect(html.match(/<h2[ >]/g)).toHaveLength(10)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Estimate Your Savings',
      'Complete Solar Solutions',
      'Premium Solar Equipment',
      'Our Environmental Impact',
      'Flexible Payment Options',
      'How It Works',
      'What Our Customers Say',
      'Ready to Go Solar?',
      'Frequently Asked Questions',
      'Get Your Free Quote',
    ])
    // 6 services + 3 products + 3 financing + 4 process + 5 faq +
    // Office Hours + 3 footer columns + Contact Us = 26.
    expect(html.match(/<h3[ >]/g)).toHaveLength(26)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Residential Solar',
      'Commercial Solar',
      'Battery Storage',
      'Solar Maintenance',
      'Energy Audit',
      'Roof Assessment',
      'SunPower Maxeon 6',
      'LG NeON H+',
      'Canadian Solar HiKu7',
      'Cash Purchase',
      'Solar Lease',
      'Power Purchase Agreement',
      'Free Consultation',
      'Design &amp; Permits',
      'Professional Installation',
      'Activation &amp; Monitoring',
      'How much does a solar system cost?',
      'How long does installation take?',
      'Will solar panels work on cloudy days?',
      'What happens during a power outage?',
      'Do solar panels require maintenance?',
      'Office Hours',
      'Solutions',
      'Resources',
      'Company',
      'Contact Us',
    ])
  })

  it('ships exactly seven client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(7)
    expect(count(html, 'client="load"')).toBe(7)
    expect(count(html, 'props="{}"')).toBe(7) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(7)
    // One named chunk per island (plus the shared React runtime chunks).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/SavingsCalculator.')).toBe(1)
    expect(count(html, '/_astro/Impact.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    expect(count(html, '/_astro/QuoteForm.')).toBe(1)
    expect(count(html, '/_astro/BackToTop.')).toBe(1)
    // Seven island opts/props JSONs × 6 quotes each = 42 (no authored
    // entity inside an island's props).
    expect(count(html, '&quot;')).toBe(42)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'Back to top')).toBe(0) // appears past scrollY > 400
    // Navbar ships closed (services dropdown + hamburger), the FAQ ships
    // with its first item expanded, exactly like the reference.
    expect(count(flat, 'aria-expanded="false"')).toBe(6) // 2 navbar + 4 faq
    expect(count(flat, 'aria-expanded="true"')).toBe(1) // first faq item
    expect(count(flat, 'aria-current=')).toBe(6) // six carousel dots
    expect(count(html, 'id="faq-panel-')).toBe(5)
    // The hamburger ships closed; light mode ships; Moon ships (no Sun).
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    // The drawer ships in the DOM (hidden), exactly like the reference.
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    // Six chevron-downs: the navbar Services control + five faq headers.
    expect(count(html, 'm6 9 6 6 6-6')).toBe(6)
    // The quote form ships its unvalidated shell; no errors yet.
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'id="quote-name"')).toBe(1)
    expect(count(flat, '>Submit Request<')).toBe(1)
    expect(count(flat, 'Most homeowners pay between')).toBe(1)
    expect(count(flat, 'one to three days')).toBe(1) // hidden answer ships
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island
    expect(count(flat, 'Helios home')).toBe(2) // navbar + footer brand
    expect(count(flat, '>Helios<')).toBe(2)
    // Hero (static) + calculator island
    expect(count(flat, 'Go Solar Today')).toBe(1)
    expect(count(flat, 'Join 10,000+ homeowners who switched to solar')).toBe(1)
    expect(count(flat, 'Call (555) 123-4567')).toBe(2) // hero + CTA band
    expect(count(flat, 'Estimate Your Savings')).toBe(1)
    expect(count(flat, 'Get Free Assessment')).toBe(1)
    // Stats bar
    expect(count(flat, '>10K+<')).toBe(1)
    expect(count(flat, '$50M+')).toBe(1)
    expect(count(flat, '>98%<')).toBe(1)
    expect(count(flat, 'States Served')).toBe(1)
    // Services
    expect(count(flat, 'Complete Solar Solutions')).toBe(1)
    expect(count(flat, 'Roof Assessment')).toBe(1)
    // five occurrences: card + navbar dropdown + mobile drawer + footer
    // column + the quote form's Service select
    expect(count(flat, 'Residential Solar')).toBe(5)
    // Products
    expect(count(flat, 'Premium Solar Equipment')).toBe(1)
    expect(count(flat, 'SunPower Maxeon 6')).toBe(2) // h3 + img alt
    expect(count(flat, 'LG NeON H+')).toBe(2)
    expect(count(flat, 'Canadian Solar HiKu7')).toBe(2)
    // Impact
    expect(count(flat, 'Our Environmental Impact')).toBe(1)
    expect(count(flat, '25,000')).toBe(2) // counter + the FAQ's cost copy
    expect(count(flat, '1,500,000')).toBe(1)
    expect(count(flat, '48,000,000')).toBe(1)
    expect(count(flat, '12,000')).toBe(1)
    // Financing
    expect(count(flat, 'Flexible Payment Options')).toBe(1)
    expect(count(flat, '>Cash Purchase<')).toBe(1)
    expect(count(flat, '>Solar Lease<')).toBe(1)
    expect(count(flat, '>Power Purchase Agreement<')).toBe(1)
    expect(count(flat, '>Best Value<')).toBe(1)
    expect(count(flat, '>Most Popular<')).toBe(1)
    expect(count(flat, '>Zero Risk<')).toBe(1)
    expect(count(flat, '>Learn More<')).toBe(3)
    // Process
    expect(count(flat, 'How It Works')).toBe(1)
    expect(count(flat, 'Free Consultation')).toBe(1)
    // Testimonials
    expect(count(flat, 'What Our Customers Say')).toBe(1)
    expect(count(flat, 'Marcus Webb')).toBe(1) // only the active slide ships
    expect(count(flat, 'Homeowner in Austin')).toBe(1)
    // CTA + FAQ
    expect(count(flat, 'Ready to Go Solar?')).toBe(1)
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    // Quote form + sidebar
    expect(count(flat, 'Get Your Free Quote')).toBe(1)
    expect(count(flat, 'Office Hours')).toBe(1)
    expect(count(flat, '890 Solar Way, Austin, TX 78701')).toBe(2) // sidebar + footer
    expect(count(flat, 'Average response time: under 4 hours')).toBe(1)
    expect(count(flat, 'hello@heliosenergy.com')).toBe(4) // 2 links × 2 places
    // Footer
    expect(count(flat, 'Clean, affordable solar energy for homes and businesses')).toBe(1)
    expect(count(flat, '>Savings Calculator<')).toBe(1)
    expect(count(flat, 'Incentives &amp; Rebates')).toBe(1)
    expect(count(flat, 'Helios. All rights reserved.')).toBe(1)
    expect(count(flat, '>Privacy Policy<')).toBe(1)
    expect(count(flat, '>Terms of Service<')).toBe(1)
  })

  it('ships the reference photography, anchors and entity profile', () => {
    // 3 product photos, all lazy-authored by the reference.
    expect(count(html, '<img')).toBe(3)
    expect(count(html, 'picsum.photos')).toBe(3)
    expect(count(html, 'loading="lazy"')).toBe(3)
    expect(count(html, 'seed/helios-p-')).toBe(3)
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
      home: 20, // 2 brand + 4 socials + 12 column links + 2 legal
      about: 2, // desktop + drawer nav
      products: 2,
      pricing: 2,
      blog: 2,
      contact: 10, // 2 nav + 2 navbar CTAs + hero + calculator + 3 plans + CTA
      services: 4, // drawer nav + 3 mobile service links (dropdown closed)
    })
    // Entity profile: the three authored ampersands (Design & Permits,
    // Activation & Monitoring, Incentives & Rebates) — the fonts URL's
    // `&display=swap` ships raw, exactly as authored.
    expect(count(html, '&amp;')).toBe(3)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    // The active testimonial's curly quotes ship as literal characters
    // (React SSR does not entity-encode them).
    expect(count(html, '\u201c')).toBe(1)
    expect(count(html, '\u201d')).toBe(1)
    expect(count(html, '&ldquo;')).toBe(0)
    // The static bands' authored apostrophe ships as `&apos;`.
    expect(count(html, '&apos;')).toBe(1)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, "'")).toBe(0)
    // One family in the fonts URL (Manrope), two preconnects.
    expect(count(html, 'family=Manrope:wght@300;400;500;600;700;800')).toBe(1)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(tight, '>More templates at <a')).toBe(1)
  })

  it('ships the reference scroll reveal on the static bands', () => {
    // 27 Reveal.astro blocks (hero 2 + stats 4 + services 7 + products 4 +
    // financing 4 + process 5 + cta 1) + the selector inside the page
    // script.
    expect(count(html, 'data-reveal')).toBe(28)
    // 27 static blocks + the islands' 11 React Reveal wrappers (impact 1 +
    // testimonials 2 + faq 6 + quote form 2).
    expect(count(flat, 'translate-y-6 opacity-0')).toBe(38)
    expect(count(flat, 'translate-y-0 opacity-100')).toBe(0)
    // 13 authored static delays (hero 150, services 5×60…300, products
    // 2×80/160, financing 2×80/160, process 3×80/160/240) + 6 island
    // React-Reveal delays (testimonials 100, faq 4×40…160, quote form
    // 120); blocks with delay 0 render no style.
    expect(count(flat, 'transition-delay:')).toBe(19)
    expect(count(flat, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The green ramp is declared `static`, so it survives Tailwind's
    // pruning even where no class references it.
    expect(count(css, '#16a34a')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#052e16')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#f0fdf4')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#dcfce7')).toBeGreaterThanOrEqual(1)
    // The amber accent ramp ships too.
    expect(count(css, '#f59e0b')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fef3c7')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Manrope')
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // Geometry census: 67 inline svgs (3 product images aside), 124 paths,
    // 8 circles (2 brand suns, timer, clock, 2 map pins, 2 instagram) and
    // 8 rect bodies (calculator, battery, 2 hard hats, calendar, 2 mails,
    // instagram).
    expect(count(html, '<svg')).toBe(67)
    expect(count(html, '<path')).toBe(124)
    expect(count(html, '<circle')).toBe(8)
    expect(count(html, '<rect')).toBe(8)
    expect(count(flat, 'fill-amber-400')).toBe(5) // the active slide's stars
  })
})
