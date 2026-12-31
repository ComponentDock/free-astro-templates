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
 * scratch `_vellum_census.mjs` script (counts printed 2026-12-31,
 * iteration 235).
 * NOTE: island state ships collapsed — the Navbar's mobile menu is
 * absent (it mounts on toggle), the hamburger shows "Open menu" with
 * `aria-expanded="false"`, and the header ships `bg-coal` (the
 * `bg-white shadow-md` scrolled state is client-only). There is NO
 * form or input in this design, and no island carries an image, so
 * there are ZERO `rel="preload"` links; all ten seeded photos are
 * static and none are lazy. The two `&amp;` in the export are the
 * footer's escaped `[&_a]` arbitrary-variant class names — the font
 * URL itself ships unescaped.
 *
 * Source-site / source-template words are assembled at runtime so this
 * file itself carries no provenance string (docs/verification.md
 * sweep), and the sweep covers filenames AND file contents.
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
const sourceName = ['Rea', 'dit'].join('')

let html = ''
let css = ''

beforeAll(() => {
  buildOnce()
  html = readFileSync(distHtml, 'utf8')
  const cssFile = readdirSync(path.join(appDir, 'dist', '_astro')).find((f) => f.endsWith('.css'))
  expect(cssFile, 'one bundled stylesheet').toBeTruthy()
  css = readFileSync(path.join(appDir, 'dist', '_astro', cssFile!), 'utf8')
}, 240_000)

describe('build output (dist/index.html)', () => {
  it('carries the document shell', () => {
    expect(count(html, '<!DOCTYPE html>')).toBe(1)
    expect(count(html, '<html lang="en">')).toBe(1)
    expect(count(html, '<title>Vellum — Blog Template</title>')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Vellum — a clean blog template with a gradient hero, split image/text article list, pagination and a four-column footer. Built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    expect(count(html, '&amp;')).toBe(2) // the footer's two escaped [&_a] class names
    expect(count(html, 'id="top"')).toBe(1) // the hero section
    expect(count(html, 'id="main"')).toBe(1)
    expect(count(html, 'id="blog"')).toBe(1)
    expect(count(html, 'Skip to main content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1) // the skip link only
    expect(count(html, 'localStorage')).toBe(0)
    expect(count(html, 'undefined')).toBe(0)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      '<header',
      'aria-label="Welcome"', // hero
      'Hello! Welcome to',
      'aria-label="Blog"', // the nine-entry list
      'aria-label="Pagination"',
      '<footer',
      'https://www.componentdock.com/',
    ]
    let previous = -1
    for (const marker of order) {
      const at = html.indexOf(marker)
      expect(at, marker).toBeGreaterThan(previous)
      previous = at
    }
  })

  it('ships the measured landmark and heading structure', () => {
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main navigation + pagination
    expect(count(html, '<section')).toBe(2) // Welcome + Blog
    expect(count(html, '<article')).toBe(9) // the nine blog entries
    expect(count(html, '<aside')).toBe(0)
    expect(count(html, '<h1')).toBe(1) // the hero headline
    expect(count(html, '<h2')).toBe(14) // hero subheading + 9 titles + 4 footer headings
    expect(count(html, '<h3')).toBe(0)
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured form, list, script and image counts', () => {
    expect(count(html, '<form')).toBe(0) // this design has no form
    expect(count(html, '<input')).toBe(0)
    expect(count(html, '<button')).toBe(1) // the hamburger toggle
    expect(count(html, '<ul')).toBe(4) // pagination + 3 footer lists
    expect(count(html, '</li>')).toBe(16) // 7 pagination + 2 news + 4 info + 3 contact
    expect(count(html, '<li')).toBe(20) // 16 lis + 4 <link> tags share the prefix
    expect(count(html, '</p>')).toBe(13) // hero + footer blurb + 2 news meta + 9 meta lines
    expect(count(html, '<img')).toBe(10) // hero + 9 articles
    expect(count(html, '<svg')).toBe(37) // 36 static (27 share + 3 footer share + 2 pagination + hero chevron + 3 contact) + 1 island
    expect(count(html, 'www.w3.org')).toBe(1) // the island Menu glyph only
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, '<style')).toBe(1) // Astro's astro-island display:contents rule
    expect(html).toContain(
      '<style>astro-island,astro-slot,astro-static-slot{display:contents}</style>',
    )
    expect(count(html, '<link')).toBe(4) // 2 preconnects + font stylesheet + bundled CSS
    expect(count(html, 'rel="preload"')).toBe(0) // no island carries an image
    expect(count(html, 'loading="lazy"')).toBe(0)
  })

  it('ships exactly one client:load island with collapsed SSR state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, '<!--astro:end-->')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1) // the island takes no props
    expect(count(html, '&quot;')).toBe(6) // 1 island × 6 escaped opts quotes
    expect(count(html, '{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)

    // collapsed island state
    expect(count(html, 'aria-expanded="false"')).toBe(1) // the hamburger
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only label
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // the mobile panel unmounts while closed
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0) // no form in this design
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'aria-current')).toBe(1) // pagination page 1 only
    expect(count(html, 'bg-coal')).toBe(1) // the unscrolled bar ships
    expect(count(html, ['bg-white ', 'shadow-md'].join(''))).toBe(0) // scrolled state is client-only
    expect(count(html, 'text-white/80')).toBe(6) // 4 desktop nav links + 2 footer news links
    expect(count(html, 'md:hidden')).toBe(1) // the hamburger
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
  })

  it('renders the reference layout and copy', () => {
    // layout
    expect(count(html, 'min-h-screen')).toBe(2) // page wrapper + hero
    expect(count(html, 'linear-gradient(45deg, #f200ff 0%, #ffba42 100%)')).toBe(1) // the hero gradient
    expect(count(html, 'opacity-80')).toBe(1)
    expect(count(html, 'animate-bounce')).toBe(1) // the scroll-dot
    expect(count(html, 'object-cover')).toBe(10) // hero photo + 9 article images
    expect(count(html, 'h-[400px]')).toBe(9) // the article images
    expect(count(html, ['text-[', '40px]'].join(''))).toBe(9) // the 40px titles (md: prefixed)
    expect(count(html, 'group-hover:scale-105')).toBe(9) // image hover zoom
    expect(count(html, 'lg:opacity-0')).toBe(9) // share rows hidden until hover on desktop
    expect(count(html, 'bg-cocoa')).toBe(1) // the footer
    expect(count(html, 'bg-brand')).toBe(8) // focus:bg-brand on the skip link + active page + 6 hover:bg-brand

    // fonts
    expect(count(html, 'Poppins')).toBe(1)

    // copy
    expect(count(html, 'Vellum')).toBe(5) // title + description + h1 + 2 wordmarks
    expect(count(html, 'Hello! Welcome to')).toBe(1)
    expect(count(html, 'Vellum blog')).toBe(1)
    expect(count(html, 'Scroll down to the blog')).toBe(1)
    expect(count(html, 'Build a Website in Minutes with Adobe Templates')).toBe(3) // aria-label + alt + title
    expect(count(html, 'Illustration')).toBe(10) // 7 categories + entry-5 title ×3
    expect(count(html, '11/13/2019 | 12 min read')).toBe(1)
    expect(count(html, 'min read')).toBe(9)
    expect(count(html, 'latest News')).toBe(1)
    expect(count(html, 'Information')).toBe(1)
    expect(count(html, 'Have a Questions?')).toBe(1)
    expect(count(html, 'Previous page')).toBe(1)
    expect(count(html, 'Next page')).toBe(1)
    expect(count(html, 'aria-current="page"')).toBe(1)
    expect(count(html, 'Copyright © All rights reserved')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)
    expect(count(html, 'made with ♥ by Component Dock')).toBe(1)
  })

  it('resolves every anchor to a real target', () => {
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)

    const hrefs = [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]!)
    const profile: Record<string, number> = {}
    for (const href of hrefs) {
      if (href.startsWith('/_astro/')) continue // bundled css, hashed
      profile[href] = (profile[href] ?? 0) + 1
    }
    expect(profile).toEqual({
      'https://fonts.googleapis.com': 1,
      'https://fonts.gstatic.com': 1,
      'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&display=swap': 1,
      '#main': 1, // skip link
      '#top': 42, // header (5) + footer (7) + 30 share icons
      '#blog': 26, // scroll anchor + 18 article links + 7 pagination
      'tel:+239****9210': 1,
      'mailto:info@yourdomain.com': 1,
      'https://www.componentdock.com/': 1,
    })
    for (const target of Object.keys(profile).filter((h) => h.startsWith('#'))) {
      expect(count(html, `id="${target.slice(1)}"`), target).toBe(1)
    }
  })

  it('exposes the measured aria-label profile in document order', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]!)
    expect(labels).toEqual([
      'Main navigation', // island desktop nav (the mobile panel unmounts)
      'Open menu',
      'Welcome', // hero
      'Scroll down to the blog',
      'Blog',
      'Build a Website in Minutes with Adobe Templates',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'The Untapped Potential of Progressive Web Apps',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'A Field Guide to Editorial Typography',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'Sketching the City: A Daily Drawing Practice',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'From Pencil to Pixel: Modern Illustration Workflows',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'Why Editorial Illustrators Are Thriving Online',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'The Art of the Book Cover',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'Visual Storytelling for Small Brands',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'A Beginner’s Guide to Watercolor Textures',
      'Share on Twitter',
      'Share on Facebook',
      'Share on Instagram',
      'Pagination',
      'Previous page',
      'Next page',
      'Share on Twitter', // footer
      'Share on Facebook',
      'Share on Instagram',
    ])
  })

  it('ships ten unique seeded placeholder images and no other host', () => {
    const srcs = [...html.matchAll(/src="(https:\/\/picsum[^"]*)"/g)].map((m) => m[1]!)
    expect(srcs).toHaveLength(10)
    expect(new Set(srcs).size).toBe(10)
    expect(srcs).toEqual([
      'https://picsum.photos/seed/vellum-hero/1600/900',
      'https://picsum.photos/seed/vellum-1/800/400',
      'https://picsum.photos/seed/vellum-2/800/400',
      'https://picsum.photos/seed/vellum-3/800/400',
      'https://picsum.photos/seed/vellum-4/800/400',
      'https://picsum.photos/seed/vellum-5/800/400',
      'https://picsum.photos/seed/vellum-6/800/400',
      'https://picsum.photos/seed/vellum-7/800/400',
      'https://picsum.photos/seed/vellum-8/800/400',
      'https://picsum.photos/seed/vellum-9/800/400',
    ])
    const otherHosts = [...html.matchAll(/src="(https?:\/\/[^"]*)"/g)]
      .map((m) => m[1]!)
      .filter((src) => !src.includes('picsum'))
    expect(otherHosts).toEqual([])
  })

  it('credits Component Dock in the footer', () => {
    expect(count(html, 'https://www.componentdock.com/')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
  })

  it('carries the measured built-CSS tokens', () => {
    expect(count(css, '--color-brand:#ffd369')).toBe(1)
    expect(count(css, '--color-ink:#000')).toBe(1) // minified from #000000
    expect(count(css, '--color-coal:#343a40')).toBe(1)
    expect(count(css, '--color-cocoa:#3c312e')).toBe(1)
    // the gradient tokens are declared in @theme but only used as the
    // hero's literal hex values in the style attribute, so Tailwind
    // drops them (assembled needles)
    expect(count(css, ['--color-', 'flare:'].join(''))).toBe(0)
    expect(count(css, ['--color-', 'ember:'].join(''))).toBe(0)
    // no shared Button renders → no primary scale at all
    expect(count(css, ['--color-', 'primary'].join(''))).toBe(0)
    // font: Poppins survives, the shared tokens' stack does not
    expect(count(css, '--font-sans:')).toBe(1)
    expect(count(css, '"Poppins"')).toBe(1)
    expect(count(css, ['In', 'ter'].join(''))).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // no @source packages/ui (no island renders a shared component)
    expect(count(css, [':where(', '.dark'].join(''))).toBe(0)
    // island utility rules compile (scroll bar + mobile panel + hover reveal)
    expect(count(css, 'shadow-md')).toBe(1)
    expect(count(css, 'bg-coal')).toBe(1)
    expect(count(css, ['animate-', 'pulse'].join(''))).toBe(0)
  })

  it('carries no provenance strings anywhere in the export', () => {
    const lower = html.toLowerCase()
    expect(count(html, sourceSite)).toBe(0)
    expect(lower.split(sourceSite).length - 1).toBe(0)
    expect(lower.split(sourceName.toLowerCase()).length - 1).toBe(0)
    const cssLower = css.toLowerCase()
    expect(cssLower.split(sourceSite).length - 1).toBe(0)
    expect(cssLower.split(sourceName.toLowerCase()).length - 1).toBe(0)
  })

  it('carries no provenance strings in any shipped file name or content', () => {
    const skip = new Set(['node_modules', 'dist', '.astro'])
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (skip.has(entry.name)) continue
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          walk(full)
          continue
        }
        const lowerName = entry.name.toLowerCase()
        expect(lowerName.includes(sourceSite), full).toBe(false)
        expect(lowerName.includes(sourceName.toLowerCase()), full).toBe(false)
        const content = readFileSync(full, 'utf8').toLowerCase()
        expect(content.includes(sourceSite), full).toBe(false)
        expect(content.includes(sourceName.toLowerCase()), full).toBe(false)
      }
    }
    walk(appDir)
  })
})
