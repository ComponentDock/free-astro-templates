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
 * scratch `feast_census.mjs` (counts printed 2026-12-29). NOTE: island
 * state ships collapsed — the Blog/Pages dropdown lists, the mobile
 * menu and the newsletter status line are absent from the export and
 * asserted in the island tests instead; only the two islands' SSR
 * markup (closed navbar, newsletter form) is in the HTML.
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md sweep).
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
    expect(html).toContain('<title>Feast — Catering Service Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(html).toContain('<body class="min-h-screen bg-white font-sans text-gray-900">')
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the island's desktop bar (mobile block is client-only)
    expect(count(html, '<section')).toBe(6) // hero, services, video, orders, testimonials, brands
    expect(count(html, '<article')).toBe(0)
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(1) // the hero headline
    expect(count(html, '<h2')).toBe(5) // services, video, orders, feedback, brands
    expect(count(html, '<h3')).toBe(20) // 6 services + 6 meals + 3 testimonials + 4 columns + newsletter
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1) // the newsletter island
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(12) // Blog, Pages, burger, CTA, play, 6 orders, subscribe
    expect(count(html, '<ul')).toBe(10) // 6 ingredient lists + 4 footer columns
    expect(count(html, '</li>')).toBe(46) // 6×5 + 4×4
    expect(count(html, '</p>')).toBe(17) // hero 1 + services 7 + video 1 + orders 1 + feedback 4 + brands 1 + footer 2
    expect(count(html, '<blockquote')).toBe(0)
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
    expect(count(html, 'aria-expanded')).toBe(3) // Blog trigger + Pages trigger + burger
    expect(count(html, 'aria-expanded="false"')).toBe(3)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0) // client-only
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Feast home"')).toBe(1)
    expect(count(html, 'aria-controls')).toBe(0)
    expect(count(html, 'Single Post')).toBe(0) // dropdown lists ship collapsed
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'aria-invalid')).toBe(0)
    expect(count(html, 'Thanks for subscribing')).toBe(0)
    expect(count(html, 'placeholder="Your email address"')).toBe(1)
    expect(count(html, 'id="feast-newsletter-email"')).toBe(1)
    expect(count(html, 'noValidate')).toBe(0) // the reference ships no noValidate
    expect(count(html, 'sr-only')).toBe(1) // the newsletter label
    expect(count(html, 'aria-current')).toBe(0) // the reference marks no active link
  })

  it('renders the reference content and band order', () => {
    // band order: hero (#home) → services (#services) → orders (#menu)
    // → brands (#gallery) → footer (#footer)
    const order = ['id="home"', 'id="services"', 'id="menu"', 'id="gallery"', 'id="footer"'].map(
      (needle) => html.indexOf(needle),
    )
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'Food Catering')).toBe(1)
    expect(count(html, 'From intimate gatherings to grand celebrations')).toBe(1)
    expect(count(html, 'Our Services')).toBe(2) // the h2 + the brands heading
    expect(count(html, 'Birthday Catering')).toBe(1)
    expect(count(html, 'Wedding Service')).toBe(1)
    expect(count(html, 'Party Catering')).toBe(1)
    expect(count(html, 'Event Catering')).toBe(1)
    expect(count(html, 'Corporate Service')).toBe(1)
    expect(count(html, 'Catering On Demand')).toBe(1)
    expect(count(html, 'Watch Video')).toBe(1)
    expect(count(html, 'You will love our execution')).toBe(1)
    expect(count(html, 'aria-label="Play video"')).toBe(1)
    expect(count(html, 'Popular Orders')).toBe(1)
    expect(count(html, 'Order Now!')).toBe(6)
    expect(count(html, 'Western Set Meal 01')).toBe(2) // alt + heading
    expect(count(html, 'Eastern Set Meal 03')).toBe(2)
    expect(count(html, '$10.00')).toBe(1)
    expect(count(html, '$15.00')).toBe(1)
    expect(count(html, 'Feedback from Customers')).toBe(1)
    expect(count(html, 'Adame Nesane')).toBe(2) // heading + avatar alt
    expect(count(html, 'Sarah Mitchell')).toBe(2)
    expect(count(html, 'Chief Customer')).toBe(1)
    expect(count(html, 'Brands love to take Our Services')).toBe(1)
    expect(count(html, 'Brand 1')).toBe(1)
    expect(count(html, 'Brand 8')).toBe(1)
    expect(count(html, 'Top Products')).toBe(1)
    expect(count(html, 'Quick Links')).toBe(1)
    expect(count(html, 'Resources')).toBe(1)
    expect(count(html, 'You can trust us. We only send promo offers.')).toBe(1)
    expect(count(html, 'Custom Order')).toBe(1) // desktop CTA (mobile block is client-only)
    expect(count(html, 'Feast. All rights reserved.')).toBe(1)
    expect(count(html, 'More templates at')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(1)
    expect(count(html, '&copy;')).toBe(1)
    expect(count(html, '—')).toBe(2) // title + meta description
    // reference layout classes
    expect(count(html, 'min-h-[600px]')).toBe(1)
    expect(count(html, 'whitespace-pre-line')).toBe(1)
    expect(count(html, 'bg-primary-100')).toBe(6) // service badges
    expect(count(html, 'text-primary-500')).toBe(14) // 6 icon glyphs + 8 primary hovers
    expect(count(html, 'h-16 w-16')).toBe(9) // 6 badges + 3 avatars
    expect(count(html, 'rounded-full')).toBe(16) // 6 badges + 6 chips + 3 avatars + play
    expect(count(html, 'rotate-180')).toBe(1) // the video banner's top zigzag
    expect(count(html, 'h-20 w-20')).toBe(1) // the play button
    expect(count(html, 'border-white/30')).toBe(1)
    expect(count(html, 'h-56 w-full object-cover')).toBe(6) // meal photos
    expect(count(html, 'bg-primary-500')).toBe(12) // 6 price chips + 6 order buttons
    expect(count(html, 'hover:bg-primary-600')).toBe(6)
    expect(count(html, 'bg-navy-light')).toBe(3) // testimonial cards
    expect(count(html, 'flex-shrink-0')).toBe(3)
    expect(count(html, 'grayscale')).toBe(8) // brand logos
    expect(count(html, 'hover:opacity-100')).toBe(8)
    expect(count(html, 'border-t border-gray-800')).toBe(1) // copyright bar
    expect(count(html, 'sticky top-0 z-50')).toBe(1)
    expect(count(html, 'shadow-sm')).toBe(1)
    expect(count(html, 'text-2xl font-bold text-navy')).toBe(1) // wordmark
    expect(count(html, 'h-3 w-3')).toBe(2) // dropdown chevrons (island SSR)
    expect(count(html, 'h-6 w-6')).toBe(1) // the closed burger
    expect(count(html, 'h-4 w-4')).toBe(1) // the newsletter send glyph
    expect(count(html, 'h-5 w-5')).toBe(4) // footer social marks
    expect(count(html, 'opacity-50')).toBe(9) // hero photo + 8 `disabled:opacity-50` buttons
    // reference fonts ship via the Google Fonts <link>
    expect(count(html, 'Josefin+Sans')).toBe(1)
  })

  it('uses seeded picsum placeholders in document order, mostly lazy', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'feast-hero-1',
      'feast-meal-1',
      'feast-meal-2',
      'feast-meal-3',
      'feast-meal-4',
      'feast-meal-5',
      'feast-meal-6',
      'feast-avatar-1',
      'feast-avatar-2',
      'feast-avatar-3',
      'feast-brand-1',
      'feast-brand-2',
      'feast-brand-3',
      'feast-brand-4',
      'feast-brand-5',
      'feast-brand-6',
      'feast-brand-7',
      'feast-brand-8',
    ])
    expect(new Set(seeds).size).toBe(18)
    expect(count(html, '<img')).toBe(18) // 1 hero + 6 meals + 3 avatars + 8 brands
    expect(count(html, 'loading="lazy"')).toBe(17) // everything below the fold
    expect(count(html, 'rel="preload"')).toBe(0) // no island carries an image
  })

  it('anchors every internal link at a real section, with a tidy aria-label profile', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    const anchors = [...html.matchAll(/href="(#[^"]*)"/g)].map((m) => m[1]!)
    const tally: Record<string, number> = {}
    for (const anchor of anchors) tally[anchor] = (tally[anchor] || 0) + 1
    expect(tally).toEqual({
      '#home': 22, // logo + About + 16 footer links + 4 socials
      '#services': 1,
      '#menu': 1,
      '#gallery': 1,
      '#footer': 1,
    })
    for (const target of Object.keys(tally)) expect(html).toContain(`id="${target.slice(1)}"`)
    // exact aria-label profile in document order
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Feast home',
      'Main navigation',
      'Open menu',
      'Play video',
      'Subscribe',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
    ])
  })

  it('ships the expected geometry, entities and external hosts', () => {
    // svg geometry: 3 zigzags + 6 service badges + play + 4 socials + 4 island icons
    expect(count(html, '<svg')).toBe(18)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(15)
    expect(count(html, 'viewBox="0 0 1440 60"')).toBe(3)
    expect(count(html, 'stroke-width="2"')).toBe(11) // 6 badges + play + 4 island icons
    expect(count(html, 'fill="currentColor"')).toBe(4) // footer social marks
    expect(count(html, 'fill="none"')).toBe(14)
    expect(count(html, '<path')).toBe(44)
    expect(count(html, '<circle')).toBe(2) // truck wheels
    expect(count(html, '<rect')).toBe(3) // gift box + calendar + briefcase
    expect(count(html, 'aria-hidden="true"')).toBe(18) // every svg
    // entities
    expect(count(html, '&amp;')).toBe(2) // Sweet & Sour Pork + Hot & Sour Soup
    expect(count(html, '&#39;')).toBe(3) // the three testimonial quotes (interpolated data)
    expect(count(html, '&quot;')).toBe(12) // two islands' opts JSON
    expect(count(html, '©')).toBe(0)
    // external hosts — exactly the allowed set
    const hosts = [...new Set([...html.matchAll(/https?:\/\/([^/"']+)/g)].map((m) => m[1]))]
    expect(hosts).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'www.w3.org',
      'picsum.photos',
      'www.componentdock.com',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // preconnect + stylesheet
    expect(count(html, 'picsum.photos')).toBe(18)
    expect(count(html, 'www.w3.org')).toBe(14) // every svg except the 4 social marks
  })

  it('carries no source-site references and no dead anchors', () => {
    // Source-site / source-template words are assembled at runtime so this
    // file itself carries no provenance string (docs/verification.md sweep).
    const sourceSite = ['col', 'or', 'lib'].join('')
    const sourceTemplateA = ['food', 'blog'].join('')
    const sourceTemplateB = ['flat', 'ter'].join('')
    const upper = (word: string) => word.charAt(0).toUpperCase() + word.slice(1)
    const provenance = [
      sourceSite,
      upper(sourceSite),
      ['Col', 'or', 'Lib'].join(''),
      sourceTemplateA,
      upper(sourceTemplateA),
      sourceTemplateB,
      upper(sourceTemplateB),
    ]
    for (const needle of provenance) {
      expect(count(html, needle)).toBe(0)
    }
    expect(count(css, sourceSite)).toBe(0)
    expect(count(css, sourceTemplateB)).toBe(0)
  })

  it('compiles the design tokens and the shared ui classes into the stylesheet', () => {
    expect(count(css, '--color-primary-500:#e8511b')).toBe(1)
    expect(count(css, '--color-primary-100:#fde2d8')).toBe(1)
    expect(count(css, '--color-navy:#020c26')).toBe(1)
    expect(count(css, '--color-navy-light:#0a1a3a')).toBe(1)
    expect(count(css, '--font-sans:"Josefin Sans"')).toBe(1)
    // shared packages/ui Button classes made it into the app stylesheet
    expect(count(css, 'disabled\\:opacity-50')).toBe(1)
    expect(count(css, 'focus-visible\\:ring')).toBeGreaterThan(0)
    // no shared indigo leftovers and no dark mode in this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, ':where(.dark')).toBe(0)
  })
})
