// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the coverage
 * provider, so the static page is verified where it actually ships — in
 * `dist/` (see docs/verification.md). If the build has not run yet, this test
 * runs it first, so `npx vitest run` is self-contained.
 *
 * Every needle below was pre-measured against the real export with the
 * scratch `inkwell_census.mjs` (counts printed2026-12-27).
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
    expect(html).toContain('<title>Inkwell — Contact Form Template</title>')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('name="description"')
  })

  it('server-renders the intro text column', () => {
    expect(html).toContain(
      '<h2 class="mb-4 text-[32px] font-bold leading-tight text-text-heading">Get in Touch</h2>',
    )
    expect(html).toContain("We'd love to hear from you.")
    expect(html).toContain('our team is ready to help.')
    expect(html).toContain("Fill out the form and we'll get back to you within 24 hours.")
    expect(html).toContain('text-text-heading')
    expect(html).toContain('text-text-body')
  })

  it('ships exactly one React island — the contact form', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    expect(html).toContain('aria-label="Contact form"')
  })

  it('contains all four form fields with placeholders and sr-only labels', () => {
    expect(html).toContain('placeholder="First Name"')
    expect(html).toContain('placeholder="Last Name"')
    expect(html).toContain('placeholder="Email Address"')
    expect(html).toContain('placeholder="Your Message"')
    expect(html.match(/class="sr-only"/g)).toHaveLength(4)
    expect(html.match(/<input/g)).toHaveLength(3)
    expect(html.match(/<textarea/g)).toHaveLength(1)
    expect(html).toContain('>Send Message<')
  })

  it('contains the footer with the Component Dock credit', () => {
    expect(html).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
    expect(html.match(/href="https:\/\/www\.componentdock\.com\/"/g)).toHaveLength(1)
  })

  it('loads the Inter font from Google Fonts', () => {
    expect(html).toContain('family=Inter:wght@')
  })

  it('generates the design tokens into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local @theme tokens from global.css (inkwell palette).
    expect(css).toContain('--color-brand:#4a90d9')
    expect(css).toContain('--color-brand-dark:#3a7bc8')
    expect(css).toContain('--color-bg-page:#f5f7fa')
    expect(css).toContain('--color-text-heading:#2d3748')
    expect(css).toContain('--color-text-body:#4a5568')
    expect(css).toContain('--color-text-placeholder:#a0aec0')
    expect(css).toContain('--color-input-border:#e2e8f0')
    expect(css).toContain('--color-card:#fff')
    // Shared tokens.css import ships the Inter font stack.
    expect(css).toContain('--font-sans:"Inter"')
    expect(css).toContain('scroll-behavior:smooth')
    // `text-text-primary` / `text-text-muted` are carried verbatim from the
    // reference but have NO token there or here — both classes are inert.
    expect(html).toContain('text-text-primary')
    expect(html).toContain('text-text-muted')
    expect(css).not.toContain('--color-text-primary')
    expect(css).not.toContain('--color-text-muted')
  })
})
