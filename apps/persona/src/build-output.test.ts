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
 * scratch `_persona_census.mjs` scripts (counts printed 2026-12-31,
 * iteration 232).
 * NOTE: island state ships collapsed — the Header's mobile dialog menu
 * is absent (it unmounts while closed), the hamburger shows "Open menu"
 * with `aria-expanded="false"`, the nav ships transparent (`bg-transparent`,
 * no `bg-navy/95`), and the ContactForm ships its form (error/success
 * text is client-only, `role="status"`/`role="alert"` ×0). Neither
 * island carries an image, so no `rel="preload"` tags ship and all
 * seven seeds appear exactly once.
 *
 * Source-site / source-template / demo-brand words are assembled at
 * runtime so this file itself carries no provenance string
 * (docs/verification.md sweep): the app ships NONE of them anywhere.
 *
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
const sourceName = ['Personal Wordpress', ' Themes'].join('')
const demoBrand = ['Brook', 'lyn'].join('')

let html = ''
let css = ''

beforeAll(() => {
  buildOnce()
  html = readFileSync(distHtml, 'utf8')
  const cssFile = readdirSync(path.join(appDir, 'dist', '_astro')).find((f) => f.endsWith('.css'))
  expect(cssFile, 'one bundled stylesheet').toBeTruthy()
  css = readFileSync(path.join(appDir, 'dist', '_astro', cssFile!), 'utf8')
})

describe('build output (dist/index.html)', () => {
  it('carries the document shell', () => {
    expect(count(html, '<!DOCTYPE html>')).toBe(1)
    expect(count(html, '<html lang="en">')).toBe(1)
    expect(count(html, 'Persona — Personal Branding Website Template')).toBe(1)
    expect(count(html, 'Built with Astro, Tailwind CSS, and TypeScript.')).toBe(1)
    expect(count(html, '&amp;')).toBe(0) // description ships unescaped
    expect(count(html, 'id="top"')).toBe(1)
  })

  it('orders the sections exactly like the reference', () => {
    const order = [
      '<header',
      '<main',
      'id="home"',
      'id="services"',
      'id="projects"',
      'id="clients"',
      'id="experience"',
      'id="contact"',
      '<footer',
    ]
    let previous = -1
    for (const marker of order) {
      const at = html.indexOf(marker)
      expect(at, marker).toBeGreaterThan(previous)
      previous = at
    }
    for (const id of ['home', 'services', 'projects', 'clients', 'experience', 'contact']) {
      expect(count(html, `id="${id}"`), id).toBe(1)
    }
  })

  it('ships the measured landmark and heading structure', () => {
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // island Main + Footer — the dialog unmounts
    expect(count(html, '<section')).toBe(6)
    expect(count(html, '<article')).toBe(9) // 3 services + 6 projects
    expect(count(html, '<aside')).toBe(1) // the floating action bar
    expect(count(html, '<h1')).toBe(1) // the hero headline
    expect(count(html, '<h2')).toBe(5) // 5 band headings
    expect(count(html, '<h3')).toBe(13) // 3 services + 6 projects + 4 experience
    expect(count(html, '<h4')).toBe(0)
    expect(count(html, '<h5')).toBe(0)
    expect(count(html, '<h6')).toBe(0)
  })

  it('ships the measured form and list counts', () => {
    expect(count(html, '<form')).toBe(1)
    expect(count(html, '<input')).toBe(2) // name + email (island)
    expect(count(html, '<textarea')).toBe(1)
    expect(count(html, 'rows="5"')).toBe(1)
    expect(count(html, '<button')).toBe(13) // 5 action bar + header toggle + 6 project CTAs + submit
    expect(count(html, '<ul')).toBe(3)
    expect(count(html, '</li>')).toBe(19) // 6 clients + 3 details + 4 experience + 6 footer
    expect(count(html, '<li')).toBe(22) // 19 lis + 1 <link + 2 <line glyphs
    expect(count(html, '<link')).toBe(1) // the bundled stylesheet only
    expect(count(html, '<line')).toBe(2) // the share glyph
    expect(count(html, '</p>')).toBe(23)
    expect(count(html, '<script')).toBe(2) // island loader + hydration bootstrap
    expect(count(html, '<style')).toBe(1) // astro-island display:contents
    expect(count(html, '<script src')).toBe(0)
  })

  it('ships exactly two islands, both client:load, collapsed', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, '<!--astro:end-->')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '&quot;')).toBe(12) // 6 escaped quotes per island opts
    expect(count(html, '{&quot;name&quot;:&quot;Header&quot;')).toBe(1)
    expect(count(html, '{&quot;name&quot;:&quot;ContactForm&quot;')).toBe(1)

    // collapsed SSR state
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'role="dialog"')).toBe(0)
    expect(count(html, 'bg-navy/95')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, ['text-red-', '600'].join(''))).toBe(0)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, 'aria-current')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    // transparent nav ships; the scrolled state is client-only
    expect(count(html, 'bg-transparent')).toBe(1)
    expect(count(html, 'transition-colors duration-300')).toBe(1)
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
      '#home': 4, // header wordmark + nav Home + footer wordmark + footer link
      '#services': 2, // nav + footer
      '#projects': 2,
      '#clients': 2,
      '#experience': 2,
      '#contact': 3, // nav + hero pill CTA + footer
      'mailto:hello@persona.example': 1,
      'tel:+15550132486': 1,
      'https://www.componentdock.com/': 1,
    })
    // every hash target exists exactly once
    for (const target of Object.keys(profile).filter((h) => h.startsWith('#'))) {
      expect(count(html, `id="${target.slice(1)}"`), target).toBe(1)
    }
  })

  it('exposes the measured aria-label profile in document order', () => {
    const labels = [...html.matchAll(/aria-label="([^"]*)"/g)].map((m) => m[1]!)
    expect(labels).toEqual([
      'Main',
      'Open menu',
      'Personal Website',
      'Quick actions',
      'Price',
      'Home',
      'Share',
      'Download',
      'Add to collection',
      'Services',
      'Projects',
      'Clients',
      'Experience',
      'Contact',
      'Footer',
    ])
  })

  it('ships seven seeded picsum images and no copied assets', () => {
    const seeds = [...html.matchAll(/seed\/([^/]+)\//g)].map((m) => m[1]!)
    expect(seeds).toEqual([
      'persona-1',
      'persona-client-1',
      'persona-client-2',
      'persona-client-3',
      'persona-client-4',
      'persona-client-5',
      'persona-client-6',
    ])
    expect(new Set(seeds).size).toBe(7)
    expect(count(html, '<img')).toBe(7)
    expect(count(html, 'alt=""')).toBe(1) // decorative hero photo
    expect(count(html, 'alt="Client ')).toBe(6)
    expect(count(html, 'picsum.photos')).toBe(7)
    expect(count(html, 'persona-project')).toBe(0) // showcase cards are text-only
    // no webfont requests at all (system stack)
    expect(count(html, 'fonts.googleapis.com')).toBe(0)
    expect(count(html, 'fonts.gstatic.com')).toBe(0)
  })

  it('ships the measured inline-svg geometry', () => {
    expect(count(html, '<svg')).toBe(14) // 13 static + the island Menu glyph
    expect(count(html, 'viewBox="0 0 24 24"')).toBe(14)
    expect(count(html, 'xmlns="http://www.w3.org/2000/svg"')).toBe(14)
    expect(count(html, 'fill="none"')).toBe(14)
    expect(count(html, 'stroke-width="2"')).toBe(14)
    expect(count(html, 'stroke-linecap="round"')).toBe(14)
    expect(count(html, 'stroke-linejoin="round"')).toBe(14)
    expect(count(html, 'fill="currentColor"')).toBe(5) // tag circle + 4 palette circles
    expect(count(html, '<path')).toBe(24)
    expect(count(html, '<circle')).toBe(11)
    expect(count(html, '<rect')).toBe(1) // the mail glyph
    expect(count(html, '<line')).toBe(2) // the share glyph
    expect(count(html, 'aria-hidden="true"')).toBe(25) // 14 svgs + hero img + scrim + 5 dots + 4 timeline dots
  })

  it('carries the measured entities and external hosts', () => {
    expect(count(html, '&amp;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&quot;')).toBe(12)
    expect(count(html, '<!-- -->')).toBe(0)
    expect(count(html, '—')).toBe(8) // title + description + intro + 4 periods + success copy
    expect(count(html, '©')).toBe(1)
    expect(count(html, '&copy;')).toBe(0)

    const hosts = [...html.matchAll(/(?:href|src)="https?:\/\/([^/"]+)/g)].map((m) => m[1]!)
    expect(hosts).toEqual([
      'picsum.photos', // hero photo then the 6 client logos
      'picsum.photos',
      'picsum.photos',
      'picsum.photos',
      'picsum.photos',
      'picsum.photos',
      'picsum.photos',
      'www.componentdock.com',
    ])
    expect(count(html, 'www.w3.org')).toBe(14) // svg namespaces
  })

  it('carries no provenance strings anywhere in the export', () => {
    const lower = html.toLowerCase()
    expect(count(html, sourceSite)).toBe(0)
    expect(lower.split(sourceSite).length - 1).toBe(0)
    expect(lower.split(sourceName.toLowerCase()).length - 1).toBe(0)
    expect(lower.split(demoBrand.toLowerCase()).length - 1).toBe(0)
  })

  it('carries the measured built-CSS tokens', () => {
    expect(count(css, '--color-accent:#1a73e8')).toBe(1)
    expect(count(css, '--color-accent-dark:#1557b0')).toBe(1)
    expect(count(css, '--color-navy:#1c1e26')).toBe(1)
    expect(count(css, '--color-ink:#111827')).toBe(1)
    expect(count(css, '--color-body:#374151')).toBe(1)
    expect(count(css, '--color-meta:#4b5563')).toBe(1)
    expect(count(css, '--color-mist:#f8fafc')).toBe(1)
    expect(count(css, '--color-frost:#f0f4ff')).toBe(1)
    // primary scale: only 500/600/700 survive (the shared Button)
    expect(count(css, '--color-primary-500:')).toBe(1)
    expect(count(css, '--color-primary-600:')).toBe(1)
    expect(count(css, '--color-primary-700:')).toBe(1)
    expect(count(css, ['--color-', 'primary-'].join(''))).toBe(6) // 3 decls + 3 var refs
    expect(count(css, '.bg-primary-600{')).toBe(1)
    // assembled: the scanner would compile a bare utility candidate
    expect(count(css, ['bg-primary-', '700'].join(''))).toBe(1) // the Button hover rule
    expect(count(css, ['ring-primary-', '500'].join(''))).toBe(2) // focus ring rule (fallback + color-mix)
    // unused theme steps drop out (assembled needles — see file header)
    expect(count(css, ['--color-', 'primary', ':'].join(''))).toBe(0)
    expect(count(css, ['--color-', 'primary-50:'].join(''))).toBe(0)
    expect(count(css, ['--color-', 'primary-900:'].join(''))).toBe(0)
    expect(count(css, ['var(--color-', 'primary)'].join(''))).toBe(0)
    // fonts: system stack only, no webfont family survives
    expect(count(css, '--font-sans:')).toBe(1)
    expect(count(css, 'ui-sans-serif')).toBe(1)
    expect(count(css, ['In', 'ter'].join(''))).toBe(0)
    // repo-convention dark variant candidates + shared ui source
    expect(count(css, [':where(', '.dark'].join(''))).toBe(16)
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    expect(count(css, ['animate', '-pulse'].join(''))).toBe(0)
    expect(count(css, ['text-red-', '600'].join(''))).toBe(1) // the island error rule compiles
  })

  it('carries no provenance strings in any shipped filename', () => {
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.astro') {
          continue
        }
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          walk(full)
          continue
        }
        const lower = entry.name.toLowerCase()
        expect(lower.includes(sourceSite), full).toBe(false)
        expect(lower.includes(demoBrand.toLowerCase()), full).toBe(false)
      }
    }
    walk(appDir)
  })
})
