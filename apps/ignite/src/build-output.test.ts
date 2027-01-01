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
 * Every assertion below was measured against the real `dist/` output with a
 * scratch census script (`ignite-census-147.mjs`) before this file was
 * written.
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
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a light-first document with the template title, description and landmarks', () => {
    // Light is the DEFAULT: the exported HTML ships no `dark` class (the
    // inline head script only ADDS it in the browser, from localStorage).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Ignite — Youth Ministry Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free youth ministry landing template with a dark hero')).toBe(1)
    expect(count(html, 'family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@400;500;600;700;800')).toBe(
      1,
    )
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The island's Main + Mobile navs plus the footer's three column navs.
    expect(count(html, '<nav')).toBe(5)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    // The prevent-flash head script ships inline (one reference to the key).
    expect(count(html, "localStorage.getItem('theme')")).toBe(1)
    // Three inline scripts (head prevent-flash + the island loader + the
    // island runtime polyfill), no classic external script tags.
    expect(html.match(/<script(?![^>]*\bsrc=)[^>]*>/g) ?? []).toHaveLength(3)
    expect(html.match(/<script[^>]*\bsrc=/g) ?? []).toHaveLength(0)
  })

  it('ships exactly two client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'Groups']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Two island opts/props JSONs × 6 quotes each = 12.
    expect(count(html, '&quot;')).toBe(12)
    // SSR states: the drawer ships closed, no chip ships pressed, and no
    // client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1) // the hamburger
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'aria-pressed="false"')).toBe(3) // the three chips
    expect(count(flat, 'aria-pressed="true"')).toBe(0)
    expect(count(flat, 'role="dialog"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(0)
    expect(count(flat, 'aria-live')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(flat, 'aria-label="Ignite Youth home"')).toBe(2) // navbar + footer
    expect(count(flat, 'aria-label="Call Ignite Youth"')).toBe(1)
    expect(count(flat, 'aria-label="5 out of 5 stars"')).toBe(3)
    expect(count(flat, 'aria-label="Filter groups"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(1)
    // Light default: the Moon glyph ships, the Sun does not; the hamburger
    // lines ship, the X does not.
    const glyphs = readFileSync(path.join(appDir, 'src', 'components', 'glyphs.ts'), 'utf8')
    const needle = (name: string) =>
      new RegExp(`export const ${name}Paths = \\[\\s*'([^']+)'`).exec(glyphs)?.[1] ?? 'MISSING'
    expect(count(html, needle('moon'))).toBe(1)
    expect(count(html, needle('sun'))).toBe(0)
    expect(count(html, needle('menu'))).toBe(1)
    expect(count(html, needle('x'))).toBe(0)
    // The groups island SSRs all four cards (no client-only filtering has
    // run) and both islands' markup is present in the static HTML.
    for (const name of ['The Forge', 'Bloom', 'Foundation', 'Band of Brothers']) {
      expect(count(flat, `>${name}<`)).toBe(1)
    }
  })

  it('contains every section of the reference in order with its content', () => {
    // Seven <section> tags; the four that carry ids do so in the
    // reference's document order (hero, testimonials and the CTA band
    // carry none, as in the reference).
    expect(html.match(/<section[ >]/g)).toHaveLength(7)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'events',
      'groups',
      'media',
      'leaders',
    ])
    // One h1 with the cyan→orange gradient span.
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Rise Higher'])
    expect(count(html, 'bg-gradient-to-r from-primary-400 via-primary-300 to-accent-400')).toBe(1)
    // The six h2s, in the reference's section order.
    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Upcoming Events',
      'Small Groups',
      'Latest Content',
      'Our Leaders',
      'What Students Say',
      "Don't Miss Out",
    ])
    // 2 featured events + 3 small events + 4 groups + 1 featured message +
    // 4 leaders + 1 volunteer CTA + 3 footer columns + the location.
    expect(html.match(/<h3[ >]/g)).toHaveLength(19)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Elevate Night',
      'Summer Camp 2025',
      'City Serve Day',
      'Spring Retreat',
      'Worship Night',
      'The Forge',
      'Bloom',
      'Foundation',
      'Band of Brothers',
      'Who You Really Are',
      'Tyler Reed',
      'Jessica Reed',
      'Marcus Johnson',
      'Sofia Martinez',
      'Want to Make a Difference?',
      'Get Involved',
      'Resources',
      'Connect',
      'Location',
    ])
    // The four media cards.
    expect(html.match(/<h4[ >]/g)).toHaveLength(4)
    const h4Texts = [...html.matchAll(/<h4[^>]*>([\s\S]*?)<\/h4>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h4Texts).toEqual([
      'Anxious for Nothing',
      'Dating, Relationships &amp; Red Flags',
      'Morning Devotional',
      'Made for More',
    ])

    // Section markers in document order (the hero stat label "Small Groups"
    // also ships, so the h2 needle pins the closing tag).
    const markers = [
      'Wednesdays at 6:30 PM',
      'Rise Higher',
      'Upcoming Events',
      'Small Groups</h2>',
      'Latest Content',
      'Our Leaders',
      'What Students Say',
      "Don't Miss Out",
      `© ${new Date().getFullYear()} Ignite Youth. All rights reserved.`,
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)

    // Hero: badge, both CTAs and the three stats.
    expect(count(flat, 'Join Us Wednesday')).toBe(1)
    expect(count(flat, 'Watch Latest Message')).toBe(1)
    expect(count(flat, 'Students Weekly')).toBe(1)
    expect(count(flat, '>300+<')).toBe(1)
    expect(count(flat, '>25<')).toBe(1)
    expect(count(flat, '>12<')).toBe(1)
    // Events: header link, the featured cards' links and the three pills.
    expect(count(flat, 'View All Events')).toBe(1)
    expect(count(flat, 'Learn More')).toBe(1)
    expect(count(flat, 'Register Now')).toBe(4) // Summer Camp + 3 small cards
    expect(count(flat, 'Every Wednesday · 6:30 PM - 8:30 PM')).toBe(1)
    expect(count(flat, 'July 14-19, 2025 · All Week')).toBe(1)
    expect(count(flat, 'First Friday Monthly')).toBe(1)
    expect(count(flat, 'Featured')).toBe(3) // 2 event badges + the message badge
    expect(count(flat, '>Service<')).toBe(1)
    expect(count(flat, '>Retreat<')).toBe(1)
    expect(count(flat, '>Worship<')).toBe(1)
    // Groups: the CTA and the spots pills.
    expect(count(flat, 'Find Your Group')).toBe(1)
    expect(count(flat, '>3 spots<')).toBe(1)
    expect(count(flat, '>5 spots<')).toBe(1)
    expect(count(flat, '>Open<')).toBe(1)
    expect(count(flat, '>2 spots<')).toBe(1)
    // Content: the featured message and the four type/duration pills.
    expect(count(flat, 'Who You Really Are')).toBe(1)
    expect(count(flat, 'Pastor Tyler · 32:15')).toBe(1)
    expect(count(flat, 'Video')).toBe(2)
    expect(count(flat, 'Podcast')).toBe(2)
    expect(count(flat, 'Devotional')).toBe(4) // pill + title + alt + footer link
    // Leaders: the volunteer CTA.
    expect(count(flat, 'Want to Make a Difference?')).toBe(1)
    expect(count(flat, 'Become a Volunteer')).toBe(1)
    // CTA band.
    expect(count(flat, 'Plan Your Visit')).toBe(1)
    expect(count(flat, '>Contact Us<')).toBe(2) // CTA band + the footer column link
    // Footer: service times, columns and contact details.
    expect(count(flat, 'Elevate Night')).toBe(3) // card + service row + alt text
    expect(count(flat, 'MS Hangout')).toBe(1)
    expect(count(flat, 'HS Connect')).toBe(1)
    expect(count(flat, '>Get Involved<')).toBe(1)
    expect(count(flat, '>Resources<')).toBe(1)
    expect(count(flat, '>Connect<')).toBe(1)
    expect(count(flat, 'youth@igniteyouth.church')).toBe(2) // href + text
    expect(count(flat, '(555) 789-0123')).toBe(1)
    expect(count(flat, '2500 Faith Avenue')).toBe(1)
    expect(count(flat, 'Riverside, CA 92501')).toBe(1)
  })

  it('ships the sixteen seeded photos, the preloads and the reference entity profile', () => {
    // The reference authors exactly sixteen photos: the hero, two featured
    // events, four groups, four media cards, the featured message and four
    // leader portraits — all seeded picsum URLs as plain <img>.
    expect(count(html, '<img')).toBe(16)
    // Astro preloads the four island-authored images alongside the img tags.
    expect(count(html, '<link rel="preload" as="image"')).toBe(4)
    expect(count(html, 'picsum.photos')).toBe(20)
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]+)"/g)].map((match) => match[1])
    expect(srcs).toEqual([
      'https://picsum.photos/seed/ignite-1/1920/1080',
      'https://picsum.photos/seed/ignite-2/800/500',
      'https://picsum.photos/seed/ignite-3/800/500',
      'https://picsum.photos/seed/ignite-4/600/400',
      'https://picsum.photos/seed/ignite-5/600/400',
      'https://picsum.photos/seed/ignite-6/600/400',
      'https://picsum.photos/seed/ignite-7/600/400',
      'https://picsum.photos/seed/ignite-12/1600/700',
      'https://picsum.photos/seed/ignite-8/600/400',
      'https://picsum.photos/seed/ignite-9/600/400',
      'https://picsum.photos/seed/ignite-10/600/400',
      'https://picsum.photos/seed/ignite-11/600/400',
      'https://picsum.photos/seed/ignite-13/400/400',
      'https://picsum.photos/seed/ignite-14/400/400',
      'https://picsum.photos/seed/ignite-15/400/400',
      'https://picsum.photos/seed/ignite-16/400/400',
    ])
    expect(count(html, 'loading="lazy"')).toBe(0)

    // Entity profile: two authored ampersands (both the "Dating,
    // Relationships & Red Flags" media title, in its alt and its h4 —
    // Astro escapes expression text), the raw literal-text eyebrow, the
    // raw fonts query, four Astro-escaped apostrophes in expression text
    // (the Summer Camp and media blurbs + two in Emma's quote), two
    // React-escaped apostrophes (the two "I'm New" buttons), the static
    // bands' raw curly quotes and the three raw right single quotes.
    expect(count(html, '&amp;')).toBe(2)
    expect(count(html, 'Watch & Listen')).toBe(1)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&#39;')).toBe(4)
    expect(count(html, '&#x27;')).toBe(2)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(html, '“')).toBe(3)
    expect(count(html, '”')).toBe(3)
    expect(count(html, '’')).toBe(3)
    expect(count(flat, "We're not just staff")).toBe(1)
  })

  it('carries the Component Dock credit, an anchor map and no provenance', () => {
    // Component Dock credit (AGENTS.md rule), with the reference's space
    // between the text and the anchor.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    // The anchor map: every in-page link resolves except the reference's
    // dangling #about / #parents placeholders (the navbar ships them and
    // no such section exists, exactly as the reference does) and the
    // navbar brand's #home (no element carries that id, as in the
    // reference).
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'mailto:')).toBe(1)
    expect(count(html, 'tel:')).toBe(2)
    const anchorMap: Record<string, number> = {}
    for (const match of html.matchAll(/href="#([^"]+)"/g)) {
      const key = match[1] ?? ''
      anchorMap[key] = (anchorMap[key] ?? 0) + 1
    }
    expect(anchorMap).toEqual({
      main: 1,
      home: 14,
      events: 11,
      groups: 2,
      media: 4,
      about: 6,
      parents: 2,
      leaders: 4,
    })
    // Every external URL points at the fonts, the seeded photos or the
    // marketplace footer — nothing else.
    const externals = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map(
      (match) => match[1],
    )
    expect([...new Set(externals)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
    // Provenance lives only in the spec / TEMPLATES.md / commit text: the
    // shipped page's external hosts are allow-listed above, and the
    // repo-level sweep over apps/ignite (source + dist) checks that no
    // source-site string ships anywhere in the app.
  })

  it('ships the brand ramps, both font families and the geometry census', () => {
    // Brand tokens from the spec, all present in the built stylesheet.
    for (const token of [
      '#ecfeff', // primary-50
      '#cffafe', // primary-100
      '#a5f3fc', // primary-200
      '#67e8f9', // primary-300
      '#22d3ee', // primary-400
      '#06b6d4', // primary-500 (buttons, gradient start)
      '#0891b2', // primary-600 (hover)
      '#0e7490', // primary-700
      '#155e75', // primary-800
      '#164e63', // primary-900
      '#083344', // primary-950
      '#312e81', // navy-700 (dark borders)
      '#1e1b4b', // navy-800
      '#0f0d24', // navy-900
      '#080716', // navy-950 (dark sections)
      '#fb923c', // accent-400 (gradient end)
      '#f97316', // accent-500 (badges, pills, dots)
      '#ea580c', // accent-600 (hover)
    ]) {
      expect(css).toContain(token)
    }
    // The shared indigo primary is fully re-declared away by the cyan ramp.
    for (const shared of ['#6366f1', '#4f46e5', '#4338ca']) {
      expect(css).not.toContain(shared)
    }
    // Class-based dark variant + both families compiled in (the shared
    // Inter default is re-declared away).
    expect(css).toContain(':where(.dark')
    expect(css).toContain('Bebas')
    expect(css).toContain('Jakarta')
    expect(css).not.toContain('Inter')

    // Geometry: 51 inline SVGs (43 static renders — 39 lucide icons plus
    // the four inline Instagram marks — + 8 island Glyph renders in the
    // SSR output), 86 paths, 11 circles, 4 rects.
    expect(count(html, '<svg')).toBe(51)
    expect(count(html, '<path')).toBe(86)
    expect(count(html, '<circle')).toBe(11)
    expect(count(html, '<rect')).toBe(4)
    // Every lucide root and every circle without an explicit fill emits
    // fill="none" (the Instagram marks ship fill="currentColor").
    expect(count(html, 'fill="none"')).toBe(58)
    // Icon usage per glyph (static + island SSR renders together).
    const glyphs = readFileSync(path.join(appDir, 'src', 'components', 'glyphs.ts'), 'utf8')
    const needle = (name: string) =>
      new RegExp(`export const ${name}Paths = \\[\\s*'([^']+)'`).exec(glyphs)?.[1] ?? 'MISSING'
    expect(count(html, needle('star'))).toBe(15) // 3 × 5 testimonial stars
    expect(count(html, needle('clock'))).toBe(6) // 3 event cards + 3 service rows
    expect(count(html, needle('arrowRight'))).toBe(4) // events ×3 + media View All
    expect(count(html, needle('play'))).toBe(3) // featured message + 2 video pills
    expect(count(html, needle('users'))).toBe(4) // the four group cards
    expect(count(html, needle('quote'))).toBe(3) // the three testimonials
    expect(count(html, needle('calendarDays'))).toBe(2) // the featured events
    expect(count(html, needle('flame'))).toBe(2) // navbar + footer
    expect(count(html, needle('phone'))).toBe(2) // navbar + footer
    expect(count(html, needle('mic'))).toBe(1) // the podcast pill
    expect(count(html, needle('bookOpen'))).toBe(1) // the devotional pill
    expect(count(html, needle('mail'))).toBe(1) // the footer address
    expect(count(html, needle('mapPin'))).toBe(1) // the footer address
    expect(count(html, 'fill-accent-400')).toBe(15) // the star rows
    expect(count(html, 'fill-current')).toBe(0) // the reference fills nothing
  })
})
