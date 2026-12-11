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
    expect(html).toContain('<title>Glow — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Glow</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the neon-outline 404 error section with the paragraph and home link', () => {
    // Giant light-gray neon-outline "404" on the near-black background.
    expect(html).toContain('text-[220px]')
    expect(html).toContain('tracking-[10px]')
    expect(html).toContain('max-[480px]:text-[122px]')
    expect(html).toContain('h-[158px]')
    expect(html).toContain('leading-[153px]')
    expect(html).toContain('max-[480px]:h-[122px]')
    // Glyph fill matches the background — only the outline reads.
    expect(html).toContain('text-ink')
    expect(html).toContain('bg-ink')
    expect(html).toContain('text-shadow: 2px 2px 0 #c9c9c9, -2px -2px 0 #c9c9c9;')
    // Amber "0" with the orange glow.
    expect(html).toContain(
      'text-shadow: 2px 2px 0 #ffab00, -2px -2px 0 #ffab00, 0 0 8px #ff8700;',
    )
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?<span[^>]*>0<\/span>[\s\S]*?<\/h1>/)
    // Description paragraph.
    expect(html).toMatch(
      /The page you are looking for might have been removed had its name changed or is\s+temporarily unavailable\./,
    )
    expect(html).toContain('text-mist')
    // Outlined "home page" link to the page root, amber on hover.
    expect(html).toContain('border-2 border-mist')
    expect(html).toContain('hover:border-brand')
    expect(html).toContain('hover:text-brand')
    expect(html).toMatch(
      /<a[^>]*href="\/"[^>]*class="[^"]*uppercase[^"]*"[^>]*>\s*home page\s*<\/a>/,
    )
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer social row and the footer credit', () => {
    expect(html).toContain('Glow')
    expect(html).toContain('Lost in the dark? Follow the glow back home.')
    // One social row (footer only, per the reference layout).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, Josefin Sans font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: amber brand, orange flare,
    // mist outline gray, near-black ink.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#ffab00')
    expect(css).toContain('--color-flare')
    expect(css).toContain('#ff8700')
    expect(css).toContain('--color-mist')
    expect(css).toContain('#c9c9c9')
    expect(css).toContain('--color-ink')
    expect(css).toContain('#222')
    // Original font via Google Fonts.
    expect(css).toContain('Josefin Sans')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
