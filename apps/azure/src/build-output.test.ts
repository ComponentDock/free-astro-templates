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
    expect(html).toContain('<title>Azure — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Azure</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the error section with the watermark display and message', () => {
    // Giant light-gray "404" behind the content, decorative (aria-hidden).
    expect(html).toMatch(
      /<span[^>]*aria-hidden="true"[^>]*text-\[276px\][^>]*>\s*404\s*<\/span>/,
    )
    expect(html).toContain('max-[480px]:text-[162px]')
    expect(html).toContain('text-[#ececec]')
    expect(html).toContain('We are sorry, Page not found!')
    expect(html).toContain(
      'The page you are looking for might have been removed had its name changed or is temporarily unavailable.',
    )
  })

  it('contains the Back To Homepage pill link pointing to the page root', () => {
    expect(html).toMatch(
      /<a[^>]*href="\/"[^>]*class="[^]*rounded-full[^]*"[^>]*>[\s\S]*?Back To Homepage[\s\S]*?<\/a>/,
    )
    expect(html).toContain('bg-brand px-[38px] py-4')
    expect(html).toContain('hover:border-brand hover:bg-white hover:text-brand')
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer social row and the footer credit', () => {
    expect(html).toContain('Azure')
    expect(html).toContain('Even lost pages find their way back home.')
    // One social row (footer only, per the reference layout).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the shared packages/ui styles and app brand tokens into the stylesheet', () => {
    expect(css).not.toBe('')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
    // App-local tokens from this app's `@theme`: azure brand blue + Maven Pro.
    expect(css).toContain('#189cf0')
    expect(css).toContain('Maven Pro')
  })
})
