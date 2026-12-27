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
 * the scratch census scripts `feature_census.mjs` / `feature_probe.mjs` /
 * `feature_li.mjs` before this file was written.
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
    // regex, so the text pipeline sees clean runs.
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
    expect(count(html, '<title>Feature — Editorial Blog</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Feature — an editorial lifestyle blog template with a hero slider, blog feed, widget sidebar, Instagram strip and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // ONE Google Fonts request: Grand Hotel + Lora + Open Sans + Fira Sans
    // (raw `&` — the head link is NOT entity-escaped).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Grand+Hotel&family=Lora:ital,wght@0,400;0,600;1,400;1,600&family=Open+Sans:wght@400;600;700&family=Fira+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(
      count(
        html,
        '<body class="min-h-screen bg-white font-sans text-ink-body transition-colors dark:bg-gray-950 dark:text-gray-200">',
      ),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // primary menu + pagination
    expect(count(html, '<section')).toBe(2) // hero slider + Instagram strip
    expect(count(html, '<article')).toBe(4)
    expect(count(html, '<blockquote')).toBe(2) // blog entry 1 + sidebar widget
    expect(count(html, '<ol')).toBe(2) // hero dots + the entry-1 numbered list

    // Light-default export: NO `dark` class, NO localStorage read.
    expect(count(html, '<html lang="en" class="dark">')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    // 2 inline scripts (Astro's island runtime + polyfill only) + 1
    // <style> (the astro-island display:contents rule); no external scripts.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)
  })

  it('ships exactly six SSR-default islands, all client:load', () => {
    expect(count(html, '<astro-island')).toBe(6)
    expect(count(html, '</astro-island')).toBe(6)
    expect(count(html, 'client="load"')).toBe(6)
    expect(count(html, 'client="visible"')).toBe(0)
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'props="{}"')).toBe(6) // no island takes props
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual([
      '{&quot;name&quot;:&quot;Navbar&quot;',
      '{&quot;name&quot;:&quot;HeroSlider&quot;',
      '{&quot;name&quot;:&quot;GalleryCarousel&quot;',
      '{&quot;name&quot;:&quot;Pagination&quot;',
      '{&quot;name&quot;:&quot;Subscribe&quot;',
      '{&quot;name&quot;:&quot;BackToTop&quot;',
    ])

    // SSR defaults: dropdown closed, slide 1 current + the rest hidden,
    // page 1 current, forms untouched (no client-only status/alert text),
    // back-to-top absent (below the scroll threshold).
    expect([...html.matchAll(/aria-expanded="([^"]+)"/g)].map((m) => m[1])).toEqual(['false'])
    expect([...html.matchAll(/aria-current="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'page', // the Home nav link
      'true', // hero dot 1 …
      'false',
      'false',
      'false',
      'true', // … then pagination page 1
      'false',
      'false',
      'false',
    ])
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'aria-label="Back to top"')).toBe(0)
    // The Blog dropdown ships CLOSED — its four links are not in the export.
    for (const label of ['Commercial', 'Apartment', 'House', 'Building']) {
      expect(count(flat, `>${label}<`)).toBe(0)
    }

    // Hero: slide 1 aria-hidden="false", the other three "true".
    expect(count(flat, 'aria-hidden="false"')).toBe(1)
    // 11 `opacity-0`: the 3 hidden hero slides + 8 gallery hover overlays.
    expect(count(bodyHtml, 'opacity-0')).toBe(11)
  })

  it('lays the navbar, hero, blog feed, sidebar, Instagram and footer out in the reference order', () => {
    const markers = [
      'Feature', // navbar wordmark
      'Home', // active nav link
      'Top 5 Places To Start Your Vacation This Summer', // hero slide 1
      'January 20, 2017',
      'The Most Popular Leg Workout for Women', // blog entry 1 category row + title
      'Continue Reading',
      'Video Post Travel with my Friends', // entry 4 title
      'Hi! My Name is', // sidebar About Me intro (the nav menu also links "About Me")
      'Recent Post',
      'Categories',
      'Video Post',
      'Tags',
      'Gallery',
      'Blockquote',
      'Paragraph',
      'Subscribe to our newsletter',
      'Instagram', // strip
      'Navigational', // footer
      'Component Dock', // credit
    ]
    // Document order, measured in the tag-stripped body text. Each marker
    // is searched from the previous marker's position onwards, so repeated
    // labels ("Video Post" = entry-4 title then the sidebar widget) resolve
    // to their later occurrence.
    let previous = -1
    for (const marker of markers) {
      const position = text.indexOf(marker, previous + 1)
      expect(position, `marker "${marker}" should appear after the previous one`).toBeGreaterThan(
        previous,
      )
      previous = position
    }

    // The full aria-label profile, in document order (62 labels).
    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Primary',
      'Toggle dark mode',
      'Featured stories',
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Go to slide 4',
      'Share',
      'Share',
      'Facebook',
      'Twitter',
      'Google',
      'Previous image',
      'Next image',
      'Share',
      'Share',
      'Facebook',
      'Twitter',
      'Google',
      'Share',
      'Share',
      'Facebook',
      'Twitter',
      'Google',
      'Share',
      'Share',
      'Facebook',
      'Twitter',
      'Google',
      'Play video',
      'Pagination',
      'Previous page',
      'Page 1',
      'Page 2',
      'Page 3',
      'Page 4',
      'Next page',
      'Search',
      'Facebook',
      'Twitter',
      'Instagram',
      'Google',
      'Play video',
      'Gallery image 1',
      'Gallery image 2',
      'Gallery image 3',
      'Gallery image 4',
      'Gallery image 5',
      'Gallery image 6',
      'Gallery image 7',
      'Gallery image 8',
      'Instagram',
      'Instagram photo 1',
      'Instagram photo 2',
      'Instagram photo 3',
      'Instagram photo 4',
      'Instagram photo 5',
      'Instagram photo 6',
      'Instagram photo 7',
      'Instagram photo 8',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    // Heading profile: 4 level-1 (all four hero slides ship in the SSR
    // output), 5 level-2 (4 blog titles + Instagram), 12 level-3 (8
    // sidebar widget headings + 3 footer columns + subscribe), 4 level-4
    // (Recent Post cards).
    expect([...bodyHtml.matchAll(/<h1[ >]/g)].length).toBe(4)
    expect([...bodyHtml.matchAll(/<h2[ >]/g)].length).toBe(5)
    expect([...bodyHtml.matchAll(/<h3[ >]/g)].length).toBe(12)
    expect([...bodyHtml.matchAll(/<h4[ >]/g)].length).toBe(4)
    expect(
      [...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual([
      'The Most Popular Leg Workout for Women',
      'Popular Lifestyle with Fashion &amp; Modeling',
      'Fashion &amp; Modeling',
      'Video Post Travel with my Friends',
      'Instagram',
    ])
    expect(
      [...flat.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual([
      'About Me',
      'Recent Post',
      'Categories',
      'Video Post',
      'Tags',
      'Gallery',
      'Blockquote',
      'Paragraph',
      'Subscribe to our newsletter',
      'Navigational',
      'Recent Post',
      'Tags',
    ])
    const h4s = [...flat.matchAll(/<h4[^>]*>(.*?)<\/h4>/g)].map((m) =>
      m[1]!.replace(/<[^>]+>/g, ''),
    )
    expect(h4s).toEqual([
      'The Most Popular Leg Workout for Women',
      'Popular Lifestyle with Fashion &amp; Modeling',
      'Video Post Travel with my Friends',
      '7 Tricks of Skateboarding For A Beginner',
    ])
    expect(new Set(h4s).size).toBe(4) // four DISTINCT recent-post titles

    expect(count(text, 'Continue Reading')).toBe(4)
    expect(count(text, 'By Stephy')).toBe(4)
    expect(count(text, '5 Comments')).toBe(4)
    expect(count(text, 'January 20, 2017')).toBe(4) // the four hero dates
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, 'Made with')).toBe(1)
    expect(count(text, 'All rights reserved')).toBe(1)
    expect(count(text, '©')).toBe(1)
    // The wordmark's orange period ships as markup, not contiguous text.
    expect(count(flat, '>Feature<span class="text-brand-500">.</span>')).toBe(1)

    // Photos: 30 <img> (4 hero + 4 blog covers/media + About Me + 4 recent
    // posts + sidebar video + 8 gallery + 8 Instagram) + 5 image preloads
    // (the 4 hero slides + entry 1's gallery image). No local assets.
    expect(count(bodyHtml, '<img')).toBe(30)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(24) // the 6 eager: hero ×4, gallery, video
    expect(count(html, 'rel="preload"')).toBe(5)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/feature-[\w-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/feature-hero-1/1600/650',
      'picsum.photos/seed/feature-hero-2/1600/650',
      'picsum.photos/seed/feature-hero-3/1600/650',
      'picsum.photos/seed/feature-hero-4/1600/650',
      // …the same four again as <link rel="preload"> …
      'picsum.photos/seed/feature-hero-1/1600/650',
      'picsum.photos/seed/feature-hero-2/1600/650',
      'picsum.photos/seed/feature-hero-3/1600/650',
      'picsum.photos/seed/feature-hero-4/1600/650',
      'picsum.photos/seed/feature-blog-1a/900/400', // img + preload
      'picsum.photos/seed/feature-blog-1a/900/400',
      'picsum.photos/seed/feature-blog-2/900/400',
      'picsum.photos/seed/feature-blog-3/900/400',
      'picsum.photos/seed/feature-blog-4/900/400',
      'picsum.photos/seed/feature-about/350/350',
      'picsum.photos/seed/feature-recent-1/120/100',
      'picsum.photos/seed/feature-recent-2/120/100',
      'picsum.photos/seed/feature-recent-3/120/100',
      'picsum.photos/seed/feature-recent-4/120/100',
      'picsum.photos/seed/feature-video/400/250',
      'picsum.photos/seed/feature-gal-1/340/170',
      'picsum.photos/seed/feature-gal-2/340/170',
      'picsum.photos/seed/feature-gal-3/340/170',
      'picsum.photos/seed/feature-gal-4/340/170',
      'picsum.photos/seed/feature-gal-5/340/170',
      'picsum.photos/seed/feature-gal-6/340/170',
      'picsum.photos/seed/feature-gal-7/340/170',
      'picsum.photos/seed/feature-gal-8/340/170',
      'picsum.photos/seed/feature-insta-1/200/200',
      'picsum.photos/seed/feature-insta-2/200/200',
      'picsum.photos/seed/feature-insta-3/200/200',
      'picsum.photos/seed/feature-insta-4/200/200',
      'picsum.photos/seed/feature-insta-5/200/200',
      'picsum.photos/seed/feature-insta-6/200/200',
      'picsum.photos/seed/feature-insta-7/200/200',
      'picsum.photos/seed/feature-insta-8/200/200',
    ])

    // Anchors: a one-pager of `#` / `#home` placeholders plus the fonts,
    // the picsum preloads and the credit — and nothing else.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Grand+Hotel&family=Lora:ital,wght@0,400;0,600;1,400;1,600&family=Open+Sans:wght@400;600;700&family=Fira+Sans:wght@300;400;500;600&display=swap': 1,
      '#home': 2, // the wordmark + the Home nav link
      '#': 131,
      'https://picsum.photos/seed/feature-hero-1/1600/650': 1,
      'https://picsum.photos/seed/feature-hero-2/1600/650': 1,
      'https://picsum.photos/seed/feature-hero-3/1600/650': 1,
      'https://picsum.photos/seed/feature-hero-4/1600/650': 1,
      'https://picsum.photos/seed/feature-blog-1a/900/400': 1,
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Every external https host the document references.
    const hosts = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map((m) => m[1])
    expect([...new Set(hosts)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the reference icon geometry, markup counts and entity profile', () => {
    // 98 svgs: 82 carry the xmlns attribute (every Glyph/Icon render) and
    // 16 are the BrandIcon marks, which omit it (4 share rails × 3 socials
    // + the 4 About Me icons).
    expect(count(bodyHtml, '<svg')).toBe(98)
    expect(count(bodyHtml, 'xmlns="http://www.w3.org/2000/svg"')).toBe(82)
    expect(count(bodyHtml, '<path')).toBe(118)
    expect(count(bodyHtml, '<circle')).toBe(63)
    expect(count(bodyHtml, '<rect')).toBe(8) // one calendar body per calendar use (4 blog + 4 recent)
    expect(count(bodyHtml, 'aria-hidden="true"')).toBe(115) // svgs + overlays + slides

    // Markup counts: 91 list items (6 hero dots + 2 entry-1 lists + 83 in
    // lists), 13 lists, 2 forms (search + the island), 2 inputs, 20 buttons
    // (toggle + Blog + 6 hero controls + 4 dots… measured total 20).
    expect([...bodyHtml.matchAll(/<li[ >]/g)].length).toBe(91)
    expect(count(bodyHtml, '<ul')).toBe(13)
    expect(count(bodyHtml, '<form')).toBe(2)
    expect(count(bodyHtml, '<input')).toBe(2)
    expect(count(bodyHtml, '<button')).toBe(20)
    expect(count(bodyHtml, 'placeholder=')).toBe(2)

    // Entities: the fonts URL keeps raw `&` (no `&amp;display=swap`);
    // `&amp;` x7 comes from visible copy (titles with "&"). No curly
    // quotes beyond the sidebar blockquote pair; raw © once.
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&amp;')).toBe(7)
    expect(count(html, '&quot;')).toBe(42) // island opts JSON + content-[""]
    expect(count(html, '&ldquo;')).toBe(1) // the sidebar blockquote
    expect(count(html, '&rdquo;')).toBe(1)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(3) // didn't / didn't take
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '©')).toBe(1)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(25_000)
    expect(count(css, '#f6490d')).toBeGreaterThanOrEqual(1) // brand orange
    expect(count(css, '#f75b26')).toBeGreaterThanOrEqual(1) // brand-400 hover
    expect(count(css, '#dd3f08')).toBeGreaterThanOrEqual(1) // brand-600 hover
    expect(count(css, '#f7af1d')).toBeGreaterThanOrEqual(1) // gold accent
    expect(count(css, '#333')).toBeGreaterThanOrEqual(1) // body copy (minified #333333)
    expect(count(css, '#4d4d4d')).toBeGreaterThanOrEqual(1) // headings
    expect(count(css, '#fafafa')).toBeGreaterThanOrEqual(1) // blog cards / search
    expect(count(css, '#f6f6f6')).toBeGreaterThanOrEqual(1) // footer surface
    expect(count(css, '#e6e6e6')).toBeGreaterThanOrEqual(1) // entry dividers
    expect(count(css, '#d9d9d9')).toBeGreaterThanOrEqual(1) // dashed category dividers
    expect(count(css, '#b3b3b3')).toBeGreaterThanOrEqual(1) // pagination borders
    expect(count(css, '--color-brand-500')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-gold-400')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-meta-500')).toBeGreaterThanOrEqual(1) // minified to `gray`
    expect(count(css, '--font-display:"Grand Hotel"')).toBe(1)
    expect(count(css, '--font-serif:"Lora"')).toBe(1)
    expect(count(css, '--font-sans:"Open Sans"')).toBe(1)
    expect(count(css, '--font-numeral:"Fira Sans"')).toBe(1)
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1) // the real dark variant
  })

  it('carries no source-site provenance in the export', () => {
    // The needle is assembled at runtime so the app files never contain it.
    const needle = ['color', 'lib'].join('')
    expect(count(html.toLowerCase(), needle)).toBe(0)
    expect(count(css.toLowerCase(), needle)).toBe(0)
    expect(count(html, 'componentdock.com')).toBe(1)
  })
})
