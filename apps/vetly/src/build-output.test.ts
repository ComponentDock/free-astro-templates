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
    expect(html).toContain('<title>Vetly — Animal Care &amp; Donation Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + five section anchors + CTA + toggle)', () => {
    expect(html).toContain('>Vetly</a>')
    for (const anchor of ['#home', '#services', '#about', '#blog', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Home</)
    expect(html).toMatch(/>Services</)
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Blog</)
    expect(html).toMatch(/>Contact</)
    expect(html).toMatch(/>Get Quote</)
    expect(html).toMatch(/>Dark mode</)
  })

  it('renders the hero with headline, supporting copy and CTA', () => {
    expect(html).toContain('id="home"')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?Saving Animals Changing Live[\s\S]*?<\/h1>/)
    expect(html).toContain('we care for every')
    expect(html).toMatch(/>Our Services</)
    expect(html).toContain('https://picsum.photos/seed/vetly-hero/1600/900')
  })

  it('renders the about section with heading, copy, photo and CTA', () => {
    expect(html).toContain('id="about"')
    expect(html).toMatch(/>The Kind of Care Your Pets Deserve</)
    expect(html).toContain('happy pets and caring owners')
    expect(html).toContain('https://picsum.photos/seed/vetly-about/800/600')
    expect(html).toMatch(/>Learn More</)
  })

  it('renders the services section with three cards and icon geometries', () => {
    expect(html).toContain('id="services"')
    expect(html).toMatch(/>Our Pet Care Services</)
    for (const service of ['Pet Traning', 'Hygienic Care', 'Pet Treatment']) {
      expect(html).toContain(`>${service}<`)
    }
    // GraduationCap geometry.
    expect(html).toContain(
      'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z',
    )
    // Droplets geometry.
    expect(html).toContain(
      'M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z',
    )
    // Stethoscope geometry (paths + circle).
    expect(html).toContain('M8 15a6 6 0 0 0 12 0v-3')
    expect(html).toContain('cx="20" cy="10" r="2"')
  })

  it('renders the video block with heading and accessible play button', () => {
    expect(html).toMatch(/>Play the video to see more</)
    expect(html).toContain('aria-label="Play the video"')
    // Play lucide geometry inlined as an SVG path.
    expect(html).toContain(
      'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
    )
    expect(html).toContain('https://picsum.photos/seed/vetly-video/1600/700')
  })

  it('renders the quote section with heading, copy and labelled image', () => {
    expect(html).toMatch(/>Animals has come to mean so much in t live</)
    expect(html).toContain('Separated they live in Bookmarksgrove right at the coast.')
    expect(html).toContain('alt="Dogs resting after a spa day"')
    expect(html).toContain('https://picsum.photos/seed/vetly-quote/800/600')
  })

  it('renders the emergency band with heading, phone number and CTA', () => {
    expect(html).toMatch(/>For Emergency care Just Call Us</)
    expect(html).toContain('href="tel:+108****3678"')
    expect(html).toContain('+10 (89) 837 3678')
    expect(html.match(/>Learn More</g)?.length).toBeGreaterThanOrEqual(2)
  })

  it('renders the volunteer section with heading and donation CTA', () => {
    expect(html).toMatch(/>We looking for helping hand</)
    expect(html).toMatch(/>Make a Donation</)
    expect(html).toContain('Join us and make a difference for animals in need.')
    expect(html).toContain('https://picsum.photos/seed/vetly-volunteer/1600/700')
  })

  it('ships exactly two React islands (dark-mode toggle + newsletter form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    expect(html).toContain('Dark mode')
    expect(html).toContain('placeholder="Enter your email"')
    expect(html).toContain('aria-label="Subscribe"')
  })

  it('contains the footer columns, copyright and Component Dock credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Navigation</)
    expect(html).toMatch(/>Services</)
    expect(html).toMatch(/>Subscribe newsletter</)
    expect(html).toContain('Subscribe our newsletter to get updates about our services and offers.')
    for (const service of ['Pet Care', 'Pet Treatment', 'Pet Training', 'Hygienic Care']) {
      expect(html).toContain(`>${service}<`)
    }
    expect(html).toMatch(/Copyright © \d{4} Vetly\. All rights reserved\./)
    expect(html.match(/aria-label="Facebook"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Twitter"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Dribbble"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Behance"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: pink brand, navy scale,
    // heading/paper/lavender/sky/mist accents.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#ff3e7e')
    expect(css).toContain('#140c40')
    expect(css).toContain('#232f55')
    expect(css).toContain('#023c5a')
    expect(css).toContain('#415094')
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('#f0e9ff')
    // Mist is emitted minified (#999), so assert the token name.
    expect(css).toContain('--color-mist')
    // Original fonts via Google Fonts (display + body).
    expect(css).toContain('Fredoka One')
    expect(css).toContain('DM Sans')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
