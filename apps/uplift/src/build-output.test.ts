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
    expect(html).toContain('<title>Uplift — Nonprofit Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a nonprofit fundraising template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, mission, programs, impact, stories, get-involved, faq, donate —
    // the footer is a <footer>, the header is the island.
    expect(html.match(/<section/g)).toHaveLength(8)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(count(flat, 'Change Lives, One <span')).toBe(1)
    expect(count(flat, 'Community</span> at a Time</h1>')).toBe(1)
    // mission, programs, impact, stories, get-involved, faq, donate — the
    // hero owns the only h1.
    expect(html.match(/<h2/g)).toHaveLength(7)
    for (const heading of [
      '>Building a Better World Together</h2>',
      '>How We Help</h2>',
      '>Numbers That Matter</h2>',
      '>Lives Transformed</h2>',
      '>Join Our Mission</h2>',
      '>Frequently Asked Questions</h2>',
      '>Every Dollar Makes a Difference</h2>',
    ]) {
      expect(count(tight, heading)).toBe(1)
    }
    // mission 3 + programs 4 + get-involved 3 + faq island 5 + footer
    // columns 3 + footer "Stay Updated" 1.
    expect(html.match(/<h3/g)).toHaveLength(19)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The Navbar island only.
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // donate badge list + 3 footer link columns.
    expect(html.match(/<ul/g)).toHaveLength(4)
    expect(html.match(/<li[ >]/g)).toHaveLength(14)
    // The three testimonial figures.
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // One Manrope stylesheet + both preconnects; the href keeps its raw
    // `?family=` / `&display=swap` separators (single family → no
    // `&family=` / `&amp;family=` form ships).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, '?family=Manrope:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    // Every section target exists exactly once.
    for (const id of [
      'home',
      'mission',
      'programs',
      'impact',
      'stories',
      'get-involved',
      'donate',
      'contact',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
  })

  it('ships the seeded images of the reference (no preloads)', () => {
    expect(html.match(/<img/g)).toHaveLength(4)
    expect(count(html, 'src="https://picsum.photos/')).toBe(4)
    // The hero is eager (as the reference); the three avatars are lazy.
    expect(count(html, 'loading="lazy"')).toBe(3)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'seed/uplift-1/1200/675')).toBe(1)
    expect(count(html, 'seed/uplift-2/96/96')).toBe(1)
    expect(count(html, 'seed/uplift-3/96/96')).toBe(1)
    expect(count(html, 'seed/uplift-4/96/96')).toBe(1)
    expect(count(html, 'alt="Smiling children in an uplifted community"')).toBe(1)
    expect(count(html, 'alt="Portrait of')).toBe(3)
  })

  it('ships exactly four client:load islands in their SSR states', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'props="{}"')).toBe(4)
    expect(count(html, 'component-export="default"')).toBe(4)
    expect(count(html, 'opts="')).toBe(4)
    // Nothing stateful has run — no confirmation status exists.
    expect(count(html, 'role="status"')).toBe(0)
    // Navbar island SSR: light mode, closed drawer, transparent variant.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'id="mobile-menu" class="')).toBe(1)
    // The drawer ships both `lg:hidden` and the closed `hidden` (twMerge
    // keeps them — they are different variants).
    expect(count(html, 'lg:hidden hidden')).toBe(1)
    // hamburger closed + four collapsed FAQ triggers.
    expect(count(html, 'aria-expanded="false"')).toBe(5)
    expect(count(html, 'aria-expanded="true"')).toBe(1)
    // Donate chips: $50 preselected, the other four off.
    expect(count(html, 'aria-pressed="false"')).toBe(4)
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'role="group"')).toBe(1)
    // Five FAQ answer regions (the first ships open).
    expect(count(html, 'role="region"')).toBe(5)
    expect(count(html, 'aria-controls="faq-panel-')).toBe(5)
    expect(count(html, 'id="faq-panel-0"')).toBe(1)
    expect(count(html, 'id="faq-panel-0" role="region"')).toBe(1)
    // Closed hamburger ships the Menu geometry, never the X.
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // Light mode ships the Moon glyph (the Sun circle only after toggle).
    expect(count(html, 'M20.985 12.486a9 9 0 1 1-9.473')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // Both brand links (navbar wordmark + footer brand).
    expect(count(html, 'aria-label="Uplift home"')).toBe(2)
    // The DonatePanel island SSRs the reference's preselected state; the
    // React text-node separator sits between the label and the amount.
    expect(count(flat, 'Donate <!-- -->$50</a>')).toBe(1)
    // The newsletter island SSRs its empty form.
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, '>Subscribe</button>')).toBe(1)
    // Four island chunks ship.
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/FaqAccordion.')).toBe(1)
    expect(count(html, '/_astro/DonatePanel.')).toBe(1)
    expect(count(html, '/_astro/NewsletterForm.')).toBe(1)
  })

  it('ships the reference sections, copy and anchors', () => {
    // Card headings (static bands + the FAQ island).
    for (const cardHeading of [
      '>Education</h3>',
      '>Healthcare</h3>',
      '>Sustainability</h3>',
      '>Education for All</h3>',
      '>Health &amp; Wellness</h3>',
      '>Economic Empowerment</h3>',
      '>Environmental Action</h3>',
      '>Volunteer</h3>',
      '>Fundraise</h3>',
      '>Partner</h3>',
      '>Programs</h3>',
      '>Organization</h3>',
      '>Support</h3>',
      '>Stay Updated</h3>',
    ]) {
      expect(count(tight, cardHeading)).toBe(1)
    }
    expect(count(tight, '>Together, We Make a Difference</span>')).toBe(1)
    expect(count(flat, 'See Our Impact')).toBe(1)
    expect(count(tight, '>See Our Impact</a>')).toBe(1)
    // Hero + navbar island + drawer CTAs (all text-after-icon or plain).
    expect(count(tight, '>Donate Now</a>')).toBe(3)
    // Four hero stats (two values repeat in the impact strip).
    expect(count(tight, '>Lives Changed</p>')).toBe(1)
    expect(count(tight, '>Communities</p>')).toBe(1)
    expect(count(tight, '>Countries</p>')).toBe(1)
    expect(count(tight, '>Raised</p>')).toBe(1)
    expect(count(tight, '>50,000+</p>')).toBe(2)
    expect(count(tight, '>120+</p>')).toBe(2)
    expect(count(tight, '>15</p>')).toBe(1)
    expect(count(tight, '>$10M+</p>')).toBe(1)
    // Impact strip metrics.
    expect(count(tight, '>$2.4M</p>')).toBe(1)
    expect(count(tight, '>Funds Raised<')).toBe(1)
    expect(count(tight, '>Lives Impacted<')).toBe(1)
    expect(count(tight, '>Communities Served<')).toBe(1)
    expect(count(tight, '>350K</p>')).toBe(1)
    expect(count(tight, '>Volunteer Hours<')).toBe(1)
    // FAQ questions ship twice each (button label + panel aria-label).
    for (const question of [
      'Are my donations tax-deductible?',
      'How are my funds allocated?',
      'Can I volunteer remotely?',
      'Can I set up a recurring donation?',
      'Do you work internationally?',
    ]) {
      expect(count(flat, question)).toBe(2)
    }
    expect(count(flat, '501(c)(3)')).toBe(1)
    // Donate chips + trust badges.
    expect(count(tight, '>$25</button>')).toBe(1)
    expect(count(tight, '>$50</button>')).toBe(1)
    expect(count(tight, '>$100</button>')).toBe(1)
    expect(count(tight, '>$250</button>')).toBe(1)
    expect(count(tight, '>Custom</button>')).toBe(1)
    expect(count(flat, '100% Tax Deductible')).toBe(1)
    expect(count(flat, 'Charity Navigator 4-Star')).toBe(1)
    // Newsletter + footer copy.
    expect(count(flat, 'Thanks for subscribing')).toBe(0)
    expect(count(flat, 'Get stories of impact in your inbox, once a month.')).toBe(1)
    expect(
      count(flat, `© ${new Date().getFullYear()} Uplift Foundation. All rights reserved.`),
    ).toBe(1)
    expect(count(flat, 'We use cookies to improve your experience on our site.')).toBe(1)
    expect(count(flat, 'More templates at <a')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(flat, 'https://www.componentdock.com/')).toBe(1)
    expect(count(flat, 'Component Dock')).toBe(1)
    expect(count(tight, '>Uplift</span>')).toBe(2)
    // Anchor census (measured): navbar + footer brand/columns/socials.
    expect(count(flat, 'href="#home"')).toBe(17)
    // About + Mission (desktop + drawer).
    expect(count(flat, 'href="#mission"')).toBe(4)
    expect(count(flat, 'href="#programs"')).toBe(2)
    expect(count(flat, 'href="#impact"')).toBe(3)
    expect(count(flat, 'href="#stories"')).toBe(2)
    expect(count(flat, 'href="#get-involved"')).toBe(2)
    // navbar donate link + drawer + both CTAs + hero CTA + fundraise card.
    expect(count(flat, 'href="#donate"')).toBe(6)
    // navbar + drawer + Volunteer + Partner cards.
    expect(count(flat, 'href="#contact"')).toBe(4)
    // Blog (desktop + drawer) — the reference's decorative dead anchors.
    expect(count(flat, 'href="#"')).toBe(2)
    expect(count(flat, 'mailto:')).toBe(1)
    expect(count(flat, 'target="_blank"')).toBe(0)
  })

  it('ships the resolved shared-component class sets verbatim', () => {
    // Every set below was resolved with the repo's real tailwind-merge
    // (packages/ui ButtonLink `cn` order) before the markup was written;
    // all ButtonLink uses live in static bands, so they ship as plain
    // anchors carrying the exact resolved string.
    const heroCta =
      'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-full bg-primary-600 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-primary-600/25 hover:bg-primary-700'
    const involvedCta =
      'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 mt-6 self-start rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 hover:bg-primary-700'
    // The island's own anchors (Navbar CTA ×2, hero secondary, drawer CTA).
    const navCta =
      'hidden rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700 sm:inline-flex'
    const drawerCta =
      'rounded-full bg-primary-600 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-700'
    const heroSecondary =
      'inline-flex items-center justify-center gap-2 rounded-full bg-white px-10 py-4 text-lg font-bold text-gray-900 shadow-lg shadow-gray-900/10 transition-colors hover:bg-gray-50 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700'

    expect(count(html, heroCta)).toBe(1)
    expect(count(html, involvedCta)).toBe(3)
    expect(count(html, navCta)).toBe(1)
    expect(count(html, drawerCta)).toBe(1)
    expect(count(html, heroSecondary)).toBe(1)
    // The DonatePanel chips resolve through the island's own cn() — the
    // selected state ships once, the four unselected states ship verbatim.
    expect(count(html, 'transition-colors border-primary-500 bg-primary-600 text-white')).toBe(1)
    expect(
      count(
        html,
        'transition-colors border-gray-600 bg-gray-800 text-gray-200 hover:border-primary-500 hover:text-white',
      ),
    ).toBe(4)
  })

  it('ships the lucide geometries of the reference', () => {
    // HandHeart: navbar island + footer brand + Volunteer card.
    expect(count(html, 'M11 14h2a2 2 0 0 0 0-4h-3c-.6')).toBe(3)
    // FAQ chevrons (five SSR'd triggers).
    expect(count(html, 'm6 9 6 6 6-6')).toBe(5)
    // Hero badge + hero CTA + donate CTA.
    expect(count(html, 'M19.414 14.414C21 12.828')).toBe(3)
    // Mission cards.
    expect(count(html, 'M21.42 10.922a1 1 0 0 0-.019')).toBe(1)
    expect(count(html, 'M3.22 13H9.5l.5-1')).toBe(2)
    expect(count(html, 'M11 20a10 10 0 0010-10')).toBe(1)
    // Program cards.
    expect(count(html, 'M20.001 19A2 2 0 0022 17')).toBe(1)
    expect(count(html, 'M16 7h6v6')).toBe(1)
    expect(count(html, 'M7 19H4.815')).toBe(1)
    // Get-involved cards.
    expect(count(html, 'M11 6a13 13 0 0 0 8.4-2.8')).toBe(1)
    expect(count(html, 'm11 17 2 2a1 1 0 1 0 3-3')).toBe(1)
    // Hero "See Our Impact".
    expect(count(html, 'M5 5a2 2 0 0 1 3.008-1.728')).toBe(1)
    // Trust badges (island): ShieldCheck + Award path and circle.
    expect(count(html, 'M20 13c0 5-3.5 7.5')).toBe(1)
    expect(count(html, 'm15.477 12.89 1.515')).toBe(1)
    expect(count(html, '<circle cx="12" cy="8" r="6"')).toBe(1)
    // The three footer brand marks.
    expect(count(html, 'M24 12.073c0-6.627')).toBe(1)
    expect(count(html, 'M12 2.163c3.204')).toBe(1)
    expect(count(html, 'M23.953 4.57a10 10')).toBe(1)
    expect(count(html, 'aria-label="Facebook"')).toBe(1)
    expect(count(html, 'aria-label="Instagram"')).toBe(1)
    expect(count(html, 'aria-label="Twitter"')).toBe(1)
  })

  it('ships the reference entity forms', () => {
    // Exactly one authored `&amp;` (the Health & Wellness card title,
    // interpolated from frontmatter); the island opts JSONs carry the
    // `&quot;` escapes.
    expect(count(flat, '&amp;')).toBe(1)
    expect(count(flat, '&quot;')).toBe(24)
    // No apostrophe anywhere in the copy — neither form ships.
    expect(count(flat, '&#39;')).toBe(0)
    expect(count(flat, "'")).toBe(0)
    // The testimonial quotes ship the authored `&ldquo;` (raw = 0).
    expect(count(flat, '&ldquo;')).toBe(3)
    expect(count(flat, '“')).toBe(0)
  })

  it('ships the brand tokens, fonts and dark variants in the built CSS', () => {
    // The emerald brand scale + orange accent ship (the shared indigo
    // primary is re-declared away by the app block).
    for (const hex of [
      '#059669',
      '#047857',
      '#ecfdf5',
      '#d1fae5',
      '#f97316',
      '#fb923c',
      '#ea580c',
    ]) {
      expect(count(css, hex)).toBeGreaterThanOrEqual(1)
    }
    expect(count(css, 'Manrope')).toBeGreaterThanOrEqual(1)
    // Shared indigo + shared Inter are fully overridden.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#4338ca')).toBe(0)
    expect(count(css, '#eef2ff')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    // The class-based dark variants are generated (the toggle flips
    // `.dark`), even though the build ships light.
    expect(count(css, '.dark\\:bg-gray-900')).toBeGreaterThanOrEqual(1)
    expect(count(css, '.dark\\:bg-gray-950')).toBeGreaterThanOrEqual(1)
    expect(count(css, '.dark\\:text-white')).toBeGreaterThanOrEqual(1)
    expect(count(css, '.dark\\:from-gray-900')).toBeGreaterThanOrEqual(1)
  })
})
