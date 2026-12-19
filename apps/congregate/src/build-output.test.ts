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
    expect(html).toContain('<title>Congregate — Church Community Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a welcoming church community template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, service times, what to expect, watch & listen, get involved,
    // stories, CTA — the footer is a <footer>, the header is the island.
    expect(html.match(/<section/g)).toHaveLength(7)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(count(tight, '>Everyone is welcome here.</h1>')).toBe(1)
    // service times, what to expect, watch & listen, get involved,
    // stories, CTA — the hero owns the only h1.
    expect(html.match(/<h2/g)).toHaveLength(6)
    // service times 3 + features 4 + messages 4 + connect 4 + footer
    // columns 3 + footer contact 1.
    expect(html.match(/<h3/g)).toHaveLength(19)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The Navbar island only.
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // footer contact list + 3 link columns.
    expect(html.match(/<ul/g)).toHaveLength(4)
    expect(html.match(/<li[ >]/g)).toHaveLength(15)
    // The three testimonial figures.
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // One Outfit stylesheet + both preconnects; the href keeps its raw
    // `?family=` / `&display=swap` separators (single family → no
    // `&family=` / `&amp;family=` form ships).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, '?family=Outfit:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('ships the seeded lazy images of the reference (no preloads)', () => {
    expect(html.match(/<img/g)).toHaveLength(8)
    expect(count(html, 'src="https://picsum.photos/')).toBe(8)
    // The hero is eager (as the reference); the other seven are lazy.
    expect(count(html, 'loading="lazy"')).toBe(7)
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, '/1920/1080')).toBe(1)
    expect(count(html, '/800/450')).toBe(4)
    expect(count(html, '/200/200')).toBe(3)
  })

  it('ships exactly one client:load island in its empty SSR state', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1)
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
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'data-variant="transparent"')).toBe(1)
    expect(count(html, 'data-variant="solid"')).toBe(0)
    // Closed hamburger ships the Menu geometry, never the X.
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // Light mode ships the Moon glyph (the Sun circle only after toggle).
    expect(count(html, 'M20.985 12.486a9 9 0 1 1')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // Both brand links (navbar wordmark + footer brand).
    expect(count(html, 'aria-label="Congregate home"')).toBe(2)
  })

  it('ships the reference sections, copy and anchors', () => {
    for (const heading of [
      '>Service Times</h2>',
      ">You're Invited</h2>",
      '>Recent Messages</h2>',
      '>Ways to Connect</h2>',
      '>Real People. Real Hope.</h2>',
      ">Your story isn't over.</h2>",
      '>Join Us</p>',
      '>What to Expect</p>',
      '>Watch &amp; Listen</p>',
      '>Get Involved</p>',
      '>Stories</p>',
    ]) {
      expect(count(tight, heading)).toBe(1)
    }
    // Service cards + feature cards + message cards + connect cards +
    // footer columns + footer contact.
    for (const cardHeading of [
      '>Sunday</h3>',
      '>Wednesday</h3>',
      '>Our Location</h3>',
      '>Welcoming Community</h3>',
      '>Engaging Worship</h3>',
      '>Relevant Teaching</h3>',
      '>Great Kids Programs</h3>',
      '>Unshakeable Peace in the Storm</h3>',
      '>Unshakeable Faith Over Fear</h3>',
      '>Unshakeable Built to Last</h3>',
      '>The Gift of Hope</h3>',
      '>Join a Group</h3>',
      '>Serve with Us</h3>',
      '>Next Steps</h3>',
      '>Visit</h3>',
      '>Connect</h3>',
      '>Resources</h3>',
      '>Contact</h3>',
    ]) {
      expect(count(tight, cardHeading)).toBe(1)
    }
    // The GetInvolved "Plan Your Visit" card title is the only h3 copy.
    expect(count(tight, '>Plan Your Visit</h3>')).toBe(1)
    // Message titles also ship as image alts.
    expect(count(flat, 'Unshakeable Peace in the Storm')).toBe(2)
    expect(count(flat, 'The Gift of Hope')).toBe(2)
    expect(count(tight, '>38:24</span>')).toBe(1)
    expect(count(tight, '>Christmas</span>')).toBe(1)
    expect(count(flat, 'Pastor David Chen')).toBe(3)
    expect(count(flat, 'Pastor Sarah Mitchell')).toBe(1)
    for (const author of [
      '>The Martinez Family</span>',
      '>James K.</span>',
      '>Michelle T.</span>',
    ]) {
      expect(count(tight, author)).toBe(1)
    }
    for (const stat of ['>10+</dd>', '>500+</dd>', '>50+</dd>']) {
      expect(count(tight, stat)).toBe(1)
    }
    for (const label of [
      '>Years Serving Austin</dt>',
      '>Weekly Attendance</dt>',
      '>Small Groups</dt>',
    ]) {
      expect(count(tight, label)).toBe(1)
    }
    // Six flat copies of Plan Your Visit: navbar ×2, hero, the connect
    // card h3, the CTA band and the footer Visit column.
    expect(count(flat, 'Plan Your Visit')).toBe(6)
    expect(count(tight, '>Plan Your Visit</a>')).toBe(4)
    expect(count(tight, 'Plan Your Visit<svg')).toBe(1)
    expect(count(tight, 'Plan Visit<svg')).toBe(1)
    expect(count(tight, '>View All Messages</a>')).toBe(1)
    expect(count(tight, '>Watch Online</a>')).toBe(1)
    expect(count(tight, '>Watch a Message</a>')).toBe(1)
    expect(count(flat, 'Watch Live Every Sunday')).toBe(1)
    expect(count(flat, 'Get Directions')).toBe(1)
    expect(count(flat, 'Scroll')).toBe(1)
    expect(count(tight, 'Scroll<svg')).toBe(1)
    // Astro strips the newline before the icon exactly like the JSX.
    expect(count(tight, '</svg>Plan Your Visit')).toBe(1)
    expect(count(tight, '</svg>Watch Online')).toBe(1)
    expect(count(tight, '</svg>Watch Live Every Sunday')).toBe(1)
    expect(count(tight, 'Find a Group<svg')).toBe(1)
    expect(count(tight, 'Start Serving<svg')).toBe(1)
    expect(count(tight, 'Explore Next Steps<svg')).toBe(1)
    expect(count(flat, 'hello@congregate.church')).toBe(2)
    expect(count(flat, '(555) 234-5678')).toBe(1)
    expect(count(flat, '1200 Grace Avenue, Austin, TX 78701')).toBe(1)
    expect(count(flat, 'Hope City Kids')).toBe(1)
    expect(count(flat, '© 2026 Congregate. All rights reserved.')).toBe(1)
    expect(count(flat, 'More templates at <a')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(flat, 'https://www.componentdock.com/')).toBe(1)
    expect(count(flat, 'Component Dock')).toBe(1)
    expect(count(flat, 'Congregate')).toBe(13)
    // The two service values ship the entity form (authored `&amp;`).
    expect(count(flat, '9:00 AM &amp; 11:00 AM')).toBe(1)
    expect(count(flat, 'In-person &amp; Online')).toBe(1)
    expect(count(flat, 'Watch &amp; Listen')).toBe(1)
  })

  it('ships the reference anchor census', () => {
    // navbar wordmark + footer brand + 12 column links + 2 legal links,
    // with a real hero target.
    expect(count(flat, 'href="#home"')).toBe(16)
    expect(count(html, 'id="home"')).toBe(1)
    // navbar desktop + drawer.
    expect(count(flat, 'href="#about"')).toBe(2)
    expect(count(flat, 'href="#watch"')).toBe(6)
    expect(count(flat, 'href="#connect"')).toBe(5)
    expect(count(flat, 'href="#give"')).toBe(2)
    expect(count(flat, 'href="#service-times"')).toBe(6)
    // The reference has no dead `#` anchors.
    expect(count(flat, 'href="#"')).toBe(0)
    // footer socials ×3 + the external Get Directions link.
    expect(count(flat, 'target="_blank"')).toBe(4)
    expect(count(flat, 'rel="noreferrer"')).toBe(4)
    expect(count(flat, 'mailto:')).toBe(1)
    expect(count(flat, 'tel:')).toBe(1)
  })

  it('ships the resolved shared-component class sets verbatim', () => {
    // Every set below was resolved with the repo's real tailwind-merge
    // (packages/ui ButtonLink `cn` order) before the markup was written;
    // both ButtonLink uses live in static bands, so they ship as plain
    // anchors carrying the exact resolved string.
    const heroCta =
      'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-lg bg-amber-500 px-8 py-4 text-lg font-semibold text-white hover:bg-amber-600'
    const ctaCta =
      'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-lg bg-amber-500 px-6 py-3 font-semibold text-white hover:bg-amber-600'
    const navCta =
      'hidden rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-600 lg:inline-flex'
    const getDirections =
      'mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber-600 transition-colors hover:text-amber-700 dark:text-amber-400'

    expect(count(html, heroCta)).toBe(1)
    expect(count(html, ctaCta)).toBe(1)
    expect(count(html, navCta)).toBe(1)
    expect(count(html, getDirections)).toBe(1)
  })

  it('ships the lucide geometries of the reference', () => {
    // Navbar island + footer brand.
    expect(count(html, 'd="M10 9h4"')).toBe(2)
    expect(count(html, 'd="M14 21v-3a2 2 0 0 0-4 0v3"')).toBe(2)
    // Sunday card.
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
    expect(count(html, 'd="M12 6v6l4 2"')).toBe(1)
    // Wednesday card.
    expect(count(html, '<rect x="3" y="3" width="18" height="18" rx="2"')).toBe(1)
    // Service card + Get Directions + connect card + footer.
    expect(count(html, 'd="M20 10c0 4.993-5.539')).toBe(4)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(4)
    // Users: feature card + connect card.
    expect(count(html, 'd="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"')).toBe(2)
    expect(count(html, '<circle cx="9" cy="7" r="4"')).toBe(2)
    // Music (Engaging Worship) — two circles summed.
    expect(count(html, 'd="M9 18V5l12-2v13"')).toBe(1)
    expect(
      count(html, '<circle cx="6" cy="18" r="3"') + count(html, '<circle cx="18" cy="16" r="3"'),
    ).toBe(2)
    // BookOpen (Relevant Teaching).
    expect(count(html, 'M20.001 19A2 2 0 0022 17V5')).toBe(1)
    // Sparkles (Great Kids Programs).
    expect(count(html, 'M11.017 2.814a1 1 0 0 1 1.966 0')).toBe(1)
    expect(count(html, '<circle cx="4" cy="20" r="2"')).toBe(1)
    // Heart (Serve with Us).
    expect(count(html, 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676')).toBe(1)
    // ChevronRight: Next Steps card icon + the four connect-card links.
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(5)
    // ArrowRight: hero CTA + CTA band.
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    // Hero scroll indicator.
    expect(count(html, 'd="m19 12-7 7-7-7"')).toBe(1)
    // Hero Watch Online + Watch Live CTA.
    expect(count(html, 'M5 5a2 2 0 0 1 3.008-1.728')).toBe(2)
    // Footer contact row.
    expect(count(html, 'd="m22 7-8.991 5.727')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(count(html, 'd="M13.832 16.568')).toBe(1)
    // The three footer brand marks.
    expect(count(html, 'M24 12.073c0-6.627')).toBe(1)
    expect(count(html, 'M12 2.163c3.204 0')).toBe(1)
    expect(count(html, 'M23.498 6.186a3.016')).toBe(1)
    expect(count(html, 'aria-label="Facebook"')).toBe(1)
    expect(count(html, 'aria-label="Instagram"')).toBe(1)
    expect(count(html, 'aria-label="YouTube"')).toBe(1)
  })

  it('ships the reference entity forms', () => {
    // Three authored `&amp;` (the Watch & Listen eyebrow + the two
    // service values); the island opts JSON carries six `&quot;`.
    expect(count(flat, '&amp;')).toBe(3)
    expect(count(flat, '&quot;')).toBe(6)
    // Apostrophes in .astro literal text ship raw (9), apostrophes in
    // frontmatter expressions escape to `&#39;` (6).
    expect(count(flat, "'")).toBe(9)
    expect(count(flat, '&#39;')).toBe(6)
    // The testimonial quotes ship the authored `&ldquo;` / `&rdquo;`.
    expect(count(flat, '&ldquo;')).toBe(3)
    expect(count(flat, '“')).toBe(0)
    expect(count(flat, '’')).toBe(0)
  })

  it('ships the brand tokens, fonts and dark variants in the built CSS', () => {
    // The amber brand scale + charcoal neutral + cream tint ship (the
    // shared indigo primary is re-declared away by the app block).
    for (const hex of [
      '#f59e0b',
      '#d97706',
      '#fffbeb',
      '#fef3c7',
      '#b45309',
      '#78350f',
      '#1a1a1a',
      '#383838',
      '#f7f7f7',
      '#fefdfb',
    ]) {
      expect(count(css, hex)).toBeGreaterThanOrEqual(1)
    }
    expect(count(css, 'Outfit')).toBeGreaterThanOrEqual(1)
    // Shared indigo + shared Inter are fully overridden.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '#eef2ff')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    // The class-based dark variants are generated (the toggle flips
    // `.dark`), even though the build ships light.
    expect(count(css, '.dark\\:bg-charcoal-900')).toBeGreaterThanOrEqual(1)
    expect(count(css, '.dark\\:bg-charcoal-800')).toBeGreaterThanOrEqual(1)
    expect(count(css, '.dark\\:text-white')).toBeGreaterThanOrEqual(1)
  })
})
