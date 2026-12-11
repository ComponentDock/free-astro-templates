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
    expect(html).toContain('<title>Glitch — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Glitch</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the error section with the neon 404, Page not found label and homepage CTA', () => {
    // Neon 3D "404" on the abyss background.
    expect(html).toContain('text-shadow-neon')
    expect(html).toContain('text-[224px]')
    expect(html).toContain('font-black')
    expect(html).toContain('tracking-[-20px]')
    expect(html).toContain('text-abyss')
    expect(html).toContain('max-[480px]:text-[182px]')
    expect(html).toContain('h-[180px]')
    expect(html).toMatch(/<h1[^>]*>\s*404\s*<\/h1>/)
    // White label with the purple drop shadow.
    expect(html).toContain('text-shadow-label')
    expect(html).toContain('Page not found')
    expect(html).toContain('text-[42px]')
    expect(html).toContain('tracking-[13px]')
    expect(html).toContain('max-[767px]:text-2xl')
    expect(html).toContain('top-[110px]')
    expect(html).toContain('bg-abyss')
    // Outlined pink CTA linking to the page root, purple on hover.
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*class="[^"]*text-glow[^"]*"[^>]*>\s*Go to homepage/)
    expect(html).toContain('hover:text-flare')
    expect(html).toContain('border-2')
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer social row and the footer credit', () => {
    expect(html).toContain('Glitch')
    expect(html).toContain('Signal restored — head back home.')
    // One social row (footer only, per the reference layout).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, neon utilities, Montserrat font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: pink glow, purple flare,
    // abyss near-black background.
    expect(css).toContain('--color-glow')
    expect(css).toContain('#ff005a')
    expect(css).toContain('--color-flare')
    expect(css).toContain('#8400ff')
    expect(css).toContain('--color-abyss')
    expect(css).toContain('#030005')
    // Neon 3D and label drop-shadow utilities from `@utility`.
    expect(css).toContain('text-shadow-neon')
    expect(css).toContain('text-shadow-label')
    expect(css).toContain('-1px -1px 0')
    // Original font via Google Fonts.
    expect(css).toContain('Montserrat')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
