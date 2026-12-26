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
 * scratch census scripts (`pump-census.mjs`, `pump-svg-split.mjs`) before
 * this file was written.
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
  /** `<body …>`…`</body>` markup slice — for tag-count assertions */
  let bodyHtml = ''
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    bodyHtml = html.slice(html.indexOf('<body'), html.indexOf('</body>'))
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&ldquo;/g, '"')
      .replace(/&rdquo;/g, '"')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The page ships the reference's default state: light. The Navbar island
    // persists `pump-dark` AFTER mount (the head script applies a stored
    // choice), so the exported HTML has no `dark` class, one localStorage
    // reference (the prevent-flash head script) and no storage read from
    // an island.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(count(html, '<title>Pump — Gym &amp; Fitness</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Pump — a free gym &amp; fitness template with a dark slider hero, What We Do services, coaches, workout classes, membership plans, successful stories, a blog, an appointment form, an Instagram gallery, and a footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // One Google Fonts request: Barlow Semi Condensed only (raw `&`).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(4) // island Primary + Mobile + the footer's two columns
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(1) // drawer ships hidden, not absent

    // 3 inline scripts: the head prevent-flash script + Astro's two island
    // runtime scripts — no external script tags, no stylesheet beyond fonts
    // and the hashed bundle.
    expect(count(html, '<script')).toBe(3)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1) // astro-island display:contents
    expect(count(html, 'localStorage')).toBe(1)
    expect(count(html, "localStorage.getItem('pump-dark')")).toBe(1)

    expect(
      count(
        html,
        '<body class="flex min-h-screen flex-col bg-white transition-colors dark:bg-gray-950">',
      ),
    ).toBe(1)
  })

  it('ships exactly three client:load islands in their SSR default states', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, '</astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // no island takes props
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual([
      '{&quot;name&quot;:&quot;Navbar&quot;',
      '{&quot;name&quot;:&quot;Hero&quot;',
      '{&quot;name&quot;:&quot;Appointment&quot;',
    ])
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Hero.')).toBe(1)
    expect(count(html, '/_astro/Appointment.')).toBe(1)

    // Navbar SSR default: drawer present but hidden, menu button closed,
    // light mode (the toggle starts false), search chrome only.
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Search"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'class="border-t border-gray-800 bg-ink px-4 py-4 lg:hidden hidden"')).toBe(
      1,
    )

    // Hero SSR default: slide 1 visible (aria-hidden="false"), the other
    // three hidden layers, first dot active, no auto-advance yet shipped.
    expect(count(html, 'aria-hidden="false"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide 1"')).toBe(1)
    expect(count(html, 'h-2.5 w-2.5 rounded-full bg-brand transition-colors')).toBe(1)

    // Appointment SSR default: the untouched form, no confirmation state.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'placeholder="First Name"')).toBe(1)
    expect(count(html, 'placeholder="Message"')).toBe(1)
    expect(count(html, '>Appointment<')).toBe(1) // the submit button only
    expect(count(bodyHtml, 'required=""')).toBe(3) // first / last / phone
    expect(count(html, 'confirm your appointment')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
  })

  it('lays the bands out in the reference order with the reference section ids', () => {
    expect(count(html, '<section')).toBe(11)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'program',
      'about',
      'coaches',
      'schedule',
      'blog',
      'contact',
    ])
    // Four id-less bands (stats, pricing, testimony, gallery) match the
    // reference; the ids above ride on the islanded hero/appointment too.

    const markers = [
      'Pump',
      'Home',
      'Challenge Yourself', // the first slide's eyebrow ships above its h1
      'Fuel Your Body Fitness',
      'Get Started',
      'What We Do?',
      'Analyze Your Goal',
      'Happy Customers',
      'Welcome To Our Gym',
      'Our Coaches',
      'Mark Brook',
      'Workout Classes',
      'Membership Plans',
      'Successful Stories',
      'Recent Blog',
      'Book a Appointment',
      'Instagram',
      'Have a Questions?',
      '© 2026 Pump — All rights reserved',
      'Component Dock',
    ]
    // Document order, measured in the tag-stripped body text.
    let previous = -1
    for (const marker of markers) {
      const position = text.indexOf(marker)
      expect(position, `marker "${marker}" should appear after the previous one`).toBeGreaterThan(
        previous,
      )
      previous = position
    }

    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Pump',
      'Primary',
      'Search',
      'Toggle dark mode',
      'Open menu',
      'Mobile',
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Go to slide 4',
      'Mark Brook on facebook',
      'Mark Brook on twitter',
      'Mark Brook on instagram',
      'Sarah Henderson on facebook',
      'Sarah Henderson on twitter',
      'Sarah Henderson on instagram',
      'George Hump on facebook',
      'George Hump on twitter',
      'George Hump on instagram',
      'Victor Hump on facebook',
      'Victor Hump on twitter',
      'Victor Hump on instagram',
      'View Deadlift session on Instagram',
      'View Cardio corner on Instagram',
      'View Yoga studio on Instagram',
      'View Battle ropes on Instagram',
      'View Free weights on Instagram',
      'View Group class on Instagram',
      'Pump on facebook',
      'Pump on twitter',
      'Pump on instagram',
      'Recent blog posts',
      'Services',
    ])

    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(10)
    expect(count(bodyHtml, '<h3')).toBe(22)
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual(['Fuel Your Body Fitness'])
  })

  it('ships the reference copy, seeded photos and the anchor map', () => {
    expect(count(text, 'Shape Your Body')).toBe(2) // services + coaches eyebrows
    expect(count(text, 'What We Do?')).toBe(1)
    expect(count(text, 'Work Hard On It')).toBe(1)
    expect(count(text, 'Achieve Your Perfect Body')).toBe(1)
    expect(count(text, '800')).toBe(1)
    expect(count(text, 'Happy Customers')).toBe(1)
    expect(count(text, '2,500')).toBe(1)
    expect(count(text, 'Working Hours')).toBe(1)
    expect(count(text, '500 Success Stories')).toBe(1)
    expect(count(text, 'Welcome To Our Gym')).toBe(1)
    expect(count(text, 'Certified personal trainers')).toBe(1)
    expect(count(text, 'Modern strength & cardio equipment')).toBe(1)
    expect(count(text, 'Flexible membership options')).toBe(1)
    expect(count(text, 'Our Coaches')).toBe(1)
    expect(count(text, 'Sarah Henderson')).toBe(1)
    expect(count(text, 'Victor Hump')).toBe(1)
    expect(count(text, 'Workout Classes')).toBe(1)
    expect(count(text, 'Yoga Classes')).toBe(2) // the class card + the footer services link
    expect(count(text, 'Membership Plans')).toBe(1)
    expect(count(text, 'One Day Training')).toBe(1)
    expect(count(text, 'Pay Every Month')).toBe(1)
    expect(count(text, '1 Year Membership')).toBe(1)
    expect(count(text, '$65')).toBe(1)
    expect(count(text, 'Successful Stories')).toBe(1)
    expect(count(text, 'Gabby Smith')).toBe(1)
    expect(count(text, 'CrossFit Athlete')).toBe(1)
    expect(count(text, 'Recent Blog')).toBe(2) // the section heading + the footer column
    expect(count(text, 'Meal Prep For A Lean Week')).toBe(2) // the card + the footer link
    expect(count(text, 'December 23, 2018')).toBe(1)
    expect(count(text, '3 Comments')).toBe(1)
    expect(count(text, 'Schedule Now')).toBe(1)
    expect(count(text, 'Book a Appointment')).toBe(1)
    expect(count(text, 'Appointment')).toBe(2) // the heading + the submit button
    expect(count(text, 'Gallery Photo')).toBe(1)
    expect(count(text, 'Instagram')).toBe(1)
    expect(count(text, 'Have a Questions?')).toBe(1)
    expect(count(text, 'info@pump.example')).toBe(1)
    expect(count(text, '+2 392 3929 210')).toBe(1)
    expect(count(text, '203 Fake St. Mountain View, San Francisco, California, USA')).toBe(1)
    expect(count(text, '© 2026 Pump — All rights reserved')).toBe(1)

    // CTA/link prose.
    expect(count(text, 'Get Started')).toBe(4) // the hero CTA + three pricing cards
    expect(count(text, 'Learn More')).toBe(4)
    expect(count(text, 'Read More')).toBe(3)
    expect(count(text, 'Component Dock')).toBe(1)

    // Photos: 19 <img>, 25 seeded refs total (the four hero background
    // layers + the stats/testimony bands are backgrounds, not <img>),
    // none lazy, no local assets.
    expect(count(bodyHtml, '<img')).toBe(19)
    expect(count(html, 'picsum.photos/seed/pump-')).toBe(25)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/pump-[a-z0-9-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/pump-hero-1/1600/900',
      'picsum.photos/seed/pump-hero-2/1600/900',
      'picsum.photos/seed/pump-hero-3/1600/900',
      'picsum.photos/seed/pump-hero-4/1600/900',
      'picsum.photos/seed/pump-services/640/560',
      'picsum.photos/seed/pump-stats/1600/500',
      'picsum.photos/seed/pump-about/640/560',
      'picsum.photos/seed/pump-coach-1/400/340',
      'picsum.photos/seed/pump-coach-2/400/340',
      'picsum.photos/seed/pump-coach-3/400/340',
      'picsum.photos/seed/pump-coach-4/400/340',
      'picsum.photos/seed/pump-class-1/400/300',
      'picsum.photos/seed/pump-class-2/400/300',
      'picsum.photos/seed/pump-class-3/400/300',
      'picsum.photos/seed/pump-class-4/400/300',
      'picsum.photos/seed/pump-testimony/1600/600',
      'picsum.photos/seed/pump-blog-1/400/260',
      'picsum.photos/seed/pump-blog-2/400/260',
      'picsum.photos/seed/pump-blog-3/400/260',
      'picsum.photos/seed/pump-gallery-1/300/300',
      'picsum.photos/seed/pump-gallery-2/300/300',
      'picsum.photos/seed/pump-gallery-3/300/300',
      'picsum.photos/seed/pump-gallery-4/300/300',
      'picsum.photos/seed/pump-gallery-5/300/300',
      'picsum.photos/seed/pump-gallery-6/300/300',
    ])
    expect(count(bodyHtml, 'loading="lazy"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'background-image')).toBe(6) // 4 hero layers + stats + testimony
    expect(count(html, 'src="/')).toBe(0) // no local assets

    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@400;500;600;700;800;900&display=swap': 1,
      '#home': 12, // logo + desktop/mobile Home + 6 gallery tiles + 3 footer socials
      '#program': 3, // desktop + mobile + the hero CTA
      '#coaches': 14, // desktop + mobile + 12 coach socials
      '#schedule': 10, // desktop + mobile + 4 footer services + 4 Learn More
      '#about': 2, // desktop + mobile
      '#blog': 8, // desktop + mobile + 3 footer posts + 3 Read More
      '#contact': 5, // desktop + mobile + 3 pricing CTAs
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit with the reference's space before the link.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 71 svgs: 50 stroke-only (island Navbar 3 + Hero chevrons 2, services
    // 4, counter 4, about checks 3, class badges 4, pricing checks 12,
    // testimony stars 15, footer contact 3) + 21 fill brand glyphs
    // (coaches 12, gallery 6, footer socials 3).
    expect(count(bodyHtml, '<svg')).toBe(71)
    expect(count(html, '<svg xmlns')).toBe(50)
    expect(count(html, '<svg viewBox="0 0 24 24" class=')).toBe(21)
    expect(count(bodyHtml, '<path')).toBe(92)
    expect(count(bodyHtml, '<circle')).toBe(8) // search lens + sun disc + target×3 + users + clock + map-pin
    expect(count(bodyHtml, '<rect')).toBe(1) // the mail envelope
    expect(count(bodyHtml, 'fill="currentColor"')).toBe(21) // the brand glyphs only
    expect(count(bodyHtml, 'aria-hidden="true"')).toBe(83) // 71 icons + 12 decorative nodes

    expect(count(html, '&amp;')).toBe(3) // title, description and the about highlight
    expect(count(html, '&quot;')).toBe(18) // three islands' opts JSON (6 each)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(25_000)
    expect(count(css, '#fd0054')).toBeGreaterThanOrEqual(1) // brand hot pink
    expect(count(css, '#fd6b00')).toBeGreaterThanOrEqual(1) // accent orange
    expect(count(css, '#212529')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#999999') + count(css, '#999')).toBeGreaterThanOrEqual(1) // body gray
    expect(count(css, '#f8f9fa')).toBeGreaterThanOrEqual(1) // light bands
    expect(count(css, '#1a1d21')).toBeGreaterThanOrEqual(1) // night footer
    expect(count(css, '--color-mist')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#6e0027')).toBeGreaterThanOrEqual(1) // primary-900
    expect(count(css, '--color-primary-600')).toBeGreaterThanOrEqual(1)
    // One Google Fonts family fills both roles.
    expect(count(css, '--font-sans:"Barlow Semi Condensed"')).toBe(1)
    expect(count(css, '--font-display:"Barlow Semi Condensed"')).toBe(1)
    // No shared indigo, no Inter.
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    // The class-based dark variant is compiled (the Navbar island toggles it)
    expect(count(css, ':where(.dark')).toBe(20)
    expect(count(css, 'linear-gradient')).toBeGreaterThanOrEqual(1)
  })
})
