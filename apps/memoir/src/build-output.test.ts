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
 * the scratch census script `memoir_census.py` / `memoir_census2.py` before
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
    expect(count(html, '<title>Memoir — Lifestyle Blog</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Memoir — a clean editorial lifestyle blog template with a fixed sidebar, circular post thumbnails, pagination, and a widget sidebar, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)

    // ONE Google Fonts request: Abril Fatface + Lora + Poppins (raw `&`).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Lora:ital,wght@0,400;0,600;1,400&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(
      count(html, '<body class="relative min-h-screen bg-white font-sans text-body-900">'),
    ).toBe(1)
    // The design has no top header — the fixed sidebar is the page chrome.
    expect(count(html, '<header')).toBe(0)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // sidebar "Main" + pagination

    // Light-first export: NO `dark` class, NO head theme script, NO storage
    // read — nothing in this design toggles a dark theme.
    expect(count(html, '<html lang="en" class="dark">')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'dark')).toBe(0)

    // 2 inline scripts (Astro's island runtime + polyfill only) + 1
    // <style> (the astro-island display:contents rule); no external scripts.
    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)

    // No sections or blockquotes — this is a sidebar blog layout.
    expect(count(html, '<section')).toBe(0)
    expect(count(html, '<blockquote')).toBe(0)

    // Heading profile: 1 level-1 (the sidebar wordmark), 1 level-2 (the
    // sidebar subscribe heading), 18 level-3 (12 post titles + 6 widget
    // headings), 3 level-4 (popular article titles).
    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(1)
    expect(count(bodyHtml, '<h3')).toBe(18)
    expect(count(bodyHtml, '<h4')).toBe(3)
    expect([...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1])).toEqual(['Memoir'])
    expect([...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1])).toEqual([
      'Subscribe for newsletter',
    ])
    expect(
      [...flat.matchAll(/<h4[^>]*>(.*?)<\/h4>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual([
      'Why We Wander: A Love Letter to Slow Travel',
      'The Quiet Power of an Early Morning',
      'Notes on Cooking for the People You Love',
    ])
    const h3s = [...flat.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((m) =>
      m[1]!.replace(/<[^>]+>/g, ''),
    )
    expect(h3s).toEqual([
      'A Loving Heart is the Truest Wisdom',
      'Great Things Never Came from Comfort Zone',
      'Paths Are Made by Walking',
      'The Secret of Getting Ahead is Getting Started',
      'Slow Mornings, Strong Coffee, Quiet Thoughts',
      'Learning to Love the In-Between Days',
      'Packing Light, Living Lighter',
      'The Art of Doing One Thing at a Time',
      'Why We Walk the Same Streets Twice',
      'Letters to My Younger Self',
      'Finding Stillness Between Deadlines',
      'A Field Guide to Tiny Joys',
      'Categories',
      'Popular Articles',
      'Tag Cloud',
      'Newsletter',
      'Archives',
      'Paragraph',
    ])
    expect(new Set(h3s.slice(0, 12)).size).toBe(12) // twelve DISTINCT post titles
  })

  it('ships exactly three SSR-default islands, all client:load', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, '</astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'client="visible"')).toBe(0)
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'props="{}"')).toBe(3) // no island takes props
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual([
      '{&quot;name&quot;:&quot;Sidebar&quot;',
      '{&quot;name&quot;:&quot;Pagination&quot;',
      '{&quot;name&quot;:&quot;WidgetNewsletter&quot;',
    ])

    // SSR defaults: the drawer ships closed off-canvas (the hamburger), the
    // pagination ships page 1 current, and both newsletter forms ship
    // untouched (no client-only status/alert text anywhere).
    expect([...html.matchAll(/aria-expanded="([^"]+)"/g)].map((m) => m[1])).toEqual(['false'])
    expect([...html.matchAll(/aria-current="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'true',
      'false',
      'false',
      'false',
      'false',
    ])
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'Thank you for subscribing')).toBe(0)
    expect(count(bodyHtml, '<button')).toBe(10) // toggle + sidebar subscribe + 7 pagination + card subscribe
    expect(count(html, '-translate-x-full')).toBe(1) // the closed drawer
    expect(count(html, 'lg:translate-x-0')).toBe(1) // …stuck open on desktop
    expect(count(html, 'placeholder="Enter Email Address"')).toBe(1)
    expect(count(html, 'placeholder="Type a keyword and hit enter"')).toBe(1)
  })

  it('lays the sidebar, blog list, pagination and widgets out in the reference order', () => {
    const markers = [
      'Home', // sidebar nav
      'Fashion',
      'Travel',
      'About',
      'Contact',
      'Memoir', // wordmark
      'by A. Moore',
      'Subscribe for newsletter',
      'Copyright', // sidebar copyright line
      'Free Astro Templates',
      'A Loving Heart is the Truest Wisdom', // first blog entry
      'Read More',
      'A Field Guide to Tiny Joys', // last blog entry
      'Categories', // widget column
      'Popular Articles',
      'Tag Cloud',
      'Newsletter',
      'Archives',
      'Paragraph',
      'Component Dock', // footer credit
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
      'Toggle sidebar',
      'Sidebar',
      'Main',
      'Subscribe',
      'Pagination',
      'Previous page',
      'Page 1',
      'Page 2',
      'Page 3',
      'Page 4',
      'Page 5',
      'Next page',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'Read More')).toBe(12)
    expect(count(text, 'Comment')).toBe(12) // one per post meta row
    expect(count(text, '2019')).toBe(15) // 12 post dates + 3 popular dates
    expect(count(text, 'Memoir')).toBe(1) // the wordmark (the title tag is outside the body)
    expect(count(text, 'Free Astro Templates')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, 'December 2018')).toBe(1) // the source typo is fixed
    expect(count(text, 'Decob14')).toBe(0)
    expect(count(text, 'June 28, 2019')).toBe(2) // post 1 + popular 1
    expect(count(text, `© ${new Date().getFullYear()} All rights reserved`)).toBe(1)
    expect(count(text, 'by Free Astro Templates')).toBe(1)
    expect(count(text, 'Type a keyword and hit enter')).toBe(0) // a placeholder, not text

    // Photos: 15 <img> (12 circular post thumbs + 3 popular squares), all
    // lazy. No local assets, no preloads.
    expect(count(bodyHtml, '<img')).toBe(15)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(15)
    expect(count(bodyHtml, 'alt=""')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'src="/')).toBe(0)
    expect(
      [...html.matchAll(/picsum\.photos\/seed\/memoir-[\w-]+\/\d+\/\d+/g)].map((m) => m[0]),
    ).toEqual([
      'picsum.photos/seed/memoir-1/300/300',
      'picsum.photos/seed/memoir-2/300/300',
      'picsum.photos/seed/memoir-3/300/300',
      'picsum.photos/seed/memoir-4/300/300',
      'picsum.photos/seed/memoir-5/300/300',
      'picsum.photos/seed/memoir-6/300/300',
      'picsum.photos/seed/memoir-7/300/300',
      'picsum.photos/seed/memoir-8/300/300',
      'picsum.photos/seed/memoir-9/300/300',
      'picsum.photos/seed/memoir-10/300/300',
      'picsum.photos/seed/memoir-11/300/300',
      'picsum.photos/seed/memoir-12/300/300',
      'picsum.photos/seed/memoir-popular-1/160/160',
      'picsum.photos/seed/memoir-popular-2/160/160',
      'picsum.photos/seed/memoir-popular-3/160/160',
    ])

    // Anchors: the design is a one-pager of `#` placeholders plus the
    // fonts, the credit — and nothing else.
    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Lora:ital,wght@0,400;0,600;1,400&family=Poppins:wght@300;400;500;600&display=swap': 1,
      '#': 75, // 5 nav + 48 per post (img, title, category, read more) + 22 widgets
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit — with its space intact (the `{' '}` expression).
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)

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
    // 63 svgs: static bands 58 (12 posts × calendar/folder/message/arrow = 48
    // + search 1 + 3 popular × calendar/user/message = 9) + islands 5
    // (Sidebar menu/send/heart + Pagination's two chevrons; the widget
    // newsletter carries no icon).
    expect(count(bodyHtml, '<svg')).toBe(63)
    expect(count(bodyHtml, '<path')).toBe(108)
    expect(count(bodyHtml, '<circle')).toBe(4) // search lens 1 + 3 author avatars
    expect(count(bodyHtml, '<rect')).toBe(15) // one calendar body per icon use (12 + 3)
    expect(count(bodyHtml, 'xmlns="http://www.w3.org/2000/svg"')).toBe(63)
    expect(count(bodyHtml, 'aria-hidden="true"')).toBe(64) // 63 svgs + the card overlay

    // Markup counts: 34 list items (5 nav + 7 pagination + 5 categories +
    // 3 popular + 8 tags + 6 archives), 6 lists, 3 forms (search + the two
    // island forms), 3 inputs, 10 buttons.
    expect([...bodyHtml.matchAll(/<li[ >]/g)].length).toBe(34)
    expect(count(bodyHtml, '<ul')).toBe(6)
    expect(count(bodyHtml, '<form')).toBe(3)
    expect(count(bodyHtml, '<input')).toBe(3)
    expect(count(bodyHtml, '<button')).toBe(10)

    // Entities: no `&amp;` (the fonts URL keeps raw `&`), 20 `&quot;` (the
    // three islands' opts JSON = 18 + the Home underline's
    // content-[""] = 2), no curly quotes, raw © once.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&quot;')).toBe(20)
    expect(count(html, 'after:content-[&quot;&quot;]')).toBe(1)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '“')).toBe(0)
    expect(count(html, '”')).toBe(0)
    expect(count(html, '©')).toBe(1)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#1eafed')).toBeGreaterThanOrEqual(1) // brand sky blue
    expect(count(css, '#e3f5fe')).toBeGreaterThanOrEqual(1) // sky-100
    expect(count(css, '#1894cc')).toBeGreaterThanOrEqual(1) // sky-600
    expect(count(css, '#0e4a68')).toBeGreaterThanOrEqual(1) // sky-900
    expect(count(css, '#0b2533')).toBeGreaterThanOrEqual(1) // night-900 card gradient end
    expect(count(css, '#212529')).toBeGreaterThanOrEqual(1) // body copy
    expect(count(css, '#bfbfbf')).toBeGreaterThanOrEqual(1) // meta grey
    expect(count(css, '#dee2e6')).toBeGreaterThanOrEqual(1) // borders + page top border
    expect(count(css, '#e6e6e6')).toBeGreaterThanOrEqual(1) // sidebar right border
    expect(count(css, '#ccc')).toBeGreaterThanOrEqual(1) // tag-cloud border
    expect(count(css, '#f8f9fa')).toBeGreaterThanOrEqual(1) // widget surface
    expect(count(css, '#fafafa')).toBeGreaterThanOrEqual(1) // search box surface
    expect(count(css, '--color-ink-900')).toBeGreaterThanOrEqual(1) // minified to `#000c`
    expect(count(css, '--color-sky-500')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--color-soft-200')).toBeGreaterThanOrEqual(1)
    expect(count(css, '--font-display:"Abril Fatface"')).toBe(1)
    expect(count(css, '--font-serif:"Lora"')).toBe(1)
    expect(count(css, '--font-sans:"Poppins"')).toBe(1)
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1) // the declared dark variant
  })

  it('carries no source-site provenance in the export', () => {
    // The needle is assembled at runtime so the app files never contain it.
    const needle = ['color', 'lib'].join('')
    expect(count(html.toLowerCase(), needle)).toBe(0)
    expect(count(css.toLowerCase(), needle)).toBe(0)
    expect(count(html, 'componentdock.com')).toBe(1)
  })
})
