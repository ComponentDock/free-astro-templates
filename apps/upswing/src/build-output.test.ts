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
    expect(html).toContain('<title>Upswing — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/upswing-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Poppins')
  })

  it('contains the navbar shell (brand, four anchors, Sign Up, toggle)', () => {
    expect(flat).toContain('>Upswing</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#features', '#pricing', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'Pricing', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Sign Up</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, CTA and photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain(
      'Build a better business <span class="text-primary-600">&amp; faster</span>',
    )
    expect(flat).toContain('Ut enim ad minim veniam.')
    expect(flat).toContain('>Begin Free Trial</a>')
    expect(flat).toContain('href="#pricing"')
    expect(flat).toContain('https://picsum.photos/seed/upswing-hero/640/560')
  })

  it('renders the three service cards with lucide geometry', () => {
    expect(flat).toContain('aria-label="Services"')
    for (const title of ['Unique Design', 'Business Solution', 'Customer Support']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat.match(/>Read More<\/a>/g)).toHaveLength(3)
    // lucide Lightbulb (3 paths), Briefcase (path + rect), Headset (2 paths).
    expect(flat).toContain(
      'd="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"',
    )
    expect(flat).toContain('d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"')
    expect(flat).toContain('<rect width="20" height="14" x="2" y="6" rx="2"')
    expect(flat).toContain(
      'd="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"',
    )
  })

  it('renders the six feature tiles', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('Form Female From Cattle Evening.')
    for (const tile of [
      'Cloud Compatibility',
      'On Time Delivery',
      'Easy to Use',
      'Mobile Application',
      'Add New Project',
      'Generating Leads',
    ]) {
      expect(flat).toContain(`>${tile}</h3>`)
    }
    // lucide Cloud, Clock circle, MousePointerClick, Smartphone rect.
    expect(flat).toContain('d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"')
    expect(flat).toContain('<circle cx="12" cy="12" r="10"')
    expect(flat).toContain(
      'd="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"',
    )
    expect(flat).toContain('<rect width="14" height="20" x="5" y="2" rx="2"')
  })

  it('renders the dark feature band with its heading and two rows', () => {
    expect(flat).toContain('aria-label="Feature band"')
    expect(flat).toContain('Easy to Use <span class="text-primary-400">Mobile Application</span>')
    expect(flat).toContain('>Add New Project</h3>')
    expect(flat).toContain('>Generating Leads</h3>')
    // lucide FolderPlus + TrendingUp geometry.
    expect(flat).toContain(
      'd="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"',
    )
    expect(flat).toContain('d="m22 7-8.5 8.5-5-5L2 17"')
  })

  it('renders the pricing section with four plans and 24 check rows', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('Our Pricing Plan')
    for (const [name, price] of [
      ['Standard', '$25'],
      ['Business', '$35'],
      ['Premium', '$45'],
      ['Ultimate', '$55'],
    ]) {
      expect(flat).toContain(`>${name}</h3>`)
      expect(flat).toContain(`>${price}<`)
    }
    expect(flat.match(/>Purchase Now<\/button>/g)).toHaveLength(4)
    expect(flat.match(/2GB Bandwidth/g)).toHaveLength(4)
    // lucide Check geometry — one per feature row, six per plan, four plans.
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(24)
  })

  it('renders the stats split with photo, heading and three icon rows', () => {
    expect(flat).toContain('aria-label="Stats"')
    expect(flat).toContain('https://picsum.photos/seed/upswing-stats/640/560')
    expect(flat).toContain('And appear great open bearing evening dominion vodi')
    for (const label of [
      'Set dry signs spirit a kind First shall them.',
      // The exported HTML escapes the apostrophe: you&#39;re.
      'He two face one moved dominion man you&#39;re likeness',
      'Sea forth fill have divide be dominion from life',
    ]) {
      expect(flat).toContain(label)
    }
    // lucide Brush, SquareCheck rect, Ruler geometry.
    expect(flat).toContain('d="M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"')
    expect(flat).toContain('<rect width="18" height="18" x="3" y="3" rx="2"')
    expect(flat).toContain(
      'd="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"',
    )
  })

  it('renders the blog section with three post cards', () => {
    expect(flat).toContain('Read Our Latest News')
    expect(flat.match(/https:\/\/picsum\.photos\/seed\/upswing-blog\/640\/360/g)).toHaveLength(3)
    for (const title of [
      'How to launch a product users actually remember',
      'The simple growth playbook behind our best quarter',
      'Five lessons from shipping software at scale',
    ]) {
      expect(flat).toContain(title)
    }
    expect(flat.match(/>Software \/ Business</g)).toHaveLength(3)
    expect(flat.match(/>02 Comments</g)).toHaveLength(3)
  })

  it('renders the brands strip with five client names', () => {
    expect(flat).toContain('aria-label="Client brands"')
    for (const brand of ['Hexlab', 'Vantage', 'Northwind', 'Pixelcraft', 'Orbital']) {
      expect(flat).toContain(`>${brand}</p>`)
    }
  })

  it('renders the footer with columns, contact info, socials and credit', () => {
    expect(flat).toContain('id="contact"')
    for (const column of ['About Us', 'Contact Info', 'Important Link', 'Newsletter']) {
      expect(flat).toContain(`>${column}</h2>`)
    }
    expect(flat).toContain('600/B, South Bhadalta, Bagbazar')
    expect(flat).toContain('+1 234 567 890')
    expect(flat).toContain('hello@upswing.example')
    expect(flat).toContain('aria-label="Newsletter signup"')
    expect(flat).toContain('placeholder="Email Address"')
    expect(flat.match(/>Subscribe<\/button>/g)).toHaveLength(1)
    expect(flat.match(/Copyright © \d{4} Upswing\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('Made with <span aria-hidden="true">♥</span> by <a')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    expect(flat.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
  })

  it('ships exactly two React islands (navbar, newsletter form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
  })

  it('generates the upswing tokens and font into the stylesheet', () => {
    expect(css).not.toBe('')
    // Pink brand scale keyed on primary-600 (#f84b67).
    expect(css).toContain('#f84b67')
    expect(css).toMatch(/#f4738a\b|#f8a5b2\b/)
    // Section backgrounds and text tokens (lightningcss may shorten
    // repeated-digit hex: #888888 → #888).
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('#f0e9ff')
    expect(css).toMatch(/#1d1d1d\b/)
    expect(css).toMatch(/#888888\b|#888\b/)
    // Declared-but-unused accents still ship (@theme static).
    expect(css).toContain('#4cd3e3')
    expect(css).toContain('#f8b600')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts.
    expect(css).toContain('Poppins')
  })
})
