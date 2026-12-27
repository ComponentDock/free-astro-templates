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
 * the scratch census scripts `dispatch_census.mjs` / `dispatch_probe2.mjs` /
 * `dispatch_probe3.mjs` / `dispatch_probe4.mjs` before this file was
 * written. NOTE the text pipeline strips `<script>` bodies FIRST: dispatch
 * ships three inline scripts (the head dark-restore, the island loader and
 * the hydration bootstrap) whose minified bodies contain copy-like strings
 * that would otherwise sit between the band markers.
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
  /** tag-stripped body text (scripts removed first) — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    bodyHtml = html.slice(html.indexOf('<body'), html.indexOf('</body>'))
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    // Inline scripts carry minified runtime code with copy-like fragments;
    // strip them BEFORE the comment/tag regex so the text pipeline sees
    // only rendered content.
    text = body
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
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
    expect(count(html, '<title>Dispatch — Magazine &amp; Lifestyle Blog</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'name="description" content="Dispatch — a magazine and lifestyle blog template with a cinematic hero slider, tagged article grids, a dark video playlist, a carousels sidebar and a subscribe footer, built with Astro, Tailwind CSS, and TypeScript."',
      ),
    ).toBe(1)

    // ONE Google Fonts request: Ubuntu + Work Sans (raw `&` — the head
    // link is NOT entity-escaped).
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + the css2 link
    expect(count(html, '<link rel="preconnect"')).toBe(2)
    expect(
      count(
        html,
        '<link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&family=Work+Sans:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">',
      ),
    ).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)

    expect(
      count(
        html,
        '<body class="min-h-screen bg-page font-sans text-muted transition-colors dark:bg-gray-950 dark:text-gray-300">',
      ),
    ).toBe(1)

    // Light-default export: NO `dark` class; the ONE localStorage read is
    // the inline head script that re-applies a stored dark choice.
    expect(count(html, '<html lang="en" class="dark">')).toBe(0)
    expect(count(html, 'localStorage')).toBe(1)
    expect(count(html, 'dispatch-dark')).toBe(1)

    // 3 inline scripts (head dark-restore + island loader + hydration
    // bootstrap), none external; 1 <style> (the astro-island rule).
    expect(count(html, '<script')).toBe(3)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style>')).toBe(1)

    expect(count(bodyHtml, '<header')).toBe(1)
    expect(count(bodyHtml, '<main')).toBe(1)
    expect(count(bodyHtml, '<footer')).toBe(1)
    expect(count(bodyHtml, '<aside')).toBe(1)
    expect(count(bodyHtml, '<nav')).toBe(1) // primary menu only (drawer closed)
    expect(count(bodyHtml, '<section')).toBe(5) // hero + 4 blog sections
    expect(count(bodyHtml, '<article')).toBe(22) // 7 + 7 cards + 8 latest
    expect(count(bodyHtml, '<h1')).toBe(1) // the active hero headline
    expect(count(bodyHtml, '<h2')).toBe(5)
    expect(count(bodyHtml, '<h3')).toBe(4)
    expect(count(bodyHtml, '<h4')).toBe(0)
    expect(count(bodyHtml, '<li')).toBe(41) // 13 real <li> + 28 <link> preloads
    expect(count(bodyHtml, '<li>')).toBe(13) // 3 hero dots + 4 playlist + 6 socials
    expect(count(bodyHtml, '<ul')).toBe(2)
    expect(count(bodyHtml, '<ol')).toBe(1)
    expect(count(bodyHtml, '<form')).toBe(1)
    expect(count(bodyHtml, '<input')).toBe(2) // header search + subscribe
    expect(count(bodyHtml, '<button')).toBe(38) // 2 nav + 5 hero + 18 pills + 5 video + 1 load-more + 6 carousel + 1 submit
    expect(count(bodyHtml, '<img')).toBe(31)
    expect(count(bodyHtml, '<svg')).toBe(25) // 4 nav + 3 hero + 5 video + 6 carousel + 1 submit + 6 socials
    expect(count(bodyHtml, 'placeholder=')).toBe(2)
    expect(count(bodyHtml, 'sr-only')).toBe(1)
    expect(count(bodyHtml, 'role="dialog"')).toBe(0) // drawer closed
  })

  it('ships exactly ten SSR-default islands, all client:load', () => {
    expect(count(html, '<astro-island')).toBe(10)
    expect(count(html, '</astro-island')).toBe(10)
    expect(count(html, 'client="load"')).toBe(10)
    expect(count(html, 'client="visible"')).toBe(0)
    expect(count(html, 'client="idle"')).toBe(0)
    expect(count(html, 'component-url=')).toBe(10)
    expect(count(html, 'renderer-url=')).toBe(10)
    expect(count(html, 'props="{}"')).toBe(5) // Navbar, HeroSlider, VideoSection, LatestArticles, SubscribeForm

    // Document order of the island components.
    expect(
      [...html.matchAll(/opts="(\{&quot;name&quot;:&quot;[^&]+&quot;)/g)].map((m) => m[1]),
    ).toEqual([
      '{&quot;name&quot;:&quot;Navbar&quot;',
      '{&quot;name&quot;:&quot;HeroSlider&quot;',
      '{&quot;name&quot;:&quot;TaggedGrid&quot;',
      '{&quot;name&quot;:&quot;TaggedGrid&quot;',
      '{&quot;name&quot;:&quot;VideoSection&quot;',
      '{&quot;name&quot;:&quot;LatestArticles&quot;',
      '{&quot;name&quot;:&quot;PostCarousel&quot;',
      '{&quot;name&quot;:&quot;PostCarousel&quot;',
      '{&quot;name&quot;:&quot;PostCarousel&quot;',
      '{&quot;name&quot;:&quot;SubscribeForm&quot;',
    ])

    // SSR defaults: header unscrolled, menus/disclosures closed, slide 1
    // current + the rest hidden, playlist row 1 current, forms untouched.
    expect([...flat.matchAll(/aria-expanded="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'false', // the Navbar hamburger
      'false', // Don't Miss "more"
      'false', // What's Trending "more"
      'false', // Latest Articles "more"
    ])
    expect([...flat.matchAll(/aria-current="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'page', // the Home nav link
      'true', // hero dot 1
      'false',
      'false',
      'true', // playlist row 1
      'false',
      'false',
      'false',
    ])
    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Primary',
      'Search',
      'Toggle dark mode',
      'Open menu',
      'Featured stories',
      'Previous slide',
      'Next slide',
      'Go to slide 1',
      'Go to slide 2',
      'Go to slide 3',
      'Most Popular Videos',
      'Play How Did van Gogh’s Turbulent Mind Depict One of the Most Complex Concepts in Physics?',
      'Previous stories',
      'Next stories',
      'Previous videos',
      'Next videos',
      'Previous events',
      'Next events',
      'Facebook',
      'Twitter',
      'Pinterest',
      'Vimeo',
      'Instagram',
      'Google+',
      'Subscribe',
    ])

    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'Thanks for subscribing!')).toBe(0)
    expect(count(html, 'Please enter a valid email address.')).toBe(0)
    expect(count(html, 'No articles found in this category.')).toBe(0)

    // Hero: slide 1 visible (opacity-100), the other two hidden.
    expect(count(bodyHtml, 'opacity-100')).toBe(1)
    expect(count(bodyHtml, 'opacity-0')).toBe(2)
    expect(count(html, 'aria-hidden')).toBe(39)
  })

  it('lays out the navbar, hero, four sections, sidebar and footer in the reference order', () => {
    // Document order in the tag-stripped body text (scripts stripped —
    // see the file header). Each marker is searched from the previous
    // marker's position onwards, so repeated labels ("Turbulent Mind" =
    // hero headline fragment, card title, video title, story title, then
    // the square ad) resolve to their later occurrence.
    const markers = [
      'dispatch', // navbar wordmark
      'Home', // active nav link
      'How Did van Gogh', // hero slide 1 headline
      'Continue Reading',
      '6 Amazing Reasons', // similar-posts strip
      'next', // the next-slide panel
      "Don't Miss",
      "What's Trending",
      'Most Popular Videos',
      'Latest Articles',
      'Load More',
      'Top Stories', // sidebar begins
      '-15%', // first ad
      'Shop the sale',
      'Newest Videos',
      'Turbulent Mind', // square ad (later occurrence)
      'Future Events',
      'Copyright', // footer left column
      'Subscribe', // footer right panel
      'Component Dock', // credit line
    ]
    let previous = -1
    for (const marker of markers) {
      const position = text.indexOf(marker, previous + 1)
      expect(position, `marker "${marker}" should appear after the previous one`).toBeGreaterThan(
        previous,
      )
      previous = position
    }

    // Heading profile in the export.
    expect(
      [...flat.matchAll(/<h1[^>]*>(.*?)<\/h1>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual([
      'How Did van Gogh’s Turbulent Mind Depict One of the Most Complex Concepts in Physics?',
    ])
    expect(
      [...flat.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual([
      'Don&#x27;t Miss',
      'What&#x27;s Trending',
      'Most Popular Videos',
      'Latest Articles',
      'Subscribe',
    ])
    expect(
      [...flat.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((m) => m[1]!.replace(/<[^>]+>/g, '')),
    ).toEqual([
      'How Did van Gogh’s Turbulent Mind Depict One of the Most Complex Concepts in Physics?',
      'Top Stories',
      'Newest Videos',
      'Future Events',
    ])
  })

  it('ships the reference copy counts, seeded photos and the anchor map', () => {
    expect(count(text, 'van Gogh')).toBe(5) // h1 + card + player + playlist row + story row
    expect(count(text, 'views ·')).toBe(7) // player meta + 4 playlist rows + 2 sidebar video rows
    expect(count(text, "Don't Miss")).toBe(1)
    expect(count(text, "What's Trending")).toBe(1)
    expect(count(text, 'Load More')).toBe(1)
    expect(count(text, 'Copyright')).toBe(1)
    expect(count(text, '©')).toBe(1)
    expect(count(text, 'made with')).toBe(1)
    expect(count(text, 'Free Astro Template')).toBe(1) // the adapted pipeline credit
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, 'Type to Search...')).toBe(0) // placeholder is an attribute, not text

    // Photos: 31 <img> (3 hero + 5 Don't Miss + 5 trending + 5 video
    // (player + 4 rows) + 7 latest + 2 stories + 2 videos + 2 static ads)
    // + 28 image preloads (the 29 island images minus the one URL that
    // preloads twice — dispatch-21 — deduped; the 2 static ad images are
    // not preloaded). No local assets.
    expect(count(bodyHtml, '<img')).toBe(31)
    expect(count(bodyHtml, 'loading="lazy"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(28)
    expect(count(html, 'src="/"')).toBe(0)

    const preloadSeeds = [
      ...html.matchAll(
        /<link rel="preload" as="image" href="https:\/\/picsum\.photos\/(seed\/dispatch-[\w-]+\/\d+\/\d+)"/g,
      ),
    ].map((m) => m[1])
    expect(preloadSeeds).toEqual([
      'seed/dispatch-1/1600/900',
      'seed/dispatch-2/1600/900',
      'seed/dispatch-3/1600/900',
      'seed/dispatch-4/555/325',
      'seed/dispatch-5/263/200',
      'seed/dispatch-6/263/200',
      'seed/dispatch-7/263/200',
      'seed/dispatch-8/263/200',
      'seed/dispatch-9/555/325',
      'seed/dispatch-10/555/325',
      'seed/dispatch-11/263/200',
      'seed/dispatch-12/263/200',
      'seed/dispatch-13/263/200',
      'seed/dispatch-21/300/200',
      'seed/dispatch-22/300/200',
      'seed/dispatch-23/300/200',
      'seed/dispatch-24/300/200',
      'seed/dispatch-14/263/200',
      'seed/dispatch-15/263/200',
      'seed/dispatch-16/263/200',
      'seed/dispatch-17/263/200',
      'seed/dispatch-18/263/200',
      'seed/dispatch-19/263/200',
      'seed/dispatch-20/263/200',
      'seed/dispatch-25/150/100',
      'seed/dispatch-26/150/100',
      'seed/dispatch-29/150/100',
      'seed/dispatch-30/150/100',
    ])

    const imgSeeds = [
      ...bodyHtml.matchAll(
        /<img src="https:\/\/picsum\.photos\/(seed\/dispatch-[\w-]+\/\d+\/\d+)"/g,
      ),
    ].map((m) => m[1])
    expect(imgSeeds).toEqual([
      // hero ×3
      'seed/dispatch-1/1600/900',
      'seed/dispatch-2/1600/900',
      'seed/dispatch-3/1600/900',
      // Don't Miss ×5
      'seed/dispatch-4/555/325',
      'seed/dispatch-5/263/200',
      'seed/dispatch-6/263/200',
      'seed/dispatch-7/263/200',
      'seed/dispatch-8/263/200',
      // What's Trending ×5
      'seed/dispatch-9/555/325',
      'seed/dispatch-10/555/325',
      'seed/dispatch-11/263/200',
      'seed/dispatch-12/263/200',
      'seed/dispatch-13/263/200',
      // video: player + 4 playlist rows
      'seed/dispatch-21/300/200',
      'seed/dispatch-21/300/200',
      'seed/dispatch-22/300/200',
      'seed/dispatch-23/300/200',
      'seed/dispatch-24/300/200',
      // Latest Articles page 1 (7 with images; card 8 is text-only)
      'seed/dispatch-14/263/200',
      'seed/dispatch-15/263/200',
      'seed/dispatch-16/263/200',
      'seed/dispatch-17/263/200',
      'seed/dispatch-18/263/200',
      'seed/dispatch-19/263/200',
      'seed/dispatch-20/263/200',
      // sidebar: 2 visible story rows, the first ad, 2 visible video rows,
      // the square ad (document order within Sidebar.astro)
      'seed/dispatch-25/150/100',
      'seed/dispatch-26/150/100',
      'seed/dispatch-33/375/340',
      'seed/dispatch-29/150/100',
      'seed/dispatch-30/150/100',
      'seed/dispatch-34/375/375',
    ])

    // 77 seed occurrences overall (imgs + preloads + the serialised island
    // props, which carry every item of every carousel/grid — including the
    // rows outside the visible window) across all 34 seeds dispatch-1…34.
    const allSeeds = [...html.matchAll(/picsum\.photos\/seed\/dispatch-[\w-]+\/\d+\/\d+/g)]
    expect(allSeeds).toHaveLength(77)
    expect(new Set(allSeeds.map((m) => m[0])).size).toBe(34)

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
      'https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&family=Work+Sans:wght@300;400;500;600;700;800;900&display=swap': 1,
      '#home': 3, // nav wordmark + Home link + footer wordmark
      '#': 46,
      'https://picsum.photos/seed/dispatch-1/1600/900': 1,
      'https://picsum.photos/seed/dispatch-2/1600/900': 1,
      'https://picsum.photos/seed/dispatch-3/1600/900': 1,
      'https://picsum.photos/seed/dispatch-4/555/325': 1,
      'https://picsum.photos/seed/dispatch-5/263/200': 1,
      'https://picsum.photos/seed/dispatch-6/263/200': 1,
      'https://picsum.photos/seed/dispatch-7/263/200': 1,
      'https://picsum.photos/seed/dispatch-8/263/200': 1,
      'https://picsum.photos/seed/dispatch-9/555/325': 1,
      'https://picsum.photos/seed/dispatch-10/555/325': 1,
      'https://picsum.photos/seed/dispatch-11/263/200': 1,
      'https://picsum.photos/seed/dispatch-12/263/200': 1,
      'https://picsum.photos/seed/dispatch-13/263/200': 1,
      'https://picsum.photos/seed/dispatch-21/300/200': 1,
      'https://picsum.photos/seed/dispatch-22/300/200': 1,
      'https://picsum.photos/seed/dispatch-23/300/200': 1,
      'https://picsum.photos/seed/dispatch-24/300/200': 1,
      'https://picsum.photos/seed/dispatch-14/263/200': 1,
      'https://picsum.photos/seed/dispatch-15/263/200': 1,
      'https://picsum.photos/seed/dispatch-16/263/200': 1,
      'https://picsum.photos/seed/dispatch-17/263/200': 1,
      'https://picsum.photos/seed/dispatch-18/263/200': 1,
      'https://picsum.photos/seed/dispatch-19/263/200': 1,
      'https://picsum.photos/seed/dispatch-20/263/200': 1,
      'https://picsum.photos/seed/dispatch-25/150/100': 1,
      'https://picsum.photos/seed/dispatch-26/150/100': 1,
      'https://picsum.photos/seed/dispatch-29/150/100': 1,
      'https://picsum.photos/seed/dispatch-30/150/100': 1,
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

  it('ships the entity profile of the export', () => {
    // The fonts URL keeps raw `&` (no `&amp;display=swap`). The 10 `&amp;`
    // are: the title, 4 serialised "health & fitness" categories, 3
    // rendered tag pills, and the event title (props + rendered row).
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&amp;')).toBe(10)
    expect(count(html, '&quot;')).toBe(522) // serialised island props + opts
    expect(count(html, '&#x27;')).toBe(2) // the two apostrophe h2s
    expect(count(html, '&#39;')).toBe(2) // the same titles in the props JSON
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '©')).toBe(1)
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(25_000)
    expect(count(css, '#899091')).toBeGreaterThanOrEqual(1) // gray-blue pill
    expect(count(css, '#2ddf80')).toBeGreaterThanOrEqual(1) // green accent
    expect(count(css, '#937c6f')).toBeGreaterThanOrEqual(1) // tan menu hover
    expect(count(css, '#f7f7f7')).toBeGreaterThanOrEqual(1) // page background
    expect(count(css, '#ededed')).toBeGreaterThanOrEqual(1) // chip / sidebar
    expect(count(css, '#1f1f1f')).toBeGreaterThanOrEqual(1) // dark surfaces
    expect(count(css, '#111')).toBeGreaterThanOrEqual(1) // subscribe panel (minified)
    expect(count(css, '#888')).toBeGreaterThanOrEqual(1) // subscribe underline (minified)
    expect(count(css, '#a5a5a5')).toBeGreaterThanOrEqual(1) // body text
    expect(count(css, '#d7d7d7')).toBeGreaterThanOrEqual(1) // load-more border
    for (const token of [
      '--color-pill',
      '--color-accent',
      '--color-tan',
      '--color-page',
      '--color-chip',
      '--color-dark',
      '--color-ink',
      '--color-muted',
      '--color-line',
      '--color-subline',
    ]) {
      expect(count(css, token), token).toBeGreaterThanOrEqual(1)
    }
    expect(count(css, '--font-display:"Ubuntu"')).toBe(1)
    expect(count(css, '--font-sans:"Work Sans"')).toBe(1)
    expect(count(css, 'Inter')).toBe(0) // the shared default font is overridden
    expect(count(css, ':where(.dark')).toBeGreaterThanOrEqual(1) // the real dark variant
    // The shared primary scale ships from packages/ui tokens.css (static)
    // even though this design never references it — measured, not a bug.
    expect(count(css, '--color-primary-500')).toBeGreaterThanOrEqual(1)
    // App classes that consume the tokens are compiled in.
    expect(count(css, '.bg-ink')).toBe(1)
    expect(count(css, '.border-subline')).toBe(1)
  })

  it('carries no source-site provenance in the export', () => {
    // The needle is assembled at runtime so the app files never contain it.
    const needle = ['color', 'lib'].join('')
    expect(count(html.toLowerCase(), needle)).toBe(0)
    expect(count(css.toLowerCase(), needle)).toBe(0)
    expect(count(html, 'componentdock.com')).toBe(1)
  })
})
