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
    expect(html).toContain('<title>Appdeck — App Landing Showcase</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800')
    expect(html).toContain(
      'a free app landing showcase template with three home-page variants, blog layouts, and a bold call to action, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, three anchors, toggle)', () => {
    expect(flat).toContain('>Appdeck</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#showcase', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Showcase', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, subline, CTAs and the darkened photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('>Appdeck</h1>')
    expect(flat).toContain('Apps Landing Html Template')
    expect(flat).toContain('>Purchase Now</a>')
    expect(flat).toContain('>View Demo</a>')
    expect(flat).toContain('url(https://picsum.photos/seed/appdeck-hero/1600/900)')
    expect(flat).toContain('linear-gradient(rgba(53, 53, 53, 0.9), rgba(53, 53, 53, 0.9))')
    // Hand-merged ButtonLink class (real twMerge resolution keeps h-10 text-sm).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-accent-500 px-9 py-3.5 text-white hover:bg-accent-600',
    )
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full border-2 border-accent-500 px-9 py-3.5 text-accent-500 hover:bg-accent-500 hover:text-white',
    )
    // lucide ShoppingCart + Link geometry.
    expect(flat).toContain(
      'd="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"',
    )
    expect(flat).toContain('d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"')
    expect(html).toContain('<circle cx="18" cy="20" r="2"')
  })

  it('renders the showcase with five variant cards and seeded images', () => {
    expect(flat).toContain('id="showcase"')
    expect(flat).toContain(">3 Home Page | and other layout's</h2>")
    expect(flat).toContain('Every layout you need to launch a stunning app landing page')
    for (const title of [
      '#1 Home (Image)',
      '#2 Home (Slider)',
      '#3 Home (Video)',
      '#4 Blog',
      '#5 Blog Details',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (let n = 1; n <= 5; n += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/appdeck-${n}/640/480`)
    }
    expect(html.match(/loading="lazy"/g)).toHaveLength(5)
    // Card's shared class set hand-merged with the per-card modifier.
    expect(flat).toContain(
      'rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 overflow-hidden p-0',
    )
  })

  it('renders the CTA band with the headline and purchase button', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>Make your website with our apps awesome landing template</h2>')
    expect(flat).toContain('>Purchase Now!</a>')
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full border-[3px] border-primary-500 px-9 py-3.5 text-primary-500 hover:bg-primary-500 hover:text-white',
    )
  })

  it('renders the footer with description, socials, copyright and credit', () => {
    expect(flat).toContain(
      'A free app-landing showcase template with three home-page variants, blog layouts, and a bold call to action.',
    )
    expect(flat.match(/© \d{4} Appdeck\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three socials in the footer.
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    expect(flat).toContain('href="https://github.com"')
    expect(flat).toContain('href="https://x.com"')
    expect(flat).toContain('href="https://linkedin.com"')
  })

  it('ships exactly one React island (Navbar — client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
  })

  it('generates the appdeck tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Blue primary ramp (design keys on it) + orange hero accent + ink.
    expect(css).toContain('#0f7cdd')
    expect(css).toContain('#0d68c0')
    expect(css).toContain('#e8f4fd')
    expect(css).toContain('#ff9800')
    expect(css).toContain('#1f2937')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Font declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Poppins')
  })
})
