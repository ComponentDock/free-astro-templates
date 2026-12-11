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
    expect(html).toContain('<title>Wagly — Dog Breed Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + section anchors + toggle)', () => {
    expect(html).toContain('>gly</span>')
    expect(html).toContain('href="#about"')
    expect(html).toContain('href="#breeds"')
    expect(html).toContain('href="#blog"')
    expect(html).toContain('href="#contact"')
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Breeds</)
    expect(html).toMatch(/>Blog</)
    expect(html).toMatch(/>Contact</)
  })

  it('server-renders the two-slide hero with headline, CTAs and controls', () => {
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?We Love Pets[\s\S]*?<\/h1>/)
    expect(html).toContain('Care for dogs')
    expect(html).toContain('https://picsum.photos/seed/wagly-hero-1/1600/900')
    expect(html).toContain('https://picsum.photos/seed/wagly-hero-2/1600/900')
    expect(html).toMatch(/>Get Started</)
    expect(html).toMatch(/>Download</)
    expect(html).toContain('aria-label="Previous slide"')
    expect(html).toContain('aria-label="Next slide"')
    expect(html).toContain('aria-label="Go to slide 1"')
    expect(html).toContain('aria-label="Go to slide 2"')
    expect(html).toContain('min-h-[700px]')
  })

  it('renders the about section with heading, sub heading and image', () => {
    expect(html).toContain('id="about"')
    expect(html).toMatch(/It.s a Dog Life/)
    expect(html).toContain('Curious story of Dogs')
    expect(html).toContain('https://picsum.photos/seed/wagly-about/600/520')
    expect(html).toContain('wet nose and a happy greeting')
  })

  it('renders the team section with four members', () => {
    expect(html).toContain('Every Dog Needs A Good Owner')
    expect(html).toContain('Mellisa Howard')
    expect(html).toContain('Mike Richardson')
    expect(html).toContain('Charles White')
    expect(html).toContain('Laura Smith')
    expect(html).toContain('https://picsum.photos/seed/wagly-team-1/360/300')
  })

  it('renders the breed collections grid with six breeds', () => {
    expect(html).toContain('Dog Breed Collections')
    expect(html).toContain('German Shepherd')
    expect(html).toContain('Labrador')
    expect(html).toContain('Bulldog')
    expect(html).toContain('Golden Retriever')
    expect(html).toContain('https://picsum.photos/seed/wagly-collection-1/600/400')
  })

  it('renders the blog section with three posts and Read more buttons', () => {
    expect(html).toContain('Recent Blog Post')
    expect(html).toContain('How to Train Your Dog')
    expect(html).toMatch(/Dog(&#39;|')s Affections To Owner/)
    expect(html).toContain('Feb 26th, 2018')
    expect(html.match(/Read more/g)).toHaveLength(3)
    expect(html).toContain('hover:bg-brand-hover')
  })

  it('ships the React islands for the hero slider and the dark-mode toggle', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, contact details, social row and credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toContain('About Wagly')
    expect(html).toContain('34 Street Name, City Name Here, United States')
    expect(html).toContain('+1 242 4942 290')
    expect(html).toContain('info@yourdomain.com')
    expect(html).toMatch(/>Contact Info</)
    expect(html).toMatch(/>Quick Links</)
    expect(html).toContain('Terms of Use')
    expect(html).toContain('Disclaimers')
    expect(html).toMatch(/Copyright © \d{4} Wagly\. All rights reserved\./)
    expect(html.match(/aria-label="Facebook"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Twitter"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Dribbble"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Behance"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, Open Sans font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: amber brand + hover, paper
    // team band, night navbar/footer surface.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#ffc107')
    expect(css).toContain('#ffce3a')
    expect(css).toContain('--color-paper')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('--color-night')
    // Tailwind minifies hex in the exported stylesheet: #262626 -> #262.
    expect(css).toContain('#262')
    // Original font via Google Fonts.
    expect(css).toContain('Open Sans')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
