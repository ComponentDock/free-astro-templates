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
    // No stored preference at build time: the island SSRs the light state.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Sanctuary — Church Template</title>')
    expect(
      count(
        flat,
        'Sanctuary — a welcoming church community template. Service times, ministries, sermons, events and stories of faith.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main>')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, services, about, events, ministries, sermons, stories, cta —
    // the footer is a <footer>, not a <section>.
    expect(html.match(/<section/g)).toHaveLength(8)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // "Join Us This Week" + the seven band headings.
    expect(html.match(/<h2/g)).toHaveLength(8)
    // services 3 + beliefs 4 + events featured/list 4 + ministries 6 +
    // sermons 4 + stories 3 + footer columns 3 + footer Service Times +
    // Contact.
    expect(html.match(/<h3/g)).toHaveLength(26)
    // The four belief titles.
    expect(html.match(/<h4/g)).toHaveLength(4)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // footer columns 3 + footer service times + contact + events list +
    // about beliefs.
    expect(html.match(/<ul/g)).toHaveLength(7)
    // beliefs 4 + events 3 + footer columns 12 + service times 2 + contact 3.
    expect(html.match(/<li[ >]/g)).toHaveLength(24)
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // hero (eager) + featured event (no attribute) + 4 sermon + 3 story.
    expect(html.match(/<img/g)).toHaveLength(9)
    expect(count(html, 'src="https://picsum.photos/')).toBe(9)
    expect(count(html, 'loading="lazy"')).toBe(7)
    expect(count(html, 'loading="eager"')).toBe(1)
    // The island renders no images, so nothing is preloaded.
    expect(count(html, 'rel="preload" as="image"')).toBe(0)
    // One Inter+Lora stylesheet + both preconnects (raw & in the href).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(
      count(
        html,
        'family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400..700;1,400..700&display=swap',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display')).toBe(0)
    // The body wrapper class set.
    expect(
      count(
        html,
        'min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100',
      ),
    ).toBe(1)
  })

  it('ships section ids and the reference anchor graph', () => {
    for (const id of [
      'services',
      'about',
      'events',
      'ministries',
      'sermons',
      'stories',
      'contact',
      'mobile-menu',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // `#home` and `#main` stay dangling (no such ids) — reproduced 1:1
    // from the reference, which has no skip link either.
    expect(count(html, 'id="home"')).toBe(0)
    expect(count(html, 'id="main"')).toBe(0)
    // Navbar brand + footer brand + 3 socials + 12 footer links + 2 legal.
    expect(count(html, 'href="#home"')).toBe(19)
    // Navbar desktop + mobile copies.
    expect(count(html, 'href="#about"')).toBe(2)
    // Navbar ×2 + About "Learn More About Us".
    expect(count(html, 'href="#services"')).toBe(3)
    // Navbar ×2 + "View All Events".
    expect(count(html, 'href="#events"')).toBe(3)
    // Navbar ×2 + six ministry cards + "View All Ministries".
    expect(count(html, 'href="#ministries"')).toBe(9)
    // Navbar ×2 + "View All Sermons".
    expect(count(html, 'href="#sermons"')).toBe(3)
    // Navbar ×2 + hero ×2 + services + events + cta ×2 + drawer CTAs ×2
    // + navbar desktop CTAs ×2.
    expect(count(html, 'href="#contact"')).toBe(12)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    // This design's socials are in-page anchors, not external links.
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('renders the navbar island with the wordmark, links and the closed drawer', () => {
    // Exactly ONE island ships: Navbar, client:load.
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'ssr client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/client.')).toBe(1)
    // Both wordmarks ship as spans (header + footer brand block).
    expect(count(tight, '>Sanctuary</span>')).toBe(2)
    expect(count(html, 'aria-label="Sanctuary home"')).toBe(2)
    expect(count(flat, 'Love God. Love People.')).toBe(1)
    // Six nav labels ship twice (desktop row + drawer); the footer's
    // Grow column repeats Events, Ministries and Sermons once more.
    const navLabelCounts: Record<string, number> = {
      About: 2,
      Services: 2,
      Events: 3,
      Ministries: 3,
      Sermons: 3,
      Contact: 2,
    }
    for (const [label, expected] of Object.entries(navLabelCounts)) {
      expect(count(tight, `>${label}</a>`)).toBe(expected)
    }
    // "Give" / "Plan Your Visit": navbar desktop + drawer + footer link.
    expect(count(tight, '>Give</a>')).toBe(2)
    expect(count(flat, 'Give')).toBe(3)
    expect(count(tight, '>Plan Your Visit</a>')).toBe(6) // navbar ×2 + hero + services + cta + footer
    expect(count(flat, 'Plan Your Visit')).toBe(6)
    // The island SSRs unscrolled and closed.
    expect(count(html, 'data-variant="transparent"')).toBe(1)
    expect(count(html, 'data-variant="solid"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(
      count(
        html,
        'id="mobile-menu" class="border-t border-primary-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-950 lg:hidden hidden"',
      ),
    ).toBe(1)
    expect(count(html, 'hidden items-center gap-7 lg:flex')).toBe(1)
    // Cross tile (navbar + footer brand), Moon ships, Sun/hamburger-X do not.
    expect(
      count(
        html,
        'd="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z"',
      ),
    ).toBe(2)
    expect(count(html, 'd="M20.985 12.486a9 9 0 1 1-9.473-9.472')).toBe(1)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
  })

  it('renders the static hero with the photo, headline, CTAs and the glass card', () => {
    expect(count(flat, 'A Place to Belong')).toBe(1)
    expect(count(flat, 'welcome here. Join our community of believers as we grow together.')).toBe(
      1,
    )
    expect(count(html, 'loading="eager"')).toBe(1)
    expect(count(html, 'seed/sanctuary-1/1600/900')).toBe(1)
    expect(count(flat, 'Watch Online')).toBe(1)
    expect(count(html, 'd="M5 5a2 2 0 0 1 3.008-1.728')).toBe(1)
    expect(count(tight, '>Join Us This Week</h2>')).toBe(1)
    for (const service of ['Sunday Worship', 'Wednesday Bible Study', 'Youth Group']) {
      expect(count(tight, `>${service}</p>`)).toBe(1)
    }
    // The ampersand ships escaped, like React SSR (measured ×4: hero card,
    // services card, featured event, footer service times).
    expect(count(flat, '9:00 AM &amp; 11:00 AM')).toBe(4)
    expect(count(flat, '7:00 PM')).toBe(4) // hero + services + footer + "Thursdays 7:00 PM"
    expect(count(flat, '6:30 PM')).toBe(3) // hero + services + ministries "When"
    expect(count(flat, 'Sunday: 9:00 AM &amp; 11:00 AM')).toBe(1) // footer
    // Gold accent times in the hero glass card and the services cards.
    expect(count(html, 'text-gold')).toBeGreaterThanOrEqual(3)
    // The shared ButtonLink class sets resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'class="inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-full bg-white px-8 py-4 text-base font-medium text-primary-700 hover:bg-primary-50"',
      ),
    ).toBe(1) // hero "Plan Your Visit"
    expect(
      count(
        html,
        'class="inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-full bg-primary-600 px-8 py-4 text-base font-medium text-white hover:bg-primary-700"',
      ),
    ).toBe(1) // services "Plan Your Visit"
    expect(
      count(
        html,
        'class="inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 rounded-full bg-white px-8 py-4 text-base font-medium text-primary-700 hover:bg-primary-100"',
      ),
    ).toBe(1) // cta banner "Plan Your Visit"
  })

  it('renders the static services, about and events bands', () => {
    expect(count(tight, '>Service Times</h2>')).toBe(1)
    expect(count(tight, '>Who We Are</h2>')).toBe(1)
    expect(count(tight, '>What We Believe</h3>')).toBe(1)
    expect(count(flat, 'Our Story')).toBe(1)
    expect(count(flat, 'Learn More About Us')).toBe(1)
    expect(count(flat, 'Sanctuary was founded in 1985')).toBe(1)
    expect(count(flat, 'Upcoming Events')).toBeGreaterThanOrEqual(1)
    // Four Check beliefs + the ChevronRight on "Learn More About Us".
    expect(count(html, 'd="M20 6 9 17l-5-5"')).toBe(4)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
    // Featured event: photo, overlay, badge, ArrowRight links ×2.
    expect(count(html, 'seed/sanctuary-2/800/600')).toBe(1)
    expect(count(html, 'bg-primary-900/70')).toBe(1)
    expect(count(tight, '>Featured Event</span>')).toBe(1)
    expect(count(flat, 'Easter Sunday Celebration')).toBe(2) // h3 + img alt
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    expect(count(flat, 'View All Events')).toBe(1)
    for (const event of [
      'Community Service Day',
      'Marriage Enrichment Workshop',
      'Vacation Bible School',
    ]) {
      expect(count(flat, event)).toBe(1)
    }
    expect(count(flat, 'March 15, 2025')).toBe(1)
    expect(count(flat, 'June 16-20, 2025')).toBe(1)
    expect(count(flat, 'April 20, 2025')).toBe(1)
    expect(count(flat, 'Main Sanctuary')).toBe(1)
  })

  it('renders the static ministries, sermons and stories bands', () => {
    expect(count(tight, '>Get Connected</h2>')).toBe(1)
    // Each ministry card heading ships once; "Small Groups" also appears
    // in the footer's Connect column.
    for (const ministry of [
      'Children&#39;s Ministry',
      'Youth Ministry',
      'Small Groups',
      'Worship Team',
      'Outreach &amp; Missions',
      'Care Ministry',
    ]) {
      expect(count(tight, `>${ministry}</h3>`)).toBe(1)
    }
    expect(count(flat, 'Small Groups')).toBe(2) // card + footer Connect link
    expect(count(flat, 'Leader:')).toBe(5)
    expect(count(flat, 'When:')).toBe(4)
    expect(count(tight, '>View All Ministries</a>')).toBe(1)
    // The six ministry icon geometries, one each.
    expect(count(html, 'd="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"')).toBe(1) // Baby
    expect(
      count(
        html,
        'd="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"',
      ),
    ).toBe(1) // Flame
    expect(count(html, 'd="M16 3.128a4 4 0 0 1 0 7.744"')).toBe(1) // Users
    expect(count(html, '<circle cx="9" cy="7" r="4"')).toBe(1)
    expect(count(html, 'd="M9 18V5l12-2v13"')).toBe(1) // Music
    expect(count(html, '<circle cx="6" cy="18" r="3"')).toBe(1)
    expect(count(html, '<circle cx="18" cy="16" r="3"')).toBe(1)
    expect(count(html, 'd="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"')).toBe(1) // Globe
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
    expect(count(html, 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676')).toBe(1) // Heart
    // Sermons: four seeded lazy photos + series chips + speakers.
    expect(count(tight, '>Recent Sermons</h2>')).toBe(1)
    expect(count(html, 'loading="lazy"')).toBe(7) // 4 sermon + 3 story photos
    for (const seed of ['sanctuary-3', 'sanctuary-4', 'sanctuary-5', 'sanctuary-6']) {
      expect(count(html, `seed/${seed}/800/600`)).toBe(1)
    }
    for (const sermon of [
      'Finding Peace in Uncertain Times',
      'The Power of Community',
      'Living with Purpose',
    ]) {
      expect(count(flat, sermon)).toBe(1)
    }
    expect(count(flat, 'Grace That Changes Everything')).toBe(3) // chip + title + alt
    expect(count(flat, 'Pastor James Thompson')).toBe(3)
    expect(count(tight, '>View All Sermons</a>')).toBe(1)
    // Stories: three figure/blockquote cards on bg-primary-50 with
    // round seeded lazy avatars.
    expect(count(tight, '>Stories of Faith</h2>')).toBe(1)
    expect(count(html, 'bg-primary-50 dark:bg-gray-900')).toBe(1)
    expect(count(html, '<figure')).toBe(3)
    expect(count(html, '<blockquote')).toBe(3)
    for (const seed of ['sanctuary-7', 'sanctuary-8', 'sanctuary-9']) {
      expect(count(html, `seed/${seed}/100/100`)).toBe(1)
    }
    for (const story of ['The Martinez Family', 'Michael Chen', 'Jennifer Wilson']) {
      expect(count(flat, story)).toBe(2) // name + avatar alt
    }
    expect(count(flat, 'Church Member')).toBe(3)
    expect(count(html, 'h-12 w-12 rounded-full object-cover')).toBe(3)
  })

  it('renders the static CTA banner and the footer', () => {
    // The CTA h2 ships its apostrophe as an entity (measured).
    expect(count(html, 'You&apos;re Welcome Here')).toBe(1)
    expect(count(flat, 'Whether you&apos;re exploring faith or looking for a church home')).toBe(1)
    // CTA banner + the footer's Connect column.
    expect(count(tight, '>Contact Us</a>')).toBe(2)
    expect(count(html, 'bg-primary-700 py-20 lg:py-28')).toBe(1)
    // Footer: brand blurb, three columns, service times, contact, legal.
    expect(
      count(
        flat,
        'A welcoming community of faith helping people know God, find freedom, discover purpose, and make a difference.',
      ),
    ).toBe(1)
    for (const link of [
      'Plan Your Visit',
      'Service Times',
      'Small Groups',
      'Contact Us',
      'Sermons',
      'Events',
      'Ministries',
      'Give Online',
      'About Us',
      'Our Beliefs',
      'Leadership',
      'Prayer Request',
    ]) {
      expect(count(tight, `>${link}</a>`)).toBeGreaterThanOrEqual(1)
    }
    expect(count(flat, 'info@gracecommunity.church')).toBe(1)
    expect(count(flat, '(512) 555-1234')).toBe(1)
    expect(count(flat, '1200 Faith Avenue, Austin, TX 78701')).toBe(1)
    expect(count(flat, '© 2026 Sanctuary. All rights reserved.')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    // Contact glyphs: Mail (path + rect), Phone, MapPin (+ circle).
    expect(count(html, 'd="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(
      count(
        html,
        'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M20 10c0 4.993-5.539 10.193-7.399 11.799')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    // The three filled social brand paths ship once each.
    expect(
      count(
        html,
        'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136')).toBe(1)
    for (const social of ['Facebook', 'Instagram', 'YouTube']) {
      expect(count(html, `aria-label="${social}"`)).toBe(1)
    }
  })

  it('generates the purple tokens, gold accent, Lora/Inter stack and dark variants', () => {
    expect(css).not.toBe('')
    // The full purple primary ramp (redeclared over the shared indigo).
    for (const hex of [
      '#faf5ff',
      '#f3e8ff',
      '#e9d5ff',
      '#d8b4fe',
      '#c084fc',
      '#a855f7',
      '#9333ea',
      '#7e22ce',
      '#6b21a8',
      '#581c87',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The gold service-times accent.
    expect(hasHex(css, '#facc15')).toBe(true)
    // The shared indigo scale must NOT ship — this design's primary IS
    // the warm purple scale (the app @theme overrides every shared key).
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Lora headings + Inter body.
    expect(css).toMatch(/--font-serif:\s*"?Lora/)
    expect(css).toMatch(/--font-sans:\s*"?Inter/)
    // The class-based dark variants exist for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
    // The accent and band backgrounds ship.
    expect(css).toContain('.text-gold')
    expect(css).toContain('.bg-primary-700')
    expect(css).toContain('.bg-primary-50')
  })
})
