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
    expect(html).toContain('<title>Zest — App Landing Template</title>')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference uses the system font stack — no webfont ships.
    expect(html).not.toContain('fonts.googleapis.com')
    expect(html).not.toContain('<img')
  })

  it('renders the navbar island shell (brand + dark toggle, no section links)', () => {
    expect(flat).toContain('Zest<span class="text-brand">.</span>')
    expect(flat).toContain('href="#home"')
    // The shared ghost/sm Button SSRs its initial label.
    expect(flat).toContain('>Dark mode</button>')
    // The reference navbar carries no section navigation.
    expect(html).not.toContain('<nav')
  })

  it('renders the hero with eyebrow, headline, CTA and the three counters', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('SaaS &amp; App Landing Template')
    expect(flat).toContain('Zest is a SaaS &amp; App Landing Startups Template')
    expect(flat).toContain('ready-to-use Astro app landing template')
    expect(html.match(/>Purchase Now<\/a>/g)).toHaveLength(2)
    expect(flat).toContain('href="#demos"')
    // Radial pink/violet overlay over the ink band.
    expect(flat).toContain('radial-gradient(circle at 25% 30%, rgba(242,99,103,0.35)')
    expect(flat).toContain('radial-gradient(circle at 75% 70%, rgba(114,71,148,0.4)')
    // Counter cards: 10 total pages / 6 home pages / 4 blog pages.
    for (const [value, label] of [
      ['10', 'total pages'],
      ['6', 'home pages'],
      ['4', 'blog pages'],
    ]) {
      expect(flat).toContain(`>${value}</dd>`)
      expect(flat).toContain(`>${label}</dt>`)
    }
    expect(flat).toContain('shadow-[0_0_19px_rgba(0,0,0,0.25)]')
  })

  it('renders all ten demo cards with gradients, arrow discs and mono titles', () => {
    expect(flat).toContain('id="demos"')
    expect(flat).toContain('Demo Showcase')
    expect(flat).toContain('Choose your favorite demo')
    expect(flat).toContain('Ten distinct layouts, faithfully rebuilt')

    const titles = [
      'Home One / background Slider',
      'Home Two / Paralax Slider',
      'Home Three / Gradiant Paralax',
      'Home Four / Gradiant Color',
      'Home Five / Gradiant Warm Canvas',
      'Home Six / background video',
      'blog standard',
      'blog with sidebar',
      'blog left sidebar',
      'blog details',
    ]
    for (const title of titles) {
      expect(flat).toContain(`>${title}</h3>`)
      expect(flat).toContain(`aria-label="View demo: ${title}"`)
    }
    expect(html.match(/aria-label="View demo: /g)).toHaveLength(10)
    expect(html.match(/href="#home"/g)).toHaveLength(12) // 10 cards + brand link + CTA

    // Gradient swatches (literal class strings — the original's thumbnails).
    expect(flat).toContain('bg-gradient-to-br from-brand via-punch to-ink')
    expect(flat).toContain('bg-gradient-to-br from-ink via-punch to-brand')
    expect(flat).toContain('bg-gradient-to-br from-punch via-brand to-ink')
    expect(flat).toContain('bg-gradient-to-br from-brand via-fuchsia-500 to-ink')
    expect(flat).toContain('bg-gradient-to-br from-rose-400 via-brand to-amber-300')
    expect(flat).toContain('bg-gradient-to-br from-gray-800 via-ink to-black')
    expect(flat).toContain('bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400')
    expect(flat).toContain('bg-gradient-to-br from-gray-300 via-gray-200 to-gray-100')

    // ArrowUpRight geometry (lucide) — one per card.
    expect(html.match(/d="M7 7h10v10"/g)).toHaveLength(10)
    expect(html.match(/d="M7 17 17 7"/g)).toHaveLength(10)
    expect(flat).toContain('font-mono text-sm uppercase tracking-wide text-punch')
    expect(flat).toContain('lg:grid-cols-3')
    expect(flat).toContain('lg:grid-cols-4')
  })

  it('renders the CTA with its heading and Purchase Now link', () => {
    expect(flat).toContain('>CREATE YOUR OWN WEBSITE TODAY !</h2>')
    expect(flat).toContain('pick a layout, drop in your content, and ship.')
    // The hero CTA points at #demos; this one points back at #home.
    expect(flat).toContain('href="#home"')
    expect(flat).toContain('aria-label="Call to action"')
  })

  it('renders the footer with the copyright line and Component Dock credit', () => {
    expect(flat).toContain(`Copyright © ${new Date().getFullYear()} Zest. All rights reserved.`)
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('>Component Dock</a>')
  })

  it('ships exactly one React island (Navbar)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    // No images anywhere (gradient swatches replace the original thumbnails).
    expect(html.match(/picsum\.photos/g) ?? []).toHaveLength(0)
  })

  it('generates the zest tokens and system font stack into the stylesheet', () => {
    expect(css).not.toBe('')
    // App palette: brand pink + punch + ink + ink-strong + mist + paper + fog.
    expect(css).toContain('#f26367')
    expect(css).toContain('#f16266')
    expect(css).toContain('#372940')
    expect(css).toContain('#444')
    expect(css).toContain('#555')
    expect(css).toContain('#f9f9f9')
    expect(css).toContain('#f3f3f3')
    // System sans stack declared in @theme (no webfont, Inter pruned).
    expect(css).toContain('ui-sans-serif')
    expect(css).not.toContain('Inter')
    // The app does NOT redeclare a primary ramp (the design has none), so
    // the shared indigo's used steps still ship: `@source packages/ui`
    // scans the shared Button's literal `bg-primary-600` /
    // `hover:bg-primary-700` / `focus-visible:ring-primary-500/40`
    // classes (source-based, not render-based).
    expect(css).toContain('#6366f1')
    expect(css).toContain('#4f46e5')
    expect(css).toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // `border-line` is inert in the reference too (no --color-line token
    // anywhere), so the border falls back to currentColor — same here.
    expect(css).not.toContain('--color-line')
    expect(css).not.toContain('.border-line')
  })
})
