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
 * Every needle below was pre-measured against the real export with the
 * scratch `marginalia_needles.mjs` (counts printed 2026-12-27). NOTE: the
 * Navbar island ships collapsed state — the search strip (`aria-label="Search"`,
 * `placeholder="Search..."`) and the mobile panel (`aria-label="Mobile"`)
 * are absent from the export and asserted in `Navbar.test.tsx` instead;
 * only the island's SSR markup (trigger buttons, wordmark, `aria-expanded="false"`)
 * is in the HTML.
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

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Marginalia — Blog Template</title>')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('name="description"')
    expect(html).toContain('monochrome editorial personal blog template')
  })

  it('ships exactly one React island, client:load', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    // SSR markup of the island is in the export...
    expect(html).toContain('aria-label="Open search"')
    expect(html).toContain('aria-label="Toggle dark mode"')
    expect(html).toContain('aria-label="Open menu"')
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'tracking-[0.35em]')).toBe(2) // navbar + footer wordmarks
    // ...while the search strip and the mobile panel are island state.
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'aria-label="Search"')).toBe(0)
    expect(count(html, 'placeholder="Search..."')).toBe(0)
    expect(count(html, 'aria-label="Close search"')).toBe(0)
  })

  it('renders the dark hero with the serif-italic accent headline', () => {
    expect(html).toContain('min-h-[90vh]')
    expect(html).toContain('bg-charcoal/60')
    expect(html).toContain('My personal journey for')
    expect(html).toContain('>inspiration</em>')
    expect(html).toContain('font-serif italic')
    expect(html).toContain('Rocky cave mouth overlooking mountains at dusk')
    // No CTA button in the hero (matches the reference screenshot).
    expect(count(html, 'aria-label="Back to top"')).toBe(1) // rail only, not a hero button
  })

  it('renders the four alternating post cards with meta, tags and counts', () => {
    expect(count(html, 'seed/marginalia-post-')).toBe(4)
    expect(html).toContain('A midday swim for quiet thoughts')
    expect(html).toContain('Some of my favorite moments of the year')
    expect(html).toContain('Notes from a long walk in the hills')
    expect(html).toContain('Finding light in the low season')
    expect(html).toContain('CLEAR, NATURE')
    expect(html).toContain('MEMORIES, OUTDOORS')
    expect(html).toContain('HIKING, SILENCE')
    expect(html).toContain('WINTER, HOMEBODY')
    expect(html).toContain('November 23, 2016')
    expect(html).toContain('by mara')
    expect(count(html, '>9<')).toBe(1)
    expect(count(html, '>14<')).toBe(1)
    expect(count(html, '>6<')).toBe(1)
    expect(count(html, '>3<')).toBe(1)
    // Cards 2 and 4 are mirrored (photo right / text left).
    expect(count(html, 'md:order-2')).toBe(2)
    expect(count(html, 'md:order-1')).toBe(2)
  })

  it('renders the fixed share rail with labelled social links', () => {
    expect(count(html, 'aria-label="Share"')).toBe(1)
    expect(count(html, 'aria-label="Share on ')).toBe(4)
    expect(count(html, 'aria-label="Back to top"')).toBe(1)
  })

  it('renders the footer with nav, socials, copyright and the credit line', () => {
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '>Marginalia</a>')).toBe(2) // navbar wordmark + footer wordmark
    expect(html).toContain('Copyright © 2026 Marginalia. All rights reserved.')
    expect(html).toContain('aria-label="Footer social links"')
    expect(html).toContain('More templates at')
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(html).toContain('>Component Dock<')
    // The source's own credit line is never reproduced.
    expect(html).not.toContain('Free React Templates')
  })

  it('keeps section order and placeholder imagery', () => {
    const markers = [
      'aria-label="Open search"',
      '<main',
      'Rocky cave mouth overlooking mountains at dusk',
      'A midday swim for quiet thoughts',
      'aria-label="Share"',
      '<footer',
    ]
    let previous = -1
    for (const marker of markers) {
      const at = html.indexOf(marker)
      expect(at, `marker ${marker}`).toBeGreaterThan(previous)
      previous = at
    }
    // All imagery is seeded picsum: 5 occurrences (hero 1 + posts 4).
    expect(count(html, 'picsum.photos/seed/')).toBe(5)
    expect(count(html, 'seed/marginalia-')).toBe(5)
    expect(count(html, 'seed/marginalia-hero')).toBe(1)
  })

  it('generates the design tokens into the stylesheet', () => {
    expect(css).not.toBe('')
    // NOTE: the minifier shortens #222222 to #222 — assert the emitted form.
    for (const token of [
      '--color-charcoal:#141414',
      '--color-ink:#222',
      '--color-meta:#9b9b9b',
      '--color-description:#6b6b6b',
    ]) {
      expect(css, token).toContain(token)
    }
    expect(css).toContain('--font-sans:"Montserrat"')
    expect(css).toContain('--font-serif:"Playfair Display"')
    expect(css).toContain('scroll-behavior:smooth')
    expect(count(css, ':where(.dark,.dark *)')).toBe(6)
  })

  it('loads Montserrat and Playfair Display from Google Fonts', () => {
    expect(html).toContain('family=Montserrat:wght@200;300;400;600')
    expect(html).toContain('family=Playfair+Display:ital,wght@1,400;1,500')
    expect(html).toContain('fonts.googleapis.com')
    expect(count(html, 'preconnect')).toBe(2)
  })
})
