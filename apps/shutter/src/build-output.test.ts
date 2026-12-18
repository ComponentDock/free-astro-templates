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
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Shutter — Photographer Portfolio Template</title>')
    expect(
      count(
        flat,
        'Shutter — a fine art and documentary photographer portfolio template. Selected work, services, before/after editing, testimonials and booking.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats, portfolio, about, services, results, testimonials,
    // faq, contact — the footer is a <footer>, not a <section>.
    expect(html.match(/<section/g)).toHaveLength(9)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // portfolio, about, services, results, testimonials, faq, contact.
    expect(html.match(/<h2/g)).toHaveLength(7)
    // about awards 1 + services cards 3 + contact island 1 + faq 5.
    expect(html.match(/<h3/g)).toHaveLength(10)
    // The footer's single "Explore" column title.
    expect(html.match(/<h4/g)).toHaveLength(1)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The navbar's single <nav> — the mobile menu and footer are divs.
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // about awards + 3 service feature lists + footer socials.
    expect(html.match(/<ul/g)).toHaveLength(5)
    expect(html.match(/<li[ >]/g)).toHaveLength(18)
    // No figure ships: the lightbox figure only renders when open and the
    // reference has no other <figure>.
    expect(html.match(/<figure/g) ?? []).toHaveLength(0)
    // The testimonials island SSRs its first quote only.
    expect(html.match(/<blockquote/g)).toHaveLength(1)
    // hero 1 + about 1 + portfolio 8 + before/after 4 — no loading
    // attributes ship (the React reference sets none), but React 19's
    // island SSR hoists preload links for the 12 island-rendered images
    // (the two .astro images are not preloaded).
    expect(html.match(/<img/g)).toHaveLength(14)
    expect(count(html, 'src="https://picsum.photos/')).toBe(14)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'rel="preload" as="image"')).toBe(12)
    expect(
      count(html, 'rel="preload" as="image" href="https://picsum.photos/seed/shutter-hero'),
    ).toBe(0)
    expect(
      count(html, 'rel="preload" as="image" href="https://picsum.photos/seed/shutter-about'),
    ).toBe(0)
    // Two families in one stylesheet + both preconnects (raw &family=).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Fraunces:wght@400;500;600;700;800')).toBe(1)
    expect(count(html, 'family=DM+Sans:wght@400;500;600;700')).toBe(1)
    expect(count(html, '&family=DM+Sans')).toBe(1)
    // Skip link + main landmark.
    expect(count(tight, 'Skip to main content')).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'sr-only focus:not-sr-only')).toBe(1)
    expect(count(html, 'focus:bg-accent-500')).toBe(1)
    // Section ids the reference defines — plus the DANGLING #home the
    // navbar and footer link to (no target element; reproduced 1:1).
    for (const id of [
      'main',
      'portfolio',
      'about',
      'services',
      'results',
      'testimonials',
      'faq',
      'contact',
      'mobile-menu',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'id="home"')).toBe(0)
    // Anchor census: #home = navbar wordmark + footer wordmark + the three
    // legal links; #portfolio = navbar desktop + mobile + Gallery ×2 +
    // hero CTA; #contact = navbar ×2 + navbar CTA + mobile CTA + 3×
    // Inquire More + the contact island's Book a Session; Pricing/Blog
    // are decorative `#` anchors (desktop + mobile).
    expect(count(html, 'href="#home"')).toBe(5)
    expect(count(html, 'href="#portfolio"')).toBe(5)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#services"')).toBe(2)
    expect(count(html, 'href="#testimonials"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(8)
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#"')).toBe(4)
    // Nothing links the results/faq bands directly.
    expect(count(html, 'href="#results"')).toBe(0)
    expect(count(html, 'href="#faq"')).toBe(0)
    // Three external footer socials; contact details: tel ×2 (text link +
    // Call Now), mailto ×1.
    expect(count(html, 'target="_blank"')).toBe(3)
    expect(count(html, 'href="mailto:')).toBe(1)
    expect(count(html, 'href="tel:')).toBe(2)
    expect(count(html, 'href="tel:+155****4567"')).toBe(2)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships.
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    // The body wrapper and fixed header class sets.
    expect(
      count(
        html,
        'min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100',
      ),
    ).toBe(1)
    expect(count(html, 'fixed left-0 right-0 top-0 z-50 bg-white/95')).toBe(1)
  })

  it('renders the navbar island with the wordmark, eight links and the closed dark toggle', () => {
    // Both wordmarks sit inside a <span> (header + footer brand block).
    expect(count(tight, '>Shutter</span>')).toBe(2)
    expect(count(html, 'aria-label="Shutter home"')).toBe(2)
    // Each nav label ships twice (desktop + mobile); Pricing and Blog
    // exist only in the navbar (four `#` anchors counted above).
    for (const label of [
      'Portfolio',
      'About',
      'Services',
      'Testimonials',
      'Pricing',
      'Blog',
      'Gallery',
      'Contact',
    ]) {
      expect(count(tight, `>${label}</a>`)).toBe(2)
    }
    // "Book a Session": navbar desktop + mobile + the contact island.
    expect(count(tight, '>Book a Session</a>')).toBe(3)
    expect(count(flat, 'Book a Session')).toBe(3)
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
    // The hamburger ships closed: Menu geometry, no X geometry; six
    // aria-expanded="false" total (hamburger + five FAQ toggles), the
    // always-present hidden mobile menu.
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(6)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(
      count(
        html,
        'id="mobile-menu" class="border-t border-gray-200 bg-white px-4 py-6 dark:border-gray-800 dark:bg-gray-950 lg:hidden hidden"',
      ),
    ).toBe(1)
    // The Camera tile geometry ships 3× (navbar + services Portrait
    // Session card + footer brand), with its lens circle.
    expect(
      count(
        html,
        'd="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z',
      ),
    ).toBe(3)
    expect(count(html, '<circle cx="12" cy="13" r="3"')).toBe(3)
    // Desktop link row + the outline CTA pill.
    expect(count(html, 'hidden items-center gap-7 lg:flex')).toBe(1)
    expect(count(html, 'lg:inline-flex')).toBe(1)
  })

  it('renders the static hero with the headline, ghost CTA and seeded photo', () => {
    expect(count(tight, '>Capturing Moments That Last Forever</h1>')).toBe(1)
    expect(
      count(
        flat,
        'Fine art and documentary photography that tells your story with authenticity and grace.',
      ),
    ).toBe(1)
    expect(count(tight, '>View Portfolio</a>')).toBe(1)
    expect(count(flat, 'View Portfolio')).toBe(1)
    // Dark gradient overlay + the single seeded hero photo (not preloaded).
    expect(count(html, 'bg-gradient-to-t from-black/75 via-black/45 to-black/35')).toBe(1)
    expect(count(html, 'seed/shutter-hero/1920/1080')).toBe(1)
    expect(count(html, 'alt="Mountain landscape at sunset"')).toBe(1)
  })

  it('renders the stats island with zeroed counters and the four labels', () => {
    expect(count(html, 'data-counter="0+"')).toBe(3)
    expect(count(html, 'data-counter="0%"')).toBe(1)
    expect(count(html, 'data-counter="500+"')).toBe(0)
    for (const label of ['Photo Shoots', 'Years Experience', 'Awards Won', 'Client Satisfaction']) {
      expect(count(flat, label)).toBe(1)
    }
    expect(count(html, 'border-y border-gray-200')).toBe(1)
  })

  it('renders the portfolio island with all eight cards, five filter tabs and no lightbox', () => {
    expect(count(tight, '>Selected Work</h2>')).toBe(1)
    expect(
      count(
        flat,
        'A curated collection of moments from weddings, portraits and editorial stories around the world.',
      ),
    ).toBe(1)
    expect(count(html, 'aria-label="Filter portfolio by category"')).toBe(1)
    for (const tab of ['All', 'Weddings', 'Portraits', 'Nature', 'Editorial']) {
      expect(count(tight, `>${tab}</button>`)).toBe(1)
    }
    // "All" ships pressed; the other four are not.
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'aria-pressed="false"')).toBe(4)
    // Eight cards open the lightbox — none is open in SSR output.
    expect(count(html, 'aria-label="View ')).toBe(8)
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'aria-modal')).toBe(0)
    expect(count(html, 'aria-label="Close lightbox"')).toBe(0)
    for (const title of [
      'Golden Hour Ceremony',
      'Studio Portrait',
      'Mountain Dawn',
      'Fashion Editorial',
      'Coastal Vows',
      'Environmental Portrait',
      'Autumn Forest',
      'Brand Campaign',
    ]) {
      expect(count(flat, title)).toBe(3) // img alt + overlay span + button aria-label
    }
    // Category tags: two cards per category (overlay spans only — the
    // filter pills are <button>s).
    for (const category of ['Weddings', 'Portraits', 'Nature', 'Editorial']) {
      expect(count(tight, `>${category}</span>`)).toBe(2)
    }
    // Tall cards ship 600×900, standard 600×600.
    expect(count(html, 'seed/shutter-p1/600/900')).toBe(2)
    expect(count(html, 'seed/shutter-p3/600/600')).toBe(2)
    // Eight hover overlays ship hidden (opacity-0) + the back-to-top
    // button's own hidden state = 9.
    expect(count(html, 'opacity-0')).toBe(9)
  })

  it('renders the static about band with the bio, seeded photo and four awards', () => {
    expect(count(tight, '>About Elena</h2>')).toBe(1)
    expect(count(flat, 'Vogue, National Geographic, and Harper')).toBe(1)
    for (const award of [
      'International Photography Award - Gold (2024)',
      'Fearless Photographer of the Year (2023)',
      'National Geographic Featured Photographer',
      'Best Wedding Photographer - NYC (2022)',
    ]) {
      expect(count(flat, award)).toBe(1)
    }
    expect(count(tight, '>Awards & Recognition</h3>')).toBe(1)
    // Award geometry + its circle ship once per list item.
    expect(count(html, 'd="m15.477 12.89 1.515 8.526')).toBe(4)
    expect(count(html, '<circle cx="12" cy="8" r="6"')).toBe(4)
    expect(count(html, 'seed/shutter-about/600/700')).toBe(1)
  })

  it('renders the static services band with three package cards', () => {
    expect(count(tight, '>Services & Packages</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Thoughtfully designed packages to capture your story. Every session includes professional editing and a curated online gallery.',
      ),
    ).toBe(1)
    for (const title of ['Portrait Session', 'Wedding Coverage', 'Commercial']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    for (const price of ['From $350', 'From $1,500', 'From $800']) {
      expect(count(flat, price)).toBe(1)
    }
    // "Inquire More" ×3 — text followed directly by the ArrowRight svg
    // (the reference's JSX strips the newline the same way).
    expect(count(flat, 'Inquire More')).toBe(3)
    expect(count(tight, '>Inquire More<svg')).toBe(3)
    // ArrowRight tail geometry ships only from the three service links
    // (the FAQ Plus glyph shares its horizontal path, counted below).
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(3)
    expect(count(html, 'd="M5 12h14"')).toBe(8) // 3 ArrowRight + 5 FAQ Plus
    // Heart + Briefcase geometries (the Camera ships ×3, navbar-inclusive).
    expect(count(html, 'd="M2 9.5a5.5 5.5 0 0 1 9.591-3.676')).toBe(1)
    expect(count(html, 'd="M16 20V4a2 2 0 0 0-2-2h-4')).toBe(1)
    expect(count(html, '<rect x="2" y="6" width="20" height="14" rx="2"')).toBe(1)
    // Eleven feature bullets (4 + 4 + 3) with their accent dots.
    expect(count(html, 'mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-500')).toBe(11)
  })

  it('renders the results band with the Editing badge and two before/after sliders', () => {
    expect(count(tight, '>Editing</span>')).toBe(1)
    expect(count(tight, '>The Edit Makes the Shot</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Drag the handle to see how careful color grading and retouching transform every frame.',
      ),
    ).toBe(1)
    // The eyebrow pill ships the shared Badge's resolved class set.
    expect(
      count(
        html,
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-primary-100 text-primary-700 dark:bg-primary-900/50 dark:text-primary-300',
      ),
    ).toBe(1)
    // Two sliders, both SSR at the 50% split.
    expect(count(html, 'role="slider"')).toBe(2)
    expect(count(html, 'aria-valuenow="50"')).toBe(2)
    expect(count(html, 'aria-valuenow="100"')).toBe(0)
    expect(count(html, 'aria-valuemin="0"')).toBe(2)
    expect(count(html, 'aria-valuemax="100"')).toBe(2)
    expect(count(html, 'tabindex="0"')).toBe(2)
    expect(count(html, 'data-testid="before-after-container"')).toBe(2)
    expect(count(html, 'inset(0 50% 0 0)')).toBe(2)
    expect(count(html, 'grayscale(1) brightness(0.8)')).toBe(2)
    expect(count(html, 'left:50%')).toBe(2)
    // Before/After pills, captions and the seeded pairs.
    expect(count(tight, '>Before</span>')).toBe(2)
    expect(count(tight, '>After</span>')).toBe(2)
    expect(count(tight, '>Portrait Retouching</p>')).toBe(1)
    expect(count(tight, '>Landscape Color Grading</p>')).toBe(1)
    for (const seed of [
      'shutter-retouch-1-before',
      'shutter-retouch-1-after',
      'shutter-retouch-2-before',
      'shutter-retouch-2-after',
    ]) {
      expect(count(html, seed)).toBe(2) // img src + hoisted preload
    }
    // The ChevronsLeftRight handle glyph ships once per slider.
    expect(count(html, 'd="m9 7-5 5 5 5"')).toBe(2)
  })

  it('renders the testimonials island with the first quote and carousel controls', () => {
    expect(count(tight, '>Kind Words</h2>')).toBe(1)
    expect(count(flat, 'What my clients say about their experience working together.')).toBe(1)
    // React text separators sit between the curly quotes and the quote
    // body in the island's SSR output.
    expect(count(flat, '“<!-- -->Elena captured our wedding in Tuscany')).toBe(1)
    expect(count(flat, 'work of art.<!-- -->”')).toBe(1)
    // React escapes the ampersand in the author name (the .astro bands
    // keep raw `&`).
    expect(count(flat, 'Sarah &amp; James Mitchell')).toBe(1)
    expect(count(flat, 'Wedding, Tuscany')).toBe(1)
    expect(count(tight, '>SM<')).toBe(1)
    // Prev/next controls, six dots, one current.
    expect(count(html, 'aria-label="Previous testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Next testimonial"')).toBe(1)
    expect(count(html, 'aria-label="Go to testimonial ')).toBe(6)
    expect(count(html, 'aria-current="true"')).toBe(1)
    // The Quote glyph and the initials disc.
    expect(count(html, 'mx-auto h-8 w-8 text-accent-400')).toBe(1)
    expect(
      count(
        html,
        'flex h-12 w-12 items-center justify-center rounded-full bg-primary-200 font-serif',
      ),
    ).toBe(1)
    // ChevronLeft / ChevronRight paths ship once each.
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
  })

  it('renders the faq island with five collapsed questions', () => {
    expect(count(tight, '>Frequently Asked Questions</h2>')).toBe(1)
    for (const question of [
      'How do I book a session?',
      'How long until I receive my photos?',
      'What is your editing style?',
      'Do you travel for shoots?',
      'Can I order prints?',
    ]) {
      expect(count(tight, `>${question}</span>`)).toBe(1)
      expect(count(flat, question)).toBe(1)
    }
    // All five collapsed: no answer ids ship, the Plus chips never rotate.
    expect(count(html, 'id="faq-answer-')).toBe(0)
    expect(count(html, 'aria-controls="faq-answer-')).toBe(5)
    expect(count(html, 'rotate-45')).toBe(0)
    expect(
      count(
        html,
        'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gray-100',
      ),
    ).toBe(5)
    expect(count(html, 'd="M12 5v14"')).toBe(5)
  })

  it('renders the contact island in its empty state with the side panel', () => {
    // React-island SSR escapes the apostrophe in the heading.
    expect(count(tight, '>Let&#x27;s Create Together</h2>')).toBe(1)
    expect(
      count(
        flat,
        'Ready to tell your story? Reach out and let us discuss how we can create something beautiful together.',
      ),
    ).toBe(1)
    expect(count(tight, '>Contact Details</h3>')).toBe(1)
    expect(count(flat, '(555) 123-4567')).toBe(1)
    expect(count(flat, 'hello@shutter.photo')).toBe(2) // mailto href + text
    expect(count(flat, '128 Hudson Street, New York, NY')).toBe(1)
    expect(count(tight, '>Call Now</a>')).toBe(1)
    // The island SSRs the EMPTY form: no status panel, no alerts.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(flat, 'Inquiry sent successfully!')).toBe(0)
    expect(count(flat, 'Please enter your name.')).toBe(0)
    expect(count(flat, 'Select a session type')).toBe(1)
    expect(html.match(/<input/g)).toHaveLength(3)
    expect(html.match(/<select/g)).toHaveLength(1)
    expect(html.match(/<textarea/g)).toHaveLength(1)
    expect(html.match(/<option/g)).toHaveLength(5) // placeholder + 4 session types
    expect(count(html, 'id="contact-name"')).toBe(1)
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(tight, '>Send Inquiry</button>')).toBe(1)
    // Icon geometry: Phone ships twice (detail card + Call Now button),
    // Mail rect and MapPin circle once each.
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(2)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(count(html, 'd="M20 10c0 4.993-5.539 10.193')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    // Three shared-component class sets, resolved by the real
    // tailwind-merge (measured with a scratch script first).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 px-4 text-sm w-full rounded-full',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 text-white focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-full rounded-full bg-accent-500 hover:bg-accent-600',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white focus-visible:ring-primary-500/40 h-10 px-4 text-sm mt-8 w-full rounded-full bg-accent-500 py-4 hover:bg-accent-600 sm:w-auto sm:px-10',
      ),
    ).toBe(1)
  })

  it('renders the cookie banner and the hidden back-to-top button', () => {
    expect(count(html, 'role="region"')).toBe(1)
    expect(count(html, 'aria-label="Cookie consent"')).toBe(1)
    expect(
      count(
        flat,
        'We use cookies to enhance your experience and analyze site traffic. By continuing, you agree to our use of cookies.',
      ),
    ).toBe(1)
    expect(count(tight, '>Decline</button>')).toBe(1)
    expect(count(tight, '>Accept All</button>')).toBe(1)
    // Decline = outline Button + rounded-full; Accept = primary Button
    // overridden to the accent fill (tailwind-merge resolved).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 px-4 text-sm rounded-full',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white focus-visible:ring-primary-500/40 h-10 px-4 text-sm rounded-full bg-accent-500 hover:bg-accent-600',
      ),
    ).toBe(1)
    // BackToTop ships hidden with its ArrowUp glyph.
    expect(count(html, 'aria-label="Back to top"')).toBe(1)
    expect(count(html, 'pointer-events-none opacity-0')).toBe(1)
    expect(count(html, 'd="m5 12 7-7 7 7"')).toBe(1)
    expect(count(html, 'd="M12 19V5"')).toBe(1)
    // Both floating overlays share z-40.
    expect(count(html, 'z-40')).toBe(2)
  })

  it('renders the footer with the brand, socials, legal links and the credit', () => {
    expect(
      count(
        flat,
        'Fine art and documentary photographer capturing authentic moments and timeless stories.',
      ),
    ).toBe(1)
    expect(count(tight, '>Explore</h4>')).toBe(1)
    for (const legal of ['Privacy Policy', 'Terms of Service', 'Style Guide']) {
      expect(count(tight, `>${legal}</a>`)).toBe(1)
    }
    expect(count(flat, '© 2026 Shutter. All rights reserved.')).toBe(1)
    // Three external socials — each label and brand path ships once.
    for (const label of ['Instagram', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406')).toBe(1)
    expect(count(html, 'd="M20.447 20.452h-3.554')).toBe(1)
  })

  it('ships exactly ten React islands across nine components', () => {
    // Navbar, Stats, Portfolio, Testimonials, Faq, Contact,
    // CookieConsent, BackToTop (one each) + BeforeAfter ×2 — every other
    // band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(10)
    expect(count(html, 'client="load"')).toBe(10)
    expect(count(html, 'ssr client="load"')).toBe(10)
    // Only BeforeAfter receives props (seed + caption).
    expect(count(html, 'props="{}"')).toBe(8)
    for (const name of [
      'Navbar',
      'Stats',
      'Portfolio',
      'Testimonials',
      'Faq',
      'Contact',
      'CookieConsent',
      'BackToTop',
    ]) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    expect(count(html, '/_astro/BeforeAfter.')).toBe(2)
  })

  it('generates the stone + amber tokens, Fraunces/DM Sans stacks and dark variants', () => {
    expect(css).not.toBe('')
    // The full warm-stone primary ramp (redeclared over the shared indigo).
    for (const hex of [
      '#fafaf9',
      '#f5f5f4',
      '#e7e5e4',
      '#d6d3d1',
      '#a8a29e',
      '#78716c',
      '#57534e',
      '#44403c',
      '#292524',
      '#1c1917',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The full amber accent ramp (CTAs, bullets, hover states).
    for (const hex of [
      '#fffbeb',
      '#fef3c7',
      '#fde68a',
      '#fcd34d',
      '#fbbf24',
      '#f59e0b',
      '#d97706',
      '#b45309',
      '#92400e',
      '#78350f',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The shared indigo scale must NOT ship — this design's primary IS
    // stone (the app @theme overrides every shared primary key).
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Both typefaces (lightningcss normalises the quotes).
    expect(css).toMatch(/--font-sans:\s*"?DM Sans/)
    expect(css).toMatch(/--font-serif:\s*"?Fraunces/)
    // The class-based dark variants exist for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
