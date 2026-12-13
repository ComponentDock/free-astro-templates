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
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    // Whitespace-normalised copy for text assertions: source line breaks
    // survive into the exported HTML, so match text against this.
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Nodely — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/nodely-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Barlow+Semi+Condensed')
  })

  it('contains the navbar shell (brand, four anchors, Sign up, toggle)', () => {
    expect(flat).toContain('>Nodely</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#features', '#pricing', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'Pricing', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Sign up</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, CTA and photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Building Networks <span class="text-primary-600">For People</span>')
    expect(flat).toContain('Ut enim ad minim veniam.')
    expect(flat).toContain('>Try for free</a>')
    expect(flat).toContain('href="#features"')
    expect(flat).toContain('https://picsum.photos/seed/nodely-hero/640/720')
  })

  it('renders the three feature tiles with lucide geometry', () => {
    expect(flat).toContain('id="features"')
    for (const title of ['Fully Secured', 'Unique Design', 'A Volunteer']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide ShieldCheck (2 paths), PenTool (paths + circle), HeartHandshake.
    expect(flat).toContain('d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01')
    expect(flat).toContain('d="M15.707 21.293a1 1 0 0 1-1.414 0')
    expect(flat).toContain('d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676')
  })

  it('renders both split sections with headings and Learn More links', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('Easy To Access Social Media')
    expect(flat).toContain('https://picsum.photos/seed/nodely-about/640/480')
    expect(flat).toContain('id="opportunity"')
    expect(flat).toContain('With efficiency to unlock more opportunities')
    expect(flat).toContain('https://picsum.photos/seed/nodely-opportunity/640/480')
    expect(flat.match(/>Learn More<\/a>/g)).toHaveLength(2)
    expect(flat).toContain('lg:order-2')
    expect(flat).toContain('lg:order-1')
  })

  it('renders the pricing section with four plans', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('Simple Pricing')
    for (const [name, price] of [
      ['Standard', '$50.00'],
      ['Business', '$50.00'],
      ['Premium', '$60.00'],
      ['Ultimate', '$80.00'],
    ]) {
      expect(flat).toContain(`>${name}</h3>`)
      expect(flat).toContain(`>${price}<`)
    }
    expect(flat.match(/>Purchase Now<\/button>/g)).toHaveLength(4)
    expect(flat.match(/2GB Bandwidth/g)).toHaveLength(4)
    // lucide Check geometry — one per feature row, six per plan, four plans.
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(24)
  })

  it('renders the reviews carousel with the first quote and controls', () => {
    expect(flat).toContain('id="reviews"')
    expect(flat).toContain('aria-label="Reviews"')
    expect(flat).toContain('aria-label="Mitchel Jeferson"')
    expect(flat).toContain('With efficiency to unlock more opportunities. Saw shall light')
    expect(flat).toContain('CEO of softking')
    expect(flat).toContain('aria-label="Previous review"')
    expect(flat).toContain('aria-label="Next review"')
    expect(flat.match(/aria-label="Go to review \d"/g)).toHaveLength(3)
    expect(flat).toContain('aria-current="true"')
    // The other two quotes live in the island's JS payload — asserted by
    // Reviews.test.tsx instead.
  })

  it('renders the subscribe band with heading, blurb and form island', () => {
    expect(flat).toContain('id="subscribe"')
    expect(flat).toContain('Experience the most simple way to manage business')
    expect(flat).toContain('Start your free trial today — no credit card required.')
    expect(flat).toContain('aria-label="Subscribe form"')
    expect(flat).toContain('placeholder="Enter your email address"')
    expect(flat).toContain('>Subscribe</button>')
  })

  it('renders the clients strip with five client names', () => {
    expect(flat).toContain('aria-label="Client logos"')
    for (const client of ['Hexlab', 'Vantage', 'Northwind', 'Pixelcraft', 'Orbital']) {
      expect(flat).toContain(`>${client}</p>`)
    }
  })

  it('renders the footer with link columns, socials, copyright and credit', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>About Nodely</h2>')
    expect(flat).toContain('>Quick Links</h2>')
    expect(flat).toContain('>My Account</h2>')
    expect(flat.match(/Copyright © \d{4} Nodely\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('Made with <span aria-hidden="true">♥</span> by Nodely')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    expect(flat.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
  })

  it('ships exactly three React islands (navbar, reviews, subscribe)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
  })

  it('generates the nodely tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Orange brand scale keyed on primary-600 (#ff4800).
    expect(css).toContain('#ff4800')
    expect(css).toMatch(/#ffa585\b|#ff7a52\b/)
    // Section backgrounds and text tokens (lightningcss may shorten
    // repeated-digit hex: #888888 → #888).
    expect(css).toMatch(/#f9f9ff\b/)
    expect(css).toMatch(/#f0e9ff\b/)
    expect(css).toMatch(/#f7f7f7\b|#f7f\b/)
    expect(css).toMatch(/#182028\b/)
    expect(css).toMatch(/#888888\b|#888\b/)
    // Declared-but-unused accents still ship (@theme static).
    expect(css).toContain('#4cd3e3')
    expect(css).toContain('#38a4ff')
    expect(css).toContain('#7c32ff')
    expect(css).toContain('#f4e700')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts (body + accent).
    expect(css).toContain('Barlow Semi Condensed')
    expect(css).toContain('Rajdhani')
  })
})
