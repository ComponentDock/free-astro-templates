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

/** Count occurrences in a haystack. */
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
  /** the navbar island's SSR output (header … main) */
  let navbar = ''
  /** hero slice, whitespace-normalised + tag-tight — for the stats strip */
  let heroTight = ''
  /** section-scoped slices (ids ship in DOM order inside <main>) */
  let hero = ''
  let speakers = ''
  let tracks = ''
  let schedule = ''
  let ticketsSection = ''
  let sponsors = ''
  let venue = ''
  let faq = ''
  let footer = ''

  const slice = (from: string, to?: string) => {
    const start = html.indexOf(`id="${from}"`)
    const end = to ? html.indexOf(`id="${to}"`) : html.indexOf('</main>')
    return html.slice(start, end)
  }

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
    navbar = html.slice(html.indexOf('<header'), html.indexOf('<main'))
    hero = slice('home', 'speakers')
    heroTight = hero.replace(/\s+/g, ' ').replace(/> +/g, '>').replace(/ +<\//g, '</')
    speakers = slice('speakers', 'tracks')
    tracks = slice('tracks', 'schedule')
    schedule = slice('schedule', 'tickets')
    ticketsSection = slice('tickets', 'sponsors')
    sponsors = slice('sponsors', 'venue')
    venue = slice('venue', 'faq')
    faq = slice('faq')
    footer = html.slice(html.indexOf('<footer'))
  }, 240_000)

  it('exports a light static page with the template title, description and landmarks', () => {
    // The design ships light by default (the reference is a light theme
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Keynote — AI Conference Template</title>')
    expect(
      count(
        flat,
        'Keynote — an AI conference template. Three days of talks, workshops and the largest gathering of LLM practitioners.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, speakers, tracks, schedule, tickets, sponsors, venue, faq.
    expect(html.match(/<section/g)).toHaveLength(8)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // speakers, tracks, schedule, tickets, sponsors ×2, venue, faq.
    expect(html.match(/<h2/g)).toHaveLength(7)
    // speakers 8 + tracks 3 + schedule 3 + tickets 4 + sponsors 5 +
    // venue 1 + faq 6 + footer columns 3.
    expect(html.match(/<h3/g)).toHaveLength(33)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's three link-column navs (the
    // mobile menu ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Event', 'Resources', 'Connect']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // Hero stats strip; speaker / ticket / sponsor / venue / footer lists.
    expect(html.match(/<dl/g)).toHaveLength(1)
    expect(html.match(/<dt/g)).toHaveLength(4)
    expect(html.match(/<dd/g)).toHaveLength(4)
    expect(html.match(/<ul/g)).toHaveLength(18)
    // Section ids from the reference's anchor map.
    for (const id of [
      'home',
      'speakers',
      'tracks',
      'schedule',
      'tickets',
      'sponsors',
      'venue',
      'faq',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census (mobile menu closed in the SSR output): navbar
    // wordmark + footer wordmark + 12 footer column links + 3 footer
    // bottom links; navbar Tracks; navbar Schedule + hero View Schedule;
    // navbar Tickets link + navbar CTA + hero CTA + sponsors CTA;
    // three ticket CTAs; venue has no inbound anchor (#sponsors: none).
    expect(count(html, 'href="#home"')).toBe(17)
    expect(count(html, 'href="#speakers"')).toBe(1)
    expect(count(html, 'href="#tracks"')).toBe(1)
    expect(count(html, 'href="#schedule"')).toBe(2)
    expect(count(html, 'href="#tickets"')).toBe(4)
    expect(count(html, 'href="#faq"')).toBe(3)
    expect(count(html, 'href="#venue"')).toBe(1)
    expect(count(html, 'href="#sponsors"')).toBe(0)
    // Component Dock credit (the `{' '}` expression keeps the exact space).
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    // Outfit + Space Grotesk in one Google Fonts stylesheet + both
    // preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(
      count(
        html,
        'family=Outfit:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700',
      ),
    ).toBe(1)
  })

  it('renders the navbar island with the wordmark, links and closed menu', () => {
    // Header wordmark (a nested span inside the anchor) + footer wordmark.
    expect(count(tight, '>Keynote</span>')).toBe(1)
    expect(count(tight, '>Keynote</a>')).toBe(1)
    // Desktop navbar links (the mobile menu ships closed). Tracks is
    // unique to the navbar; the others also occur in footer columns.
    expect(count(tight, '>Speakers</a>')).toBe(2)
    expect(count(tight, '>Tracks</a>')).toBe(1)
    expect(count(tight, '>Schedule</a>')).toBe(2)
    expect(count(tight, '>Tickets</a>')).toBe(2)
    expect(count(tight, '>Venue</a>')).toBe(2)
    expect(count(flat, 'Get Your Ticket')).toBe(2)
    // The island SSR starts in light mode (toggle offers the dark switch),
    // carries the Moon glyph, the hamburger, and ships the menu closed.
    // (Scope to the navbar: the X geometry also ships as the Tickets
    // section's Sold Out glyph.)
    expect(count(navbar, 'aria-label="Switch to dark mode"')).toBe(1)
    expect(count(navbar, 'aria-label="Switch to light mode"')).toBe(0)
    expect(count(navbar, 'M20.985 12.486a9 9 0 1 1-9.473-9.472')).toBe(1)
    expect(count(navbar, 'aria-label="Open menu"')).toBe(1)
    expect(count(navbar, 'd="M4 5h16"')).toBe(1)
    expect(count(navbar, 'aria-label="Close menu"')).toBe(0)
    expect(count(navbar, 'd="M18 6 6 18"')).toBe(0)
    // Hamburger closed + the five collapsed FAQ panels.
    expect(count(html, 'aria-expanded="true"')).toBe(1)
    expect(count(html, 'aria-expanded="false"')).toBe(6)
    // The navbar CTA ships the ButtonLink class set resolved with the
    // real tailwind-merge (note `hidden` wins over `inline-flex`).
    expect(
      count(
        flat,
        'items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 hidden rounded-full px-5 py-2 text-sm sm:inline-flex',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the h1, CTAs, countdown island and stats', () => {
    expect(count(flat, 'September 18–20, 2026 · San Francisco, CA')).toBe(1)
    expect(count(flat, 'The Future of AI is Here')).toBe(1)
    expect(
      count(
        flat,
        'Join 5,000+ researchers, engineers, and builders for three days of cutting-edge talks, hands-on workshops, and the largest gathering of LLM practitioners.',
      ),
    ).toBe(1)
    // CTA labels: hero has both; "Get Your Ticket" also ships in the
    // navbar, so the hero-scoped count is 1.
    expect(count(hero, 'Get Your Ticket')).toBe(1)
    expect(count(hero, 'View Schedule')).toBe(1)
    // Both resolved ButtonLink class sets (hero primary + hero outline).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 w-full rounded-full px-7 py-3 text-base sm:w-auto',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 w-full rounded-full border-gray-700 bg-transparent px-7 py-3 text-base text-white hover:border-gray-500 hover:bg-gray-900 sm:w-auto',
      ),
    ).toBe(1)
    // Countdown island SSR: the event date has passed, so every unit
    // ships zero-padded 00 (Days label also occurs in the stats dd).
    expect(count(flat, 'Event starts in')).toBe(1)
    expect(count(tight, '>00<')).toBe(4)
    expect(count(tight, '>Hours<')).toBe(1)
    expect(count(tight, '>Mins<')).toBe(1)
    expect(count(tight, '>Secs<')).toBe(1)
    expect(count(tight, '>Days<')).toBe(2)
    // Stats strip: four figures + four labels (scoped to the hero, so
    // the navbar's Speakers link cannot collide with the dd).
    for (const value of ['5,000+', '80+', '3', '30+']) {
      expect(count(heroTight, `>${value}</dt>`)).toBe(1)
    }
    for (const label of ['Attendees', 'Speakers', 'Workshops']) {
      expect(count(heroTight, `>${label}<`)).toBe(1)
    }
    // "Days" ships twice in the hero: the countdown unit + the stats dd.
    expect(count(heroTight, '>Days<')).toBe(2)
    // lucide CalendarDays (badge, incl. its rect) / Ticket / MapPin.
    expect(count(hero, '<rect x="3" y="3" width="18" height="18" rx="2">')).toBe(1)
    expect(count(hero, 'M2 9a3 3 0 0 1 0 6v2')).toBe(1)
    expect(count(hero, '4.993-5.539 10.193-7.399 11.799')).toBe(1)
  })

  it('renders the eight speaker cards with seeded portraits', () => {
    expect(count(flat, 'Learn from the Best')).toBe(1)
    expect(
      count(
        flat,
        '80+ speakers from leading AI labs, research institutions, and pioneering companies.',
      ),
    ).toBe(1)
    expect(speakers.match(/<li/g)).toHaveLength(8)
    for (const name of [
      'Dr. Maya Patel',
      'Andrej Kovalenko',
      'Dr. Sophia Chen',
      'Marcus Thompson',
      'Dr. Yuki Tanaka',
      'James Okonkwo',
      'Dr. Elena Rossi',
      'Kevin Park',
    ]) {
      expect(count(speakers, `>${name}</h3>`)).toBe(1)
    }
    for (const role of [
      'VP of Research, Anthropic',
      'ML Engineer, Mistral AI',
      'Staff Engineer, OpenAI',
      'Founding Engineer, Replicate',
    ]) {
      expect(count(speakers, role)).toBe(1)
    }
    for (const talk of [
      'Keynote',
      'Efficient Training',
      'RAG at Scale',
      'LLMs in Production',
      'Multimodal AI',
      'Open Source AI',
      'Sub-100ms Inference',
      'Agent Tooling',
    ]) {
      expect(count(speakers, talk)).toBe(1)
    }
    // Eight seeded picsum portraits, lazy, all with alt text.
    expect(count(speakers, 'src="https://picsum.photos/seed/keynote-')).toBe(8)
    expect(count(speakers, 'loading="lazy"')).toBe(8)
    expect(count(speakers, 'alt=""')).toBe(0)
    expect(count(speakers, 'Dr. Maya Patel portrait')).toBe(1)
    for (const seed of [
      'keynote-patel',
      'keynote-kovalenko',
      'keynote-chen',
      'keynote-thompson',
      'keynote-tanaka',
      'keynote-okonkwo',
      'keynote-rossi',
      'keynote-park',
    ]) {
      expect(count(speakers, `${seed}/200/200`)).toBe(1)
    }
  })

  it('renders the three track cards and the three-day schedule', () => {
    expect(count(flat, 'Three Distinct Paths')).toBe(1)
    expect(count(flat, 'Follow the track that matches how you build — or mix all three.')).toBe(1)
    for (const title of ['Research', 'Industry', 'Hands-on Labs']) {
      expect(count(tracks, `>${title}</h3>`)).toBe(1)
    }
    for (const blurb of [
      'Frontier science from the labs defining the field — from emergent reasoning to efficient training at scale.',
      'Production war stories: shipping LLMs, RAG systems, and agent platforms to millions of users.',
      'Bring your laptop. Build, fine-tune, and deploy with the engineers behind the tools.',
    ]) {
      expect(count(tracks, blurb)).toBe(1)
    }
    expect(
      count(
        tracks,
        '<span class="flex h-12 w-12 items-center justify-center rounded-full bg-primary-500 text-white">',
      ),
    ).toBe(3)
    // lucide FlaskConical / Presentation / HardHat geometries.
    expect(count(tracks, 'M6.453 15h11.094')).toBe(1)
    expect(count(tracks, 'm7 21 5-5 5 5')).toBe(1)
    expect(count(tracks, '<rect x="2" y="15" width="20" height="4" rx="1">')).toBe(1)

    expect(count(flat, 'Three Days of Innovation')).toBe(1)
    expect(count(flat, 'Keynotes, workshops, panels, and plenty of hallway track.')).toBe(1)
    // 3 days × 7 sessions.
    expect(schedule.match(/<li/g)).toHaveLength(21)
    for (const [day, date] of [
      ['Day 1', 'Fri, Sep 18'],
      ['Day 2', 'Sat, Sep 19'],
      ['Day 3', 'Sun, Sep 20'],
    ] as const) {
      expect(count(schedule, `>${day}<`)).toBe(1)
      expect(count(schedule, date)).toBe(1)
    }
    for (const session of [
      'Opening Keynote: Building Trustworthy AI Systems at Scale',
      'Multimodal Foundations: Vision, Language, and Beyond',
      'Workshop: Building Production RAG Systems',
      'Conference Party: Neon Night',
      'Closing Remarks &amp; Farewell Happy Hour',
    ]) {
      expect(count(schedule, session)).toBe(1)
    }
    // `&` ships HTML-escaped inside the island-free schedule markup.
    expect(count(schedule, 'Registration &amp; Neural Breakfast')).toBe(1)
    expect(count(schedule, 'Hackathon Demos &amp; Judging')).toBe(1)
    // 9:00 AM recurs once per day; plain "Lunch" twice (Day 1 has
    // "Lunch & Sponsor Expo").
    expect(count(schedule, '>9:00 AM<')).toBe(3)
    expect(count(schedule, '>Lunch<')).toBe(2)
  })

  it('renders the four ticket tiers with the Sold Out and Popular states', () => {
    expect(count(flat, 'Secure Your Spot')).toBe(1)
    // .astro literal text keeps the plain apostrophe (islands escape it).
    expect(count(ticketsSection, "Don't miss your chance to be part of the future.")).toBe(1)
    expect(ticketsSection.match(/<h3/g)).toHaveLength(4)
    for (const name of ['Early Access', 'Builder', 'Researcher', 'Enterprise']) {
      expect(count(ticketsSection, `>${name}</h3>`)).toBe(1)
    }
    for (const price of ['$599', '$1,499']) {
      expect(count(ticketsSection, price)).toBe(1)
    }
    // $999 is Builder's price and Early Access's compare-at price.
    expect(count(ticketsSection, '$999')).toBe(2)
    expect(count(ticketsSection, '>Custom<')).toBe(1)
    expect(count(ticketsSection, 'line-through')).toBe(1)
    for (const note of [
      'Limited to first 500 registrants',
      'For practitioners and engineers',
      'For academics and lab members',
      'For teams of 10+',
    ]) {
      expect(count(ticketsSection, note)).toBe(1)
    }
    for (const feature of [
      '3-day conference access',
      'Talk recordings (1 year)',
      'Poster presentation slot',
      'Dedicated concierge',
    ]) {
      expect(count(ticketsSection, feature)).toBe(1)
    }
    // Early Access sold out (X glyph), Builder popular badge.
    expect(count(ticketsSection, 'Sold Out')).toBe(1)
    expect(count(ticketsSection, '>Popular<')).toBe(1)
    expect(count(ticketsSection, 'd="M18 6 6 18"')).toBe(1)
    // 18 Check glyphs across the four feature lists (5 + 5 + 4 + 4).
    expect(count(ticketsSection, 'd="M20 6 9 17l-5-5"')).toBe(18)
    // Three Get Tickets CTAs with the resolved ButtonLink class set.
    expect(count(ticketsSection, 'Get Tickets')).toBe(3)
    expect(
      count(
        ticketsSection,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 w-full rounded-full px-4 py-2.5 text-center text-sm',
      ),
    ).toBe(3)
    // Tier card class sets (popular vs standard), resolved with cn().
    expect(
      count(
        ticketsSection,
        'flex flex-col rounded-2xl border p-6 border-primary-500 bg-gray-950 text-white shadow-xl dark:bg-gray-900',
      ),
    ).toBe(1)
    expect(
      count(
        ticketsSection,
        'flex flex-col rounded-2xl border p-6 border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900',
      ),
    ).toBe(3)
  })

  it('renders the sponsor tiers and the venue details', () => {
    expect(count(flat, 'Backed by Leaders')).toBe(1)
    expect(count(sponsors, 'Thank you to the companies making Keynote possible.')).toBe(1)
    expect(sponsors.match(/<li/g)).toHaveLength(12)
    for (const tier of ['Diamond', 'Platinum', 'Gold', 'Silver']) {
      expect(count(sponsors, `>${tier}<`)).toBe(1)
    }
    for (const name of [
      'Anthropic',
      'OpenAI',
      'Google DeepMind',
      'Weights &amp; Biases',
      'Weaviate',
    ]) {
      expect(count(sponsors, name)).toBe(1)
    }
    expect(count(flat, 'Become a Sponsor')).toBe(1)
    expect(
      count(
        sponsors,
        'Get your brand in front of 5,000+ AI practitioners. Multiple tiers available.',
      ),
    ).toBe(1)
    expect(count(sponsors, 'View Sponsorship Packages')).toBe(1)
    expect(
      count(
        sponsors,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 mt-6 rounded-full border-gray-700 bg-transparent px-6 py-2.5 text-sm text-white hover:border-gray-500 hover:bg-gray-800',
      ),
    ).toBe(1)
    expect(count(sponsors, 'm11 17 2 2a1 1 0 1 0 3-3')).toBe(1)

    expect(count(tight, '>The Armory</h2>')).toBe(1)
    expect(
      count(venue, 'transformed into a neural wonderland for three days of AI innovation.'),
    ).toBe(1)
    expect(count(venue, '1800 Mission Street, San Francisco, CA 94103')).toBe(1)
    expect(
      count(venue, 'href="https://maps.google.com/?q=1800+Mission+Street+San+Francisco"'),
    ).toBe(1)
    expect(count(venue, 'Get Directions')).toBe(1)
    // 6 features + 4 hotels as list items; six Check + four BedDouble
    // glyphs, one Building2 in the card heading.
    expect(venue.match(/<li/g)).toHaveLength(10)
    expect(count(venue, 'd="M20 6 9 17l-5-5"')).toBe(6)
    expect(count(venue, 'M2 20v-8a2 2 0 0 1 2-2h16')).toBe(4)
    expect(count(venue, 'M14 21v-3a2 2 0 0 0-4 0v3')).toBe(1)
    expect(count(venue, '>Nearby Hotels')).toBe(1)
    expect(count(venue, 'mention Keynote when booking.')).toBe(1)
    for (const hotel of ['The Foundry Hotel', 'Mission Bay Inn', 'Civic Grand', 'SoMa Lofts']) {
      expect(count(venue, hotel)).toBe(1)
    }
    for (const feature of [
      '100Gbps dedicated internet',
      'Fully accessible venue',
      'BART &amp; Muni accessible',
    ]) {
      expect(count(venue, feature)).toBe(1)
    }
    expect(
      count(
        venue,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 mt-6 rounded-full px-6 py-2.5 text-sm',
      ),
    ).toBe(1)
  })

  it('renders the faq island with the first question open', () => {
    expect(count(flat, 'Got Questions?')).toBe(1)
    expect(count(flat, 'Everything you need to know about Keynote 2026.')).toBe(1)
    // Six questions; the apostrophe questions ship React-escaped
    // (`&#x27;`) because they render inside the island.
    expect(count(faq, 'Is there a virtual attendance option?')).toBe(1)
    expect(count(faq, 'Can I get a refund?')).toBe(1)
    expect(count(faq, 'Are meals included?')).toBe(1)
    expect(count(faq, 'How can I submit a talk or poster?')).toBe(1)
    expect(count(faq, 'What&#x27;s included in my ticket?')).toBe(1)
    expect(count(faq, 'What&#x27;s the hackathon about?')).toBe(1)
    // First panel open on load, the other five ship `hidden`.
    expect(count(faq, 'aria-expanded="true"')).toBe(1)
    expect(count(faq, 'aria-expanded="false"')).toBe(5)
    expect(count(faq, 'hidden=""')).toBe(5)
    for (const index of [0, 1, 2, 3, 4, 5]) {
      expect(count(faq, `id="keynote-faq-panel-${index}"`)).toBe(1)
      expect(count(faq, `aria-controls="keynote-faq-panel-${index}"`)).toBe(1)
    }
    expect(
      count(faq, 'All tickets include access to keynotes, talks, and networking events.'),
    ).toBe(1)
    expect(
      count(faq, 'Breakfast and lunch are provided all three days, plus coffee throughout.'),
    ).toBe(1)
    expect(count(faq, 'Applications close 60 days before the event.')).toBe(1)
    // lucide ChevronDown ×6, the first one rotated open.
    expect(count(faq, 'd="m6 9 6 6 6-6"')).toBe(6)
    expect(count(faq, 'rotate-180')).toBe(1)
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    expect(
      count(
        footer,
        'September 18–20, 2026 in San Francisco, CA. Three days that will shape how you build, deploy, and think about AI.',
      ),
    ).toBe(1)
    expect(count(tight, '>Keynote</a>')).toBe(1)
    // Three socials with the inline brand paths (one each).
    for (const label of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(footer, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(footer, 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5')).toBe(1)
    expect(count(footer, 'M4 4l7.2 9.4L4.4 20h2.5l5.4-5.4')).toBe(1)
    expect(count(footer, 'M16 8a6 6 0 0 1 6 6v7h-4v-7')).toBe(1)
    expect(count(footer, '<rect x="2" y="9" width="4" height="12">')).toBe(1)
    expect(count(footer, '<circle cx="4" cy="4" r="2">')).toBe(1)
    // Column headings + nav landmarks.
    expect(count(footer, '<nav aria-label=')).toBe(3)
    for (const heading of ['>Event<', '>Resources<', '>Connect<']) {
      expect(count(footer, heading)).toBe(1)
    }
    for (const link of ['FAQ</a>', 'Sponsors</a>', 'Press Kit</a>', 'Community</a>']) {
      expect(count(footer, link)).toBe(1)
    }
    // Copyright bar + bottom links ("Code of Conduct" also ships in the
    // Resources column, hence the global count of 2).
    expect(count(tight, '>© 2026 Keynote Conference. All rights reserved.</')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'Code of Conduct')).toBe(2)
  })

  it('ships exactly three React islands and eight lazy photos', () => {
    // Navbar (dark flip + mobile menu), Countdown (live timer) and Faq
    // (accordion) are the only client:load islands; every other section
    // is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'ssr client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Countdown.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    // The eight speaker portraits are the page's only photos.
    expect(html.match(/<img/g)).toHaveLength(8)
    expect(count(html, 'loading="lazy"')).toBe(8)
    expect(count(html, 'src="https://picsum.photos/')).toBe(8)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'alt=""')).toBe(0)
  })

  it('generates the Keynote green tokens, Outfit / Space Grotesk stacks and dark variants', () => {
    expect(css).not.toBe('')
    // Green primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#22c55e')).toBe(true)
    expect(hasHex(css, '#4ade80')).toBe(true)
    expect(hasHex(css, '#86efac')).toBe(true)
    expect(hasHex(css, '#f0fdf4')).toBe(true)
    expect(hasHex(css, '#14532d')).toBe(true)
    expect(hasHex(css, '#16a34a')).toBe(true)
    expect(hasHex(css, '#15803d')).toBe(true)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typefaces: Outfit (body) + Space Grotesk
    // (display); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"Outfit"/)
    expect(css).toMatch(/--font-display:\s*"Space Grotesk"/)
    expect(css).not.toMatch(/--font-sans:\s*"Inter"/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
