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
 * scratch `_journal_census.mjs` script (counts printed 2026-12-31,
 * iteration 231).
 * NOTE: island state ships collapsed — the mobile dialog menu, the
 * newsletter modal and the expanded search input are absent (they
 * unmount while closed), the hamburger shows "Open menu" with
 * `aria-expanded="false"`, only the first ticker headline and the first
 * hero slide render (islands rotate client-side), all three desktop
 * dropdown menus are closed (their chevrons ship inside the triggers),
 * and the sidebar NewsletterForm ships its form (error/success text is
 * client-only). The hero and instagram islands each ship Astro
 * `<link rel="preload" as="image">` tags for their own photos, so those
 * seeds appear twice (preload + <img>).
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
 * The reference's copy never names the source template, so there is NO
 * carve-out: the source name occurs zero times anywhere.
 * Unused theme-variable needles are assembled too: a literal `--color-*`
 * for an unused token would make Tailwind's candidate scanner force the
 * declaration into the stylesheet (the iteration-220 scanner self-trap).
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
const sourceName = ['Orig', 'inal'].join('')
const sourceNameLower = sourceName.toLowerCase()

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
    expect(count(html, '<title>Journal — Lifestyle Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Journal — a black-and-white lifestyle blog template with a breaking-news ticker, sticky magazine nav, hero carousel, alternating post list, widget sidebar and instagram strip. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, 'id="top"')).toBe(1)
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main + the static footer nav (mobile dialog unmounts)
    expect(count(html, '<section')).toBe(9) // hero island + intro + blog list + 5 sidebar widgets + instagram
    expect(count(html, '<article')).toBe(5) // the five posts
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(0) // the reference ships no h1
    expect(count(html, '<h2')).toBe(2) // hero headline + intro title
    expect(count(html, '<h3')).toBe(10) // 5 posts + 4 widget titles + instagram title
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(2) // sidebar search + sidebar newsletter island
    expect(count(html, '<input')).toBe(2)
    expect(count(html, '<button')).toBe(14) // 6 navbar (subscribe + 3 toggles + search + hamburger) + 2 hero + 2 insta + 2 Read More + search submit + newsletter submit
    expect(count(html, '<ul')).toBe(3) // desktop menu island + latest posts + footer
    expect(count(html, '<li')).toBe(30) // 16 lis + 14 <link> tags (substring matches)
    expect(count(html, '</li>')).toBe(16)
    expect(count(html, '</p>')).toBe(27)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<link')).toBe(14) // 2 preconnects + font stylesheet + bundled CSS + 10 image preloads
    expect(count(html, 'rel="preload"')).toBe(10) // 3 hero + 7 instagram island image preloads
    expect(count(html, 'loading="lazy"')).toBe(12) // 2 intro + 5 posts + ad + 4 latest
  })

  it('ships exactly five client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(5)
    expect(count(html, 'client="load"')).toBe(5)
    expect(count(html, 'props="{}"')).toBe(4) // TopBar + Navbar + HeroSlider + InstagramFeed
    expect(count(html, 'props="{&quot;variant&quot;:[0,&quot;sidebar&quot;]}"')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;TopBar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;HeroSlider&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;InstagramFeed&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;NewsletterForm&quot;')).toBe(1)
    expect(count(html, '&quot;')).toBe(34) // 4 islands × 6 opts quotes + 6 + 4 props quotes
    expect(count(html, '<!--astro:end-->')).toBe(5) // one per island

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(4) // 3 dropdown toggles + hamburger
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-haspopup')).toBe(3) // Pages / Catagory / Megamenu
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'role="dialog"')).toBe(0) // mobile menu + modal unmount while closed
    expect(count(html, 'aria-modal')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0) // success text is client-only
    expect(count(html, 'role="alert"')).toBe(0) // validation error is client-only
    expect(count(html, 'noValidate')).toBe(1) // the sidebar newsletter form
    expect(count(html, 'aria-current="page"')).toBe(1) // the Home link
    expect(count(html, 'Hello World!')).toBe(1) // the first ticker headline
    expect(count(html, 'Hello Universe!')).toBe(0) // ticker rotates client-side
    expect(count(html, 'Hello Journal!')).toBe(0)
    expect(count(html, 'Hello Component Dock!')).toBe(0)
    expect(count(html, 'Breaking News')).toBe(1)
    expect(count(html, 'Subscribe to our newsletter')).toBe(0) // modal is client-only
    expect(count(html, 'Get the latest stories straight to your inbox.')).toBe(0)
    expect(count(html, 'Search something...')).toBe(0) // the search input ships closed
    expect(count(html, 'Coming Soon')).toBe(0) // Pages dropdown ships closed
    expect(count(html, 'Single Post')).toBe(0)
    expect(count(html, 'Headline 1')).toBe(0) // megamenu ships closed
    expect(count(html, 'Breakfast Ideas')).toBe(0)
    expect(count(html, '>Fashion<')).toBe(0) // Catagory submenu ships closed
    const redText = ['text-red-', '600'].join('') // assembled: the scanner would compile it
    expect(count(html, redText)).toBe(0) // error class ships client-side only
  })

  it('renders the reference layout and content', () => {
    const order = [
      '<header',
      'Featured posts',
      'Magazine intro',
      'aria-label="Latest posts"',
      'aria-label="Sidebar"',
      'Follow us @ Instagram',
      '<footer',
      '>Component Dock<',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    // page shell + grids
    expect(count(html, 'min-h-screen bg-white font-sans')).toBe(1)
    expect(count(html, 'lg:grid-cols-12')).toBe(1) // the content row
    expect(count(html, 'lg:col-span-9')).toBe(1)
    expect(count(html, 'lg:col-span-3')).toBe(1)
    expect(count(html, 'lg:grid-cols-3')).toBe(1) // the intro row
    expect(count(html, 'pt-[100px]')).toBe(1)
    expect(count(html, 'py-[100px]')).toBe(1)
    expect(count(html, 'gap-16')).toBe(1)
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, 'onsubmit="return false"')).toBe(1)

    // copy
    expect(count(html, '>Journal<')).toBe(1) // the wordmark
    expect(count(html, 'Journal')).toBe(3) // wordmark + title + description
    expect(count(html, 'Lifestyle Blog')).toBe(2) // subtitle + title
    expect(count(html, 'Read More')).toBe(2) // intro + load-more
    expect(count(html, 'Welcome to this Lifestyle blog')).toBe(1)
    expect(count(html, 'Lifestyle posts')).toBe(1)
    expect(count(html, '>latest posts<')).toBe(1)
    expect(count(html, 'Party people in the house')).toBe(3) // post title + latest-posts row + sidebar? (title appears in list and latest posts)
    expect(count(html, 'We love colors in 2018')).toBe(3)
    expect(count(html, '10 Tips to organize the perfect party')).toBe(3)
    expect(count(html, 'The best rooftop bars in town')).toBe(3)
    expect(count(html, 'Five books to read this season')).toBe(2) // list + latest posts has only four rows
    expect(count(html, 'By james smith')).toBe(5)
    expect(count(html, '3 comments')).toBe(5)
    expect(count(html, 'Subscribe to my newsletter')).toBe(2) // widget title + aria-label
    expect(count(html, '>Advertisement<')).toBe(1)
    expect(count(html, '>Latest Posts<')).toBe(1)
    expect(count(html, '>Tags<')).toBe(1)
    expect(count(html, 'Follow us @ Instagram')).toBe(2) // h3 text + the section aria-label
    expect(count(html, 'lifestyle')).toBe(2) // description + the hero pill
    expect(count(html, 'Copyright © 2026 All rights reserved')).toBe(1)
    expect(count(html, 'made with')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Open+Sans')).toBe(1) // the Google Fonts link
    expect(count(html, 'preconnect')).toBe(2)
    // the sidebar latest-posts rows (each title also appears as a post headline)
    for (const title of [
      'Party people in the house',
      'We love colors in 2018',
      '10 Tips to organize the perfect party',
      'The best rooftop bars in town',
    ]) {
      expect(count(html, `>${title}<`)).toBe(2) // post <h3> + sidebar <a>
    }
    // tag chips
    for (const tag of [
      'design',
      'fashion',
      'travel',
      'music',
      'party',
      'video',
      'photography',
      'adventure',
    ]) {
      expect(html).toContain(`>${tag}<`)
    }
  })

  it('uses seeded picsum placeholders in document order', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      // hero island: 3 image preloads then the 3 slide <img>s
      'journal-hero-1',
      'journal-hero-2',
      'journal-hero-3',
      'journal-hero-1',
      'journal-hero-2',
      'journal-hero-3',
      // static: intro cards, posts, ad, latest posts
      'journal-cat-1',
      'journal-cat-2',
      'journal-post-1',
      'journal-post-2',
      'journal-post-3',
      'journal-post-4',
      'journal-post-5',
      'journal-ad',
      'journal-latest-1',
      'journal-latest-2',
      'journal-latest-3',
      'journal-latest-4',
      // instagram island: 7 preloads then the 7 <img>s
      'journal-ig-1',
      'journal-ig-2',
      'journal-ig-3',
      'journal-ig-4',
      'journal-ig-5',
      'journal-ig-6',
      'journal-ig-7',
      'journal-ig-1',
      'journal-ig-2',
      'journal-ig-3',
      'journal-ig-4',
      'journal-ig-5',
      'journal-ig-6',
      'journal-ig-7',
    ])
    expect(new Set(seeds).size).toBe(22)
    expect(count(html, '<img')).toBe(22) // 12 static + 3 hero + 7 instagram
    expect(count(html, 'alt="')).toBe(22) // every <img> ships an alt
  })

  it('anchors every internal link at a real target, with a tidy aria-label profile', () => {
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#top': 34, // 6 top-bar socials + wordmark + 3 desktop links + 4 latest titles + 8 tags + 6 footer links + 6 footer socials
    })
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'id="top"')).toBe(1)

    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Pinterest', // 6 top-bar socials
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
      'Linkedin',
      'Main', // the island's desktop nav
      'Search', // the collapsed search toggle
      'Open menu', // the collapsed hamburger
      'Featured posts', // the hero island
      'Previous slide',
      'Next slide',
      'Magazine intro',
      'Latest posts',
      'Party people in the house', // the five posts
      'We love colors in 2018',
      '10 Tips to organize the perfect party',
      'The best rooftop bars in town',
      'Five books to read this season',
      'Sidebar',
      'Search the blog',
      'Subscribe to my newsletter',
      'Advertisement',
      'Latest Posts',
      'Tags',
      'Follow us @ Instagram',
      'Previous photos',
      'Next photos',
      'Footer',
      'Pinterest', // 6 footer socials
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
      'Linkedin',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    expect(count(html, '<svg')).toBe(22) // 7 static (6 footer brands + heart) + 15 island (6 top-bar brands + 9 lucide)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(22)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(9) // island lucide glyphs only (React SSR adds xmlns)
    expect(count(html, 'fill="none"')).toBe(10) // 9 island lucide + the static heart
    expect(count(html, 'stroke-width="2"')).toBe(10)
    expect(count(html, 'stroke-linecap="round"')).toBe(10)
    expect(count(html, 'stroke-linejoin="round"')).toBe(10)
    expect(count(html, 'fill="currentColor"')).toBe(12) // 6 top-bar + 6 footer brand marks
    expect(count(html, '<path')).toBe(24) // 12 brand + 9 lucide + heart + 2 more lucide paths
    expect(count(html, '<circle')).toBe(1) // the search lens
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, '<line')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(28) // 22 svgs + 6 grey line divs (intro + 5 posts)
    expect(count(html, 'aria-hidden="false"')).toBe(0)

    // entities
    expect(count(html, '&amp;')).toBe(0) // no copy carries an ampersand
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(1) // React SSR escapes the hero headline's apostrophe
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&quot;')).toBe(34) // islands' opts + props JSON
    expect(count(html, '<!-- -->')).toBe(0) // static markup only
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
    expect(count(html, 'www.w3.org')).toBe(9) // the 9 xmlns'd island svgs
    expect(count(html, 'picsum.photos')).toBe(32) // 22 images + 10 island preloads
    expect(count(html, 'www.componentdock.com')).toBe(1) // the credit link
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

    // The reference's copy never names the source template, so there is
    // NO carve-out: the source name occurs zero times in the export, the
    // stylesheet, and no file under this app is named after it.
    expect(count(html, sourceName)).toBe(0)
    expect(count(html, sourceNameLower)).toBe(0)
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

    expect(count(html, 'surge.sh')).toBe(0)
    expect(count(html, 'free-react')).toBe(0)
  })

  it('compiles the design tokens into the stylesheet', () => {
    expect(count(css, '--color-accent:#30336b')).toBe(1)
    expect(count(css, '--color-ink:#000')).toBe(1) // #000000 minifies
    expect(count(css, '--color-nearblack:#0d0d0d')).toBe(1)
    expect(count(css, '--color-body:#4f4d4d')).toBe(1)
    expect(count(css, '--color-meta:#878787')).toBe(1)
    expect(count(css, '--color-tag:#a1a1a1')).toBe(1)
    expect(count(css, '--color-line:#dcdcdc')).toBe(1)
    expect(count(css, '--color-hairline:#e1e1e1')).toBe(1)
    expect(count(css, '--color-chip:#c5c5c5')).toBe(1)
    expect(count(css, '--color-input:#787878')).toBe(1)
    expect(count(css, '--color-search:#bbbec1')).toBe(1)
    expect(count(css, '--font-sans:"Open Sans"')).toBe(1)

    // the shared Button renders in the sidebar newsletter island, so the
    // accent primary steps survive: 3 declarations + 3 var() references
    expect(count(css, '--color-primary-500:')).toBe(1)
    expect(count(css, '--color-primary-600:')).toBe(1)
    expect(count(css, '--color-primary-700:')).toBe(1)
    expect(count(css, ['--color-', 'primary-'].join(''))).toBe(6)
    expect(count(css, 'bg-primary-600')).toBe(1)

    // assembled at runtime: literal theme-variable needles for UNUSED
    // tokens would make the scanner force them into the stylesheet (the
    // iteration-220 scanner self-trap). Only the referenced steps ship.
    const barePrimary = ['--color-', 'primary', ':'].join('')
    const primary50 = ['--color-', 'primary-50:', ':'].join('').replace('::', ':')
    const primary900 = ['--color-', 'primary-900:'].join('')
    const varBare = ['var(--color-', 'primary)'].join('')
    expect(count(css, primary50)).toBe(0)
    expect(count(css, primary900)).toBe(0)
    expect(count(css, barePrimary)).toBe(0)
    expect(count(css, varBare)).toBe(0)

    // the declared dark variant compiles the shared ui source candidates
    const darkRule = [':where(', '.dark'].join('')
    expect(count(css, darkRule)).toBe(16)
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
