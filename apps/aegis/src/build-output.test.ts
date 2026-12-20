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
    expect(html).toContain('<title>Aegis — Security Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a cybersecurity threat-protection platform landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to main content')).toBe(1)
    // home, solutions, testimonials, contact, faq — the stats band carries
    // aria-label="Key numbers" and no id, the CTA carries
    // aria-label="Get started" and no id, exactly like the reference;
    // the footer is a <footer>.
    expect(html.match(/<section[ >]/g)).toHaveLength(7)
    expect(count(html, 'aria-label="Key numbers"')).toBe(1)
    expect(count(html, 'aria-label="Get started"')).toBe(1)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'solutions',
      'testimonials',
      'contact',
      'faq',
    ])
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    // The typewriter island ships the first word fully rendered + caret.
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Stop Threats Before They Strike|'])
    // defense + testimonials + contact (islands) + faq + cta (static) — 5 h2.
    expect(html.match(/<h2[ >]/g)).toHaveLength(5)
    // 6 defense + Contact Information + 5 faq questions + 3 footer columns
    // + Contact Us — 16 h3.
    expect(html.match(/<h3[ >]/g)).toHaveLength(16)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Complete Cyber Defense',
      'Trusted by Security Leaders',
      'Talk to a Security Expert',
      'Frequently Asked Questions',
      'Ready to Secure Your Organization?',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      // Astro escapes the raw ampersand in the static Defense card title.
      'Endpoint Detection &amp; Response',
      'Cloud Security',
      'Identity Protection',
      'Threat Intelligence',
      'Vulnerability Management',
      'Incident Response',
      'Contact Information',
      'How quickly can Aegis be deployed?',
      'Does Aegis replace our existing SIEM?',
      'What is your false positive rate?',
      'Do you offer 24/7 managed detection and response?',
      'How does Aegis protect against zero-day attacks?',
      'Solutions',
      'Resources',
      'Company',
      'Contact Us',
    ])
  })

  it('ships exactly eight client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(8)
    expect(count(html, 'client="load"')).toBe(8)
    expect(count(html, 'props="{}"')).toBe(7) // Typewriter carries its words prop
    expect(count(html, 'component-export="default"')).toBe(8)
    // One named chunk per island (plus the shared React runtime chunk).
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Typewriter.')).toBe(1)
    expect(count(html, '/_astro/StatsBand.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    expect(count(html, '/_astro/CookieBanner.')).toBe(1)
    expect(count(html, '/_astro/BackToTop.')).toBe(1)
    // Eight island opts/props JSONs: eight × (opts name JSON 4 + empty
    // props 2) = 48 + the Typewriter's words prop ({&quot;words&quot;: +
    // four quoted phrases = 10) = 58.
    expect(count(html, '&quot;')).toBe(58)
    // SSR states: no stateful output has run.
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'Message sent!')).toBe(0)
    expect(count(flat, 'Back to top')).toBe(0) // appears past scrollY > 400
    // The hamburger ships closed; light mode ships; Moon ships (no Sun).
    expect(count(flat, 'aria-expanded="false"')).toBe(5) // hamburger + 4 closed FAQs
    expect(count(flat, 'aria-expanded="true"')).toBe(1) // the first FAQ ships open
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'M20.985 12.486a9 9 0')).toBe(1) // Moon ships
    expect(count(html, 'cx="12" cy="12" r="4"')).toBe(0) // no Sun circle
    // Cookie consent ships visible (localStorage guarded during prerender).
    expect(count(flat, 'role="region"')).toBe(1)
    expect(count(flat, 'aria-label="Cookie consent"')).toBe(1)
    expect(count(flat, '>Decline<')).toBe(1)
    expect(count(flat, '>Accept All<')).toBe(1)
    // Stats band ships the reference's final figures (the count-up guard
    // is true while Astro prerenders — disclosed in PIPELINE.md), with
    // React's text-node separators between prefix / figure / suffix.
    expect(count(html, '10<!-- -->M+')).toBe(1)
    expect(count(html, '500<!-- -->B+')).toBe(1)
    expect(count(html, '0.001<!-- -->%')).toBe(1)
    expect(count(html, '24<!-- -->/7')).toBe(1)
    expect(count(html, 'id="counter-')).toBe(4)
    // Typewriter ships the first word fully rendered + the words prop.
    expect(count(flat, 'Strike')).toBe(2) // heading text + the words prop
    expect(count(flat, 'Spread')).toBe(1) // the words prop only
    expect(count(flat, 'Escalate')).toBe(1)
    expect(count(flat, 'Damage')).toBe(1)
    expect(count(html, '{&quot;words&quot;')).toBe(1)
    // Testimonials ship page 1 of 4.
    expect(count(flat, 'Marcus Chen')).toBe(1)
    expect(count(flat, 'Sarah Blackwell')).toBe(1)
    expect(count(flat, 'James Okafor')).toBe(1)
    expect(count(flat, 'Elena Petrova')).toBe(0)
    expect(count(flat, 'aria-current="true"')).toBe(1)
    expect(count(flat, 'aria-current="false"')).toBe(3)
    expect(count(flat, 'Go to testimonial slide')).toBe(4)
    expect(count(flat, '5 out of 5 stars')).toBe(3)
    // The contact form ships an unvalidated shell.
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<textarea')).toBe(1)
    expect(count(html, 'rows="4"')).toBe(1)
    expect(count(flat, 'Select a project type')).toBe(1)
    // The map embed ships in the contact island.
    expect(count(html, '<iframe')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(1)
    expect(count(html, 'title="Aegis office location map"')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Navbar island
    expect(count(flat, 'Aegis home')).toBe(2) // navbar + footer brand
    expect(count(html, '>Aegis<')).toBe(2)
    expect(count(flat, 'Get Protected')).toBe(1) // desktop pill (drawer not SSR'd)
    // Hero
    expect(count(flat, 'Trusted by 2,000+ Security Teams Worldwide')).toBe(1)
    expect(count(flat, 'Stop Threats Before They')).toBe(1)
    expect(count(flat, 'Start Free Trial')).toBe(2) // hero + CTA band
    expect(count(flat, 'Watch Demo')).toBe(1)
    expect(count(flat, 'Threat Dashboard')).toBe(1)
    expect(count(flat, 'All Systems Protected')).toBe(1)
    expect(count(flat, 'Ransomware attempt blocked')).toBe(1)
    expect(count(flat, 'Score: 12/100')).toBe(1)
    // hero dl labels ship sr-only dt + visible dd; the stats band ships
    // its own label and the `counter-<label>` id carries the label too →
    // 1 (counter id) + 1 (hero dt) + 1 (hero dd) + 1 (band label) = 4.
    expect(count(flat, 'Endpoints Protected')).toBe(4)
    expect(count(flat, 'False Positive Rate')).toBe(4)
    expect(count(flat, 'SOC Coverage')).toBe(4)
    // Defense (static band)
    expect(count(flat, 'Complete Cyber Defense')).toBe(1)
    expect(count(flat, 'Vulnerability Management')).toBe(1)
    // Testimonials island
    expect(count(flat, 'Trusted by Security Leaders')).toBe(1)
    // Contact island
    expect(count(flat, 'Talk to a Security Expert')).toBe(1)
    expect(count(flat, 'Send Message')).toBe(1)
    expect(count(flat, 'security@aegis.io')).toBe(4) // 2 links × href + text
    expect(count(flat, '(555) 567-8901')).toBe(2) // contact card + footer
    expect(count(flat, '1200 Cyber Defense Blvd')).toBe(2) // contact card + footer
    expect(count(flat, 'Sun: Closed')).toBe(1)
    // FAQ island — only the first answer ships open.
    expect(count(flat, 'Frequently Asked Questions')).toBe(1)
    expect(count(flat, 'as little as 24 hours')).toBe(1)
    expect(count(flat, 'zero-day attacks')).toBe(1) // the FAQ question only
    // CTA (static)
    expect(count(flat, 'Ready to Secure Your Organization?')).toBe(1)
    // Footer
    expect(count(flat, 'Advanced threat protection platform for modern teams.')).toBe(1)
    expect(count(flat, 'Aegis. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'Style Guide')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
  })

  it('ships no photographs and no dead anchors (the reference is icon-driven)', () => {
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'href="tel:+155****8901"')).toBe(2) // contact card + footer
    expect(count(html, 'href="mailto:security@aegis.io"')).toBe(2) // contact card + footer
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, '<a href="https://')).toBe(1) // the credit is the only external anchor
    // Anchor census: navbar brand + About + footer brand + 3 socials +
    // 4 company + 3 legal = 13; navbar Solutions + hero Watch Demo +
    // 4 footer Solutions = 6; navbar Pricing + Contact + Get Protected +
    // hero Start Free Trial + 2 CTA anchors = 6; navbar Blog + 4 footer
    // Resources = 5; #main = the skip link.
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
      home: 13,
      solutions: 6,
      contact: 6,
      faq: 5,
    })
  })

  it('ships the reference entity profile and the Inter fonts link', () => {
    // 3 ampersands: the static Defense card title (Astro-escaped) + the
    // map iframe's two authored entity separators (React-escaped).
    expect(count(html, '&amp;')).toBe(3)
    // The testimonial island's React SSR decodes the authored entities →
    // three raw curly pairs (page 1 only), no &ldquo;/&rdquo; left.
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(flat, '“')).toBe(3)
    expect(count(flat, '”')).toBe(3)
    // No apostrophe-bearing copy ships on the static bands or page 1.
    expect(count(html, '&#39;')).toBe(0)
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
    // The rose ramp is declared `static`, so it survives Tailwind's
    // pruning even where no class references them.
    expect(count(css, '#e11d48')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#be123c')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#9f1239')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#881337')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#4c0519')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#fff1f2')).toBeGreaterThanOrEqual(1)
    // The shared indigo primary is fully re-declared away, exactly like
    // the React port's `@theme` block.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(css).toContain('Inter')
    expect(count(html, 'family=Inter:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(count(css, '.dark')).toBeGreaterThan(0)
    // Geometry census: the icon-driven design ships 46 inline svgs
    // (46 path-bearing icons — stars ×15 fill the amber rows) and the
    // two Mail rect bodies (island + footer, attribute order differs).
    expect(count(html, '<svg')).toBe(46)
    expect(count(html, '<path')).toBe(85)
    expect(count(html, '<circle')).toBe(5)
    expect(count(html, '<rect')).toBe(2)
    expect(count(flat, 'fill-amber-400')).toBe(15)
  })
})
