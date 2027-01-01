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
 * scratch `glossy_census.mjs` / `glossy_probe2.mjs` /
 * `glossy_probe3.mjs` (counts printed 2026-12-28). NOTE: island state
 * ships collapsed — the dark class, the newsletter error/success lines
 * and the Sun glyph are absent from the export and asserted in the
 * island tests instead; only the two islands' SSR markup (the nav bar
 * with its CSS dropdown, the newsletter form) is in the HTML.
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
  let text = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
    text = html
      .replace(/<!--.*?-->/gs, '')
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
  }, 240_000)

  it('exports a static light page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Glossy — Megazine Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="bg-white font-sans text-body">')
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the navbar island's SSR'd bar
    expect(count(html, '<section')).toBe(4) // featured, editor, travel, fashion
    expect(count(html, '<h1')).toBe(0) // the reference ships none
    expect(count(html, '<h2')).toBe(0)
    expect(count(html, '<h3')).toBe(4) // the four section headings
    expect(count(html, '<h4')).toBe(21) // 17 post titles + 4 widget titles
    expect(count(html, '<article')).toBe(17) // 16 post cards + the video post
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the newsletter island's SSR form
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(2) // dark toggle + subscribe
    expect(count(html, '<ul')).toBe(6) // header, nav, stats, contact, links, socials
    expect(count(html, '</li>')).toBe(26) // 5+6+3+3+5+4 list items (17 bare, 9 classed)
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
    expect(count(html, 'undefined')).toBe(0)
    expect(/<html[^>]*class="[^"]*dark/.test(html)).toBe(false) // ships light
  })

  it('ships exactly two React islands, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, 'component-url="/_astro/')).toBe(2)
    expect(count(html, '&quot;name&quot;')).toBe(2)
    expect(html).toContain('{&quot;name&quot;:&quot;Navbar&quot;,&quot;value&quot;:true}')
    expect(html).toContain('{&quot;name&quot;:&quot;Newsletter&quot;,&quot;value&quot;:true}')
    // Navbar SSR: light mode, closed-state chrome, the CSS dropdown present.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-pressed')).toBe(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(html, 'invisible absolute top-full left-0')).toBe(1)
    expect(count(html, 'aria-expanded')).toBe(0) // the dropdown is pure CSS
    expect(count(html, 'Sun')).toBe(0) // the light-mode glyph is client-only
    // Newsletter SSR: the form with its placeholder, no validation state.
    expect(count(html, 'placeholder="Your Email Address"')).toBe(1)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'aria-describedby')).toBe(0)
    expect(count(html, 'Please enter a valid email address')).toBe(0)
    expect(count(html, 'Thank you for subscribing')).toBe(0)
  })

  it('renders the header-top bar and the six-entry navbar', () => {
    expect(count(html, 'md:[line-height:100px]')).toBe(1)
    expect(count(html, 'border-borderline')).toBe(5) // top bar, nav, footer, rule, toggle
    expect(count(html, 'h-[18px] w-[18px]')).toBe(9) // 5 header + 4 footer brand marks
    expect(count(html, 'Glossy.')).toBe(2) // header wordmark + About Us logo link
    expect(count(html, 'aria-label="Search"')).toBe(1)
    expect(html).toContain('>About<')
    expect(html).toContain('>Subscribe<')
    // Navbar: the six entries, Home active in the brand color, Blog's dropdown.
    expect(html).toContain('>Home<')
    expect(html).toContain('>Categories<')
    expect(html).toContain('>Archive<')
    expect(html).toContain('>Blog<')
    expect(html).toContain('>Latest news<')
    expect(html).toContain('>Contact us<')
    expect(count(html, 'text-brand')).toBe(63) // every coral link + the active item
    expect(count(html, 'Blog Details')).toBe(1)
    expect(count(html, 'h-9 w-9')).toBe(1) // the round dark toggle
  })

  it('renders the featured grid, editor picks, travel video and fashion blocks', () => {
    // Section order (regions): featured → editor → travel → fashion.
    const sections = [...html.matchAll(/<section[^>]*aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(sections).toEqual(['Featured posts', 'Editor Picks', 'Travel News', 'Fashion News'])
    const h3s = [...html.matchAll(/<h3[^>]*>([^<]*)<\/h3>/g)].map((m) => m[1])
    expect(h3s).toEqual(['Editor Picks', 'Travel News', 'Fashion News', 'Fashion News'])
    expect(count(html, 'after:bg-brand')).toBe(4) // the 70×2px underline, four headings
    // Featured grid: the 5/4/3 asymmetric split.
    expect(count(html, 'lg:col-span-5')).toBe(2) // featured large + travel side column
    expect(count(html, 'lg:col-span-4')).toBe(1)
    expect(count(html, 'lg:col-span-3')).toBe(1)
    expect(count(html, 'lg:col-span-6')).toBe(2) // editor featured + its rows column
    expect(count(html, 'lg:col-span-7')).toBe(1)
    // Editor Picks: two horizontal rows + the full-width ad banner.
    expect(count(html, 'sm:flex-row')).toBe(8) // 2 editor + 2 travel side + 4 latest
    expect(count(html, 'aria-label="Advertisement"')).toBe(1)
    expect(count(html, 'alt="Advertisement"')).toBe(1)
    expect(count(html, 'glossy-ad')).toBe(1)
    // Travel News: the blush band, the circular play link, the counts.
    expect(count(html, 'bg-blush')).toBe(1)
    expect(count(html, 'rounded-full border-2 border-white bg-white')).toBe(1)
    expect(count(html, 'aria-label="Play video"')).toBe(1)
    expect(count(html, 'hover:scale-110')).toBe(1)
    expect(count(html, 'h-[70px] w-[70px]')).toBe(1)
    expect(count(html, '>shoes<')).toBe(1)
    expect(count(html, 'March 15, 2019')).toBe(1)
    expect(count(html, '05 comment')).toBe(1)
    expect(count(html, '0 like')).toBe(1)
    expect(count(html, '1k view')).toBe(1)
    // Fashion News: the 3-card grid then the 4-row latest grid.
    expect(count(html, 'md:grid-cols-3')).toBe(2) // header-top grid + the card grid
    expect(count(html, 'md:grid-cols-2')).toBe(1)
    const h4s = [...html.matchAll(/<h4[^>]*>([^<]*)<\/h4>/g)].map((m) => m[1])
    expect(h4s[0]).toBe('Created face stars sixth forth fow')
    expect(h4s[7]).toBe('Wings beat forth across the morning')
    expect(h4s[20]).toBe('Newsletter')
    expect(count(html, 'Tours &amp; Travel')).toBe(2) // featured + editor featured
    expect(count(html, 'March 12, 2019')).toBe(16) // every date/author meta line
  })

  it('renders the four-widget footer with its credit, socials and newsletter', () => {
    expect(count(html, 'pt-[115px]')).toBe(1)
    for (const heading of ['About Us', 'Contact Info', 'Important Link', 'Newsletter']) {
      expect(count(html, `>${heading}<`)).toBe(1)
    }
    expect(count(html, 'Bearing fruitful shall fish fill creepeth')).toBe(1)
    expect(count(html, '2301 Morningview Lane, New York')).toBe(1)
    expect(count(html, '(+01) 123 456 7890')).toBe(1)
    expect(count(html, 'hello@glossy.example')).toBe(1)
    for (const link of [
      'WHMCS-bridge',
      'Search Domain',
      'My Account',
      'Shopping Cart',
      'Our Shop',
    ]) {
      expect(count(html, `>${link}<`)).toBe(1)
    }
    expect(count(html, 'Won’t greater earth')).toBe(1)
    // Bottom bar: © line with the brand heart + the Component Dock credit.
    expect(count(html, `© ${new Date().getFullYear()}`)).toBe(1)
    expect(count(html, 'All rights reserved | This template is made with')).toBe(1)
    expect(count(html, 'made with')).toBe(1)
    expect(text).toContain('made with by Component Dock')
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'Free React Templates')).toBe(0)
    // Footer socials: four brand marks after the newsletter widget.
    expect(count(html, 'aria-label="Dribbble"')).toBe(1)
    expect(count(html, 'aria-label="Linkedin"')).toBe(1)
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    const markers = [
      '<title>Glossy — Megazine Template</title>',
      'aria-label="Featured posts"',
      'glossy-featured-large',
      'Created face stars sixth forth fow',
      'aria-label="Editor Picks"',
      'A sixth star for the fourth morning',
      'aria-label="Advertisement"',
      'glossy-ad',
      'aria-label="Travel News"',
      'Wings beat forth across the morning',
      '05 comment',
      'Blessed night morning on the lake',
      'aria-label="Fashion News"',
      'Fowls of the air in the morning',
      'Created face of the stars',
      'About Us',
      'hello@glossy.example',
      'WHMCS-bridge',
      'Your Email Address',
      `© ${new Date().getFullYear()}`,
      'Component Dock',
    ]
    let previous = -1
    for (const marker of markers) {
      const at = html.indexOf(marker, previous + 1)
      expect(at, marker).toBeGreaterThan(previous)
      previous = at
    }

    const labels = [...html.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Facebook',
      'Twitter',
      'Instagram',
      'Skype',
      'Vimeo',
      'Search',
      'Main',
      'Toggle dark mode',
      'Featured posts',
      'Editor Picks',
      'Advertisement',
      'Travel News',
      'Play video',
      'Fashion News',
      'Subscribe',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Linkedin',
    ])

    // All imagery is seeded picsum, every <img> lazy, no island preloads.
    expect(count(html, '<img')).toBe(18)
    expect(count(html, 'picsum.photos/seed/')).toBe(18)
    expect(count(html, 'loading="lazy"')).toBe(18)
    expect(count(html, 'rel="preload"')).toBe(0)
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([^/]+)\//g)].map((m) => m[1])
    expect(seeds).toEqual([
      'glossy-featured-large',
      'glossy-featured-center',
      'glossy-featured-stack-1',
      'glossy-featured-stack-2',
      'glossy-editors-featured',
      'glossy-editors-row-1',
      'glossy-editors-row-2',
      'glossy-ad',
      'glossy-travel-video',
      'glossy-travel-side-1',
      'glossy-travel-side-2',
      'glossy-fashion-1',
      'glossy-fashion-2',
      'glossy-fashion-3',
      'glossy-latest-1',
      'glossy-latest-2',
      'glossy-latest-3',
      'glossy-latest-4',
    ])

    // Anchors: every internal target is #home, one external credit.
    expect(count(html, 'href="#home"')).toBe(63)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'id="home"')).toBe(1)

    // Geometry: 18 inline SVGs — 9 brand marks, 6 static lucide glyphs
    // (search, play, message, heart ×2, eye), 3 island lucide
    // (ChevronDown, Moon, Send); stroke on 9, solid fill on 11.
    expect(count(html, '<svg')).toBe(18)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(18)
    expect(count(html, 'stroke-width="2"')).toBe(9)
    expect(count(html, 'fill="currentColor"')).toBe(11)
    expect(count(html, 'fill="none"')).toBe(7)
    expect(count(html, '<path')).toBe(19)
    expect(count(html, '<circle')).toBe(2) // the search lens + the eye pupil
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(18) // every svg

    // Entities: two &amp; (the "Tours & Travel" categories), twelve
    // &quot; (two islands' opts JSON), one raw ©, no apostrophe entity.
    expect(count(html, '&amp;')).toBe(2)
    expect(count(html, '&quot;')).toBe(12)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)

    // Provenance stays out of the export entirely (the source design's
    // name and domain are asserted by the repo-level sweep, not written
    // into any app file — see docs/conventions.md).
    expect(count(html, 'surge.sh')).toBe(0)

    // External hosts: fonts, picsum, the credit and the SVG namespace.
    const hosts = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(hosts.sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
      'www.w3.org',
    ])
  })

  it('loads Josefin Sans + Open Sans from Google Fonts and compiles the tokens', () => {
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600;700&family=Open+Sans:wght@400;600;700&display=swap',
    )
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(css).not.toBe('')
    for (const token of [
      '--color-brand:#ff7a7f',
      '--color-heading:#33353b',
      '--color-body:#797979',
      '--color-blush:#fbf1f2',
      '--color-borderline:#e8edf1',
      '--color-inputborder:#f0e9ff',
      '--color-metagray:#999', // minified from #999999
      '--font-sans:"Open Sans"',
      '--font-display:"Josefin Sans"',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('.bg-blush')
    expect(css).toContain('.text-metagray')
    expect(css).toContain('.group-hover\\:text-brand')
    expect(css).toContain('placeholder\\:text-body')
    expect(css).toContain('text-\\[11px\\]')
    expect(css).toContain('max-w-\\[1200px\\]')
    expect(css).toContain('h-\\[70px\\]')
    expect(css).toContain('pt-\\[115px\\]')
    expect(css).toContain('min-w-\\[160px\\]')
    // The design ships no dark variant and no shared indigo/Inter.
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, 'dark\\:')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
  })
})
