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

/** lightningcss shortens repeated-triplet hex (#999999 → #999) in some
 *  contexts — accept either form when asserting a token. */
function hasHex(css: string, hex: string) {
  const short =
    hex.length === 7 &&
    hex[1] === hex[3] &&
    hex[3] === hex[5] &&
    hex[2] === hex[4] &&
    hex[4] === hex[6]
      ? `#${hex.slice(1, 3)}`
      : null
  return css.includes(hex) || (short !== null && css.includes(short))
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

  it('exports a light static page with the template title, description and landmarks', () => {
    // The design ships light by default (the reference is a light theme
    // and the navbar island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Podium — Tech Conference Template</title>')
    expect(
      count(
        flat,
        'Podium — a tech conference landing template. Speakers, three-day schedule, tickets, sponsors, venue and countdown to the big day.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main id="main">')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, speakers, schedule, tickets, sponsors, venue, cta — the
    // footer is a <footer>, not a <section>.
    expect(html.match(/<section/g)).toHaveLength(7)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // speakers, schedule, tickets, sponsors, venue, cta.
    expect(html.match(/<h2/g)).toHaveLength(6)
    // speaker cards 6 + schedule rows 9 + ticket tiers 4 + sponsors
    // callout 1 + venue cards 3.
    expect(html.match(/<h3/g)).toHaveLength(23)
    // tickets trust strip 3 + footer column titles 3.
    expect(html.match(/<h4/g)).toHaveLength(6)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // navbar + the footer's Event and Resources columns.
    expect(html.match(/<nav/g)).toHaveLength(3)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // tickets features 4 + venue features/hotels 2 + footer lists 3 +
    // cta trust 1.
    expect(html.match(/<ul/g)).toHaveLength(10)
    // 27 feature rows + 6 venue features + 3 hotels + 14 footer links +
    // 3 trust items.
    expect(html.match(/<li[ >]/g)).toHaveLength(53)
    // No figure/blockquote in this design.
    expect(html.match(/<figure/g) ?? []).toHaveLength(0)
    expect(html.match(/<blockquote/g) ?? []).toHaveLength(0)
    // Six speaker photos, all lazy — the hero and CTA are pure gradients.
    expect(html.match(/<img/g)).toHaveLength(6)
    expect(count(html, 'src="https://picsum.photos/')).toBe(6)
    expect(count(html, 'loading="lazy"')).toBe(6)
    expect(count(html, 'loading="eager"')).toBe(0)
    // No island renders an image, so nothing is preloaded.
    expect(count(html, 'rel="preload" as="image"')).toBe(0)
    // One Space Grotesk stylesheet + both preconnects (raw &display=).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Space+Grotesk:wght@400;500;600;700&display=swap')).toBe(1)
    expect(count(html, '&amp;display')).toBe(0)
    // Skip link + main landmark.
    expect(count(tight, 'Skip to main content')).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'sr-only focus:not-sr-only')).toBe(1)
    expect(count(html, 'focus:bg-primary-500')).toBe(1)
    // Section ids the reference defines; `#home` stays dangling (no
    // id="home" target) — reproduced 1:1.
    for (const id of [
      'main',
      'speakers',
      'schedule',
      'tickets',
      'sponsors',
      'venue',
      'mobile-menu',
      'tab-day1',
      'panel-day1',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'id="home"')).toBe(0)
    // Anchor census (measured): navbar desktop+mobile Tickets links and
    // Get Tickets CTAs, hero CTA, three ticket CTAs, CTA banner, footer.
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#home"')).toBe(9) // navbar + footer brand + 5 resources + 2 legal
    expect(count(html, 'href="#speakers"')).toBe(16) // nav ×2 + hero + 12 socials + footer
    expect(count(html, 'href="#schedule"')).toBe(9) // nav ×2 + 5 add-to-calendar + download + footer
    expect(count(html, 'href="#tickets"')).toBe(10) // nav ×2 + nav CTA ×2 + hero + 3 tiers + cta + footer
    expect(count(html, 'href="#sponsors"')).toBe(5)
    expect(count(html, 'href="#venue"')).toBe(5)
    // Footer socials are real external links, as in the reference.
    expect(count(html, 'target="_blank"')).toBe(4)
    expect(count(html, 'rel="noopener noreferrer"')).toBe(4)
    // Component Dock credit — and the {' '} space ships before the anchor.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    // The body wrapper class set.
    expect(
      count(
        html,
        'min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100',
      ),
    ).toBe(1)
  })

  it('renders the navbar island with the wordmark, five links and the closed dark toggle', () => {
    // Both wordmarks ship as spans (header + footer brand block).
    expect(count(tight, '>Podium</span>')).toBe(2)
    expect(count(html, 'aria-label="Podium home"')).toBe(2)
    // Each nav label ships twice in the navbar (desktop + mobile) and the
    // footer's Event column repeats all five.
    for (const label of ['Speakers', 'Schedule', 'Tickets', 'Sponsors', 'Venue']) {
      expect(count(tight, `>${label}</a>`)).toBe(3)
    }
    // "Get Tickets": navbar desktop + mobile; the CTA band's copy differs.
    expect(count(tight, '>Get Tickets</a>')).toBe(2)
    // The island SSR starts in light mode (toggle offers the dark switch)
    // and ships the Moon glyph; the Sun never ships.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Switch to light mode"')).toBe(0)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // The hamburger ships closed: Menu geometry, no X geometry, the
    // always-present hidden mobile menu.
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(
      count(
        html,
        'id="mobile-menu" class="border-t border-white/10 bg-gray-950/95 px-4 py-6 backdrop-blur-xl lg:hidden hidden"',
      ),
    ).toBe(1)
    // The Presentation tile geometry ships twice (navbar + footer brand);
    // the gradient tile class appears on both plus every gradient pill.
    expect(count(html, 'd="M2 3h20"')).toBe(2)
    expect(count(html, 'rounded-full bg-gradient-to-r from-primary-500 to-accent-500')).toBe(9)
    // Desktop link row + the gradient "Get Tickets" pill's class set.
    expect(count(html, 'hidden items-center gap-7 lg:flex')).toBe(1)
    expect(
      count(
        html,
        'class="hidden items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-shadow hover:shadow-xl lg:inline-flex"',
      ),
    ).toBe(1)
  })

  it('renders the hero with the aurora mesh, headline, countdown island and stats', () => {
    expect(count(flat, 'March 15-17, 2032 • San Francisco, CA')).toBe(1)
    // The accent word sits in a span; "The Premier " keeps its space and
    // " Conference" follows the span.
    expect(count(html, 'The Premier <span')).toBe(1)
    expect(count(tight, '>Technology</span>')).toBe(1)
    expect(count(tight, '>Conference</h1>')).toBe(1)
    expect(
      count(
        flat,
        'Join 3,000+ tech leaders, engineers, and visionaries for three days of inspiring keynotes, hands-on workshops, and world-class networking.',
      ),
    ).toBe(1)
    // Aurora: gradient base, two 120px orbs + one 100px orb, grid overlay
    // (hero + CTA banner share the pattern).
    expect(count(html, 'from-primary-950 via-gray-950 to-accent-950')).toBe(2)
    expect(count(html, 'blur-[120px]')).toBe(4)
    expect(count(html, 'blur-[100px]')).toBe(1)
    expect(count(html, 'bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)')).toBe(2)
    // Countdown island: four labels, four zero-padded digit boxes (the
    // exact remaining time drifts with the build date — assert shape).
    for (const label of ['Days', 'Hours', 'Minutes', 'Seconds']) {
      expect(count(tight, `>${label}</div>`)).toBe(1)
    }
    expect(count(html, 'tabular-nums')).toBe(4)
    expect(flat.match(/>[0-9]{2,4}<\/div>/g)).toHaveLength(4)
    // CTAs: the primary's copy is followed directly by the ArrowRight svg
    // (Astro strips the newline like the reference's JSX); the ghost
    // button closes right after its text.
    expect(count(flat, 'Get Your Tickets')).toBe(1)
    expect(count(html, 'Get Your Tickets<svg')).toBe(1)
    expect(count(tight, '>View Speakers</a>')).toBe(1)
    expect(count(flat, 'View Speakers')).toBe(1)
    // Four stats in a single dl.
    expect(count(html, '<dl')).toBe(1)
    expect(count(tight, '>3,000+</dt>')).toBe(1)
    expect(count(tight, '>50+</dt>')).toBe(1)
    expect(count(tight, '>3</dt>')).toBe(1)
    expect(count(tight, '>20+</dt>')).toBe(1)
    // SCROLL indicator with the bouncing ChevronDown.
    expect(count(tight, '>SCROLL</span>')).toBe(1)
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(1)
    expect(count(html, 'animate-bounce')).toBe(1)
    // ArrowRight geometry: hero primary + CTA banner.
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    // The shared ButtonLink class sets resolved with the real
    // tailwind-merge (hero primary + ghost), each = 1.
    expect(
      count(
        html,
        'class="inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary-500/25 transition-shadow hover:shadow-xl"',
      ),
    ).toBe(2) // hero primary + CTA banner "Get Tickets Now"
    expect(
      count(
        html,
        'class="inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-full border-2 border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/10"',
      ),
    ).toBe(1)
  })

  it('renders the static speakers band with six cards', () => {
    expect(count(tight, '>World-Class Speakers</p>')).toBe(1)
    expect(count(html, 'Learn From the <span')).toBe(1)
    expect(count(tight, '>Best</span>')).toBe(1)
    expect(
      count(flat, 'Industry leaders and innovators sharing their insights and expertise.'),
    ).toBe(1)
    expect(
      count(html, 'group relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-900'),
    ).toBe(6)
    expect(count(html, 'aspect-[4/5]')).toBe(6)
    expect(count(html, 'text-sm font-medium text-primary-400')).toBe(6)
    // Names: card h3 + avatar alt + two social aria-labels, plus the
    // schedule island SSRs the Day-1 speakers.
    expect(count(flat, 'Dr. Sarah Chen')).toBe(5)
    expect(count(flat, 'Marcus Johnson')).toBe(5)
    expect(count(flat, 'David Kim')).toBe(5)
    expect(count(flat, 'Elena Rodriguez')).toBe(4)
    expect(count(flat, 'Aisha Patel')).toBe(4)
    expect(count(flat, 'James Wright')).toBe(4)
    // The ampersand in Elena's role escapes the same way React SSR does.
    expect(count(html, 'Founder &amp; CEO, GreenTech Ventures')).toBe(1)
    expect(count(flat, 'Founder & CEO, GreenTech Ventures')).toBe(0)
    // Six seeded 400×500 photos, one per card, all lazy.
    for (let i = 1; i <= 6; i++) {
      expect(count(html, `seed/podium-${i}/400/500`)).toBe(1)
    }
    expect(count(html, 'on X"')).toBe(6)
    expect(count(html, 'on LinkedIn"')).toBe(6)
    // The filled X / LinkedIn brand paths ship 6× (cards) + 1× (footer).
    expect(count(html, 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406')).toBe(7)
    expect(count(html, 'M20.447 20.452h-3.554v-5.569c0-1.328')).toBe(7)
  })

  it('renders the schedule island with three day tabs and the Day-1 timeline', () => {
    expect(count(tight, '>3-Day Event</p>')).toBe(1)
    // The schedule island's h2 ships React's text-node comment separator
    // ("Event<!-- --> <span"); the venue band's static h2 does not.
    expect(count(html, 'Event<!-- --> <span')).toBe(1)
    expect(count(html, 'Event <span')).toBe(1)
    expect(count(tight, '>Schedule</span>')).toBe(1)
    expect(count(html, 'role="tablist"')).toBe(1)
    expect(html.match(/role="tab"/g)).toHaveLength(3)
    expect(count(html, 'aria-selected="true"')).toBe(1)
    expect(count(html, 'aria-selected="false"')).toBe(2)
    expect(count(html, 'role="tabpanel"')).toBe(1)
    expect(count(html, 'id="tab-day1"')).toBe(1)
    expect(count(html, 'id="panel-day1"')).toBe(1)
    // React SSR separates the label/sublabel text nodes with comments.
    expect(count(html, '>March 15<!-- --> <!-- -->Day 1</button>')).toBe(1)
    expect(count(html, '>March 16<!-- --> <!-- -->Day 2</button>')).toBe(1)
    expect(count(html, '>March 17<!-- --> <!-- -->Day 3</button>')).toBe(1)
    // Day-1 timeline ships; Day 2/3 content is client-side only.
    expect(count(flat, 'Opening Keynote: The Future of AI')).toBe(1)
    expect(count(flat, 'Registration &amp; Breakfast')).toBe(1)
    expect(count(flat, 'Workshop: Kubernetes Deep Dive')).toBe(0)
    expect(count(flat, 'Closing Keynote')).toBe(0)
    expect(count(flat, 'Lightning Talks')).toBe(0)
    // Five Day-1 "Add to Calendar" rows + legend + download link.
    expect(count(flat, 'Add to Calendar')).toBe(5)
    expect(count(tight, '>Legend</span>')).toBe(1)
    expect(count(flat, 'Download Full Schedule (PDF)')).toBe(1)
    // Type chips: Day 1 rows (Keynote 1 / Talk 3 / Workshop 1 / Break 3 /
    // Networking 1) + the five legend chips.
    expect(count(tight, '>Keynote</span>')).toBe(2)
    expect(count(tight, '>Talk</span>')).toBe(4)
    expect(count(tight, '>Workshop</span>')).toBe(2)
    expect(count(tight, '>Break</span>')).toBe(4)
    expect(count(tight, '>Networking</span>')).toBe(2)
    // MapPin (9 rows + venue card + venue CTA + cta banner + footer) and
    // Calendar (5 rows + hero badge + cta date + footer email) geometry.
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(13)
    expect(count(html, '<rect x="3" y="3" width="18" height="18" rx="2"')).toBe(8)
    expect(count(html, 'd="M12 15V3"')).toBe(1) // the Download glyph
    // Active/inactive tab class sets (tailwind-merge resolved by SSR).
    expect(
      count(
        html,
        'class="rounded-full px-5 py-2.5 text-sm font-medium transition-colors bg-gray-900 text-white dark:bg-white dark:text-gray-900"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'class="rounded-full px-5 py-2.5 text-sm font-medium transition-colors text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"',
      ),
    ).toBe(2)
  })

  it('renders the static tickets band with four tiers and the trust strip', () => {
    expect(count(tight, '>Limited Availability</p>')).toBe(1)
    expect(count(html, 'Get Your <span')).toBe(1)
    expect(count(tight, '>Tickets</span>')).toBe(1)
    for (const tier of ['Early Bird', 'Regular', 'VIP', 'Team']) {
      expect(count(tight, `>${tier}</h3>`)).toBe(1)
    }
    expect(count(tight, '>Sold Out</span>')).toBe(1) // badge
    expect(count(flat, 'Sold Out')).toBe(2) // badge + disabled button
    expect(count(html, '<button type="button" disabled')).toBe(1)
    expect(count(tight, '>Most Popular</span>')).toBe(1)
    expect(count(tight, '>$299</span>')).toBe(1)
    expect(count(tight, '>$499</span>')).toBe(2) // Regular price + strikethrough
    expect(count(tight, '>$899</span>')).toBe(1)
    expect(count(tight, '>$1899</span>')).toBe(1)
    expect(count(html, 'line-through')).toBe(1)
    expect(count(flat, 'Get Regular Pass')).toBe(1)
    expect(count(flat, 'Get VIP Pass')).toBe(1)
    expect(count(flat, 'Get Team Pass')).toBe(1)
    // Check glyphs: 5 + 6 + 8 + 8 feature rows = 27.
    expect(count(html, 'd="M20 6 9 17l-5-5"')).toBe(27)
    // Trust strip: the three titles ship here AND in the CTA banner;
    // ShieldCheck / Zap / RefreshCcw each ship twice (tickets + cta).
    expect(count(flat, 'Secure checkout')).toBe(2)
    expect(count(flat, '30-day refund policy')).toBe(2)
    expect(count(flat, 'Instant confirmation')).toBe(2)
    expect(
      count(
        html,
        'd="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"',
      ),
    ).toBe(2)
    expect(
      count(
        html,
        'd="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"',
      ),
    ).toBe(2)
    expect(count(html, 'd="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"')).toBe(2)
    // Card + badge + CTA class sets (tailwind-merge resolved), each = 1.
    expect(
      count(
        html,
        'class="relative rounded-2xl border-2 p-8 transition-all border-gray-200 bg-gray-50 opacity-75 dark:border-gray-800 dark:bg-gray-900"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'class="relative rounded-2xl border-2 p-8 transition-all border-primary-500 bg-primary-50 dark:bg-primary-950/50"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'class="relative rounded-2xl border-2 p-8 transition-all border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"',
      ),
    ).toBe(2) // VIP + Team
    expect(
      count(
        html,
        'class="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-sm font-semibold text-white bg-gray-500"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'class="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-accent-500"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'class="mt-8 w-full px-6 py-3 text-center font-semibold rounded-full bg-gray-300 text-gray-500 cursor-not-allowed"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'class="mt-8 block w-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-6 py-3 text-center font-semibold text-white shadow-lg shadow-primary-500/25 transition-shadow hover:shadow-xl"',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'class="mt-8 block w-full rounded-full border-2 border-gray-300 px-6 py-3 text-center font-semibold text-gray-700 transition-colors hover:border-primary-500 hover:text-primary-500 dark:border-gray-600 dark:text-gray-200 dark:hover:border-primary-400 dark:hover:text-primary-400"',
      ),
    ).toBe(2) // VIP + Team
  })

  it('renders the static sponsors band with four tiers and the callout', () => {
    expect(count(tight, '>Our Partners</p>')).toBe(1)
    expect(count(html, 'Proudly <span')).toBe(1)
    expect(count(tight, '>Sponsored By</span>')).toBe(1)
    expect(
      count(flat, 'We are grateful to the organizations that make this conference possible.'),
    ).toBe(1)
    for (const label of [
      'Platinum Sponsors',
      'Gold Sponsors',
      'Silver Sponsors',
      'Community Partners',
    ]) {
      expect(count(flat, label)).toBe(1)
    }
    for (const name of [
      'TechCorp',
      'DataFlow',
      'SecureNet',
      'DevTools Inc',
      'StartupHub',
      'CodeCraft',
      'InnovateLab',
      'TechMedia',
      'DevCommunity',
    ]) {
      expect(count(flat, name)).toBe(1)
    }
    expect(count(flat, 'CloudScale')).toBe(2) // sponsor card + Marcus's role
    // Card heights: platinum h-20 ×2, gold/silver h-16 ×6, community h-12 ×2
    // (the class substrings also match other utilities — measured counts).
    expect(count(html, 'h-20')).toBe(2)
    expect(count(html, 'h-16')).toBe(6)
    expect(count(html, 'h-12')).toBe(6)
    expect(count(html, 'd="m11 17 2 2a1 1 0 1 0 3-3"')).toBe(1) // Handshake
    expect(count(tight, '>Become a Sponsor</h3>')).toBe(1)
    expect(count(flat, 'Download Sponsorship Kit')).toBe(1)
    expect(count(flat, 'Contact Sponsorship Team')).toBe(1)
    // The Handshake glyph sits before its label (no space, like JSX).
    expect(count(html, 'Download Sponsorship Kit')).toBe(1)
  })

  it('renders the static venue band with the address, features and hotels', () => {
    expect(count(tight, '>The Location</p>')).toBe(1)
    // The venue h2's static "Event " keeps its space; the schedule island
    // ships a comment separator instead (asserted in its own test).
    expect(count(html, 'Event <span')).toBe(1)
    expect(count(tight, '>Venue</span>')).toBe(1)
    expect(count(tight, '>Moscone Center</h3>')).toBe(1)
    expect(count(flat, '747 Howard Street')).toBe(2) // venue card + footer
    expect(count(flat, 'San Francisco, CA 94103')).toBe(2)
    expect(count(flat, 'Directions')).toBe(2) // Directions link + Get Directions
    // Navigation polygon + CheckCircle2 (circle + tick) + Hotel geometry.
    expect(count(html, '<polygon points="3 11 22 2 13 21 11 13 3 11"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(6)
    expect(count(tight, '>Venue Features</h3>')).toBe(1)
    expect(count(html, '<rect x="4" y="2" width="16" height="20" rx="2"')).toBe(1)
    expect(count(tight, '>Recommended Hotels</h3>')).toBe(1)
    for (const hotel of [
      'The St. Regis San Francisco',
      'San Francisco Marriott Marquis',
      'Hotel Vitale',
    ]) {
      expect(count(flat, hotel)).toBe(1)
    }
    expect(count(flat, 'Use code TECHSUMMIT32 for exclusive rates.')).toBe(1)
    expect(count(flat, 'Get Directions')).toBe(1)
    // The venue ButtonLink's resolved class set.
    expect(
      count(
        html,
        'class="inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-6 py-3 font-semibold text-white shadow-lg shadow-primary-500/25 transition-shadow hover:shadow-xl"',
      ),
    ).toBe(1)
  })

  it('renders the static CTA banner with the aurora overlay and trust row', () => {
    expect(count(tight, '>Limited tickets remaining</p>')).toBe(1)
    expect(count(html, "Don't Miss <span")).toBe(1)
    expect(count(tight, '>Out</span>')).toBe(1)
    expect(
      count(
        flat,
        'Join us for three days of inspiring talks, hands-on workshops, and networking with industry leaders. Secure your spot today.',
      ),
    ).toBe(1)
    // Date line appears in the hero badge, this banner and the footer blurb.
    expect(count(flat, 'March 15-17, 2032')).toBe(3)
    expect(count(flat, 'Moscone Center, San Francisco, CA')).toBe(1)
    expect(count(flat, 'Get Tickets Now')).toBe(1)
    // The bullet separator ships hidden on mobile.
    expect(count(tight, '>•</span>')).toBe(1)
  })

  it('renders the footer with four columns, external socials and the credit', () => {
    expect(
      count(
        flat,
        'Three days of inspiring talks, hands-on workshops, and networking with industry leaders. March 15-17, 2032 at Moscone Center.',
      ),
    ).toBe(1)
    for (const label of ['X', 'LinkedIn', 'GitHub', 'YouTube']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // Filled brand paths: X and LinkedIn = 6 speaker cards + 1 footer
    // each; GitHub/YouTube = footer only.
    expect(count(html, 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406')).toBe(7)
    expect(count(html, 'M20.447 20.452h-3.554v-5.569c0-1.328')).toBe(7)
    expect(count(html, 'M12 .297c-6.63 0-12 5.373-12 12')).toBe(1)
    expect(count(html, 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136')).toBe(1)
    // Two footer navs with their titles.
    expect(count(html, 'aria-label="Event"')).toBe(1)
    expect(count(html, 'aria-label="Resources"')).toBe(1)
    expect(count(tight, '>Event</h4>')).toBe(1)
    expect(count(tight, '>Resources</h4>')).toBe(1)
    expect(count(tight, '>Contact</h4>')).toBe(1)
    // Event links ship 3× each (navbar desktop + mobile + footer);
    // resource links 1× each.
    for (const label of ['Speakers', 'Schedule', 'Tickets', 'Sponsors', 'Venue']) {
      expect(count(tight, `>${label}</a>`)).toBe(3)
    }
    for (const link of [
      'Code of Conduct',
      'Press Kit',
      'Become a Sponsor',
      'Call for Speakers',
      'FAQ',
    ]) {
      expect(count(tight, `>${link}</a>`)).toBe(1)
    }
    // Contact block in an address element.
    expect(count(html, '<address')).toBe(1)
    expect(count(html, 'not-italic')).toBe(1)
    expect(count(flat, 'info@podium.example')).toBe(1)
    // Copyright + legal links.
    expect(count(flat, '© 2026 Podium. All rights reserved.')).toBe(1)
    for (const legal of ['Privacy Policy', 'Terms of Service']) {
      expect(count(tight, `>${legal}</a>`)).toBe(1)
    }
  })

  it('ships exactly three React islands across three components', () => {
    // Navbar (dark flip + mobile menu), Countdown (per-second interval)
    // and Schedule (day tabs) — every other band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'ssr client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    for (const name of ['Navbar', 'Countdown', 'Schedule']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Each island references the shared Astro client runtime chunk.
    expect(count(html, '/_astro/client.')).toBe(3)
  })

  it('generates the violet/rose tokens, Space Grotesk stack and dark variants', () => {
    expect(css).not.toBe('')
    // The full violet primary ramp (redeclared over the shared indigo).
    for (const hex of [
      '#f5f3ff',
      '#ede9fe',
      '#ddd6fe',
      '#c4b5fd',
      '#a78bfa',
      '#8b5cf6',
      '#7c3aed',
      '#6d28d9',
      '#5b21b6',
      '#4c1d95',
      '#2e1065',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The rose accent ramp.
    for (const hex of [
      '#fff1f2',
      '#ffe4e6',
      '#fecdd3',
      '#fda4af',
      '#fb7185',
      '#f43f5e',
      '#e11d48',
      '#be123c',
      '#9f1239',
      '#881337',
      '#4c0519',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The shared indigo scale must NOT ship — this design's primary IS
    // violet (the app @theme overrides every shared primary key).
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Space Grotesk replaces the shared Inter default.
    expect(css).toMatch(/--font-sans:\s*"?Space Grotesk/)
    // The class-based dark variants exist for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
