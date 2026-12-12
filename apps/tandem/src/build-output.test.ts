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
    expect(html).toContain('<title>Tandem — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/tandem-')
  })

  it('contains the header shell (brand + six anchors + Sign Up + toggle)', () => {
    expect(html).toContain('>Tandem</a>')
    expect(html).toContain('border-l-4 border-white')
    for (const anchor of ['#home', '#about', '#features', '#pricing', '#faq', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About', 'Features', 'Pricing', 'FAQ', 'Contact']) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toContain('>Sign Up</a>')
    expect(html).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the gradient hero with headline, blurb, CTA and phone mockup', () => {
    expect(html).toContain('id="home"')
    expect(html).toMatch(/<h1[^>]*>\s*Start your amazing stuff through tandem\.\s*</)
    expect(html).toContain('Build, launch, and grow your mobile app with Tandem')
    expect(html).toMatch(/>Download App</)
    expect(html).toContain('https://picsum.photos/seed/tandem-phone/600/900')
    expect(html).toContain('alt="Tandem app phone mockup"')
  })

  it('renders the about split with heading, blurb and progress bars', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('>About Tandem</h2>')
    expect(html).toContain('>Our Progress</h3>')
    for (const [label, value] of [
      ['UI Design', '90'],
      ['Development', '80'],
      ['Marketing', '70'],
    ]) {
      expect(html).toContain(`aria-label="${label}"`)
      expect(html).toContain(`aria-valuenow="${value}"`)
      expect(html).toContain(`width: ${value}%`)
    }
    expect(html.match(/role="progressbar"/g)).toHaveLength(3)
  })

  it('renders both split sections with the shared heading and CTAs', () => {
    expect(html.match(/>Great Application Ever</g)).toHaveLength(2)
    expect(html.match(/>Learn More</g)).toHaveLength(3)
    expect(html).toContain('https://picsum.photos/seed/tandem-split-1/600/500')
    expect(html).toContain('aria-label="Play the Tandem video"')
  })

  it('renders the brand features band with six icon tiles', () => {
    expect(html).toContain('id="features"')
    expect(html).toMatch(/>Features</)
    expect(html).toMatch(/>Powerful Features As Always</)
    for (const title of [
      'Fast &amp; Powerful',
      'Easily Editable',
      'Cloud Storage',
      'Easy Notifications',
      'Fully Responsive',
      'Editable Layout',
    ]) {
      expect(html).toContain(`>${title}</h3>`)
    }
    // lucide Zap + PenLine + Cloud + Bell + MonitorSmartphone + Layout geometry.
    expect(html).toContain('d="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002')
    expect(html).toContain('d="M13 21h8"')
    expect(html).toContain('d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"')
    expect(html).toContain('d="M10.268 21a2 2 0 0 0 3.464 0"')
    expect(html).toContain('d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"')
    expect(html).toContain('<rect x="16" y="12" width="6" height="10" rx="2"')
    expect(html).toContain('<rect x="3" y="3" width="18" height="18" rx="2"')
  })

  it('renders the testimonial with quote glyph, quote and byline', () => {
    expect(html).toContain('id="review"')
    expect(html).toMatch(/>Testimonials</)
    expect(html).toMatch(/>Our Clients Love Us</)
    expect(html).toContain('Tandem gave our product the landing page it deserved')
    expect(html).toContain('>Ashekur Rahman</h3>')
    expect(html).toContain('>Art Director</p>')
    expect(html).toContain('https://picsum.photos/seed/tandem-customer/96/96')
  })

  it('renders the screenshots band with three seeded screens', () => {
    expect(html).toContain('id="screenshot"')
    expect(html).toMatch(/>Screenshot 01</)
    for (const screen of [1, 2, 3]) {
      expect(html).toContain(`https://picsum.photos/seed/tandem-screen-${screen}/400/800`)
      expect(html).toContain(`alt="Tandem screenshot ${screen}"`)
    }
  })

  it('renders the approach band with three centred cards', () => {
    expect(html).toMatch(/>Our Approach to Design is Pretty Simple and Clear</)
    for (const title of ['Easy Notifications', 'Fully Responsive', 'Editable Layout']) {
      expect(html).toContain(`>${title}</h3>`)
    }
  })

  it('renders the download band with both store buttons', () => {
    expect(html).toContain('id="download"')
    expect(html).toMatch(/>Download The App</)
    expect(html).toContain('>Available on App Store</span>')
    expect(html).toContain('>Available on Play Store</span>')
    // lucide Apple + Smartphone geometry.
    expect(html).toContain(
      'M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10',
    )
    expect(html).toContain('<rect x="5" y="2" width="14" height="20" rx="2"')
  })

  it('renders the pricing section with three plans and purchase buttons', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Pricing Plan</)
    expect(html).toMatch(/>Our Awesome Pricing Plan</)
    const plans: [string, string][] = [
      ['Free', '$0'],
      ['Medium', '$49'],
      ['Business', '$99'],
    ]
    for (const [name, price] of plans) {
      expect(html).toContain(`>${name}</h3>`)
      expect(html).toContain(`>${price}</p>`)
    }
    expect(html.match(/>Purchase</g)).toHaveLength(3)
    for (const feature of [
      'Easy Installations',
      'Unlimited support',
      'Free Forever',
      'Unique Elements',
    ]) {
      expect(html).toContain(`>${feature}</li>`)
    }
  })

  it('renders the FAQ section with its accordion island', () => {
    expect(html).toContain('id="faq"')
    expect(html).toMatch(/>FAQ</)
    expect(html).toMatch(/>Frequently Asked Questions</)
    for (const question of [
      'Is Tandem really free to use?',
      'Can I customize the design?',
      'Does Tandem support my app platform?',
    ]) {
      expect(html).toContain(`>${question}</h3>`)
      expect(html).toContain('aria-expanded="false"')
    }
  })

  it('ships exactly three React islands (theme toggle + FAQ + subscribe)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    expect(html).toContain('aria-label="Switch to dark mode"')
    expect(html).toContain('for="subscribe-email"')
    expect(html).toContain('placeholder="Email address"')
    expect(html).toContain('>Subscribe</button>')
  })

  it('contains the footer columns, socials, copyright and Component Dock credit', () => {
    expect(html).toContain('<footer')
    for (const title of ['About', 'Solutions', 'Company', 'Subscribe for More Features']) {
      expect(html).toContain(`>${title}</h3>`)
    }
    expect(html).toMatch(/Copyright © \d{4} Tandem\. All rights reserved\./)
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('counts twelve card articles across the three card grids', () => {
    expect(html.match(/<article/g)).toHaveLength(12)
  })

  it('generates the blue brand tokens and the Open Sans font into the stylesheet', () => {
    expect(css).not.toBe('')
    // Brand blue: hero gradient end / band / buttons #5e88fc.
    expect(css).toContain('#5e88fc')
    // Supporting azure accent #768ede (store-button hover gradient start).
    expect(css).toContain('#768ede')
    // Ink headings + night surfaces + paper bands.
    expect(css).toContain('#434345')
    expect(css).toContain('#2b2b3d')
    expect(css).toContain('#f5f6ff')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts (display + body).
    expect(css).toContain('Open Sans')
    expect(css).not.toContain('Inter')
  })
})
