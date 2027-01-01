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
 * scratch `rivulet_census.mjs` … `rivulet_probe5.mjs` (counts printed
 * 2026-12-28). NOTE: island state ships collapsed — the full-screen
 * menu, quotes 2/3 and the close toggle are absent from the export and
 * asserted in the island tests instead; only the two islands' SSR
 * markup (the header bar with its closed menu, testimonial 1 with its
 * three dots) is in the HTML.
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

  it('exports a static dark page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Rivulet — Photography Blog</title>')
    expect(count(html, 'localStorage')).toBe(0)
    expect(html).toContain('<body class="bg-navy font-sans text-white">')
    expect(html).toContain('name="description"')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(0) // the full-screen menu is client-only
    expect(count(html, '<section')).toBe(7) // hero + 5 posts + testimonials
    expect(count(html, '<h1')).toBe(1) // the hero headline
    expect(count(html, '<h2')).toBe(5) // the five post titles
    expect(count(html, '<h3')).toBe(0)
    expect(count(html, '<blockquote')).toBe(1) // testimonial 1
    expect(count(html, '<article')).toBe(0)
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<form')).toBe(0)
    expect(count(html, '<input')).toBe(0)
    expect(count(html, '<button')).toBe(6) // burger + prev/next + 3 dots
    expect(count(html, '<ul')).toBe(1) // the footer social list
    expect(count(html, '<li>')).toBe(4)
    // Two inline scripts (island loader + runtime polyfill), no external JS.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('ships exactly two React islands, client:load, with collapsed state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, 'component-url="/_astro/')).toBe(2)
    expect(count(html, '&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '&quot;name&quot;:&quot;Testimonials&quot;')).toBe(1)
    // Header SSR: burger present and closed, no menu panel.
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'aria-label="Menu"')).toBe(0)
    expect(count(html, 'aria-expanded')).toBe(1)
    expect(count(html, 'fixed inset-x-0 top-0 z-50')).toBe(1)
    expect(count(html, 'h-11 w-11')).toBe(1)
    // Testimonials SSR: quote 1, three dots, active first.
    expect(count(html, 'CHRISTIAN LINDHOLM')).toBe(1)
    expect(count(html, 'JAY-Z')).toBe(0) // quotes 2/3 are client-only
    expect(count(html, 'MIKE DAVISON')).toBe(0)
    expect(count(html, 'role="group"')).toBe(1)
    expect(count(html, 'aria-roledescription="carousel"')).toBe(1)
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'aria-current="false"')).toBe(2)
    expect(count(html, 'aria-label="Go to quote')).toBe(3)
    expect(count(html, 'text-[270px]')).toBe(1) // the giant quote glyph
  })

  it('renders the particle hero with its headline and scroll pill', () => {
    expect(count(html, 'aria-label="Hero"')).toBe(1)
    expect(count(html, 'animate-particle-drift')).toBe(22)
    expect(count(html, 'animate-scroll-bounce')).toBe(1)
    expect(count(html, 'role="img"')).toBe(1)
    expect(count(html, 'aria-label="Scroll down"')).toBe(1)
    expect(count(html, 'h-[60px] w-[35px]')).toBe(1)
    expect(count(html, 'max-w-[870px]')).toBe(1)
    expect(html).toContain('DESIGNER. PHOTOGRAPHER. BLOGGER.')
    expect(html).toContain('you recognized yourself as a friend')
  })

  it('renders the five full-screen post sections with their actions', () => {
    expect(count(html, 'min-h-screen')).toBe(6) // hero + five posts
    expect(count(html, 'bg-cover bg-fixed bg-center')).toBe(5)
    expect(count(html, 'background-image: url(https://picsum.photos')).toBe(5)
    expect(count(html, 'bg-overlay/70')).toBe(5)
    expect(count(html, 'November 19, 2017')).toBe(5)
    expect(count(html, 'READ MORE')).toBe(5)
    expect(count(html, 'WATCH VIDEO')).toBe(2) // only the two video posts
    expect(count(html, 'tracking-wide">')).toBe(5) // the date line, five sections
    expect(count(html, 'tracking-wide text-white/80')).toBe(5) // the categories line
  })

  it('renders the footer with its credit, socials and back-to-top control', () => {
    expect(count(html, 'bg-footer')).toBe(1)
    expect(count(html, 'h-14 w-14 border-[10px] border-white')).toBe(1)
    expect(count(html, 'bg-sky-500')).toBe(2) // header island + footer droplet
    expect(html).toContain(
      `© ${new Date().getFullYear()} All rights reserved | This template is made with <svg`,
    )
    expect(html).toContain('</svg> by <a href="https://www.componentdock.com/"')
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(1)
    expect(count(html, 'componentdock.com')).toBe(1)
    expect(count(html, 'right-5 bottom-5')).toBe(1)
    expect(count(html, 'aria-label="Back to top"')).toBe(1)
    expect(count(html, 'inline h-3.5 w-3.5 text-accent')).toBe(1)
    expect(count(html, 'animate-heart-pulse')).toBe(1)
    expect(text).toContain('made with by Component Dock')
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order, the aria-label profile and seeded imagery', () => {
    const markers = [
      'Rivulet — Photography Blog',
      'DESIGNER. PHOTOGRAPHER. BLOGGER.',
      'you recognized yourself as a friend',
      'November 19, 2017',
      'Photography / 5 Comments',
      'Start by doing what&#39;s necessary then do what&#39;s possible',
      'READ MORE',
      'Video / 2 Comments',
      'Positive anything is better than negative nothing',
      'WATCH VIDEO',
      'Design / 8 Comments',
      'Trust in dreams for in them is hidden the gate to eternity',
      'Video / 3 Comments',
      'If you can design one thing you can design everything',
      'Books / 6 Comments',
      'A camel is a horse designed by a committee',
      'CHRISTIAN LINDHOLM',
      'All rights reserved',
      'Component Dock',
    ]
    expect(text.indexOf('Rivulet — Photography Blog')).toBe(1) // the title, first in the text
    let previous = -1
    for (const marker of markers) {
      const at = text.indexOf(marker, previous + 1)
      expect(at, marker).toBeGreaterThan(previous)
      previous = at
    }

    const labels = [...html.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])
    expect(labels).toEqual([
      'Rivulet home',
      'Open menu',
      'Hero',
      'Scroll down',
      "Start by doing what's necessary then do what's possible",
      'Positive anything is better than negative nothing',
      'Trust in dreams for in them is hidden the gate to eternity',
      'If you can design one thing you can design everything',
      'A camel is a horse designed by a committee',
      'Testimonials',
      'Testimonial quotes',
      'Previous quote',
      'Go to quote 1',
      'Go to quote 2',
      'Go to quote 3',
      'Next quote',
      'Rivulet footer logo',
      'Twitter',
      'Linkedin',
      'Dribbble',
      'Instagram',
      'Back to top',
    ])

    // All imagery is seeded picsum backgrounds — no <img> ships at all.
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos/seed/')).toBe(5)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    const seeds = [...html.matchAll(/picsum\.photos\/seed\/([^/]+)\//g)].map((m) => m[1])
    expect(seeds).toEqual([
      'rivulet-post-1',
      'rivulet-post-2',
      'rivulet-post-3',
      'rivulet-post-4',
      'rivulet-post-5',
    ])

    // Anchors: every internal target is #home, one external credit.
    expect(count(html, 'href="#home"')).toBe(14) // logo + 5×2 actions + footer chrome
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'id="home"')).toBe(1)

    // Geometry: 18 inline SVGs — 9 static glyphs (5 arrows + 2 plays +
    // arrow-up + heart), 4 brand marks, 2 droplets, 3 island lucide;
    // stroke on 12, fill on 9.
    expect(count(html, '<svg')).toBe(18)
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(18)
    expect(count(html, 'stroke-width="2"')).toBe(12)
    expect(count(html, 'fill="currentColor"')).toBe(9)
    expect(count(html, 'fill="none"')).toBe(9)
    expect(count(html, '<path')).toBe(26)
    expect(count(html, '<circle')).toBe(0)
    expect(count(html, '<rect')).toBe(0)
    expect(count(html, 'aria-hidden="true"')).toBe(25) // 16 svgs + 2 droplets + 6 overlays/particles + the glyph

    // Entities: no &amp; (no ampersands in the copy), fourteen &quot;
    // (two islands' opts JSON + the quote's "wow"), two &#39; (the one
    // double-apostrophised post title), one raw ©.
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&quot;')).toBe(14)
    expect(count(html, '&#39;')).toBe(2)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, '“')).toBe(1)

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

  it('loads Montserrat + PT Serif from Google Fonts and compiles the tokens', () => {
    expect(html).toContain(
      'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&family=PT+Serif:ital,wght@0,400;0,700;1,400&display=swap',
    )
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(css).not.toBe('')
    for (const token of [
      '--color-navy:#2b3344',
      '--color-overlay:#343451',
      '--color-footer:#191919',
      '--color-quote:#3b455b',
      '--color-muted:#757b88',
      '--color-accent:#e76f7d',
      '--font-sans:"Montserrat"',
      '--font-serif:"PT Serif"',
    ]) {
      expect(css, token).toContain(token)
    }
    // The three keyframes compile as utilities and as @keyframes.
    expect(count(css, 'particle-drift')).toBe(5)
    expect(count(css, 'heart-pulse')).toBe(5)
    expect(count(css, 'scroll-bounce')).toBe(5)
    expect(css).toContain('.bg-navy')
    expect(css).toContain('.text-quote')
    expect(css).toContain('.bg-fixed')
    expect(css).toContain('text-\\[270px\\]')
    expect(css).toContain('max-w-\\[870px\\]')
    expect(css).toContain('rounded-\\[25px\\]')
    expect(css).toContain('z-\\[-1\\]')
    // The design ships no dark mode and no shared indigo/Inter.
    expect(count(css, ':where(.dark')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, 'Inter')).toBe(0)
  })
})
