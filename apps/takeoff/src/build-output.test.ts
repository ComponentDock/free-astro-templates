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
    expect(html).toContain('<title>Takeoff — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/takeoff-')
  })

  it('contains the header shell (white-bordered brand + seven anchors + toggle)', () => {
    expect(html).toContain('>Takeoff</a>')
    expect(html).toContain('border-l-4 border-white')
    for (const anchor of [
      '#home',
      '#about',
      '#features',
      '#screenshot',
      '#pricing',
      '#review',
      '#contact',
    ]) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of [
      'Home',
      'About',
      'Features',
      'Screenshot',
      'Pricing',
      'Review',
      'Contact',
    ]) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the gradient hero with headline, blurb, CTA and phone mockup', () => {
    expect(html).toContain('id="home"')
    expect(html).toMatch(/>Perfect Landing Page</)
    expect(html).toContain(
      'The Best Template For Your Mobile App To Showcase And Acquire New Customers All around the globe.',
    )
    expect(html).toMatch(/>Download Now</)
    expect(html).toContain('https://picsum.photos/seed/takeoff-phone/600/900')
    expect(html).toContain('alt="Takeoff app phone mockup"')
  })

  it('renders the about split with heading, check-disc features and screen image', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('>Work the way you live</h2>')
    for (const feature of ['Fully Responsive Design', 'Android Platform', 'Strategy Solutions']) {
      expect(html).toContain(`>${feature}</li>`)
    }
    // lucide Check geometry.
    expect(html).toContain('d="M20 6 9 17l-5-5"')
    expect(html).toContain('https://picsum.photos/seed/takeoff-about/500/900')
  })

  it('renders the orange features band with six icon tiles', () => {
    expect(html).toContain('id="features"')
    expect(html).toMatch(/>Best Features</)
    for (const title of [
      'Unlimited Features',
      'Cloud Storage',
      'Modern Design',
      'Android Platform',
      'Strategy Solutions',
      'Fully Responsive Design',
    ]) {
      expect(html).toContain(`>${title}</h3>`)
    }
    // lucide Infinity + Cloud + Sparkles geometries.
    expect(html).toContain('d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"')
    expect(html).toContain('d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"')
    expect(html).toContain('M11.017 2.814a1 1 0 0 1 1.966 0')
  })

  it('renders the screenshots band with four labelled phone screens', () => {
    expect(html).toContain('id="screenshot"')
    expect(html).toMatch(/>Screenshots</)
    for (const screen of [1, 2, 3, 4]) {
      expect(html).toContain(`https://picsum.photos/seed/takeoff-screen-${screen}/400/800`)
      expect(html).toContain(`alt="Takeoff screen ${screen}"`)
    }
  })

  it('renders the download band with both store buttons', () => {
    expect(html).toContain('id="download"')
    expect(html).toMatch(/>Download Takeoff</)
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
    const plans: [string, string][] = [
      ['Basic', '$50/m'],
      ['Premium', '$150/m'],
      ['Unlimited', '$250/m'],
    ]
    for (const [name, price] of plans) {
      expect(html).toContain(`>${name}</h3>`)
      expect(html).toContain(`>${price}</p>`)
    }
    expect(html.match(/>Purchase</g)).toHaveLength(3)
    expect(html).toContain('>Popular<')
    for (const feature of [
      '10 User',
      '50 Email Accounts',
      '100 MB Disk Space',
      '2 Subdomains',
      'Free Updates',
      'Support 24/7',
    ]) {
      expect(html).toContain(`>${feature}</li>`)
    }
  })

  it('renders the team band with four members and the stats row', () => {
    expect(html).toContain('id="team"')
    expect(html).toMatch(/>Meet my team</)
    for (const member of ['John Deo', 'Sarah Kim', 'Alex Chen', 'Maria Garcia']) {
      expect(html).toContain(`>${member}</h3>`)
    }
    for (const [figure, label] of [
      ['20K', 'Happy Clients'],
      ['5K', 'Projects Done'],
      ['30K', 'Cups of Coffee'],
      ['50', 'Team Members'],
    ]) {
      expect(html).toContain(`>${figure}</dd>`)
      expect(html).toContain(`>${label}</p>`)
    }
  })

  it('renders the testimonial with quote glyph, quote and byline', () => {
    expect(html).toContain('id="review"')
    expect(html).toMatch(/>Testimonial</)
    expect(html).toContain(
      'Takeoff helped us ship our product weeks ahead of schedule, and the support team has been phenomenal from day one.',
    )
    expect(html).toContain('>John Deo</h3>')
    expect(html).toContain('>CEO Of iphone</p>')
    expect(html).toContain('https://picsum.photos/seed/takeoff-customer/96/96')
  })

  it('renders the blog band with three posts', () => {
    expect(html).toContain('id="blog"')
    expect(html).toMatch(/>Our Latest Blog</)
    expect(html.match(/>Work For Success</g)).toHaveLength(3)
    expect(html.match(/>Read More</g)).toHaveLength(3)
  })

  it('renders the contact section with the message form and newsletter card', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Contact US</)
    for (const placeholder of [
      'Your Name *',
      'Your Email address*',
      'Your Subject*',
      'Your Message*',
    ]) {
      expect(html).toContain(`placeholder="${placeholder}"`)
    }
    expect(html).toContain('>Send Message</button>')
    expect(html).toMatch(/>Subscribe to our Newsletter</)
    expect(html).toContain('placeholder="Enter your email"')
    expect(html).toContain('>Sign Up</button>')
  })

  it('ships exactly two React islands (theme toggle + newsletter)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    expect(html).toContain('aria-label="Switch to dark mode"')
    expect(html).toContain('for="takeoff-newsletter"')
  })

  it('contains the footer brand, socials, copyright and Component Dock credit', () => {
    expect(html).toContain('<footer')
    expect(html).toMatch(/>Takeoff<\/p>/)
    expect(html).toMatch(/Copyright © \d{4} Takeoff\. All rights reserved\./)
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('counts sixteen card articles across the four card grids', () => {
    expect(html.match(/<article/g)).toHaveLength(16)
  })

  it('generates the orange brand tokens and the Montserrat font into the stylesheet', () => {
    expect(css).not.toBe('')
    // Brand orange: hero gradient start #ff8340 → band/brand #ff6818.
    expect(css).toContain('#ff8340')
    expect(css).toContain('#ff6818')
    // Supporting azure accent.
    expect(css).toContain('#00b0ff')
    // Ink headings + night surfaces + paper bands.
    expect(css).toContain('#272727')
    expect(css).toContain('#f3f3f3')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts (display + body).
    expect(css).toContain('Montserrat')
    expect(css).not.toContain('Inter')
  })
})
