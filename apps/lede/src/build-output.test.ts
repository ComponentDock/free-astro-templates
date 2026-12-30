// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the
 * coverage provider, so the static page is verified where it actually
 * ships — in `dist/` (see docs/verification.md). If the build has not
 * run yet, this test runs it first, so `npx vitest run` is
 * self-contained.
 *
 * Every needle below was pre-measured against the real export with the
 * scratch `_lede_census.mjs` / `_lede_census2.mjs` scripts (counts
 * printed 2026-12-30, iteration 223).
 * NOTE: island state ships collapsed — the mobile menu region is absent
 * (the reference unmounts it while closed), the hamburger shows
 * "Open menu", `aria-expanded="false"` ×2 (hamburger + Post Types),
 * the Newsletter island ships its form (success text is client-only),
 * and neither island carries an image, so there are no `rel="preload"`
 * tags.
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
 * The source template's name exists in the export in exactly two
 * mandated copy strings — the document title and the meta description —
 * both asserted below; it appears nowhere else (0 in the stylesheet, 0
 * in any filename). Unused theme-variable needles are assembled too: a
 * literal `--color-*` for an unused token would make Tailwind's
 * candidate scanner force the declaration into the stylesheet (the
 * iteration-220 scanner self-trap).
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

/** Count occurrences in a haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

// Assembled provenance words (this file carries no literal).
const sourceSite = ['col', 'or', 'lib'].join('')
const sourceName = ['Maga', 'zine'].join('')
const sourceNameLower = ['maga', 'zine'].join('')

describe('build output (dist/index.html)', () => {
  let html = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(count(html, '<title>Lede — News ' + sourceName + ' Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Lede — a news &amp; ' +
          sourceNameLower +
          ' template with a navy header, breaking-news ticker, latest/popular post columns and a full sidebar of widgets. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the Navbar island (the mobile menu ships absent)
    expect(count(html, '<section')).toBe(8) // top posts + 4 main/sidebar sections + 3 sidebar widgets
    expect(count(html, '<article')).toBe(13) // 3 hero + 4 latest + 3 popular + 3 relevant
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(7) // 6 pill headings + the Newsletter heading
    expect(count(html, '<h3')).toBe(2) // hero feature + popular feature
    expect(count(html, '<h4')).toBe(17) // 2 stacked + 7 rows + 2 grid + editor's pick + 5 footer
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(7) // 3 editor's pick minis + 4 most popular
    expect(count(html, '<form')).toBe(2) // desktop search + newsletter (mobile search ships absent)
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(4) // Post Types + hamburger + search submit + subscribe
    expect(count(html, '<ul')).toBe(11) // top bar + nav + editor's pick + most popular + socials
    // + 4 footer widget columns + instagram grid + footer socials
    expect(count(html, '<li')).toBe(53) // 49 lis + 4 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(49)
    expect(count(html, '</p>')).toBe(34)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Newsletter&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(12) // two islands × 6 quoted keys
    expect(count(html, '<!--astro:end-->')).toBe(2) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(2) // hamburger + Post Types
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'Mobile menu')).toBe(0) // the region unmounts while closed
    expect(count(html, 'role="region"')).toBe(0)
    expect(count(html, 'role="search"')).toBe(1) // the desktop search form
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'Thanks! You are now subscribed.')).toBe(0) // client-only
    expect(count(html, 'Subcribe')).toBe(1) // the subscribe button ships in the form
    expect(count(html, 'aria-haspopup="true"')).toBe(1)
    expect(count(html, 'rel="preload"')).toBe(0) // neither island carries an image
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'aria-label="Top posts"',
      'Breaking News:',
      'aria-label="Latest News"',
      'id="ad"',
      'aria-label="Popular Posts"',
      'aria-label="Relavent Stories"',
      'aria-label="Sidebar"',
      "Editor's Pick",
      'aria-label="Newsletter"',
      'aria-label="Most Popular"',
      'aria-label="Social Networks"',
      '</main>',
      '<footer',
      'id="footer"',
      'More templates at',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + grid
    expect(count(html, 'min-h-screen bg-page font-sans text-body')).toBe(1)
    expect(count(html, 'lg:grid-cols-12')).toBe(2) // content split + footer widget grid
    expect(count(html, 'lg:col-span-8')).toBe(1)
    expect(count(html, 'lg:col-span-4')).toBe(1)
    expect(count(html, 'lg:grid-cols-3')).toBe(1) // hero row
    expect(count(html, 'md:grid-cols-2')).toBe(2) // popular grid + footer widgets
    expect(count(html, 'grid-cols-4')).toBe(1) // instagram tiles
    expect(count(html, 'md:grid-cols-12')).toBe(7) // every post row
    expect(count(html, 'gap-10')).toBe(2)

    // hero + cards
    expect(count(html, 'h-72 md:h-[480px]')).toBe(1)
    expect(count(html, 'h-48 md:h-56')).toBe(2)
    expect(count(html, 'h-64 w-full object-cover md:h-80')).toBe(1)
    expect(count(html, 'bg-black/40')).toBe(4) // 3 hero + popular feature
    expect(count(html, 'bottom-[30px] left-[40px]')).toBe(4)
    expect(count(html, 'text-xl font-light leading-snug md:text-2xl')).toBe(1)
    expect(count(html, 'relative overflow-hidden')).toBe(4)
    expect(count(html, 'max-w-[300px]')).toBe(7) // the post-row titles
    expect(count(html, 'h-48 w-full object-cover')).toBe(7) // post-row photos
    expect(count(html, 'h-44 w-full object-cover')).toBe(3) // popular grid + editor's pick
    expect(count(html, 'h-[60px] w-20')).toBe(7) // 3 editor's pick + 4 most popular minis
    expect(count(html, 'h-[90px] w-[728px]')).toBe(1) // header ad
    expect(count(html, 'h-[250px] w-full')).toBe(1) // sidebar ad
    expect(count(html, 'h-16 w-full')).toBe(8) // instagram tiles
    expect(count(html, 'h-3 w-3')).toBe(4) // top bar glyphs
    expect(count(html, 'h-4 w-4')).toBe(8) // 4 social rows + 4 footer socials
    expect(count(html, 'h-9 w-9')).toBe(1) // hamburger

    // header/nav chrome
    expect(count(html, 'hidden items-center border border-white/40 px-2 py-1 lg:flex')).toBe(1)
    expect(count(html, 'w-32 bg-transparent')).toBe(1)
    expect(count(html, 'mt-3 border-t border-white/20 pt-3 lg:hidden')).toBe(0) // mobile menu absent
    expect(count(html, 'w-full bg-transparent')).toBe(0)

    // pill headings + footer chrome
    expect(count(html, 'px-[25px] py-2.5')).toBe(3) // main-column pills
    expect(count(html, 'px-5 py-3')).toBe(5) // 3 sidebar pills + newsletter + ticker strip
    expect(count(html, 'bg-navy')).toBe(10) // top bar + nav + 6 pills + newsletter + footer
    expect(count(html, 'border-t border-white/10 pt-8')).toBe(1)
    expect(count(html, 'underline underline-offset-4')).toBe(1)
    expect(count(html, 'hover:bg-page/70')).toBe(3) // the three ad anchors
    expect(count(html, 'bg-page')).toBe(7)

    // copy
    expect(count(html, 'Advertisement')).toBe(6) // 3 anchors × (aria-label + alt)
    expect(count(html, 'Breaking News:')).toBe(1)
    expect(count(html, 'Astronomy Binoculars A Great Alternative')).toBe(1)
    expect(count(html, 'Mark wiens')).toBe(14) // one meta line per PostMeta instance
    expect(count(html, '03 April, 2018')).toBe(21)
    expect(count(html, '6 Comments')).toBe(21)
    expect(count(html, 'A Discount Toner Cartridge Is Better Than Ever.')).toBe(28) // 14 cards × (title + alt)
    expect(
      count(
        html,
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      ),
    ).toBe(10)
    expect(count(html, 'Food Habit')).toBe(5)
    expect(count(html, 'Lifestyle')).toBe(2)
    expect(count(html, 'Science')).toBe(2)
    expect(count(html, 'Travel')).toBe(4)
    expect(count(html, 'Fashion')).toBe(1)
    expect(count(html, 'Help Finding Information Online is so easy')).toBe(2)
    expect(count(html, 'Compatible Inkjet Cartr world famous')).toBe(2)
    expect(count(html, '5 Tips For Offshore Soft Development')).toBe(3)
    expect(
      count(
        html,
        'Here, I focus on a range of items and features that we use in life without giving them a second thought.',
      ),
    ).toBe(1)
    expect(count(html, 'You can unsubscribe us at any time')).toBe(1)
    expect(count(html, 'Email Address')).toBe(2) // sr-only label + placeholder
    expect(count(html, 'Search Keyword')).toBe(2)
    expect(count(html, '+440 012 3654 896')).toBe(1)
    expect(count(html, 'support@lede.example')).toBe(2) // text + mailto
    expect(count(html, 'Instragram Feed')).toBe(1)
    expect(count(html, 'Managed Website')).toBe(1)
    expect(count(html, 'Guides')).toBe(1)
    expect(count(html, '983 Likes')).toBe(1)
    expect(count(html, '983 Followers')).toBe(1)
    expect(count(html, '983 Subscribers')).toBe(1)
    expect(count(html, 'Like our page')).toBe(1)
    expect(count(html, 'Follow Us')).toBe(1)
    expect(count(html, '>Subscribe<')).toBe(2)

    // footer credit
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(/Copyright © \d{4} All rights reserved \| This template is made with/.test(html)).toBe(
      true,
    )
    expect(count(html, '</svg> Lede</p>')).toBe(1)
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'lede-ad-1',
      'lede-hero-1',
      'lede-hero-2',
      'lede-hero-3',
      'lede-news-1',
      'lede-news-2',
      'lede-news-3',
      'lede-news-4',
      'lede-ad-2',
      'lede-pop-1',
      'lede-pop-2',
      'lede-pop-3',
      'lede-rel-1',
      'lede-rel-2',
      'lede-rel-3',
      'lede-side-1',
      'lede-side-2',
      'lede-side-3',
      'lede-side-4',
      'lede-side-ad',
      'lede-pop-4',
      'lede-pop-5',
      'lede-pop-6',
      'lede-pop-7',
      'lede-ig-1',
      'lede-ig-2',
      'lede-ig-3',
      'lede-ig-4',
      'lede-ig-5',
      'lede-ig-6',
      'lede-ig-7',
      'lede-ig-8',
    ])
    expect(new Set(seeds).size).toBe(32)
    expect(count(html, '<img')).toBe(32)
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#social': 8, // 4 top bar + 4 footer glyphs
      '#top': 17, // wordmark + 16 footer widget links
      '#ad': 3, // header ad + in-page ad + sidebar ad
      '#home': 1,
      '#archive': 2, // nav + ticker
      '#category': 1,
      '#sidebar': 1,
      '#footer': 1,
      '#post': 27, // 7 rows × 2 + 2 grid × 2 + editor's pick (2 + 3 minis) + 4 most popular
      '#facebook': 1,
      '#twitter': 1,
      '#youtube': 1,
      '#rss': 1,
      '#instagram': 8,
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)

    // every target id exists
    for (const id of [
      'top',
      'home',
      'archive',
      'category',
      'sidebar',
      'footer',
      'ad',
      'post',
      'social',
      'facebook',
      'twitter',
      'youtube',
      'rss',
      'instagram',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Facebook', // top bar
      'Twitter',
      'Dribbble',
      'Behance',
      'Lede', // wordmark
      'Advertisement', // header ad
      'Main navigation',
      'Open menu', // hamburger (collapsed)
      'Search', // desktop search form
      'Search Keyword', // its input
      'Search', // its submit button
      'Top posts',
      'Latest News',
      'Advertisement', // in-page ad
      'Popular Posts',
      'Relavent Stories',
      'Sidebar',
      "Editor's Pick",
      'Advertisement', // sidebar ad
      'Newsletter',
      'Most Popular',
      'Social Networks',
      'Facebook', // footer socials
      'Twitter',
      'Dribbble',
      'Behance',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(60) // 45 static lucide-geometry + 12 brand glyphs + 3 island
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(60)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(48) // every glyph but the 12 brand marks
    expect(count(html, 'fill="none"')).toBe(50) // 48 lucide-geometry + 2 dribbble marks
    expect(count(html, 'fill="currentColor"')).toBe(10) // the filled brand marks (12 − 2 dribbble)
    expect(count(html, 'stroke-width="2"')).toBe(50)
    expect(count(html, 'stroke-linecap="round"')).toBe(48)
    expect(count(html, '<path')).toBe(164)
    expect(count(html, '<circle')).toBe(17) // 14 user glyphs + 2 dribbble discs + 1 search lens
    expect(count(html, '<rect')).toBe(15) // 14 calendar boxes + 1 mail envelope
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(72) // 60 svgs + 4 scrims + 7 mini imgs + badge
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(1) // the meta description's `&`
    expect(count(html, '&#39;')).toBe(1) // the "Editor's Pick" heading text (Astro escaping)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&quot;')).toBe(12) // two islands' opts JSON
    expect(count(html, '<!-- -->')).toBe(0) // no React SSR text separators in static markup
    expect(count(html, '—')).toBe(2) // title + description
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)

    // external hosts — exactly the allowed set, first-seen order
    const hosts = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(hosts).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'www.w3.org',
      'picsum.photos',
      'www.componentdock.com',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'www.w3.org')).toBe(48) // the 48 xmlns'd svgs
    expect(count(html, 'picsum.photos')).toBe(32)
    expect(count(html, 'www.componentdock.com')).toBe(1) // the credit link

    // the reference font ships via the Google Fonts <link>
    expect(
      count(
        html,
        'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap',
      ),
    ).toBe(1)
    expect(count(html, 'Poppins:wght@300;400;500;600')).toBe(1)
  })

  it('carries no source-site references and no dead routes', () => {
    // Source-site word is assembled at runtime so this file itself
    // carries no provenance string (docs/verification.md sweep).
    const upper = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
    const provenance = [sourceSite, upper(sourceSite), ['Col', 'or', 'Lib'].join('')]
    for (const needle of provenance) {
      expect(count(html, needle)).toBe(0)
      expect(count(css, needle)).toBe(0)
    }

    // The source template's name exists in the export in exactly the two
    // mandated copy strings (title + meta description) and nowhere else:
    // 0 in the stylesheet, and no file under this app is named after it.
    expect(count(html, sourceName)).toBe(1) // the <title>
    expect(count(html, sourceNameLower)).toBe(1) // the meta description
    expect(count(css, sourceName)).toBe(0)
    expect(count(css, sourceNameLower)).toBe(0)
    const walk = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        if (entry.isDirectory()) {
          if (entry.name === 'node_modules' || entry.name.startsWith('.')) return []
          return walk(path.join(dir, entry.name))
        }
        return [entry.name.toLowerCase()]
      })
    const names = walk(appDir)
    expect(names.some((name) => name.includes(sourceSite))).toBe(false)
    expect(names.some((name) => name.includes(sourceNameLower))).toBe(false)

    expect(count(html, 'surge')).toBe(0)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('compiles the design tokens into the stylesheet', () => {
    expect(count(css, '--color-navy:#04091e')).toBe(1)
    expect(count(css, '--color-heading:#222')).toBe(1)
    expect(count(css, '--color-body:#777')).toBe(1)
    expect(count(css, '--color-page:#ecf0f1')).toBe(1)
    expect(count(css, '--color-fb:#4c63a2')).toBe(1)
    expect(count(css, '--color-tw:#69c9ff')).toBe(1)
    expect(count(css, '--color-yt:#c41713')).toBe(1)
    expect(count(css, '--color-rss:#f17300')).toBe(1)
    expect(count(css, '--font-sans:"Poppins"')).toBe(1)
    // the accent pulls in exactly three primary steps (tag pills,
    // subscribe button, focus rings)
    expect(count(css, '--color-primary-500:#f6214b')).toBe(1)
    expect(count(css, '--color-primary-600:#f6214b')).toBe(1)
    expect(count(css, '--color-primary-700:#d40f38')).toBe(1)
    // assembled at runtime: literal theme-variable needles for UNUSED
    // tokens would make the scanner force them into the stylesheet
    const barePrimary = ['--color-', 'primary', ':'].join('')
    const primaryPrefix = ['--color-', 'primary-'].join('')
    const primary50 = ['--color-', 'primary-50', ':'].join('')
    const primary900 = ['--color-', 'primary-900', ':'].join('')
    const fontDisplay = ['--font-', 'display'].join('')
    const colorBrand = ['--color-', 'brand'].join('')
    const darkRule = [':where(', '.dark'].join('')
    expect(count(css, barePrimary)).toBe(0) // the bare token is unused
    expect(count(css, primary50)).toBe(0)
    expect(count(css, primary900)).toBe(0)
    expect(count(css, primaryPrefix)).toBe(9) // 3 declarations + 6 var() references
    expect(count(css, fontDisplay)).toBe(0)
    expect(count(css, colorBrand)).toBe(0)
    expect(count(css, darkRule)).toBe(0) // the variant ships, no dark: utilities compile
    // no shared indigo leftovers
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    // assembled: a literal here would make the scanner generate the
    // utility into the stylesheet
    const pulse = ['animate', '-pulse'].join('')
    expect(count(css, pulse)).toBe(0)
  })
})
