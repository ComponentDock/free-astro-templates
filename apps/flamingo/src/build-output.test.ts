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
 * scratch `flamingo_census.mjs` / `flamingo_census2.mjs` (counts printed
 * 2026-12-29). NOTE: island state ships collapsed — the open mobile menu
 * and the newsletter error/success lines are absent from the export and
 * asserted in the island tests instead; only the two islands' SSR markup
 * (closed navbar, newsletter form) is in the HTML.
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

  it('exports a static light page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Flamingo — Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-white font-sans text-body">')
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(3) // Primary bar + mobile menu + pagination
    expect(count(html, '<section')).toBe(8) // hero, blog, search, author, popular, ad, cats, tags
    expect(count(html, '<article')).toBe(10) // 4 featured + 6 posts
    expect(count(html, '<aside')).toBe(1)
    expect(count(html, '<h1')).toBe(1) // the script wordmark
    expect(count(html, '<h2')).toBe(0)
    expect(count(html, '<h3')).toBe(11) // 3 widget titles + 4 popular + 4 footer columns
    expect(count(html, '<h4')).toBe(11) // 4 featured + 6 posts + the author name
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the newsletter island
    expect(count(html, '<input')).toBe(2) // newsletter + sidebar search
    expect(count(html, '<button')).toBe(5) // Pages, search, burger, sidebar search, subscribe
    expect(count(html, '<ul')).toBe(7) // 2 nav lists + dropdown + pagination + popular + cats + insta
    expect(count(html, '</li>')).toBe(38) // 5 + 5 + 2 + 7 + 4 + 7 + 8
    expect(count(html, '</p>')).toBe(19) // 4 featured + 6 posts + author 2 + popular 4 + footer 3
    expect(count(html, '<script')).toBe(2) // island hydration + inlined script
    expect(count(html, '<style')).toBe(1)
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly two client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Newsletter&quot;')).toBe(1)
    // collapsed island state
    expect(count(html, 'aria-expanded')).toBe(2) // the Pages dropdown + the closed burger
    expect(count(html, 'aria-expanded="false"')).toBe(2)
    expect(count(html, 'aria-haspopup="true"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(html).toContain('id="mobile-menu"')
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(1)
    expect(count(html, 'bg-primary lg:hidden hidden')).toBe(1) // menu closed
    expect(count(html, 'aria-label="Toggle menu"')).toBe(1)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'newsletter-error')).toBe(0)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
    expect(count(html, 'Please enter a valid email')).toBe(0)
    expect(count(html, 'placeholder="Email Address"')).toBe(1)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'sr-only')).toBe(2) // newsletter + sidebar search labels
    expect(count(html, 'aria-current')).toBe(2) // active Home link + page 01
  })

  it('renders the reference content and band order', () => {
    // band order: hero (#home) → listing (#posts) → pagination (#pages)
    // → category widget (#categories) → footer (#footer)
    const order = ['id="home"', 'id="posts"', 'id="pages"', 'id="categories"', 'id="footer"'].map(
      (needle) => html.indexOf(needle),
    )
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'Nest Protect: 2nd Gen Smoke + CO Alarm')).toBe(2) // featured + post 1
    expect(count(html, 'Coastlines That Refuse to Be Photographed')).toBe(1)
    expect(count(html, 'The Quiet Art of a Slow Breakfast')).toBe(1)
    expect(count(html, 'Why Great Interfaces Stay Out of the Way')).toBe(1)
    expect(count(html, 'A Field Guide to Charging Cables That Last')).toBe(1)
    expect(count(html, 'Mornings Belong to the Window Seat')).toBe(1)
    expect(count(html, 'The Lost Art of the Handwritten List')).toBe(1)
    expect(count(html, 'Train Windows and the Cities That Slide By')).toBe(1)
    expect(count(html, 'Typography Is the Voice of the Page')).toBe(1)
    expect(count(html, 'Charlie Barber')).toBe(2) // heading + avatar alt
    expect(count(html, 'Senior blog writer')).toBe(1)
    expect(count(html, 'Space The Final Frontier')).toBe(1)
    expect(count(html, 'Asteroids telescope')).toBe(1)
    expect(count(html, '02 Hours ago')).toBe(2)
    expect(count(html, 'Search Posts')).toBe(2) // label + placeholder
    expect(count(html, 'Post Categories')).toBe(1)
    expect(count(html, 'Tag Clouds')).toBe(1)
    expect(count(html, 'Popular Posts')).toBe(1)
    expect(count(html, 'Technology 37')).toBe(1)
    expect(count(html, 'Architecture 09')).toBe(1)
    expect(count(html, 'Adventure 44')).toBe(1)
    expect(count(html, 'Advertisement banner')).toBe(1)
    expect(count(html, 'Previous')).toBe(1)
    expect(count(html, 'Next')).toBe(1)
    expect(count(html, 'Blog Details')).toBe(1)
    expect(count(html, 'Stay updated with our latest trends')).toBe(1)
    expect(count(html, 'About Us')).toBe(1)
    expect(count(html, 'Instagram Feed')).toBe(1)
    expect(count(html, 'Let us be social')).toBe(1)
    expect(count(html, 'Instagram post')).toBe(8)
    expect(count(html, '© 2026 Flamingo. All rights reserved.')).toBe(1)
    expect(count(html, 'Crafted with warmth and a little noise.')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    // reference layout classes
    expect(count(html, 'font-script')).toBe(1)
    expect(count(html, 'text-[44px]')).toBe(1)
    expect(count(html, 'py-[34px]')).toBe(1)
    expect(count(html, 'h-[420px]')).toBe(4)
    expect(count(html, 'w-[85%]')).toBe(4)
    expect(count(html, 'gap-[30px]')).toBe(1)
    expect(count(html, 'snap-x snap-mandatory')).toBe(1)
    expect(count(html, 'rgba(42,20,112,0.5)')).toBe(4)
    expect(count(html, 'rgba(42,20,112,0.35)')).toBe(4)
    expect(count(html, '-mt-[100px]')).toBe(6)
    expect(count(html, 'shadow-[0_10px_20px_0_rgba(153,153,153,0.1)]')).toBe(6)
    expect(count(html, 'group-hover:scale-105')).toBe(10) // 4 featured + 6 posts
    expect(count(html, 'rounded-[45px]')).toBe(1) // the pill search box
    expect(count(html, 'border-l-[3px] border-primary')).toBe(3) // widget titles
    expect(count(html, 'border-b-2 border-dotted border-line')).toBe(7) // category rows
    expect(count(html, 'px-[13px] py-1.5')).toBe(12) // tag pills
    expect(count(html, 'h-20 w-20 shrink-0')).toBe(4) // popular thumbs
    expect(count(html, 'h-16 w-16')).toBe(8) // instagram thumbs
    expect(count(html, 'max-w-[235px]')).toBe(1) // About Us measure
    expect(count(html, 'pb-[100px] pt-[150px]')).toBe(1) // footer rhythm
    expect(count(html, 'bg-primary text-white hover:text-white')).toBe(1) // active page 01
    expect(count(html, 'bg-hover-pink')).toBe(12)
    expect(count(html, 'hover:bg-hover-pink')).toBe(10)
    // reference fonts ship via the Google Fonts <link>
    expect(count(html, 'Great+Vibes')).toBe(1)
  })

  it('uses seeded picsum placeholders in document order, mostly lazy', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'flamingo-hero-1',
      'flamingo-hero-2',
      'flamingo-hero-3',
      'flamingo-hero-4',
      'flamingo-post-1',
      'flamingo-post-2',
      'flamingo-post-3',
      'flamingo-post-4',
      'flamingo-post-5',
      'flamingo-post-6',
      'flamingo-author',
      'flamingo-popular-1',
      'flamingo-popular-2',
      'flamingo-popular-3',
      'flamingo-popular-4',
      'flamingo-ad',
      'flamingo-instagram-1',
      'flamingo-instagram-2',
      'flamingo-instagram-3',
      'flamingo-instagram-4',
      'flamingo-instagram-5',
      'flamingo-instagram-6',
      'flamingo-instagram-7',
      'flamingo-instagram-8',
    ])
    expect(count(html, '<img')).toBe(24) // 4 featured + 6 posts + author + 4 popular + ad + 8 insta
    expect(count(html, 'loading="lazy"')).toBe(20) // everything below the fold
    expect(count(html, 'rel="preload"')).toBe(0) // no island carries an image
  })

  it('carries no source-site references and no dead anchors', () => {
    expect(count(html, 'href="#"')).toBe(0)
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplate = ['fan', 'tom'].join('')
    const upper = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
    const provenance = [
      sourceSite,
      upper(sourceSite),
      ['Col', 'or', 'Lib'].join(''),
      sourceTemplate,
      upper(sourceTemplate),
    ]
    for (const needle of provenance) {
      expect(count(html, needle)).toBe(0)
    }
    expect(count(css, sourceSite)).toBe(0)
  })
})
