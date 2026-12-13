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
    expect(html).toContain('<title>Upleap — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/upleap-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Rajdhani')
    expect(html).toContain('family=Roboto')
  })

  it('contains the navbar shell (brand, four anchors, Free Trial, toggle)', () => {
    expect(flat).toContain('>Upleap</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#features', '#pricing', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'Pricing', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Free Trial</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, CTAs, play glyph and photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Mass People Oriented Software')
    expect(flat).toContain('Ut enim ad minim.')
    expect(flat).toContain('>Get Started</a>')
    expect(flat).toContain('watch the video')
    expect(flat).toContain('https://picsum.photos/seed/upleap-hero/640/560')
    // lucide Play geometry.
    expect(flat).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
  })

  it('renders the features intro with its heading and CTA', () => {
    expect(flat).toContain('aria-label="Features"')
    expect(flat).toContain('Exclusive Stunning Features')
    expect(flat).toContain('>A Complete Software Based Website</h2>')
    expect(flat).toContain('>Start Free Trial Now!</a>')
  })

  it('renders the three feature tiles with lucide geometry', () => {
    expect(flat).toContain('aria-label="Feature tiles"')
    expect(flat).toContain('>Stunning Visuals</h2>')
    for (const title of ['Design Trends', 'Development', 'Delivery']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide Palette (path + four filled r=.5 dots).
    expect(flat).toContain(
      'd="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"',
    )
    expect(flat.match(/r="0.5"/g)).toHaveLength(4)
    // lucide Code2 resolves to the code-xml glyph (2 paths + slash).
    expect(flat).toContain('d="m18 16 4-4-4-4"')
    expect(flat).toContain('d="m6 8-4 4 4 4"')
    expect(flat).toContain('d="m14.5 4-5 16"')
    expect(flat).toContain('<rect x="3" y="3" width="18" height="18" rx="2"')
    // lucide Truck (3 paths + two wheel circles).
    expect(flat).toContain('d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"')
    expect(flat).toContain('<circle cx="17" cy="18" r="2"')
    expect(flat).toContain('<circle cx="7" cy="18" r="2"')
  })

  it('renders the three split sections with the middle flip class', () => {
    expect(flat).toContain('aria-label="Split sections"')
    expect(flat.match(/We Believe that Inner beauty Lasts Long/g)).toHaveLength(3)
    expect(flat.match(/Modern Daesign Trends/g)).toHaveLength(3)
    expect(flat.match(/https:\/\/picsum\.photos\/seed\/upleap-split-/g)).toHaveLength(3)
    expect(flat.match(/>Learn More<\/a>/g)).toHaveLength(3)
    // Astro escapes `&` in the attribute value of the middle row.
    expect(flat.match(/lg:\[&amp;>\*:first-child\]:order-2/g)).toHaveLength(1)
  })

  it('renders the features-specs section with three cards', () => {
    expect(flat).toContain('aria-label="Features specifications"')
    expect(flat).toContain('Features Specifications')
    expect(flat).toContain('>Amazing Features That make it Awesome!</h2>')
    for (const title of ['Pixel Perfect Design', 'Secure by Default', 'Blazing Fast Load']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide Layers (3 paths), ShieldCheck (2 paths), Zap (1 path).
    expect(flat).toContain(
      'd="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"',
    )
    expect(flat).toContain('d="m9 12 2 2 4-4"')
    expect(flat).toContain('d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002')
  })

  it('renders the pricing section with three plans and twelve check rows', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('Our Pricing Plan')
    for (const [name, price] of [
      ['Real Basic', '$19'],
      ['Real Standard', '$39'],
      ['Real Ultimate', '$59'],
    ]) {
      expect(flat).toContain(`>${name}</h3>`)
      expect(flat).toContain(`>${price}<`)
    }
    expect(flat.match(/>Purchase Now<\/button>/g)).toHaveLength(3)
    expect(flat.match(/\/month/g)).toHaveLength(3)
    // lucide Check geometry — one per feature row, four rows per plan.
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(12)
  })

  it('renders the brands strip with five seeded logos', () => {
    expect(flat).toContain('aria-label="Client brands"')
    expect(flat).toContain('What Our Clients Say About Us')
    expect(flat.match(/https:\/\/picsum\.photos\/seed\/upleap-brand-/g)).toHaveLength(5)
    expect(flat.match(/alt="Client brand logo /g)).toHaveLength(5)
  })

  it('renders the impress band with its heading and CTA', () => {
    expect(flat).toContain('aria-label="Impress band"')
    expect(flat).toContain('Got Impressed to our features?')
    expect(flat).toContain('>Start Free Trial</a>')
  })

  it('renders the footer with columns, contact info, socials and credit', () => {
    expect(flat).toContain('id="contact"')
    for (const column of ['About Us', 'Contact Info', 'Important Link', 'Newsletter']) {
      expect(flat).toContain(`>${column}</h2>`)
    }
    expect(flat).toContain('600/B, South Bhadalta, Bagbazar')
    expect(flat).toContain('+1 234 567 890')
    expect(flat).toContain('hello@upleap.example')
    // lucide MapPin (path + circle), Phone (path), Mail (path + rect).
    expect(flat).toContain('<circle cx="12" cy="10" r="3"')
    expect(flat).toContain(
      'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
    )
    expect(flat).toContain('d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
    expect(flat).toContain('aria-label="Newsletter signup"')
    expect(flat).toContain('placeholder="Email Address"')
    expect(flat.match(/>Subscribe<\/button>/g)).toHaveLength(1)
    expect(flat.match(/Copyright © \d{4} Upleap\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('Made with <span aria-hidden="true">♥</span> by Upleap')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    expect(flat.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
  })

  it('ships exactly two React islands (navbar, newsletter form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
  })

  it('generates the upleap tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Purple brand scale keyed on primary-600 (#8252fa).
    expect(css).toContain('#8252fa')
    expect(css).toMatch(/#a47dff\b|#8f5cff\b/)
    // Section backgrounds and text tokens (lightningcss may shorten
    // repeated-digit hex: #222222 → #222, #777777 → #777).
    expect(css).toContain('#f9f9ff')
    expect(css).toMatch(/#222222\b|#222\b/)
    expect(css).toMatch(/#777777\b|#777\b/)
    // Declared-but-unused accents still ship (@theme static).
    expect(css).toContain('#eca2f1')
    expect(css).toContain('#f8b600')
    expect(css).toContain('#4cd3e3')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts.
    expect(css).toContain('Rajdhani')
    expect(css).toContain('Roboto')
  })
})
