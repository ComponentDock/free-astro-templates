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

describe('build output (dist/index.html)', () => {
  let html = ''
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    // Whitespace-normalised copy for text assertions: source line breaks
    // survive into the exported HTML, so match text against this.
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Showkit — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700')
    expect(html).toContain('family=Open+Sans:wght@400;600;700')
    expect(html).toContain(
      'a free app landing page template with home and blog demo showcases, built with Astro',
    )
  })

  it('contains the navbar island shell (brand + dark toggle)', () => {
    expect(flat).toContain('>Showkit</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
    expect(flat).toContain('href="#home"')
    // Brand + toggle only — the reference navbar carries no section anchors.
    expect(flat).not.toContain('aria-label="Main navigation"')
  })

  it('renders the hero with headline, tagline, blurb, buttons and overlay', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('>Showkit</h1>')
    expect(flat).toContain('Showkit App Landing Page Template')
    expect(flat).toContain('A Complete Landing Page and Multipurpose Package')
    expect(flat).toContain('>View Demos</button>')
    expect(flat).toContain('>Buy Showkit</button>')
    expect(flat).toContain('https://picsum.photos/seed/showkit-hero/1600/900')
    // Gradient overlay classes (from-grape-500 → to-primary-500, 70%).
    expect(flat).toContain('bg-gradient-to-br from-grape-500 to-primary-500 opacity-70')
    // Shared Button class set resolved with the real twMerge (base + primary
    // variant + md size + the per-button override) and shipped as markup.
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-56 rounded-full bg-white text-ink hover:bg-white hover:text-primary-500',
    )
  })

  it('renders the home onepage demos section with two cards', () => {
    expect(flat).toContain('id="demos"')
    expect(flat).toContain('>Home onepage Demos</h2>')
    expect(flat).toContain('>OnePage - 01</p>')
    expect(flat).toContain('>OnePage - 02</p>')
    expect(flat).toContain('https://picsum.photos/seed/showkit-demo-1/600/420')
    expect(flat).toContain('https://picsum.photos/seed/showkit-demo-2/600/420')
    expect(flat).toContain('href="https://example.com/onepage-01"')
    expect(flat).toContain('href="https://example.com/onepage-02"')
    expect(flat).toContain('alt="OnePage - 01 demo preview"')
  })

  it('renders the blog demos section with four cards', () => {
    expect(flat).toContain('>Showkit Blog Page Demos</h2>')
    for (const title of [
      'Blog List - 01',
      'Blog List - 02',
      'Blog Details - 01',
      'Blog Details - 02',
    ]) {
      expect(flat).toContain(`>${title}</p>`)
    }
    for (let n = 1; n <= 4; n += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/showkit-blog-${n}/480/340`)
    }
    expect(flat).toContain('href="https://example.com/blog-details-02"')
    // Six lazy demo images + one eager hero image.
    expect(html.match(/loading="lazy"/g)).toHaveLength(6)
    expect(html.match(/https:\/\/picsum\.photos\/seed\/showkit-/g)).toHaveLength(7)
    // Card class set (caption hover flips to the pink brand background).
    expect(flat).toContain(
      'group block overflow-hidden rounded-t-md border border-gray-200 transition-all duration-500 hover:rounded-md hover:shadow-md dark:border-gray-700',
    )
    expect(flat).toContain(
      'group-hover:bg-primary-500 group-hover:text-white dark:bg-gray-950 dark:text-gray-300 dark:group-hover:bg-primary-500 dark:group-hover:text-white',
    )
  })

  it('renders the footer with copyright, heart, Astro stack and credit', () => {
    expect(flat).toMatch(/Copyright © 2026 All rights reserved \| This template is made with/)
    expect(flat).toContain('in Astro')
    // lucide Heart geometry, red-filled inline.
    expect(flat).toContain(
      'd="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"',
    )
    expect(flat).toContain('fill-red-500')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
  })

  it('ships exactly one React island (Navbar — client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
  })

  it('generates the showkit tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Pink primary ramp (brand) + grape gradient partner + ink + caption.
    expect(css).toContain('#f8395d')
    expect(css).toContain('#e0214a')
    expect(css).toContain('#fef2f4')
    expect(css).toContain('#a640d0')
    expect(css).toContain('#8b2fb3')
    expect(css).toContain('#191919')
    expect(css).toContain('#4f4f4f')
    // Light section + footer bands (arbitrary values ship literally).
    expect(css).toContain('#f7f7f7')
    expect(css).toContain('#161716')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Montserrat')
    expect(css).toContain('Open Sans')
  })
})
