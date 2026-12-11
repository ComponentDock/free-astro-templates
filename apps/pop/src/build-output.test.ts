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
    expect(html).toContain('<title>Pop — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Pop</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the error section with the pink 404, Oops heading, search form and homepage link', () => {
    // Giant hot-pink display font "404".
    expect(html).toContain('font-display')
    expect(html).toContain('text-[168px]')
    expect(html).toContain('text-brand')
    expect(html).toContain('max-[767px]:text-[122px]')
    expect(html).toContain('h-[200px]')
    expect(html).toContain('leading-[200px]')
    expect(html).toContain('max-[767px]:h-[122px]')
    expect(html).toMatch(/<h1[^>]*>\s*404\s*<\/h1>/)
    expect(html).toMatch(/Oops, The Page you are looking for can't be found!/)
    expect(html).toContain('text-[22px]')
    // Search form submits the typed query to a search engine.
    expect(html).toMatch(/<form[^>]*role="search"/)
    expect(html).toContain('action="https://www.google.com/search"')
    expect(html).toContain('name="q"')
    expect(html).toContain('placeholder="Search..."')
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>\s*Search\s*<\/button>/)
    expect(html).toContain('max-w-[420px]')
    expect(html).toContain('bg-frost')
    expect(html).toContain('rounded-[3px]')
    // Teal "Return To Homepage" link to the page root with the left arrow.
    expect(html).toMatch(
      /<a[^>]*href="\/"[^>]*class="[^"]*text-accent[^"]*"[^>]*>[\s\S]*?Return To Homepage/,
    )
    expect(html).toContain('d="m12 19-7-7 7-7"')
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer social row and the footer credit', () => {
    expect(html).toContain('Pop')
    expect(html).toContain('This page popped out of existence — head back home.')
    // One social row (footer only, per the reference layout).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, display/sans fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: hot-pink brand, teal accent,
    // frost input background, near-black ink.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#ff508e')
    expect(css).toContain('--color-accent')
    expect(css).toContain('#39b1cb')
    expect(css).toContain('--color-frost')
    expect(css).toContain('#f8fafb')
    expect(css).toContain('--color-ink')
    // Original fonts via Google Fonts.
    expect(css).toContain('Fredoka One')
    expect(css).toContain('Raleway')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
