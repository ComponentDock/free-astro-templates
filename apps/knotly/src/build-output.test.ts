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
    expect(html).toContain('<title>Knotly — App Landing Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the transparent header shell (brand + six anchors + Log in + toggle)', () => {
    expect(html).toContain('>Knotly</a>')
    for (const anchor of ['#home', '#features', '#about', '#faq', '#blog', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'About', 'FAQ', 'Blog', 'Contact']) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toMatch(/>Log in</)
    expect(html).toMatch(/>Dark mode</)
  })

  it('renders the gradient hero with headline, copy and CTA', () => {
    expect(html).toContain('id="home"')
    expect(html.includes('Stay connected together in your own business network')).toBe(true)
    expect(html).toContain('Personalized experiences are proven to increase conversions. Knotly')
    expect(html).toMatch(/>Get Started Now</)
    // Overlapping dashboard screenshot.
    expect(html).toContain('https://picsum.photos/seed/knotly-screen/1200/750')
    expect(html).toContain('alt="Knotly app dashboard preview"')
  })

  it('renders the brand strip with six client wordmarks', () => {
    expect(html).toContain('aria-label="Trusted by leading companies"')
    for (const brand of ['Nexora', 'Vantum', 'Brightly', 'Orbitix', 'Lumina', 'Keystone']) {
      expect(html).toContain(`>${brand}<`)
    }
  })

  it('renders six service cards with headings, copy and icon geometries', () => {
    expect(html).toContain('id="features"')
    expect(html).toMatch(/>Finally focus on my marketing strategy and delegate</)
    expect(html).toContain('In the old days, your website was the same for everyone.')
    expect(html.match(/<article/g)).toHaveLength(6)
    for (const title of [
      'Design &amp; creatives',
      'Telecommunication',
      'Restaurant',
      'Programing',
      'Architecture',
      'Photography',
    ]) {
      expect(html).toContain(`>${title}<`)
    }
    // Palette circles (four dots) + the palette body path.
    expect(html).toContain('cx="13.5"')
    expect(html).toContain(
      'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8',
    )
    // Phone path.
    expect(html).toContain('M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3')
    // Utensils-crossed paths.
    expect(html).toContain('m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8')
    // Code-2 (code-xml) paths.
    expect(html).toContain('m14.5 4-5 16')
    // Building-2 (building-complex) path.
    expect(html).toContain('M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9')
    // Camera circle (lens).
    expect(html).toContain('cx="12" cy="13" r="3"')
  })

  it('renders both about sections with headings, links and photos', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('id="convert"')
    expect(html).toContain('You have the power to personalize your website coding.')
    expect(html).toContain('Personalized experiences are proven to increase conversions')
    expect(html.match(/>See how it work</g)).toHaveLength(2)
    expect(html).toContain('https://picsum.photos/seed/knotly-about-1/800/700')
    expect(html).toContain('https://picsum.photos/seed/knotly-about-2/800/700')
    // Sparkles geometry (badge) + Target rings (badge).
    expect(html).toContain('M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594')
    expect(html).toContain('cx="12" cy="12" r="10"')
    expect(html).toContain('cx="12" cy="12" r="2"')
    // The photo comes after the copy in about one, before it in about two.
    const aboutOne = html.indexOf('id="about"')
    const aboutTwo = html.indexOf('id="convert"')
    expect(aboutOne).toBeLessThan(aboutTwo)
    expect(html.indexOf('knotly-about-1')).toBeLessThan(html.indexOf('knotly-about-2'))
  })

  it('renders the video band with the accessible play button', () => {
    expect(html).toContain('aria-label="Play video"')
    expect(html).toContain('https://picsum.photos/seed/knotly-video/1600/700')
    expect(html).toContain(
      'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
    )
  })

  it('renders the testimonials with heading and two quote cards', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toMatch(/>Amazing customer review</)
    for (const name of ['Robert Brown', 'Sarah Mitchell']) {
      expect(html).toContain(`>${name}<`)
    }
    expect(html).toContain('Creative designer')
    expect(html).toContain('Product lead')
    expect(html).toContain('Knotly helped us personalize every step of the journey')
    // Quote glyph (both paths).
    expect(html).toContain(
      'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2',
    )
    expect(html).toContain(
      'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2',
    )
  })

  it('renders the CTA band with headline, copy and Browse Job button', () => {
    expect(html).toContain('id="jobs"')
    expect(html).toMatch(/>Start finding your dream job</)
    expect(html).toContain('Browse thousands of roles matched to your skills')
    expect(html).toMatch(/>Browse Job</)
  })

  it('ships exactly one React island (the dark-mode toggle)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, socials, copyright and Component Dock credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toContain('>Knotly</h3>')
    expect(html).toContain('Knotly keeps your team connected with personalized experiences')
    for (const column of ['Our solutions', 'Company', 'Support']) {
      expect(html).toContain(`>${column}<`)
    }
    for (const link of ['Design &amp; creatives', 'Telecommunication', 'Help center', 'FAQ']) {
      expect(html).toContain(`>${link}<`)
    }
    expect(html.match(/Copyright © \d{4} Knotly\. All rights reserved\./)).toBeTruthy()
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="Facebook"')
    expect(html).toContain('aria-label="Pinterest"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the indigo brand tokens, gradient stops and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local @theme: the indigo primary scale (50–900) redeclared after
    // the shared tokens.css import — later @theme wins. Tailwind only emits
    // theme variables the markup actually uses, so assert the used tones.
    for (const tone of ['#c7ccff', '#5c68ff', '#404dff', '#343fd6']) {
      expect(css).toContain(tone)
    }
    // Gradient stops and accents.
    expect(css).toContain('#c054ff')
    expect(css).toContain('#5274ff')
    expect(css).toContain('#f067ff')
    expect(css).toContain('#cc51ff')
    // Text and section bands.
    expect(css).toContain('#1d2547')
    expect(css).toContain('#717b9b')
    expect(css).toContain('#f9f9ff')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts (display + body).
    expect(css).toContain('Muli')
    expect(css).toContain('Raleway')
  })
})
