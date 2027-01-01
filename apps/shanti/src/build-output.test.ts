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
 * the scratch census script `shanti-census.py` / `shanti-probe.py` before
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
    // Strip Astro's expression comment markers (`<!-- -->`) BEFORE the tag
    // regex, so `“<!-- -->Shanti…` becomes `“Shanti…` rather than
    // `“ Shanti…` (the comment's inner space would otherwise survive).
    text = body
      .replace(/<!--.*?-->/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&ldquo;/g, '"')
      .replace(/&rdquo;/g, '"')
      .replace(/&copy;/g, '©')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports the document shell with the title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(count(html, '<title>Shanti — Yoga &amp; Wellness</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Shanti — a yoga &amp; wellness template with a typewriter hero, intro checklist, services, programs, pricing, testimonials, counters, blog, gallery, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // ONE Google Fonts request: Work Sans 200–600 (raw `&` in the URL).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@200;300;400;500;600&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(count(html, '<body class="min-h-screen bg-white font-sans text-black">')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the Navbar island (footer has no nav)

    // Light-first export: NO `dark` class, NO head theme script, NO storage
    // read — nothing in this design toggles a dark theme.
    expect(count(html, '<html lang="en" class="dark">')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    // 2 inline scripts (Astro's island runtime + polyfill only) + 1
    // <style> (the astro-island display:contents rule); no external scripts.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)

    // Nine section bands, all carrying the reference's anchor ids.
    expect(count(html, '<section')).toBe(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'about',
      'classes',
      'schedule',
      'membership',
      'testimonials',
      'counter',
      'blog',
      'gallery',
    ])

    // Heading profile: 2 level-1 (hero typewriter + footer wordmark), 7
    // level-2 (hero sub, intro, programs, pricing, testimonials, blog,
    // gallery), 21 level-3 (4 services + programs kicker + 6 program titles
    // + pricing kicker + 3 plan titles + testimonial kicker + blog kicker +
    // 3 post titles + gallery kicker), 3 level-4 ("Enjoy All The Features").
    expect(count(bodyHtml, '<h1')).toBe(2)
    expect(count(bodyHtml, '<h2')).toBe(7)
    expect(count(bodyHtml, '<h3')).toBe(21)
    expect(count(bodyHtml, '<h4')).toBe(3)
    expect(
      [...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual([
      'Do Yoga today for a better tomorrow',
      'Why You Should Go To Yoga',
      'Choose Your Level &amp; Focus',
      'Membership Cards',
      'Successful Stories',
      'Recent Posts',
      'See the latest photos',
    ])
    expect([...flat.matchAll(/<h4[^>]*>(.*?)<\/h4>/g)].map((m) => m[1])).toEqual([
      'Enjoy All The Features',
      'Enjoy All The Features',
      'Enjoy All The Features',
    ])
    expect(count(bodyHtml, '<strong')).toBe(4) // the four counter numbers
    expect(count(bodyHtml, '<blockquote')).toBe(1)
    expect(count(bodyHtml, '<article')).toBe(3)
    expect(count(bodyHtml, '<ul')).toBe(6)
    // `<li>` only — the raw `<li` substring also matches the five instagram
    // `<line>` marks (measured 31 raw / 26 list items).
    expect([...bodyHtml.matchAll(/<li[ >]/g)].length).toBe(26)
  })

  it('ships exactly four SSR-default islands, all client:load', () => {
    expect(count(html, '<astro-island')).toBe(4)
    expect(count(html, '</astro-island')).toBe(4)
    expect(count(html, 'client="load"')).toBe(4)
    expect(count(html, 'client="visible"')).toBe(0)
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'props="{}"')).toBe(4) // no island takes props
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual([
      '{&quot;name&quot;:&quot;Navbar&quot;',
      '{&quot;name&quot;:&quot;Typewriter&quot;',
      '{&quot;name&quot;:&quot;Carousel&quot;',
      '{&quot;name&quot;:&quot;CounterStats&quot;',
    ])

    // SSR defaults: the header ships transparent with the drawer closed
    // (one aria-expanded="false" — the hamburger), no mobile menu, slide one
    // with dot one current, and the final counter values (no client-only
    // text anywhere).
    expect([...html.matchAll(/aria-expanded="([^"]+)"/g)].map((m) => m[1])).toEqual(['false'])
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect([...flat.matchAll(/aria-current="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'true',
      'false',
      'false',
      'false',
      'false',
    ])
    expect(count(bodyHtml, '<button')).toBe(8) // toggle + 2 arrows + 5 dots
    expect(count(text, 'Emily Watson')).toBe(0) // client-only slide five
    expect(count(text, 'David Chen')).toBe(0) // client-only slide two
  })

  it('lays the bands out in the reference order with the reference copy', () => {
    const markers = [
      'Shanti', // navbar wordmark
      'Home',
      'Classes',
      'Schedule',
      'About',
      'Blog',
      'Contact',
      'Menu', // the hamburger's text label
      'Inspiration For Joyful Living.', // typed headline (first phrase)
      'Do Yoga today for a better tomorrow',
      '15 Day Free Trial',
      'Why You Should Go To Yoga',
      'Yoga boosts brain power',
      'Yoga helps give meaning to your day',
      'Healthy Lifestyle',
      'Edeology',
      'Yoga Classes',
      'Choose Your Level',
      'Group Lessons',
      'Yoga Barre',
      'Pricing Tables',
      'Membership Cards',
      'Year Card',
      'Enjoy All The Features', // inside the FIRST plan (before the next title)
      'Get Started', // first CTA, inside the first plan
      'Weekly Card', // third plan title
      'Testimony',
      'Successful Stories',
      'Sarah Mitchell', // slide one
      'Customer',
      '5000', // counter number precedes its label in the DOM
      'Happy Customers',
      'Lesson Conducted',
      'Recent Posts',
      'Young Women Doing Yoga',
      'Gallery',
      'See the latest photos',
      '203 Fake St. Mountain View',
      `© ${new Date().getFullYear()} Shanti`, // the copyright precedes the credit strip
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

    // The full aria-label profile, in document order.
    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Main',
      'Shanti home',
      'Toggle menu',
      'Hero',
      'Why you should go to yoga',
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Go to slide 4',
      'Go to slide 5',
      'Visit our Twitter page',
      'Visit our Facebook page',
      'Visit our Instagram page',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'Shanti')).toBe(4) // nav, footer wordmark, © line, Sarah's quote
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, 'Get Started')).toBe(3)
    expect(count(text, 'Young Women Doing Yoga')).toBe(3)
    expect(count(text, 'Home')).toBe(1) // desktop nav only — the drawer is closed
    expect(count(text, 'Menu')).toBe(1)
    expect(count(text, 'Sarah Mitchell')).toBe(1)
    expect(count(text, '“Shanti completely transformed')).toBe(1)
    expect(count(text, 'class.”')).toBe(1)
    expect(count(text, 'More templates at Component Dock')).toBe(1)

    // Photos: 16 <img> (hero + 6 programs + avatar + counter + 3 blog +
    // 4 gallery), 15 lazy (only the hero loads eagerly), the intro band is
    // a CSS background (its seed appears in the style attribute), the one
    // empty alt is the decorative counter photo. No local assets, no
    // preloads.
    expect(count(bodyHtml, '<img')).toBe(16)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(15)
    expect(count(bodyHtml, 'alt=""')).toBe(1)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/shanti-[\w-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/shanti-1/1920/1280',
      'picsum.photos/seed/shanti-2/1920/1080',
      'picsum.photos/seed/shanti-3/600/800',
      'picsum.photos/seed/shanti-4/600/800',
      'picsum.photos/seed/shanti-5/600/800',
      'picsum.photos/seed/shanti-6/600/800',
      'picsum.photos/seed/shanti-7/600/800',
      'picsum.photos/seed/shanti-8/600/800',
      'picsum.photos/seed/shanti-customer-1/220/220',
      'picsum.photos/seed/shanti-counter/1920/800',
      'picsum.photos/seed/shanti-9/600/540',
      'picsum.photos/seed/shanti-10/600/540',
      'picsum.photos/seed/shanti-11/600/540',
      'picsum.photos/seed/shanti-12/600/540',
      'picsum.photos/seed/shanti-13/600/540',
      'picsum.photos/seed/shanti-14/600/540',
      'picsum.photos/seed/shanti-15/600/540',
    ])
    // Alt text carries the gallery's four captions (attributes, not text).
    for (const alt of [
      'A woman meditating in a lotus position',
      'Warrior pose at golden hour',
      'Group class on the outdoor deck',
      'Handstand practice in the studio',
      'Calm savasana with soft light',
    ]) {
      expect(count(html, `alt="${alt}"`)).toBe(1)
    }

    // Anchors: every internal link points at a section id; the external
    // hrefs are the fonts, the credit — and the three social placeholders.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Work+Sans:wght@200;300;400;500;600&display=swap': 1,
      '#home': 2, // nav wordmark + the Home link
      '#classes': 8, // nav link + hero CTA + 6 program cards
      '#schedule': 1, // nav link
      '#about': 1, // nav link
      '#blog': 1, // nav link
      '#contact': 1, // nav link (the reference's own dangling anchor)
      '#membership': 3, // the three Get Started buttons
      '#gallery': 4, // the four gallery tiles
      '#': 3, // the three social placeholders
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit — with its space intact.
    expect(count(html, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(
      count(
        text,
        `© ${new Date().getFullYear()} Shanti — a free Astro template from the free-astro-templates collection.`,
      ),
    ).toBe(1)

    // Every external https host the document references.
    const hosts = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map((m) => m[1])
    expect([...new Set(hosts)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 22 svgs: static bands 17 (5 intro checks + 4 services + 4 gallery +
    // footer flower + 3 socials) + the islands 5 (Navbar flower + menu,
    // Carousel quote + 2 chevrons — the drawer's X is client-only).
    expect(count(bodyHtml, '<svg')).toBe(22)
    expect(count(bodyHtml, '<path')).toBe(44)
    expect(count(bodyHtml, '<circle')).toBe(9) // 2 flower centers + 5 check rings + sparkles
    expect(count(bodyHtml, '<rect')).toBe(5) // 5 instagram marks (gallery 4 + footer)
    expect(count(bodyHtml, '<line')).toBe(5) // the instagram dot, once per mark
    expect(count(bodyHtml, 'xmlns="http://www.w3.org/2000/svg"')).toBe(22)
    expect(count(bodyHtml, 'aria-hidden="true"')).toBe(32) // 22 svgs + hero overlay + caret + 6 program overlays + counter img + counter overlay

    // Entities: `&amp;` ships four times (title, description, the
    // "Choose Your Level & Focus" h2, the "Body & Mind Balance" h3); the
    // four islands' opts JSON plus the nav Home underline's
    // content-[""] carry 26 `&quot;`; the testimonial quotes ship as raw
    // Unicode quotation marks (JSX decodes the entities); the © is a raw
    // character.
    expect(count(html, '&amp;')).toBe(4)
    expect(count(html, '&quot;')).toBe(26)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '“')).toBe(1)
    expect(count(html, '”')).toBe(1)
    expect(count(html, '©')).toBe(1)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#d291bc')).toBeGreaterThanOrEqual(1) // brand mauve
    expect(count(css, '#f7ebf3')).toBeGreaterThanOrEqual(1) // service circle
    expect(count(css, '#090808')).toBeGreaterThanOrEqual(1) // counter band
    expect(count(css, '#f8f9fa')).toBeGreaterThanOrEqual(1) // light sections
    expect(count(css, '#b3b3b3')).toBeGreaterThanOrEqual(1) // body grey
    expect(count(css, '#4d4d4d')).toBeGreaterThanOrEqual(1) // pricing list
    expect(count(css, '#faf0f7')).toBeGreaterThanOrEqual(1) // mauve-50
    expect(count(css, '#dee2e6')).toBeGreaterThanOrEqual(1) // body top border
    expect(count(css, '--color-mauve-500')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-primary-500')).toBeGreaterThanOrEqual(1) // mauve mirrored as primary
    expect(count(css, '--color-night-900')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-soft-100')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#6366f1')).toBe(0) // the shared indigo scale is replaced
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, '--font-sans:"Work Sans"')).toBe(1)
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1) // the declared dark variant
  })
})
