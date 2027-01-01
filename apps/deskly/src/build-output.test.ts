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
 * scratch census script (`deskly-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Deskly — Coworking Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free coworking space landing template with a stats hero')).toBe(1)
    expect(count(html, 'family=Plus+Jakarta+Sans:wght@400;500;600;700;800')).toBe(1)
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

  it('ships exactly three client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(3)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'Pricing', 'Faq']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Three island opts/props JSONs × 6 quotes each = 18.
    expect(count(html, '&quot;')).toBe(18)
    // SSR states: the drawer ships closed, every FAQ item ships closed,
    // Monthly ships pressed, and no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(6) // hamburger + 5 FAQ items
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'aria-pressed="true"')).toBe(1) // the Monthly toggle
    expect(count(flat, 'aria-pressed="false"')).toBe(1) // the Annual toggle
    expect([...html.matchAll(/id="faq-answer-(\d)"/g)].map((match) => match[1])).toEqual([
      '0',
      '1',
      '2',
      '3',
      '4',
    ])
    expect(count(flat, 'role="dialog"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(0)
    expect(count(flat, 'aria-live')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(flat, 'aria-label="Deskly home"')).toBe(2) // navbar + footer
    expect(count(flat, 'aria-label="5 out of 5 stars"')).toBe(3)
    expect(count(flat, 'aria-label="Mobile"')).toBe(1)
    expect(count(flat, 'role="img"')).toBe(3)
    // Light default: the Moon glyph ships, the Sun does not; the hamburger
    // lines ship, the X does not.
    const glyphs = readFileSync(path.join(appDir, 'src', 'components', 'glyphs.ts'), 'utf8')
    const needle = (name: string) =>
      new RegExp(`export const ${name}Paths = \\[\\s*'([^']+)'`).exec(glyphs)?.[1] ?? 'MISSING'
    expect(count(html, needle('moon'))).toBe(1)
    expect(count(html, needle('sun'))).toBe(0)
    expect(count(html, needle('menu'))).toBe(1)
    expect(count(html, needle('x'))).toBe(0)
    // Monthly prices ship in the SSR output (React separates the `$` from
    // the digits with an SSR comment); the annual figures and the FAQ
    // answers are client-only state and must be ABSENT.
    expect(count(html, '$<!-- -->199')).toBe(1)
    expect(count(html, '$<!-- -->349')).toBe(1)
    expect(count(html, '$<!-- -->799')).toBe(1)
    expect(count(flat, '$159')).toBe(0)
    expect(count(flat, '$279')).toBe(0)
    expect(count(flat, '$639')).toBe(0)
    expect(count(flat, 'billed annually')).toBe(0)
    expect(count(flat, '/month')).toBe(3)
    expect(count(flat, 'free day pass')).toBe(0)
    expect(count(flat, 'booked by the hour')).toBe(0)
    expect(count(flat, 'no contracts')).toBe(0)
    expect(count(flat, 'round-the-clock')).toBe(0)
  })

  it('contains every section of the reference in order with its content', () => {
    // Eight <section> tags, ids in the reference's document order.
    expect(html.match(/<section[ >]/g)).toHaveLength(8)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'spaces',
      'amenities',
      'community',
      'pricing',
      'testimonials',
      'faq',
      'contact',
    ])
    // One h1 with the amber accent span.
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Where Great Work Happens Together'])
    expect(count(html, 'text-primary-600 dark:text-primary-400')).toBeGreaterThanOrEqual(1)
    // The seven h2s, in the reference's section order (the pricing and FAQ
    // H2s ship inside their islands).
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Find Your Perfect Workspace',
      'Everything You Need',
      'Join a Thriving Community',
      'Flexible Plans for Every Team',
      'What Our Members Say',
      'Frequently Asked Questions',
      'See It for Yourself',
    ])
    // 4 spaces + 8 amenities + 3 events + 3 plans + 3 footer columns.
    expect(html.match(/<h3[ >]/g)).toHaveLength(21)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      'Hot Desk',
      'Dedicated Desk',
      'Private Office',
      'Meeting Rooms',
      'High-Speed WiFi',
      'Free Coffee &amp; Snacks',
      '24/7 Access',
      'Phone Booths',
      'Event Space',
      'Bike Storage',
      'Showers',
      'Printing',
      'Startup Pitch Night',
      'Web Dev Meetup',
      'Networking Lunch',
      'Hot Desk',
      'Dedicated Desk',
      'Private Office',
      'Spaces',
      'Company',
      'Support',
    ])

    // Section markers in document order.
    const markers = [
      "Austin's Premier Coworking Space",
      'Where Great Work',
      'Find Your Perfect Workspace',
      'Everything You Need',
      'Join a Thriving Community',
      'Flexible Plans for Every Team',
      'What Our Members Say',
      'Frequently Asked Questions',
      'See It for Yourself',
      `© ${new Date().getFullYear()} Deskly. All rights reserved.`,
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)

    // Hero: badge, three CTAs and the four stats.
    expect(count(flat, 'Book a Free Tour')).toBe(1)
    expect(count(flat, 'View Plans')).toBe(1)
    expect(count(flat, 'Watch Demo')).toBe(1)
    expect(count(flat, '500+')).toBe(1)
    expect(count(flat, 'Google Rating')).toBe(1)
    expect(count(flat, 'Premium coworking spaces designed for productivity')).toBe(2) // hero + footer
    // Spaces: four cards with Reserve links.
    expect(count(flat, 'Reserve')).toBe(4)
    expect(count(flat, 'Hot Desk at Deskly')).toBe(1)
    expect(count(flat, 'flexible seat in our open lounge')).toBe(1)
    expect(count(flat, 'Bookable conference rooms with video conferencing')).toBe(1)
    // Amenities: eight titles.
    for (const title of [
      'High-Speed WiFi',
      'Free Coffee &amp; Snacks',
      '24/7 Access',
      'Phone Booths',
      'Event Space',
      'Bike Storage',
      'Showers',
      'Printing',
    ]) {
      expect(count(flat, title)).toBe(1)
    }
    // Community: three events with dates and RSVP links.
    expect(count(flat, 'Startup Pitch Night')).toBe(1)
    expect(count(flat, 'Thu, Aug 21 · 6:00 PM')).toBe(1)
    expect(count(flat, 'Sat, Aug 30 · 10:00 AM')).toBe(1)
    expect(count(flat, 'Fri, Sep 5 · 12:30 PM')).toBe(1)
    expect(count(flat, 'RSVP')).toBe(3)
    // Pricing: the toggle, the badge and the three CTAs.
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Get Started')).toBe(3)
    expect(count(flat, 'Month-to-month or save 20% with annual billing')).toBe(1)
    expect(count(flat, 'Priority event invites')).toBe(1)
    expect(count(flat, 'Custom branding options')).toBe(1)
    // Testimonials: three members with roles.
    for (const name of ['Maya Chen', 'Diego Alvarez', 'Sarah Kim']) {
      expect(count(flat, name)).toBe(1)
    }
    expect(count(flat, 'Co-founder, Loopcraft')).toBe(1)
    expect(count(flat, 'Freelance Developer')).toBe(1)
    expect(count(flat, 'Product Designer')).toBe(1)
    // FAQ: five questions in the DOM, the contact line.
    for (const question of [
      'Can I try Deskly before committing?',
      'Do you have meeting rooms available?',
      'Is the space really open 24/7?',
      'Can I receive mail and packages?',
      'What is the cancellation policy?',
    ]) {
      expect(count(flat, question)).toBe(1)
    }
    expect(count(flat, 'Still have questions?')).toBe(1)
    expect(count(flat, 'Contact our team')).toBe(1)
    // CTA band and footer.
    expect(count(flat, 'See It for Yourself')).toBe(1)
    expect(count(flat, 'no commitment required')).toBe(1)
    expect(count(flat, 'Schedule a Tour')).toBe(1)
    expect(count(flat, 'Call Us')).toBe(1)
    expect(count(flat, '500 Congress Ave, Austin, TX 78701')).toBe(1)
    expect(count(flat, 'hello@deskly.example')).toBe(2) // href + text
    expect(count(flat, 'Austin locations today')).toBe(1)
    expect(count(flat, 'Member App')).toBe(1)
    expect(count(flat, 'Day Pass')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
  })

  it('ships the five seeded photos and the reference entity profile', () => {
    // The reference authors exactly five photos: the hero interior plus one
    // per space card, all seeded picsum URLs.
    expect(count(html, '<img')).toBe(5)
    expect(count(html, 'picsum.photos')).toBe(5)
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]+)"/g)].map((match) => match[1])
    expect(srcs).toEqual([
      'https://picsum.photos/seed/deskly-hero/1600/800',
      'https://picsum.photos/seed/deskly-hotdesk/600/400',
      'https://picsum.photos/seed/deskly-dedicated/600/400',
      'https://picsum.photos/seed/deskly-office/600/400',
      'https://picsum.photos/seed/deskly-meeting/600/400',
    ])
    expect(count(html, 'width="1600" height="800"')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(4)

    // Entity profile: three authored ampersands (one static amenity title,
    // two React-escaped plan features), curly quotes from the static
    // testimonial blockquotes, no straight-apostrophe escaping (the static
    // bands ship raw `'`), and the raw fonts query.
    expect(count(html, '&amp;')).toBe(3)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(3)
    expect(count(html, '&rdquo;')).toBe(3)
    expect(count(html, '“')).toBe(0)
    expect(count(html, '”')).toBe(0)
    expect(count(html, '’')).toBe(0)
  })

  it('carries the Component Dock credit, an anchor map and no provenance', () => {
    // Component Dock credit (AGENTS.md rule), with the reference's space
    // between the text and the anchor.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    // The anchor map: every in-page link resolves EXCEPT the reference's
    // `#about` placeholder (no About section exists — the hero "Watch
    // Demo" and the navbar link both target it, exactly as shipped), plus
    // the CTA band's single dead `href="#"`.
    expect(count(html, 'href="#"')).toBe(1)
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
      home: 17,
      about: 3,
      spaces: 2,
      amenities: 2,
      community: 2,
      pricing: 3,
      contact: 16,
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
    // Provenance lives only in the spec / TEMPLATES.md / commit text:
    // the shipped page's external hosts are allow-listed above, and the
    // repo-level sweep over apps/deskly (source + dist) checks that no
    // source-site string ships anywhere in the app.
  })

  it('ships the brand ramps, the single font family and the geometry census', () => {
    // Brand tokens from the spec, all present in the built stylesheet.
    for (const token of [
      '#fffbeb', // primary-50
      '#fef3c7', // primary-100
      '#fde68a', // primary-200
      '#fcd34d', // primary-300
      '#fbbf24', // primary-400
      '#f59e0b', // primary-500
      '#d97706', // primary-600 (buttons, badge, headline highlight)
      '#b45309', // primary-700 (hover)
      '#92400e', // primary-800
      '#78350f', // primary-900
      '#451a03', // primary-950
      '#dcfce7', // secondary-100
      '#86efac', // secondary-300
      '#22c55e', // secondary-500
      '#16a34a', // secondary-600
      '#15803d', // secondary-700 (View Plans outline)
      '#166534', // secondary-800
      '#14532d', // secondary-900
    ]) {
      expect(css).toContain(token)
    }
    // The shared indigo primary is fully re-declared away by the amber ramp.
    for (const shared of ['#6366f1', '#4f46e5', '#4338ca']) {
      expect(css).not.toContain(shared)
    }
    // Class-based dark variant + the single family compiled in.
    expect(css).toContain(':where(.dark')
    expect(css).toContain('Jakarta')

    // Geometry: 69 inline SVGs (47 static Icon renders + 22 island Glyph
    // renders in the SSR output), 145 paths, 10 circles, 3 rects.
    expect(count(html, '<svg')).toBe(69)
    expect(count(html, '<path')).toBe(145)
    expect(count(html, '<circle')).toBe(10)
    expect(count(html, '<rect')).toBe(3)
    // Every circle carries an explicit fill (Icon.astro always emits one).
    expect(count(html, 'fill="none"')).toBe(79) // 69 svg roots + 10 circles
    // Icon usage per glyph (static + island SSR renders together).
    const glyphs = readFileSync(path.join(appDir, 'src', 'components', 'glyphs.ts'), 'utf8')
    const needle = (name: string) =>
      new RegExp(`export const ${name}Paths = \\[\\s*'([^']+)'`).exec(glyphs)?.[1] ?? 'MISSING'
    expect(count(html, needle('star'))).toBe(16) // hero badge + 3 × 5 stars
    expect(count(html, needle('check'))).toBe(14) // 4 + 5 + 5 plan features
    expect(count(html, needle('chevronDown'))).toBe(5) // the FAQ island's items
    expect(count(html, needle('building2'))).toBe(3) // navbar + space card + footer
    expect(count(html, needle('arrowRight'))).toBe(4) // the four space cards
    expect(count(html, needle('quote'))).toBe(3) // the three testimonials
    expect(count(html, needle('phone'))).toBe(3) // amenity + CTA + footer
    expect(count(html, needle('play'))).toBe(1) // the hero's Watch Demo
    expect(count(html, needle('zap'))).toBe(1) // the first community event
    expect(count(html, 'fill-current')).toBe(1) // the Play icon
    expect(count(html, 'fill-primary-500')).toBe(15) // 3 × 5 testimonial stars
  })
})
