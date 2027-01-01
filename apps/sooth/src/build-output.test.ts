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
    expect(html).toContain('<title>Sooth — Spa Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a luxury spa &amp; wellness landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // home, services, specialists, gallery, results, packages, testimonials,
    // faq, contact — the stats band carries no id, as in the reference.
    expect(html.match(/<section[ >]/g)).toHaveLength(10)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'services',
      'specialists',
      'gallery',
      'results',
      'packages',
      'testimonials',
      'faq',
      'contact',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(count(flat, 'Indulge in Pure')).toBe(1)
    // 8 section headings (services, specialists, gallery, results, packages,
    // testimonials, faq, cta — the hero and stats band carry no h2).
    expect(html.match(/<h2[ >]/g)).toHaveLength(8)
    // 6 services + 4 specialists + 2 results + 3 packages + 4 footer columns.
    expect(html.match(/<h3[ >]/g)).toHaveLength(19)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Treatments &amp; Services',
      'Our Expert Team',
      'A Glimpse of Sooth',
      'Visible Results',
      'Signature Packages',
      'What Our Clients Say',
      'Frequently Asked Questions',
      'Give the Gift of Relaxation',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Facial Treatments',
      'Massage Therapy',
      'Body Treatments',
      'Hair Salon',
      'Nail Care',
      'Wellness',
      'Isabella Laurent',
      'Marcus Chen',
      'Sofia Ramirez',
      'Amara Johnson',
      'Facial Treatment',
      'Skin Rejuvenation',
      'Refresher',
      'Indulgence',
      'Ultimate Retreat',
      'Services',
      'Visit Us',
      'Connect',
      'Stay Updated',
    ])
  })

  it('ships exactly ten client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(10)
    expect(count(html, 'client="load"')).toBe(10)
    expect(count(html, 'props="{}"')).toBe(10)
    expect(count(html, 'component-export="default"')).toBe(10)
    // One named chunk per island (plus the shared React runtime chunks).
    for (const name of [
      'Navbar',
      'Hero',
      'StatsBand',
      'Gallery',
      'Results',
      'Testimonials',
      'Faq',
      'NewsletterForm',
      'CookieConsent',
      'BackToTop',
    ]) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    expect(count(html, '/_astro/client.')).toBe(10)
    // Ten opts JSONs × 6 escaped quotes each; no authored &quot; anywhere.
    expect(count(html, '&quot;')).toBe(60)
    // SSR states: no client-only output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'Thank you for subscribing!')).toBe(0)
    expect(count(flat, 'Back to top')).toBe(0)
    expect(count(flat, 'Demo video')).toBe(0)
    expect(count(flat, 'Close video')).toBe(0)
    expect(count(flat, 'Close photo')).toBe(0)
    expect(count(html, 'aria-modal')).toBe(0)
    expect(count(html, 'dQw4w9WgXcQ')).toBe(0)
    // The hamburger ships closed and no drawer markup exists (the reference
    // renders the drawer only when open).
    expect(count(flat, 'aria-expanded="false"')).toBe(5) // hamburger + 4 closed FAQ triggers
    expect(count(flat, 'aria-expanded="true"')).toBe(1) // the first FAQ ships open
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0) // no Sun circle
    // The carousel SSRs slide 1 with one active dot.
    expect(count(flat, 'aria-current="true"')).toBe(1)
    expect(count(flat, 'aria-current="false"')).toBe(5)
    expect(count(flat, 'Victoria Ellis')).toBe(1)
    expect(count(flat, 'Jonathan P.')).toBe(0)
    expect(count(flat, 'Amelia Hart')).toBe(0)
    expect(count(flat, 'Michael & Sarah')).toBe(0)
    expect(count(flat, '“<!-- -->The Indulgence')).toBe(1)
    expect(count(flat, '5 out of 5 stars')).toBe(1)
    expect(count(flat, 'Go to testimonial')).toBe(6)
    // The comparison sliders ship at their 50% default.
    expect(count(flat, 'type="range"')).toBe(2)
    expect(count(flat, 'value="50"')).toBe(2)
    expect(count(flat, 'comparison position')).toBe(2)
    expect(count(flat, 'clip-path')).toBe(2)
    expect(count(flat, '⇄')).toBe(2)
    // The cookie dialog ships visible; the newsletter ships its form.
    expect(count(flat, 'role="dialog"')).toBe(1)
    expect(count(flat, 'aria-label="Cookie consent"')).toBe(1)
    expect(count(flat, '>Decline')).toBe(1)
    expect(count(flat, '>Accept All')).toBe(1)
    expect(count(flat, 'required=""')).toBe(1)
    expect(count(flat, 'no memberships required')).toBe(1) // the packages blurb
    expect(count(flat, '>Subscribe')).toBe(1)
    // The hero rotates from its first phrase (aria-live polite).
    expect(count(flat, 'Peace &amp; Harmony')).toBe(1)
    expect(count(html, 'aria-live="polite"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(flat, 'aria-label="View photo: ')).toBe(6)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island
    expect(count(flat, 'aria-label="Sooth home"')).toBe(2) // navbar + footer brand
    expect(count(flat, '>Sooth<')).toBe(2) // navbar + footer
    expect(count(flat, '>Book Now<')).toBe(1) // desktop only (no drawer ships)
    expect(count(flat, 'Skip to main content')).toBe(1)
    for (const label of ['About', 'Services', 'Specialists', 'Gallery', 'Packages', 'Contact']) {
      expect(tight).toContain(`>${label}</a>`)
    }
    // Hero island
    expect(count(flat, 'The art of relaxation at our premier spa and beauty salon')).toBe(1)
    expect(count(flat, 'Book Your Treatment')).toBe(1)
    expect(count(flat, 'View Services')).toBe(1)
    expect(count(flat, 'Watch Demo')).toBe(1)
    expect(count(flat, 'Years of Excellence')).toBe(1)
    expect(count(flat, 'Luxury Treatments')).toBe(1)
    expect(count(flat, 'Client Rated')).toBe(1)
    expect(count(flat, '>15+<')).toBe(2) // hero dd + the stats band counter
    expect(count(flat, '>50+<')).toBe(1)
    expect(count(flat, '>5-Star<')).toBe(1)
    // Stats band island — the rAF guard is undefined during the static
    // prerender, so the counters ship their final figures (the client
    // hydrates to zero and counts up, like the reference).
    expect(count(flat, '>20K+<')).toBe(1)
    expect(count(flat, '>10+<')).toBe(1)
    expect(count(flat, '>4.9<')).toBe(1)
    expect(count(flat, '>0+<')).toBe(0)
    expect(count(flat, 'Treatments Given')).toBe(1)
    expect(count(flat, '>Specialists</div>')).toBe(1)
    expect(count(flat, 'Years Experience')).toBe(5) // stats label + 4 specialists
    expect(count(flat, 'Client Rating')).toBe(1)
    // Services band
    expect(count(flat, 'Treatments &amp; Services')).toBe(1)
    expect(count(flat, 'Our Services')).toBe(1)
    expect(count(flat, 'Learn More')).toBe(6)
    expect(count(flat, 'from $85')).toBe(1)
    expect(count(flat, 'from $150')).toBe(1)
    // Specialists band
    expect(count(flat, 'Our Expert Team')).toBe(1)
    expect(count(flat, 'Portrait of ')).toBe(4)
    expect(count(flat, 'Isabella Laurent')).toBe(2) // h3 + alt
    expect(count(flat, 'Marcus Chen')).toBe(2)
    expect(count(flat, 'Sofia Ramirez')).toBe(2)
    expect(count(flat, 'Amara Johnson')).toBe(2)
    // Gallery island
    expect(count(flat, 'A Glimpse of Sooth')).toBe(1)
    expect(count(flat, 'Spa Treatment Room')).toBe(3) // aria-label + alt + overlay caption
    expect(count(flat, 'Facial Treatment Session')).toBe(3)
    // Results island
    expect(count(flat, 'Visible Results')).toBe(1)
    expect(count(flat, 'Drag the handle to compare before and after.')).toBe(2)
    // Packages band
    expect(count(flat, 'Signature Packages')).toBe(1)
    expect(count(flat, '>Refresher<')).toBe(1)
    expect(count(flat, '>Indulgence<')).toBe(1)
    expect(count(flat, '>Ultimate Retreat<')).toBe(1)
    expect(count(flat, '$149')).toBe(1)
    expect(count(flat, '$249')).toBe(1)
    expect(count(flat, '$449')).toBe(1)
    expect(count(flat, 'One-time package price')).toBe(3)
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Book Package')).toBe(3)
    // Testimonials island
    expect(count(flat, 'What Our Clients Say')).toBe(1)
    // FAQ island
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'Do you sell gift cards?')).toBe(1)
    expect(count(flat, '1–2 weeks ahead')).toBe(1) // the first answer ships open
    // CTA band
    expect(count(flat, 'Give the Gift of Relaxation')).toBe(1)
    expect(count(flat, 'Purchase Gift Card')).toBe(1)
    expect(count(flat, 'Book a Visit')).toBe(1)
    // Footer
    expect(count(flat, 'A serene sanctuary for body, mind, and spirit')).toBe(1)
    expect(count(flat, 'Mon–Fri: 9am–8pm')).toBe(1)
    expect(count(flat, 'Beverly Hills, CA 90210')).toBe(1)
    expect(count(flat, 'Stay Updated')).toBe(1)
    expect(count(flat, `© ${new Date().getFullYear()} Sooth Spa. All rights reserved.`)).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'Style Guide')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit keeps its authored inline space (Astro trims newline-only
    // whitespace between tags — see the sentient iteration's disclosure).
    expect(count(tight, '>More templates at <a')).toBe(1)
    expect(count(tight, '>More templates at<a')).toBe(0)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
  })

  it('ships the seeded photographs and only the reference anchors', () => {
    expect(count(html, '<img')).toBe(14) // 4 portraits + 6 gallery + 4 comparison
    expect(count(html, 'picsum.photos')).toBe(14)
    expect(count(html, 'loading="lazy"')).toBe(14)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'sooth-team')).toBe(4)
    expect(count(html, 'sooth-gallery')).toBe(6)
    expect(count(html, 'sooth-before')).toBe(2)
    expect(count(html, 'sooth-after')).toBe(2)
    // No dead anchors: the reference links real sections (the drawer is not
    // rendered, so its link copies do not ship).
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="#home"')).toBe(13) // nav brand + About + footer brand + 3 socials + 4 Connect + 3 legal
    expect(count(html, 'href="#services"')).toBe(6) // nav + footer ×4 + hero
    expect(count(html, 'href="#contact"')).toBe(14) // nav + Book Now + hero + 6 Learn More + 3 Book Package + 2 CTA
    expect(count(html, 'href="#specialists"')).toBe(1) // nav only
    expect(count(html, 'href="#gallery"')).toBe(1)
    expect(count(html, 'href="#packages"')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#results"')).toBe(0) // nothing links it, as in the reference
    expect(count(html, 'href="#testimonials"')).toBe(0)
    expect(count(html, 'href="#faq"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'href="tel:')).toBe(0)
    // The credit link is the only external href.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('ships the entity census the reference renders', () => {
    // the services heading (authored entity, the repo's .astro convention),
    // meta description, the hero's first phrase (React-SSR escaped), the
    // specialist role and six package features.
    expect(count(html, '&amp;')).toBe(10)
    expect(count(html, '&ldquo;')).toBe(0) // the .astro islands decode entities
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(html, '“')).toBe(2) // testimonial quote + the cookie copy
    expect(count(html, '”')).toBe(2)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(flat, "'")).toBe(0)
    // The fonts href keeps its raw ampersand and two preconnects.
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, '&family=')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('ships the scroll-reveal wiring the reference animates with', () => {
    // 17 static Reveal.astro blocks (services 7 + specialists 5 +
    // packages 4 + cta 1) + the `[data-reveal]` selector inside the
    // inlined page script = 18 hits.
    expect(count(html, 'data-reveal')).toBe(18)
    // 17 static blocks + the islands' React Reveal wrappers (hero 2 +
    // stats 4 + gallery 7 + results 3 + testimonials 2 + faq 6 = 24).
    expect(count(html, 'translate-y-6 opacity-0')).toBe(41)
    expect(count(html, 'translate-y-0 opacity-100')).toBe(0)
    // 10 static delays (services 5 + specialists 3 + packages 2 — index 0
    // renders none) + 15 island delays (React SSR, no space after `:`);
    // no static block lands on a 100ms multiple of its step.
    expect(count(html, 'transition-delay:')).toBe(25)
    expect(count(html, 'transition-delay: 100ms')).toBe(0)
    expect(count(html, 'transition-delay:100ms')).toBe(3) // stats 100 + results 100 + testimonials 100
    // The page script's selector (minified to backticks) — exactly one.
    expect(count(html, '[data-reveal]')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // The rose ramp is declared `static`, so it survives Tailwind's pruning
    // even where no class references it.
    expect(count(css, '#e11d48')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#be123c')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fff1f2')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#4c0519')).toBeGreaterThanOrEqual(1)
    // The gold accent (hairline, stars, gradient stop) ships too.
    expect(count(css, '#fbbf24')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#f59e0b')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#f43f5e')).toBeGreaterThanOrEqual(1)
    // The shared indigo default primary is fully re-declared away.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    // The type pairing: Playfair Display headings + Lora body, no Inter.
    expect(count(css, 'Playfair')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'Lora')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, '0 4px 16px')).toBeGreaterThanOrEqual(1) // shadow-soft
    expect(count(css, '.text-gradient')).toBeGreaterThanOrEqual(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // One Google Fonts link with the raw ampersand and two preconnects.
    expect(
      count(
        html,
        'family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Lora:wght@400;500;600;700&display=swap',
      ),
    ).toBe(1)
  })

  it('inlines the reference icon geometry (no icon package)', () => {
    // The Sparkles brand tile ships in the navbar island + the footer.
    expect(count(html, 'M11.017 2.814a1 1 0 0 1 1.966 0')).toBe(2)
    expect(count(html, '<circle cx="4" cy="20" r="2"')).toBe(2)
    // Five testimonial stars (slide 1 only), twelve package checks (4×3).
    expect(count(html, 'M11.525 2.295a.53.53 0 0 1 .95 0')).toBe(5)
    expect(count(html, 'fill-accent-400')).toBe(5)
    expect(count(html, 'M20 6 9 17l-5-5')).toBe(12)
    // Static service icons (one each) and the CTA Gift.
    expect(count(html, 'M12 10v12')).toBe(1) // Flower2 stem
    expect(count(html, 'M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2')).toBe(1) // Hand
    expect(count(html, 'M7 16.3c2.2 0 4-1.83 4-4.05')).toBe(1) // Droplets
    expect(count(html, 'M11 20a10 10 0 0010-10')).toBe(1) // Leaf
    expect(count(html, 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676')).toBe(1) // Heart
    expect(count(html, 'M12 7v14')).toBe(1) // Gift
    expect(count(html, '<rect width="18" height="4" x="3" y="7" rx="1">')).toBe(1)
    // Island geometry: Play, carousel chevrons, FAQ chevron.
    expect(count(html, 'M5 5a2 2 0 0 1 3.008-1.728')).toBe(1)
    expect(count(html, 'm15 18-6-6 6-6')).toBe(1)
    expect(count(html, 'm9 18 6-6-6-6')).toBe(1)
    expect(count(html, 'm6 9 6 6 6-6')).toBe(5)
    // Moon ships, the X / menu swap ships the closed Menu, no ArrowUp
    // (BackToTop is hidden until scrolled).
    expect(count(html, 'M4 5h16')).toBe(1)
    expect(count(html, 'm5 12 7-7 7 7')).toBe(0)
    // Footer social brand marks (inline SVG, authored).
    expect(count(html, '<circle cx="12" cy="12" r="10">')).toBe(1) // Pinterest
    expect(count(html, 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z')).toBe(1) // Facebook
    expect(html.match(/<svg/g)).toHaveLength(39)
    expect(html.match(/<circle/g)).toHaveLength(6)
    expect(html.match(/<rect/g)).toHaveLength(2)
  })
})
