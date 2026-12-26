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
 * the scratch census script `catwalk-census.mjs` + `catwalk-dbg.mjs`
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

  it('exports the document shell with the title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(count(html, '<title>Catwalk — Model Agency Template</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Catwalk — a free model agency template with a photo hero, model search bar, services, stats, about, popular models, testimonials, events, blog, and a footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // One Google Fonts request: Poppins only (raw `&` in the URL).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">',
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
    expect(count(html, '<nav')).toBe(1) // the navbar's Primary nav only

    // 2 inline scripts (Astro's island runtime + polyfill only) + 1
    // <style> (the astro-island display:contents rule); no external
    // script tags, no storage read in the export.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)

    // Nine section bands; four carry ids (the reference's anchor map).
    expect(count(html, '<section')).toBe(9)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'about',
      'models',
      'blog',
    ])

    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(7)
    expect(count(bodyHtml, '<h3')).toBe(20)
    expect(count(bodyHtml, '<article')).toBe(9) // 6 models + 3 posts
    expect(count(bodyHtml, '<figure')).toBe(1)
    expect(count(bodyHtml, '<blockquote')).toBe(1)
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual(['Your Career of A Model'])
  })

  it('ships exactly four SSR-default islands', () => {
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
      '{&quot;name&quot;:&quot;SearchBar&quot;',
      '{&quot;name&quot;:&quot;Models&quot;',
      '{&quot;name&quot;:&quot;Testimonials&quot;',
    ])
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/SearchBar.')).toBe(1)
    expect(count(html, '/_astro/Models.')).toBe(1)
    expect(count(html, '/_astro/Testimonials.')).toBe(1)

    // SSR defaults: light navbar with the toggle label, the search form
    // with five selects, the full six-card roster, the first testimonial,
    // and no empty-state (the static export carries every model).
    expect(count(html, 'Dark mode')).toBe(1)
    expect(count(html, 'Light mode')).toBe(0)
    expect(count(html, '<form')).toBe(1)
    expect(count(bodyHtml, '<select')).toBe(5)
    expect(count(bodyHtml, '<option')).toBe(35) // 5 selects × (Any + 6 values)
    expect(count(bodyHtml, '<article')).toBe(9)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'No models match')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(0) // the reference ships no drawer
  })

  it('lays the bands out in the reference order with the reference copy', () => {
    const markers = [
      'Cat walk', // navbar wordmark (split across spans)
      'Home',
      'About',
      'Contact Us',
      'Top Model',
      'Your Career of A Model',
      'We Are Professional Model Agency Based in London',
      'Search A Model',
      'Our Services',
      'What we do',
      'Finding Agency',
      'Types of Modeling',
      'Freelance',
      'Search Models',
      '1,200',
      'Welcome to Catwalk',
      'We Are Model Agency',
      'Fashion Shows',
      'Photosessions',
      'Model Video',
      'Popular Model',
      'Patricia Becket',
      'Ella Turner',
      'My satisfied customer says',
      'Garreth Smith',
      'Latest Fashion Shows',
      'Join us',
      'Case Study',
      'The Most Attractive Persons of the Hollywood',
      'Read more',
      'About Me',
      'Popular Links',
      'Quick Links',
      'Have a Questions?',
      '203 Fake St. Mountain View',
      'Copyright',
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
      'Previous testimonial',
      'Next testimonial',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'Cat walk')).toBe(1)
    expect(count(text, 'Welcome to Catwalk')).toBe(1)
    expect(count(text, 'Copyright')).toBe(1)
    expect(count(text, 'Search A Model')).toBe(1)
    expect(count(text, 'Any')).toBe(5)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, 'Read more')).toBe(3)
    expect(count(text, 'Join us')).toBe(1)
    expect(count(text, 'Dark mode')).toBe(1)
    expect(count(text, 'Light mode')).toBe(0)
    expect(count(text, 'No models match your search.')).toBe(0)

    // Photos: 13 <img> (hero, stats, about, 6 models, events, 3 posts),
    // none lazy; the model images are additionally preloaded by the
    // island's SSR pass (6 <link rel="preload">), so the seed list below
    // carries each model seed twice.
    expect(count(bodyHtml, '<img')).toBe(13)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(6)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/catwalk-[a-z0-9-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/catwalk-hero/1600/1000',
      'picsum.photos/seed/catwalk-stats/1600/500',
      'picsum.photos/seed/catwalk-about/800/600',
      'picsum.photos/seed/catwalk-model-1/600/800',
      'picsum.photos/seed/catwalk-model-2/600/800',
      'picsum.photos/seed/catwalk-model-3/600/800',
      'picsum.photos/seed/catwalk-model-4/600/800',
      'picsum.photos/seed/catwalk-model-5/600/800',
      'picsum.photos/seed/catwalk-model-6/600/800',
      'picsum.photos/seed/catwalk-model-1/600/800',
      'picsum.photos/seed/catwalk-model-2/600/800',
      'picsum.photos/seed/catwalk-model-3/600/800',
      'picsum.photos/seed/catwalk-model-4/600/800',
      'picsum.photos/seed/catwalk-model-5/600/800',
      'picsum.photos/seed/catwalk-model-6/600/800',
      'picsum.photos/seed/catwalk-events/800/600',
      'picsum.photos/seed/catwalk-blog-1/600/400',
      'picsum.photos/seed/catwalk-blog-2/600/400',
      'picsum.photos/seed/catwalk-blog-3/600/400',
    ])

    // Anchors: every internal link points at a section id; the external
    // hrefs are the fonts, the seeded preloads, the mailto, the four
    // socials and the credit.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap': 1,
      '#home': 4, // wordmark + Home + Terms & Conditions + FAQ
      '#about': 5, // navbar About + 3 popular links + About Us
      '#models': 3, // navbar + Search Models + footer Models
      '#blog': 5, // navbar + footer Blog + 3 Read more
      '#contact': 3, // navbar Contact Us + hero CTA + Join us
      'https://picsum.photos/seed/catwalk-model-1/600/800': 1,
      'https://picsum.photos/seed/catwalk-model-2/600/800': 1,
      'https://picsum.photos/seed/catwalk-model-3/600/800': 1,
      'https://picsum.photos/seed/catwalk-model-4/600/800': 1,
      'https://picsum.photos/seed/catwalk-model-5/600/800': 1,
      'https://picsum.photos/seed/catwalk-model-6/600/800': 1,
      'mailto:info@yourdomain.com': 1,
      'https://facebook.com': 1,
      'https://twitter.com': 1,
      'https://dribbble.com': 1,
      'https://behance.net': 1,
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(4) // the four social marks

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
      'picsum.photos',
      'twitter.com',
      'www.componentdock.com',
    ])
  })

  it('ships the reference icon geometry and entity profile', () => {
    // 18 svgs: islands 3 (search + 2 chevrons) + hero arrow 1 + services
    // 4 + about 3 + footer contact rows 3 + the four fill social marks.
    expect(count(bodyHtml, '<svg')).toBe(18)
    expect(count(html, '<svg xmlns')).toBe(14) // the social marks ship no xmlns
    expect(count(bodyHtml, '<path')).toBe(25)
    expect(count(bodyHtml, '<circle')).toBe(5) // search ×2 + sparkles + camera + map-pin
    expect(count(bodyHtml, '<rect')).toBe(3) // briefcase + video + mail envelope
    expect(count(bodyHtml, 'fill="currentColor"')).toBe(4) // social marks only
    expect(count(bodyHtml, 'aria-hidden="true"')).toBe(27) // 18 svgs + 2 band overlays
    // + 6 model hover overlays + the decorative quote mark

    expect(count(html, '&amp;')).toBe(1) // "Terms & Conditions"
    expect(count(html, '&quot;')).toBe(24) // four islands' opts JSON (6 each)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0) // the quote + Events copy ship raw “ ”
    expect(count(flat, '“')).toBe(2)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#daa592')).toBeGreaterThanOrEqual(1) // brand dusty rose
    expect(count(css, '#cd866c')).toBeGreaterThanOrEqual(1) // footer peach
    expect(count(css, '#d59883')).toBeGreaterThanOrEqual(1) // hero arrow box
    expect(count(css, '#dfb2a1')).toBeGreaterThanOrEqual(1) // hero CTA underline
    expect(count(css, '#6c757d')).toBeGreaterThanOrEqual(1) // body gray
    expect(count(css, '#212529')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#f8f9fa')).toBeGreaterThanOrEqual(1) // light bands
    expect(count(css, '--color-brand')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-ink')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-peach')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--font-sans:"Poppins"')).toBe(1) // Poppins is the family
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1)
  })
})
