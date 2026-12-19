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
    expect(html).toContain('<title>Verdict — Law Firm Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a law firm landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> — the footer carries no nav landmark.
    expect(html.match(/<nav[ >]/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // hero, practice areas, legacy, attorneys, testimonials, cta — the
    // footer is a <footer>, the hero's form lives in an island div.
    expect(html.match(/<section[ >]/g)).toHaveLength(6)
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(
      count(tight, '>Trusted Legal <span class="italic text-accent-400">Excellence</span></h1>'),
    ).toBe(1)
    // practice areas, legacy, attorneys, testimonials, cta (+3 footer
    // column headings, +6 practice cards, +4 value cards, +4 attorney
    // cards, +1 form heading) — 5 h2, 18 h3 in document order.
    expect(html.match(/<h2[ >]/g)).toHaveLength(5)
    expect(html.match(/<h3[ >]/g)).toHaveLength(18)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Practice Areas',
      'A Legacy of Legal Excellence',
      'Meet Our Attorneys',
      'What Our Clients Say',
      'Ready to Discuss Your Legal Matter?',
    ])
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Free Case Evaluation',
      'Corporate Law',
      'Litigation',
      'Real Estate',
      'Family Law',
      'Estate Planning',
      'Criminal Defense',
      'Proven Track Record',
      'Client-Focused Approach',
      'Industry Recognition',
      'Transparent Communication',
      'James Morrison',
      'Sarah Chen',
      'Michael Thompson',
      'Elena Rodriguez',
      'Practice Areas',
      'Quick Links',
      'Contact Us',
    ])
    // Section anchors: only four sections carry ids (testimonials and the
    // CTA band are plain bands in the reference too).
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'services',
      'about',
      'attorneys',
    ])
  })

  it('ships exactly two client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    // The island SSR states: the top bar + nav markup and the form card.
    expect(count(flat, '(555) 234-5678')).toBe(2) // top bar + footer column
    expect(count(flat, 'Mon - Fri: 8:00 AM - 6:00 PM')).toBe(2) // top bar + footer column
    expect(count(flat, 'Free Case Evaluation')).toBe(1)
    expect(count(flat, 'Request Free Consultation')).toBe(2) // form button + CTA band
    expect(count(flat, 'type="submit"')).toBe(1)
    expect(count(flat, 'noValidate')).toBe(1)
    expect(count(flat, 'Select Practice Area')).toBe(1)
    expect(count(flat, 'Corporate Law</option>')).toBe(1)
    // The success state must NOT ship: the form starts unsent.
    expect(count(flat, 'Request received')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'By submitting, you agree to our Privacy Policy')).toBe(1)
    // Hamburger + dark toggle are inside the navbar island's SSR markup.
    expect(count(flat, 'aria-label="Open menu"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
  })

  it('contains every section of the reference in order with its content', () => {
    // Top bar + navbar
    expect(count(flat, 'hello@verdictlaw.com')).toBe(2)
    expect(count(flat, 'Verdict home')).toBe(2) // navbar + footer brand
    expect(count(flat, 'Free Consultation')).toBeGreaterThanOrEqual(3)
    // Hero
    expect(count(flat, 'Serving clients since 1985')).toBe(1)
    expect(count(flat, 'Trusted Legal')).toBe(1)
    expect(count(flat, 'Our Practice Areas')).toBe(1)
    expect(count(flat, 'AV Rated')).toBe(1)
    expect(count(flat, '24/7 Available')).toBe(1)
    expect(count(flat, 'picsum.photos/seed/verdict-hero/1920/1080')).toBe(1)
    expect(count(flat, 'opacity-20')).toBe(1)
    // Practice areas
    expect(count(flat, 'What We Do')).toBe(1)
    expect(count(flat, 'Learn More')).toBe(6)
    expect(count(flat, 'Talk to our team')).toBe(1)
    // Legacy
    expect(count(flat, 'Year Founded')).toBe(1)
    expect(count(flat, 'About Our Firm')).toBe(1)
    expect(count(flat, 'Cases Won')).toBe(1)
    expect(count(flat, 'Client Satisfaction')).toBe(1)
    // Attorneys
    expect(count(flat, 'Our Legal Team')).toBe(1)
    expect(count(flat, 'picsum.photos/seed/verdict-')).toBe(5) // 4 portraits + hero seed
    expect(count(html, 'loading="lazy"')).toBe(4)
    // Testimonials + recognition strip
    expect(count(flat, 'Client Testimonials')).toBe(1)
    expect(count(flat, 'Robert Williams')).toBe(1)
    expect(count(flat, 'Patricia Thompson')).toBe(1)
    expect(count(flat, 'Recognized By Leading Legal Publications')).toBe(1)
    expect(count(flat, 'Super Lawyers')).toBe(1)
    expect(count(flat, 'Martindale-Hubbell')).toBe(2) // trust indicator + recognition pill
    // CTA
    expect(count(flat, 'Schedule a free, confidential consultation')).toBe(1)
    expect(count(flat, 'Free initial consultation')).toBe(1)
    expect(count(flat, 'in-person or virtual')).toBe(1)
    // Footer
    expect(count(flat, 'Quick Links')).toBe(1)
    expect(count(flat, 'Contact Us')).toBe(1)
    expect(count(flat, 'should be taken as legal advice')).toBe(1)
    expect(count(flat, 'Verdict. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(2) // form disclaimer + footer link
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
  })

  it('ships the brand tokens and font pairing in the built stylesheet', () => {
    // Navy + gold ramps are declared `static`, so they survive Tailwind's
    // pruning even where no class references them.
    expect(count(css, '#102a43')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#0a1929')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#c9a227')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#facc15')).toBeGreaterThanOrEqual(1)
    expect(css).toContain('Playfair Display')
    expect(css).toContain('Inter')
    expect(
      count(html, 'family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600;700'),
    ).toBe(1)
    // Class-based dark variant is active (the navbar toggles .dark).
    expect(css).toContain('.dark')
    expect(count(css, 'font-display')).toBeGreaterThanOrEqual(1)
  })
})
