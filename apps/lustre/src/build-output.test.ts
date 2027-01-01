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
 * the scratch census script `lustre-census.mjs` before this file was written.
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
      .replace(/<!--/g, '')
      .replace(/-->/g, '')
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
    expect(count(html, '<title>Lustre — Hair Salon Template</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Lustre — a free hair salon template with a hero slider, service cards, testimonials, an appointment panel, and a contact form, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // One Google Fonts request: Montserrat only (raw `&` in the URL).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(
      count(
        html,
        '<body class="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the navbar's Main nav only (drawer is client-only)

    // Light-first export: NO `dark` class, NO head theme script, NO storage
    // read — the Navbar island toggles `.dark` for the session only.
    expect(html).toContain('<html lang="en">')
    expect(count(html, '<html lang="en" class="dark">')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    // 2 inline scripts (Astro's island runtime + polyfill only) + 1
    // <style> (the astro-island display:contents rule); no external
    // script tags.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)

    // Three section bands (hero, services, testimonials); the footer is a
    // <footer id="contact"> landmark. Two sections carry ids (the
    // reference's anchor map: #home, #services).
    expect(count(html, '<section')).toBe(3)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'services',
    ])

    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(3) // Our Services, Testimonials, Get in touch
    expect(count(bodyHtml, '<h3')).toBe(9) // 6 services + Contact Info + Leave a comment + card title
    expect(count(bodyHtml, '<article')).toBe(6) // the six service cards
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual(['The hair that you dream'])
  })

  it('ships exactly five SSR-default islands', () => {
    expect(count(html, '<astro-island')).toBe(5)
    expect(count(html, '</astro-island')).toBe(5)
    expect(count(html, 'client="load"')).toBe(5)
    expect(count(html, 'client="visible"')).toBe(0)
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'props="{}"')).toBe(5) // no island takes props
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual([
      '{&quot;name&quot;:&quot;Navbar&quot;',
      '{&quot;name&quot;:&quot;Hero&quot;',
      '{&quot;name&quot;:&quot;Testimonials&quot;',
      '{&quot;name&quot;:&quot;CommentForm&quot;',
      '{&quot;name&quot;:&quot;AppointmentPanel&quot;',
    ])
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Hero.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)
    expect(count(html, '/_astro/CommentForm.')).toBe(1)
    expect(count(html, '/_astro/AppointmentPanel.')).toBe(1)

    // SSR defaults: light navbar (dark-mode toggle label, no drawer), the
    // hero on slide 1, the first testimonial, the untouched comment form,
    // and no appointment dialog (closed until lustre:book fires).
    expect(count(html, 'Switch to dark mode')).toBe(1)
    expect(count(html, 'Switch to light mode')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(1) // the closed hamburger
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'Send Request')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the footer comment form only
    expect(count(bodyHtml, '<input')).toBe(3) // Name, E-mail, Subject
    expect(count(bodyHtml, '<textarea')).toBe(1)
    expect(count(bodyHtml, '<select')).toBe(0) // appointment panel closed
    expect(count(bodyHtml, '<option')).toBe(0)
    // Astro splits text expressions with HTML comments: `0{index+1}.` ships
    // as `0<!-- -->1<!-- -->.` — asserted verbatim, not via tag-stripping.
    expect(count(html, '>0<!-- -->1<!-- -->.</span>')).toBe(1)
    expect(count(html, 'width:33.33333333333333%')).toBe(1) // 1 of 3 slides
  })

  it('lays the bands out in the reference order with the reference copy', () => {
    const markers = [
      'Lustre hair', // navbar wordmark (hair in gold)
      'Home',
      'About Us',
      'Services',
      'Articles',
      'Contact',
      'Book an Appointment',
      'Our best offers',
      'The hair that you dream',
      'View our offers',
      'Scroll Down',
      'Our Services',
      'Hair Dressing',
      'Ombre Hair',
      'Hair Coloring',
      'Treatments',
      'Cutting & Trimming',
      'Keratin Straightening',
      'Testimonials',
      'Great Service',
      'Jessica Smith, Client',
      'load more',
      'Get in touch',
      'Contact Info',
      '203 Fake St. Mountain View',
      '+2 392 3929 210',
      'info@yourdomain.com',
      'Leave a comment',
      'send message',
      'Lustre. All rights reserved.',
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
      'Main navigation',
      'Switch to dark mode',
      'Open menu',
      'Hero',
      'Previous slide',
      'Next slide',
      'Services',
      'Testimonials',
      'Previous testimonial',
      'Next testimonial',
      'Contact',
      'Pinterest',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
      'LinkedIn',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'Lustre hair')).toBe(1)
    expect(count(text, 'Our best offers')).toBe(1)
    expect(count(text, 'The hair that you dream')).toBe(1)
    expect(count(text, 'Our Services')).toBe(1)
    expect(count(text, 'Even the all-powerful Pointing')).toBe(6)
    expect(count(text, 'Testimonials')).toBe(1)
    expect(count(text, 'Jessica Smith, Client')).toBe(1) // the carousel SSRs only card 1
    expect(count(text, 'load more')).toBe(1)
    expect(count(text, 'Get in touch')).toBe(1)
    expect(count(text, 'Leave a comment')).toBe(1)
    expect(count(text, 'send message')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    // The dark-toggle label is an aria-label (attribute), asserted in the
    // islands test — it never appears in tag-stripped text.

    // Photos: the only <img> is the SSR'd first testimonial avatar; the
    // three band backgrounds are inline style URLs (no <img>), and the
    // hero/services/footer photos never become <img> elements.
    expect(count(bodyHtml, '<img')).toBe(1)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/lustre-[a-z0-9-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/lustre-hero/1920/1080',
      'picsum.photos/seed/lustre-services/1920/900',
      'picsum.photos/seed/lustre-t1/106/106',
      'picsum.photos/seed/lustre-testimonials/1920/800',
      'picsum.photos/seed/lustre-t1/106/106', // the <img> src repeats the card's background seed
      'picsum.photos/seed/lustre-footer/1920/900',
    ])

    // Anchors: every internal link points at a section id; the external
    // hrefs are the fonts, the tel/mailto, the six socials and the credit.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap': 1,
      '#home': 2, // wordmark + Home
      '#about': 1, // About Us (no #about section — the reference's own anchor quirk)
      '#services': 2, // navbar Services + hero "View our offers"
      '#articles': 1, // Articles (no #articles section either — quirk kept)
      '#contact': 1, // navbar Contact → the footer
      'https://picsum.photos/seed/lustre-t1/106/106': 1,
      'tel:+239****9210': 1,
      'mailto:info@yourdomain.com': 1,
      'https://pinterest.com': 1,
      'https://facebook.com': 1,
      'https://twitter.com': 1,
      'https://dribbble.com': 1,
      'https://behance.net': 1,
      'https://linkedin.com': 1,
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(6) // the six social marks

    // Component Dock credit — with its space intact.
    expect(count(html, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(count(text, 'Component Dock')).toBe(1)

    // Every external https host the document references.
    const hosts = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map((m) => m[1])
    expect([...new Set(hosts)].sort()).toEqual([
      'behance.net',
      'dribbble.com',
      'facebook.com',
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'linkedin.com',
      'picsum.photos',
      'pinterest.com',
      'twitter.com',
      'www.componentdock.com',
    ])
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 23 svgs: static bands 15 (6 services + 3 footer contact rows + 6
    // social marks) + islands 8 (navbar moon + menu, hero mouse + 2
    // chevrons, testimonial quote + 2 chevrons).
    expect(count(bodyHtml, '<svg')).toBe(23)
    expect(count(bodyHtml, '<path')).toBe(38)
    expect(count(bodyHtml, '<circle')).toBe(8) // scissors ×2, palette ×4, sparkles, map-pin
    expect(count(bodyHtml, '<rect')).toBe(2) // mouse body + mail envelope
    expect(count(bodyHtml, 'fill="currentColor"')).toBe(10) // 6 social marks + 4 palette dots
    expect(count(html, 'aria-hidden="true"')).toBe(27) // 23 svgs + 3 band overlays + 1 drawer? no:
    // measured: 23 svgs + hero overlay + services overlay + testimonials
    // overlay + footer overlay = 27 (the mobile drawer is client-only).

    expect(count(html, '&amp;')).toBe(1) // "Cutting & Trimming"
    expect(count(html, '&quot;')).toBe(30) // five islands' opts JSON (6 each)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0) // JSX entities decode to raw curly quotes
    expect(count(flat, '“')).toBe(1)
    expect(count(flat, '”')).toBe(1)
    expect(count(html, '&copy;')).toBe(0) // the © ships as a raw character
    expect(flat).toContain(`© ${new Date().getFullYear()} Lustre. All rights reserved.`)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#ffae00')).toBeGreaterThanOrEqual(1) // brand gold
    expect(count(css, '#ffc84d')).toBeGreaterThanOrEqual(1) // gold-300
    expect(count(css, '#e69c00')).toBeGreaterThanOrEqual(1) // gold-600
    expect(count(css, '#1a1a1a')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#2a2a2a')).toBeGreaterThanOrEqual(1) // ink-soft
    expect(count(css, '#767271')).toBeGreaterThanOrEqual(1) // smoke
    // gold-400 #ffbb00 is minified by the CSS build to its 3-digit form.
    expect(count(css, '#fb0')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-gold-400')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-gold-500')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-ink')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--font-sans:"Montserrat"')).toBe(1) // Montserrat is the family
    expect(count(css, '--font-display:"Montserrat"')).toBe(1) // same family for display classes
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1)
  })
})
