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
    expect(html).toContain('<title>Movere — Moving Company Template</title>')
    // Light by default: no dark class ships until the toggle flips it (the
    // inline head script only adds it in the browser, from localStorage).
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        flat,
        'a free moving &amp; relocation company landing template with an instant quote form',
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
    // 10 <section> tags; nine carry ids (the CTA band carries none, as in
    // the reference; the footer carries id="contact" on <footer>).
    expect(html.match(/<section[ >]/g)).toHaveLength(10)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'how-it-works',
      'areas',
      'pricing',
      'testimonials',
      'quote',
      'faq',
    ])
    expect(count(html, 'id="quote"')).toBe(1)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    // The island's SSR text ships React's escaped ampersand.
    expect(h1Texts).toEqual(['Moving Made Fast &amp; Reliable'])
    // The eight h2s, in the reference's section order.
    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Moving Solutions for Every Need',
      'Your Move in 4 Easy Steps',
      'We Move You Anywhere',
      'Transparent, Honest Pricing',
      'Trusted by Thousands of Families',
      'Get Your Free Moving Quote',
      'Frequently Asked Questions',
      'Ready to Make Your Move?',
    ])
    // 6 services + 4 steps + 2 area cards + 3 pricing tiers + 3 quote
    // sidebar cards + 3 footer columns.
    expect(html.match(/<h3[ >]/g)).toHaveLength(21)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Local Moving',
      'Long Distance',
      'Commercial Moving',
      'Packing Services',
      'Storage Solutions',
      'Specialty Items',
      'Request a Quote',
      'Schedule Your Move',
      'We Handle Everything',
      'Welcome Home',
      'Local Moves',
      'Long Distance',
      'Studio / 1BR',
      '2-3 Bedrooms',
      '4+ Bedrooms',
      'Why Choose Movere?',
      'Prefer to Call?',
      'Business Hours',
      'Services',
      'Company',
      'Support',
    ])
  })

  it('ships exactly six client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(6)
    expect(count(html, 'client="load"')).toBe(6)
    expect(count(html, 'props="{}"')).toBe(6) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(6)
    // One named chunk per island (plus the shared React runtime chunks).
    for (const name of [
      'Navbar',
      'RotatingWord',
      'StatsBand',
      'Testimonials',
      'QuoteForm',
      'Faq',
    ]) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Six island opts/props JSONs × 6 quotes each = 36 (no authored
    // entity inside an island's props).
    expect(count(html, '&quot;')).toBe(36)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    // The hamburger ships closed, the drawer ships hidden in the DOM, and
    // light mode ships with the Moon icon (no Sun).
    expect(count(flat, 'aria-expanded="false"')).toBe(5) // menu button + 4 closed FAQ panels
    expect(count(flat, 'aria-expanded="true"')).toBe(1) // FAQ panel 0 ships expanded
    expect(count(flat, 'aria-current="true"')).toBe(1) // testimonial dot 0 is active
    expect(count(flat, 'aria-current="false"')).toBe(5)
    expect(count(flat, 'aria-live="polite"')).toBe(1) // the quote blockquote
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'M20.985 12.486')).toBe(1) // Moon ships
    expect(count(html, 'M12 2v2')).toBe(0) // no Sun in light mode
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(0) // no Sun circle either
    expect(count(html, 'M4 5h16')).toBe(1) // hamburger lines
    expect(count(html, 'M18 6 6 18')).toBe(0) // no X while closed
    // The quote form ships its unvalidated shell with the reference's
    // defaults (Studio selected, three unchecked services, 4-row details).
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'id="home-size"')).toBe(1)
    expect(count(html, '<option')).toBe(4)
    expect(count(html, 'rows="4"')).toBe(1)
    expect(count(html, 'type="checkbox"')).toBe(3)
    // The counters SSR at zero (the ref callback never runs during
    // prerender) with React's text-node separators.
    expect(count(flat, '>0<!-- -->+<')).toBe(3)
    expect(count(flat, '>0<!-- -->%<')).toBe(1)
    // The hero headline ships its first rotating word.
    expect(count(flat, 'Fast &amp; Reliable')).toBe(1)
    // Testimonials ship page 1 of 6 only.
    expect(count(flat, 'Jennifer Martinez')).toBe(1)
    expect(count(flat, 'David Hoffman')).toBe(0)
    expect(count(tight, '>JM<')).toBe(1)
    // The FAQ ships panel 0 open and the rest hidden in the DOM.
    expect(count(html, 'id="faq-panel-0" class="px-5 pb-5"')).toBe(1)
    expect(count(html, 'id="faq-panel-1" class="px-5 hidden"')).toBe(1)
    expect(count(html, 'id="faq-panel-4" class="px-5 hidden"')).toBe(1)
    // The prevent-flash head script ships inline (one reference).
    expect(count(html, "localStorage.getItem('movere-dark')")).toBe(1)
    expect(count(html, 'movere-dark')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island + footer brand
    expect(count(flat, 'Movere home')).toBe(2)
    expect(count(tight, '>Movere<')).toBe(2)
    // navbar CTA ×2 + kicker + hero + submit + CTA band
    expect(count(flat, 'Free Quote')).toBe(6)
    expect(count(flat, 'Get Free Quote')).toBe(3)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Toggle mobile menu')).toBe(1)
    // Hero
    expect(count(flat, 'Licensed &amp; Insured in All 50 States')).toBe(1)
    expect(count(flat, 'Moving Made')).toBe(1)
    expect(count(flat, 'Call (555) 890-1234')).toBe(1)
    expect(count(flat, '25,000+')).toBe(1)
    expect(count(flat, 'Same-Day')).toBe(1)
    expect(count(flat, 'Fully Insured')).toBe(1)
    expect(count(flat, 'All belongings protected')).toBe(1)
    // Stats band (counters SSR at 0; the labels ship)
    expect(count(flat, 'Successful Moves')).toBe(1)
    expect(count(flat, 'On-Time Rate')).toBe(1)
    expect(count(flat, 'Trucks &amp; Vehicles')).toBe(1)
    expect(count(flat, 'Years Experience')).toBe(2) // hero stat + stats band
    // Services
    expect(count(flat, 'Moving Solutions for Every Need')).toBe(1)
    expect(count(flat, 'Specialty Items')).toBe(2) // card heading + checkbox label
    // How it works
    expect(count(flat, 'Your Move in 4 Easy Steps')).toBe(1)
    expect(count(flat, 'Welcome Home')).toBe(1)
    // Service areas
    expect(count(flat, 'We Move You Anywhere')).toBe(1)
    expect(count(flat, 'Chicago Metro')).toBe(1)
    expect(count(flat, 'Chicago → New York')).toBe(1)
    // Pricing
    expect(count(flat, 'Transparent, Honest Pricing')).toBe(1)
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Get Exact Quote')).toBe(3)
    expect(count(flat, '$299')).toBe(1)
    expect(count(flat, '$599')).toBe(1)
    expect(count(flat, '$999')).toBe(1)
    // Testimonials
    expect(count(flat, 'Trusted by Thousands of Families')).toBe(1)
    expect(count(flat, 'Previous testimonial')).toBe(1)
    expect(count(flat, 'Next testimonial')).toBe(1)
    expect(count(flat, 'Go to testimonial 6')).toBe(1)
    // Quote form
    expect(count(flat, 'Get Your Free Moving Quote')).toBe(1)
    expect(count(flat, 'Move Date')).toBe(1)
    expect(count(flat, 'Additional Services')).toBe(1)
    expect(count(flat, 'Why Choose Movere?')).toBe(1)
    expect(count(flat, 'Prefer to Call?')).toBe(1)
    expect(count(flat, 'Business Hours')).toBe(1)
    expect(count(flat, 'Monday – Friday')).toBe(1)
    // FAQ
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'Are your movers licensed and insured?')).toBe(1)
    // CTA band
    expect(count(flat, 'Ready to Make Your Move?')).toBe(1)
    expect(count(flat, 'Call Now')).toBe(1)
    // Footer
    expect(count(flat, '4820 Move Lane, Chicago, IL 60601')).toBe(1)
    expect(count(flat, 'hello@moveremoving.com')).toBe(1)
    expect(count(flat, 'Movere on Facebook')).toBe(1)
    expect(count(flat, 'Movere on LinkedIn')).toBe(1)
    expect(count(flat, '© 2026 Movere. All rights reserved.')).toBe(1)
    expect(count(tight, '>Privacy Policy<')).toBe(2) // column + bottom bar
    expect(count(tight, '>Terms of Service<')).toBe(2)
    expect(count(tight, '>Style Guide<')).toBe(2)
  })

  it('ships the reference photography, anchors and entity profile', () => {
    // One seeded photo (the hero). The reference authors lazy loading.
    expect(count(html, '<img')).toBe(1)
    expect(count(html, 'picsum.photos')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(1)
    expect(count(html, 'seed/movere-1/')).toBe(1)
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
      home: 13, // navbar brand + 12 footer links (brand, 4 socials, Blog, 3 column legal, 3 bar legal)
      about: 3, // navbar desktop + drawer + footer Company
      services: 5, // navbar ×2 + footer ×3
      'how-it-works': 3, // navbar ×2 + footer
      areas: 2, // navbar desktop + drawer (nothing links it from the footer)
      pricing: 3, // navbar ×2 + footer
      testimonials: 3, // navbar ×2 + footer
      quote: 12, // navbar Quote ×2 + Free Quote ×2 + hero + pricing ×3 + CTA + footer ×3
      contact: 2, // navbar desktop + drawer (the footer carries the id)
      faq: 1, // footer Support column
    })
    expect(count(html, 'tel:')).toBe(3) // hero call + CTA band + quote sidebar
    expect(count(html, 'mailto:')).toBe(0)
    // Entity profile: seven authored ampersands ship — the meta
    // description, the hero badge, the footer blurb, the Trucks & Vehicles
    // label, the rotating word and two in the quote form (Packing &
    // Unpacking, Licensed & insured).
    expect(count(html, '&amp;')).toBe(7)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    // The active testimonial's curly quotes ship as literal characters
    // (React SSR decodes the authored entities).
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(html, '“')).toBe(1)
    expect(count(html, '”')).toBe(1)
    // No authored apostrophe ships: the six raw quotes are the inline head
    // script (4) and the bundled reveal script (2).
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, "'")).toBe(6)
    // One family in the fonts URL (Outfit 300–800), two preconnects.
    expect(count(html, 'family=Outfit:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    // The credit line ships joined (Astro trims the line-break whitespace).
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(1)
  })

  it('ships the reference scroll reveal on the static bands', () => {
    // 19 Reveal.astro blocks (services 7 + how-it-works 5 + areas 3 +
    // pricing 4) + the selector inside the page script.
    expect(count(html, 'data-reveal')).toBe(20)
    // 19 static blocks + the islands' 3 SSR'd React Reveal wrappers
    // (testimonials 2 + FAQ 1); island internals carry no data-reveal —
    // the page script never touches hydrated DOM.
    expect(count(flat, 'translate-y-6 opacity-0')).toBe(22)
    expect(count(flat, 'translate-y-0 opacity-100')).toBe(0)
    // 11 authored static delays (services 5 + how-it-works 3 + areas 1 +
    // pricing 2) + the testimonial card's React delay; blocks with delay
    // 0 render no style.
    expect(count(flat, 'transition-delay:')).toBe(12)
    expect(count(flat, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The blue and orange ramps ship `static`, so they survive Tailwind's
    // pruning even where no class references them.
    expect(count(css, '#2563eb')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#eff6ff')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#f97316')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#ea580c')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Outfit')
    expect(count(css, '.text-gradient')).toBeGreaterThanOrEqual(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // Geometry census: 59 inline svgs, 95 paths, 18 circles, 1 rect body
    // (the footer Mail icon). Every geometry comes from glyphs.ts.
    expect(count(html, '<svg')).toBe(59)
    expect(count(html, '<path')).toBe(95)
    expect(count(html, '<circle')).toBe(18)
    expect(count(html, '<rect')).toBe(1)
  })
})
