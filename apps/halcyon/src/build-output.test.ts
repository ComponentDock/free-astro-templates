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
 * the scratch census scripts `halcyon-census.mjs` / `halcyon-census2.mjs`
 * before this file was written.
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
    expect(count(html, '<title>Halcyon — Spa &amp; Wellness Template</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Halcyon — a free spa &amp; wellness template with a hero, about, services, features, testimonials, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // ONE Google Fonts request: Muli + Playfair Display (raw `&` in the URL).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Muli:wght@400;600;700&family=Playfair+Display:wght@400;700;900&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(
      count(
        html,
        '<body class="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Primary + the footer's Footer nav (drawer is client-only)

    // Light-first export: NO `dark` class, NO head theme script, NO storage
    // read — the Navbar island toggles `.dark` for the session only.
    expect(count(html, '<html lang="en" class="dark">')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    // 2 inline scripts (Astro's island runtime + polyfill only) + 1
    // <style> (the astro-island display:contents rule); no external script
    // tags.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)

    // Seven section bands; four carry ids (the reference's anchor map:
    // #home, #about, #services, #testimonials — the discount / features /
    // big-quote bands ship id-less).
    expect(count(html, '<section')).toBe(7)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'about',
      'services',
      'testimonials',
    ])

    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(5) // About, Services, Discount, Features, Testimonials
    expect(count(bodyHtml, '<h3')).toBe(9) // 4 services + 4 features + the SSR'd testimonial name
    expect(count(bodyHtml, '<blockquote')).toBe(2) // big quote + the SSR'd testimonial
    expect([...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1])).toEqual([
      'Halcyon Spa &amp; Wellness',
      'Our Services',
      'Get 20% discount',
      'Spa Features',
      'Testimonials',
    ])
    expect([...flat.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((m) => m[1])).toEqual([
      'Body Shrub',
      'Relax Massage',
      'Facial Spa',
      'Body Shrub',
      'Relaxing Massage',
      'Candle',
      'Bathrobe',
      'Hot Stones',
      'Mike Fisher',
    ])
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual(['Spa Which You Love'])
  })

  it('ships exactly two SSR-default islands', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, '</astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'client="visible"')).toBe(0)
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'props="{}"')).toBe(2) // no island takes props
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual([
      '{&quot;name&quot;:&quot;Navbar&quot;',
      '{&quot;name&quot;:&quot;Testimonials&quot;',
    ])
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)

    // SSR defaults: light navbar with the toggle in "Dark mode" state, no
    // drawer (aria-label "Open menu" ships on the closed hamburger, the
    // overlay is client-only), no aria-expanded (the reference's button is
    // label-only), aria-current on Home, the first testimonial, and no form
    // or status region anywhere.
    expect(count(html, '>Dark mode<')).toBe(1)
    expect(count(html, '>Light mode<')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'Mobile menu')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(0)
    expect(count(html, 'aria-current')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(bodyHtml, '<form')).toBe(0)
    expect(count(bodyHtml, '<input')).toBe(0)
  })

  it('lays the bands out in the reference order with the reference copy', () => {
    const markers = [
      'Halcyon', // navbar wordmark (the wordmark splits across spans)
      'Home',
      'About',
      'Services',
      'Gallery',
      'Blog',
      'Contact',
      'Dark mode',
      'Spa Which You Love',
      'Learn More',
      'Halcyon Spa & Wellness',
      'A retreat from the everyday',
      'Our Services',
      'Body Shrub',
      'Relax Massage',
      'Facial Spa',
      'Get 20% discount',
      'Contact us',
      'Spa Features',
      'Relaxing Massage',
      'Candle',
      'Bathrobe',
      'Hot Stones',
      'Testimonials',
      'Mike Fisher',
      'The calm settles over you',
      'Jean Doe, Spa Customer',
      'All rights reserved',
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
      'Primary',
      'Open menu',
      'Twitter',
      'Instagram',
      'Facebook',
      'LinkedIn',
      'Footer',
      'Twitter',
      'Instagram',
      'Facebook',
      'LinkedIn',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'Spa Which You Love')).toBe(1)
    expect(count(text, 'Halcyon Spa & Wellness')).toBe(1)
    expect(count(text, 'Our Services')).toBe(1)
    expect(count(text, 'Body Shrub')).toBe(2) // the reference repeats the title on card 4
    expect(count(text, 'Get 20% discount')).toBe(1)
    expect(count(text, 'Spa Features')).toBe(1)
    expect(count(text, 'Testimonials')).toBe(1)
    expect(count(text, 'Mike Fisher')).toBe(1) // the carousel SSRs only card 1
    expect(count(text, 'Sarah Miles')).toBe(0)
    expect(count(text, 'The calm settles over you')).toBe(1)
    expect(count(text, 'Jean Doe, Spa Customer')).toBe(1)
    expect(count(text, 'Learn More')).toBe(1)
    expect(count(text, 'Contact us')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)

    // Photos: 12 <img> (hero, about ×2, services ×4, features, the SSR'd
    // testimonial avatar, big quote ×2, footer) + ONE Astro preload for the
    // island's SSR'd photo — 13 seed occurrences. No lazy loading (the
    // reference ships none), no local assets.
    expect(count(bodyHtml, '<img')).toBe(12)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(1)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/halcyon-[a-z0-9-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/halcyon-hero/1600/900',
      'picsum.photos/seed/halcyon-about-1/600/400',
      'picsum.photos/seed/halcyon-about-2/600/400',
      'picsum.photos/seed/halcyon-service-1/600/400',
      'picsum.photos/seed/halcyon-service-2/600/400',
      'picsum.photos/seed/halcyon-service-3/600/400',
      'picsum.photos/seed/halcyon-service-4/600/400',
      'picsum.photos/seed/halcyon-features/1600/900',
      'picsum.photos/seed/halcyon-testimonial-1/200/200', // the Astro preload
      'picsum.photos/seed/halcyon-testimonial-1/200/200', // the <img> it preloads
      'picsum.photos/seed/halcyon-about-1/600/400', // the big quote reuses the About pair
      'picsum.photos/seed/halcyon-about-2/600/400',
      'picsum.photos/seed/halcyon-footer/1600/900',
    ])

    // Anchors: every internal link points at a section id; the external
    // hrefs are the fonts, the eight socials and the credit.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Muli:wght@400;600;700&family=Playfair+Display:wght@400;700;900&display=swap': 1,
      '#home': 4, // navbar wordmark + Home + footer wordmark + footer Home
      '#about': 3, // navbar About + hero "Learn More" + footer About
      '#services': 2, // navbar Services + footer Services
      '#features': 1, // navbar "Gallery"
      '#testimonials': 1, // navbar "Blog"
      '#footer': 3, // navbar Contact + discount "Contact us" + footer Contact
      'https://twitter.com': 2, // About (light) + Footer (dark)
      'https://instagram.com': 2,
      'https://facebook.com': 2,
      'https://linkedin.com': 2,
      'https://picsum.photos/seed/halcyon-testimonial-1/200/200': 1, // the preload link
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(8) // the eight social marks

    // Component Dock credit — with its space intact.
    expect(count(html, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(count(text, 'Component Dock')).toBe(1)

    // Every external https host the document references.
    const hosts = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map((m) => m[1])
    expect([...new Set(hosts)].sort()).toEqual([
      'facebook.com',
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'instagram.com',
      'linkedin.com',
      'picsum.photos',
      'twitter.com',
      'www.componentdock.com',
    ])
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 13 svgs: static bands 12 (About socials 4 + Features icons 4 +
    // Footer socials 4) + the island 1 (the Navbar's hamburger — the
    // drawer's X is client-only).
    expect(count(bodyHtml, '<svg')).toBe(13)
    expect(count(bodyHtml, '<path')).toBe(17) // 8 social marks + 6 feature paths + 3 menu bars
    expect(count(bodyHtml, '<circle')).toBe(0) // this design has no circle geometry
    expect(count(bodyHtml, '<rect')).toBe(0)
    expect(count(bodyHtml, 'xmlns="http://www.w3.org/2000/svg"')).toBe(5) // Icon.astro ×4 + island Glyph
    expect(count(bodyHtml, 'fill="currentColor"')).toBe(8) // the eight social marks
    expect(count(html, 'aria-hidden="true"')).toBe(16) // 13 svgs + hero/features/footer overlays
    expect(count(bodyHtml, 'alt=""')).toBe(3) // hero, features, footer cover photos

    // Entities: `&amp;` ships three times (title, description, the About
    // heading); the two islands' opts JSON carries 6 `&quot;` each; the
    // apostrophes ship raw; the curly quote marks ship as raw characters.
    expect(count(html, '&amp;')).toBe(3)
    expect(count(html, '&quot;')).toBe(12)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&copy;')).toBe(0) // the © ships as a raw character
    expect(count(flat, '“')).toBe(2) // big quote + the SSR'd testimonial
    expect(count(flat, '”')).toBe(2)
    expect(flat).toContain('© 2026 All rights reserved | Made with ♥ by Halcyon')
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#ffa188')).toBeGreaterThanOrEqual(1) // brand peach
    expect(count(css, '#ff8362')).toBeGreaterThanOrEqual(1) // brand hover
    expect(count(css, '#364d59')).toBeGreaterThanOrEqual(2) // slate (navbar + bands)
    expect(count(css, '#212529')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#f8f9fa')).toBeGreaterThanOrEqual(1) // paper
    expect(count(css, '#ced4da')).toBeGreaterThanOrEqual(1) // line
    expect(count(css, '#6c757d')).toBeGreaterThanOrEqual(1) // mist
    expect(count(css, '--color-brand')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-slate')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-ink')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-mist')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#6366f1')).toBe(0) // the shared indigo scale is replaced
    expect(count(css, '--font-sans:"Muli"')).toBe(1)
    expect(count(css, '--font-serif:"Playfair Display"')).toBe(1)
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1)
  })
})
