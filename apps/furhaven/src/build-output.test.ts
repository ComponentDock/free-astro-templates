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
    expect(html).toContain('<title>Furhaven — Pet Adoption Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (site name + section anchors)', () => {
    expect(html).toContain('>Furhaven</span>')
    expect(html).toContain('href="#about"')
    expect(html).toContain('href="#contact"')
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Contact</)
  })

  it('server-renders the hero banner with the headline, sub-head and gold CTA', () => {
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?Adopt Us\. We need your help\.[\s\S]*?<\/h1>/)
    expect(html).toContain('Find a pet to adopt')
    expect(html).toContain('https://picsum.photos/seed/furhaven-hero/1600/900')
    expect(html).toContain('bg-black/40')
    expect(html).toContain('min-h-[70vh]')
  })

  it('renders the overlapping pet strip with four photos', () => {
    expect(html).toContain('-mt-24')
    expect(html).toContain('aria-label="Shelter pets"')
    for (let seed = 1; seed <= 4; seed += 1) {
      expect(html).toContain(`https://picsum.photos/seed/furhaven-${seed}/360/280`)
    }
  })

  it('renders the select-pet band, about section and video teaser', () => {
    expect(html).toContain('Please select your favourite pet')
    expect(html).toContain('Fill Adoption Form')
    expect(html).toContain('Globally Connected by Large Network')
    expect(html).toContain('We are here to listen from you deliver excellence')
    expect(html).toContain('get details')
    expect(html).toContain('id="about"')
    expect(html).toContain('Watch this video how they live here')
    expect(html).toContain('aria-label="Play video"')
    expect(html).toContain('https://picsum.photos/seed/furhaven-about/640/480')
    expect(html).toContain('https://picsum.photos/seed/furhaven-video/1600/400')
  })

  it('renders the four-step adoption process cards with icons', () => {
    expect(html).toContain('Process to adopt a pet')
    expect(html).toContain('Who are in extremely love with eco friendly system.')
    expect(html).toContain('Pet Selection')
    expect(html).toContain('Meeting Authority')
    expect(html).toContain('Adoption Form Filling')
    expect(html).toContain('Bring to new family')
    // Inline SVG icon geometry (lucide) in the step cards.
    expect(html).toContain('M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4')
    expect(html).toContain('m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0')
  })

  it('renders the testimonial card and the volunteer CTA band', () => {
    expect(html).toContain('Testimonials from our guardians')
    expect(html).toContain('Mark Alviro Wiens')
    expect(html).toContain('CEO at Google')
    expect(html).toContain('https://picsum.photos/seed/furhaven-guardian/80/80')
    expect(html).toContain('Want to help? Become a Volunteer')
    expect(html).toMatch(/>View pdf details</)
    expect(html).toMatch(/>Register now</)
    expect(html).toContain('https://picsum.photos/seed/furhaven-cta/1600/500')
  })

  it('ships the React island for the dark-mode toggle', () => {
    expect(html).toContain('<astro-island')
    expect(html).toContain('client="load"')
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, contact details, social row and credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toContain('bg-night')
    expect(html).toMatch(/>About Us</)
    expect(html).toMatch(/>Useful Links</)
    expect(html).toMatch(/>Contact Us</)
    expect(html).toContain('Binghamton, New York')
    expect(html).toContain('4343 Hinkle Deegan Lake Road')
    expect(html).toContain('00 (953) 9865 562')
    expect(html).toContain('mailto:hello@componentdock.com')
    expect(html).toMatch(/Copyright © \d{4} Furhaven\. All rights reserved\./)
    expect(html.match(/aria-label="Facebook"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Twitter"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Dribbble"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Behance"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, Poppins font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: gold brand, paper band,
    // ink button text, mist body text, night footer.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#fab700')
    expect(css).toContain('--color-paper')
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('--color-ink')
    // Tailwind minifies hex in the exported stylesheet: #222222 -> #222.
    expect(css).toContain('#222')
    expect(css).toContain('--color-mist')
    expect(css).toContain('#777')
    expect(css).toContain('--color-night')
    expect(css).toContain('#1e1c27')
    // Original font via Google Fonts.
    expect(css).toContain('Poppins')
    // Button classes come from packages/ui, outside this app's source tree —
    // proves the `@source` registration for shared components.
    expect(css).toContain('bg-primary-600')
    expect(css).toContain('--color-primary-400')
  })
})
