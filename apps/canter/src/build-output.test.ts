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
    expect(html).toContain('<title>Canter — Equestrian Club Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + top bar contacts + eight anchors + toggle)', () => {
    expect(html).toContain('info@canter.com')
    expect(html).toContain('+880 123 12 658 439')
    expect(html).toContain('href="tel:+880****8439"')
    for (const anchor of [
      '#home',
      '#about',
      '#service',
      '#training',
      '#events',
      '#pricing',
      '#blog',
      '#contact',
    ]) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Home</)
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Service</)
    expect(html).toMatch(/>Training</)
    expect(html).toMatch(/>Events</)
    expect(html).toMatch(/>Pricing</)
    expect(html).toMatch(/>Blog</)
    expect(html).toMatch(/>Contact</)
    expect(html).toContain('Dark mode')
  })

  it('renders the hero with the headline, eyebrow, CTA and image', () => {
    expect(html).toContain('id="home"')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?Inter relation Between Horse &amp; Rider[\s\S]*?<\/h1>/)
    expect(html).toContain('Introducing Canter')
    expect(html).toContain('>Book Consultancy<')
    expect(html).toContain('https://picsum.photos/seed/canter-hero/1600/900')
  })

  it('renders the about/video block with heading, copy and play button', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('We are here to listen from you deliver exellence')
    expect(html).toContain('Lorem ipsum dolor sit amet')
    expect(html).toMatch(/>Play the video</)
    expect(html).toContain('https://picsum.photos/seed/canter-about/800/600')
    expect(html).toContain('alt="Rider training a horse in the arena"')
  })

  it('renders the six feature cards with titles and tinted icons', () => {
    expect(html).toContain('id="service"')
    expect(html).toMatch(/>Our Featured Services</)
    for (const title of [
      'Expert Technicians',
      'Professional Service',
      'Great Support',
      'Technical Skills',
      'Highly Recomended',
      'Positive Reviews',
    ]) {
      expect(html).toContain(`>${title}<`)
    }
    expect(html).toContain('decades of hands-on equestrian experience')
    expect(html).toContain('aria-hidden="true"')
  })

  it('renders the home about block with image, copy and Learn More', () => {
    expect(html).toContain('id="training"')
    expect(html).toContain("We've made a life that will change you")
    expect(html).toContain('>Learn More<')
    expect(html).toContain('href="#service"')
    expect(html).toContain('https://picsum.photos/seed/canter-homeabout/800/600')
    expect(html).toContain('alt="Horses grazing in a sunny paddock"')
  })

  it('renders the four pricing plans with prices and Purchase buttons', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Choose the best plan that suits you</)
    for (const plan of ['Basic', 'Economy', 'Premium', 'Enterprise']) {
      expect(html).toContain(`>${plan}<`)
    }
    expect(html).toContain('£199.00')
    expect(html).toContain('£299.00')
    expect(html).toContain('£399.00')
    expect(html).toContain('£499.00')
    expect(html.match(/>Purchase</g)).toHaveLength(4)
  })

  it('renders the booking section with form fields, button and two testimonials', () => {
    expect(html).toContain('id="consultancy"')
    expect(html).toMatch(/>Appointment Form</)
    expect(html).toContain('for="hc-name"')
    expect(html).toContain('for="hc-phone"')
    expect(html).toContain('for="hc-email"')
    expect(html).toContain('for="hc-service"')
    expect(html).toMatch(/>Book Appointment</)
    expect(html).toContain('Fannie Rowe')
    expect(html).toContain('Hulda Sutton')
    expect(html).toContain('What riders say')
  })

  it('renders the blog with three posts', () => {
    expect(html).toContain('id="blog"')
    expect(html).toMatch(/>Latest News from our Blog</)
    expect(html).toContain('Portable latest Fashion for young women')
    expect(html).toContain('Summer Riding Gear Essentials')
    expect(html).toContain('Equestrian Lifestyle &amp; Care Tips')
    expect(html).toContain('https://picsum.photos/seed/canter-blog-1/600/400')
    expect(html).toContain('https://picsum.photos/seed/canter-blog-3/600/400')
  })

  it('renders the gallery with six labeled images', () => {
    expect(html).toContain('id="events"')
    expect(html).toMatch(/>Moments at the Club</)
    for (let index = 1; index <= 6; index += 1) {
      expect(html).toContain(`https://picsum.photos/seed/canter-gallery-${index}/600/400`)
    }
    expect(html).toContain('alt="Horse jumping an obstacle"')
    expect(html).toContain('alt="Clubhouse at sunset"')
  })

  it('ships exactly four React islands (toggle, video play, appointment, newsletter)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(html.match(/client="load"/g)).toHaveLength(4)
  })

  it('contains the footer columns, newsletter, copyright and credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Canter</)
    expect(html).toMatch(/>About Us</)
    expect(html).toMatch(/>Contact Us</)
    expect(html).toMatch(/>Newsletter</)
    expect(html).toContain('012-6532-568-9746')
    expect(html).toContain('012-6532-569-9748')
    expect(html).toContain('for="canter-newsletter"')
    expect(html).toMatch(/Copyright © \d{4} Canter\. All rights reserved\./)
    expect(html.match(/aria-label="Facebook"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Twitter"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Dribbble"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Behance"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: pink-red brand, the five
    // feature-icon tints, ink headings, muted copy and the paper bands.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#f6214b')
    expect(css).toContain('#4cd3e3')
    expect(css).toContain('#f4e700')
    expect(css).toContain('#38a4ff')
    expect(css).toContain('#f45622')
    expect(css).toContain('#f44a40')
    // The build's CSS minifier shortens shorthandable hex values: the ink
    // token (#222222) lands as #222 and the muted token (#777777) as #777.
    expect(css).toContain('#222')
    expect(css).toContain('#777')
    expect(css).toContain('#f9f9ff')
    // Original font via Google Fonts (Poppins body + headings).
    expect(css).toContain('Poppins')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
