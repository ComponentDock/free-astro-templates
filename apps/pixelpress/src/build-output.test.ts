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
 * scratch `pixelpress_census.mjs` (counts printed 2026-12-28). NOTE:
 * island state ships collapsed — the mobile menu block, the video
 * modal, the newsletter error/success lines and the second hero slide
 * are absent from the export and asserted in the island tests instead;
 * only the five islands' SSR markup (closed desktop nav, slide 1, full
 * blog band, video caption, newsletter form) is in the HTML.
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
    expect(html).toContain('<title>Pixelpress — Gaming Blog Template</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
    expect(html).toContain('<body class="bg-white font-sans text-[#111]">')
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(html, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(1) // the island's SSR'd desktop bar (mobile is client-only)
    expect(count(html, '<section')).toBe(6) // hero, intro, blog, video, featured, newsletter
    expect(count(html, '<article')).toBe(6) // 3 teasers + 3 blog cards
    expect(count(html, '<aside')).toBe(1) // the blog sidebar
    expect(count(html, '<h1')).toBe(0) // the reference ships none
    expect(count(html, '<h2')).toBe(4) // hero, latest news, video, newsletter
    expect(count(html, '<h3')).toBe(7) // 3 teasers + 3 cards + featured
    expect(count(html, '<h4')).toBe(2) // trending + categories
    expect(count(html, '<h5')).toBe(4) // trending titles
    expect(count(html, '<h6')).toBe(0)
    expect(count(html, '<form')).toBe(1) // newsletter island SSR
    expect(count(html, '<input')).toBe(1)
    expect(count(html, '<button')).toBe(9) // prev, next, burger, 4 filters, play, subscribe
    expect(count(html, '<ul')).toBe(8)
    expect(count(html, '</li>')).toBe(35)
    expect(count(html, '<script')).toBe(2) // island hydration + inlined script
    expect(count(html, '<style')).toBe(1)
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly five client:load islands with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(5)
    expect(count(html, 'client="load"')).toBe(5)
    expect(count(html, 'props="{}"')).toBe(5)
    for (const name of ['Header', 'HeroSlider', 'BlogSection', 'VideoPromo', 'Newsletter']) {
      expect(html).toContain(`&quot;name&quot;:&quot;${name}&quot;`)
    }
    // collapsed island state
    expect(html).toContain('aria-label="Open menu"')
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(html).toContain('aria-invalid="false"')
    expect(count(html, 'aria-invalid')).toBe(1)
    expect(count(html, 'pixelpress-hero-2')).toBe(0) // slide 2 is client-only
    expect(count(html, 'youtube')).toBe(0) // the iframe ships only in the modal
    expect(html).toContain('placeholder="ENTER YOUR E-MAIL"')
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(html, 'Game Single')).toBe(1) // the desktop CSS dropdown
    expect(html).toContain('aria-roledescription="carousel"')
  })

  it('renders the reference content and band order', () => {
    // band order: hero → intro → blog → video → featured → newsletter
    const order = [
      'data-slide="pixelpress-hero-1"',
      'intro-section',
      'id="latest-news"',
      'intro-video-section',
      'featured-section',
      'newsletter-section',
      'footer-section',
    ].map((needle) => html.indexOf(needle))
    expect(order.every((index) => index >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)

    expect(count(html, 'Game on!')).toBe(1)
    expect(count(html, 'Latest News')).toBe(1)
    expect(count(html, 'Promo video of the game')).toBe(1)
    expect(count(html, 'Subscribe to our newsletter')).toBe(1)
    expect(count(html, 'The game you&#39;ve been waiting for is out now')).toBe(1)
    expect(count(html, 'Trending')).toBe(1)
    expect(count(html, '>categories<')).toBe(1)
    expect(count(html, 'Follow us:')).toBe(1)
    expect(count(html, 'Login / Register')).toBe(1)
    expect(count(html, 'Previous slide')).toBe(1)
    expect(count(html, 'Next slide')).toBe(1)
    expect(count(html, 'Play promo video')).toBe(1)
    expect(count(html, 'Read More')).toBe(8) // hero CTA + 3 teasers + 3 cards + featured
    expect(count(html, 'Racing')).toBe(1)
    expect(count(html, 'after:bg-magenta')).toBe(2) // Home marker + active filter
    expect(count(html, 'site-btn')).toBe(2) // hero CTA + subscribe
    expect(count(html, 'hero-anim')).toBe(3)
    expect(count(html, 'bg-navy')).toBe(2)
    expect(count(html, 'bg-deep-purple')).toBe(2)
    expect(count(html, 'linear-gradient(45deg')).toBe(1)
    expect(count(html, 'h-[921px]')).toBe(1)
    expect(count(html, 'h-[757px]')).toBe(1)
  })

  it('uses seeded picsum placeholders in document order, all lazy', () => {
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([a-z0-9-]+)/g)].map((m) => m[1])
    expect(seeds).toEqual([
      'pixelpress-hero-1',
      'pixelpress-blog-1',
      'pixelpress-blog-2',
      'pixelpress-blog-3',
      'pixelpress-trend-1',
      'pixelpress-trend-2',
      'pixelpress-trend-3',
      'pixelpress-trend-4',
      'pixelpress-video',
      'pixelpress-featured',
      'pixelpress-featured',
    ])
    expect(count(html, '<img')).toBe(7)
    expect(count(html, 'loading="lazy"')).toBe(7)
    expect(count(html, 'rel="preload"')).toBe(0)
  })

  it('normalizes dead anchors to #home and credits Component Dock once', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, '#home')).toBe(48)
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(1)
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(html).toContain('More templates at <a')
    expect(
      count(html, `Copyright © ${new Date().getFullYear()} Pixelpress — Game news template`),
    ).toBe(1)
  })

  it('carries the exact aria-label profile', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Pinterest',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
      'Main',
      'Open menu',
      'Hero slides',
      'Previous slide',
      'Next slide',
      'Play promo video',
      'Email address',
      'Pinterest',
      'Facebook',
      'Twitter',
      'Dribbble',
      'Behance',
    ])
  })

  it('recreates the icon geometry inline with no external hosts beyond the allow-list', () => {
    expect(count(html, '<svg')).toBe(22)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(22)
    expect(count(html, 'stroke-width="2"')).toBe(12)
    expect(count(html, 'fill="currentColor"')).toBe(10)
    expect(count(html, 'fill="none"')).toBe(12)
    expect(count(html, '<path')).toBe(32)
    expect(count(html, '<circle')).toBe(0)
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(26)
    expect(count(html, '&amp;')).toBe(1) // "Gaming Tips & Tricks"
    expect(count(html, '&#39;')).toBe(1) // the featured headline
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '©')).toBe(1)

    const hosts = [...new Set([...html.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1]))]
    expect(hosts.sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
      'www.w3.org',
    ])
    expect(count(html, 'fonts.googleapis.com')).toBe(2) // 1 preconnect + the stylesheet
    expect(count(html, 'fonts.gstatic.com')).toBe(1) // 1 preconnect
    expect(html).toContain('family=Roboto:ital,wght@0,400;0,500;0,700;1,400;1,700&display=swap')
  })

  it('compiles the app tokens, the site-btn signature and the hero keyframes', () => {
    expect(css).toContain('--color-magenta:#b01ba5')
    expect(css).toContain('--color-magenta-bright:#c313b7')
    expect(css).toContain('--color-navy:#081624')
    expect(css).toContain('--color-deep-purple:#0c062e')
    expect(css).toContain('--color-muted:#68647d')
    expect(css).toContain('--color-ink:#251e2f')
    expect(css).toContain('--font-sans:"Roboto"')
    expect(css).toContain('.site-btn')
    expect(css).toContain('9px 10px #b01ba5') // the offset block (rgba glow minified)
    expect(css).toContain('@keyframes hero-rise')
    expect(css).toContain('.hero-anim')
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
  })
})
