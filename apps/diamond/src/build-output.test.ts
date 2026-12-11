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
    expect(html).toContain('<title>Diamond — Error Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the navbar shell (site name + Home link)', () => {
    expect(html).toContain('>Diamond</span>')
    expect(html).toContain('href="/"')
    expect(html).toMatch(/>Home</)
  })

  it('server-renders the diamond badge error section with the label, paragraph and pill link', () => {
    // 180×180 rotated amber badge with dashed black border + inset shadow.
    expect(html).toContain('h-[180px] w-[180px]')
    expect(html).toContain('rotate-45')
    expect(html).toContain('border-4 border-dashed border-black')
    expect(html).toContain('bg-brand')
    expect(html).toContain('shadow-[inset_0_0_0_5px_rgba(0,0,0,0.1)]')
    expect(html).toContain('aria-label="Amber diamond badge"')
    // Black "404" centered inside the badge.
    expect(html).toContain('text-[90px]')
    expect(html).toContain('leading-10')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?404[\s\S]*?<\/h1>/)
    // Uppercase letter-spaced label + description paragraph.
    expect(html).toContain('text-[33px]')
    expect(html).toContain('tracking-[7px]')
    expect(html).toContain('Page not found')
    expect(html).toMatch(
      /The page you are looking for might have been removed, had its name changed, or is\s+temporarily unavailable\./,
    )
    // Gray pill CTA to the page root, charcoal on hover.
    expect(html).toContain('rounded-full bg-smoke')
    expect(html).toContain('hover:bg-charcoal')
    expect(html).toMatch(
      /<a[^>]*href="\/"[^>]*class="[^"]*bg-smoke[^"]*"[^>]*>\s*Go to homepage\s*<\/a>/,
    )
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer social row and the footer credit', () => {
    expect(html).toContain('Diamond')
    expect(html).toContain('Cut through the noise — head back home.')
    // One social row (footer only, per the reference layout).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X \(Twitter\)"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, Cabin font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: amber badge, smoke button,
    // charcoal hover.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#ffa200')
    expect(css).toContain('--color-smoke')
    expect(css).toContain('#8f8f8f')
    expect(css).toContain('--color-charcoal')
    expect(css).toContain('#2c2c2c')
    // Original font via Google Fonts.
    expect(css).toContain('Cabin')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
