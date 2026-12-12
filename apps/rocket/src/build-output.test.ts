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
    expect(html).toContain('<title>Rocket — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (cyan-bordered brand + six anchors + toggle)', () => {
    expect(html).toContain('>Rocket</a>')
    expect(html).toContain('border-l-4 border-azure')
    for (const anchor of ['#home', '#about', '#pricing', '#features', '#blog', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About', 'Pricing', 'Features', 'Blog', 'Contact']) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the dark hero with headline, blurb, store buttons and phone mockup', () => {
    expect(html).toContain('id="home"')
    expect(html).toMatch(/>App That Suits You Better</)
    expect(html).toContain(
      'raises the standard for conduct, clarity, and care in every interaction',
    )
    expect(html).toContain('>Available on App Store</span>')
    expect(html).toContain('>Available on Play Store</span>')
    expect(html).toContain('https://picsum.photos/seed/rocket-hero/1600/900')
    expect(html).toContain('https://picsum.photos/seed/rocket-phone/600/900')
    expect(html).toContain('alt="Rocket app phone mockup"')
    // Apple + Smartphone geometries in the store boxes.
    expect(html).toContain(
      'M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10',
    )
    expect(html).toContain('<rect x="5" y="2" width="14" height="20" rx="2"')
  })

  it('renders the stats band with all five figures', () => {
    expect(html).toContain('bg-clip-text')
    const expected: [string, string][] = [
      ['100K+', 'Total Downloads'],
      ['10K+', 'Positive Reviews'],
      ['50K+', 'Daily Visitors'],
      ['0.02%', 'Uninstallation Rate'],
      ['15K+', 'Pro User'],
    ]
    for (const [figure, label] of expected) {
      expect(html).toContain(`>${figure}</h2>`)
      expect(html).toContain(`>${label}</p>`)
    }
  })

  it('renders three feature tiles with icons, titles and blurbs', () => {
    expect(html).toContain('id="features"')
    expect(html).toMatch(/>Unique Features</)
    expect(html).toContain('designed to convert visitors into loyal users')
    // Three feature tiles + three pricing cards use <article>.
    expect(html.match(/<article/g)).toHaveLength(6)
    for (const title of ['Expert Technicians', 'Professional Service', 'Great Support']) {
      expect(html).toContain(`>${title}</h3>`)
    }
    // BookOpen (two paths), Wrench, Headphones geometries.
    expect(html).toContain('M12 5v16')
    expect(html).toContain(
      'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057',
    )
    expect(html).toContain(
      'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7',
    )
  })

  it('renders both about sections with the shared heading, CTAs and photos', () => {
    expect(html).toContain('id="about-1"')
    expect(html).toContain('id="about-2"')
    const heading = 'We Believe that Interior beautifies the Total Architecture'
    expect(html.match(new RegExp(`>${heading}</h2>`, 'g'))).toHaveLength(2)
    expect(html).toContain('from the first tap')
    expect(html).toContain('your whole team can stand behind')
    expect(html).toMatch(/>Get Details</)
    expect(html).toContain('https://picsum.photos/seed/rocket-about-1/600/800')
    expect(html).toContain('https://picsum.photos/seed/rocket-about-2/600/800')
    // Photo comes first in about one, second in about two.
    expect(html.indexOf('rocket-about-1')).toBeLessThan(html.indexOf('rocket-about-2'))
  })

  it('renders the video band with the accessible play button', () => {
    expect(html).toContain('aria-label="Play video"')
    expect(html).toContain('https://picsum.photos/seed/rocket-video/1600/700')
    expect(html).toContain(
      'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
    )
    expect(html).toContain('href="https://www.youtube.com/watch?v=ARA0AxrnHdM"')
  })

  it('renders the testimonial with name, rating and four avatars', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toContain('>Fanny Spencer</h3>')
    expect(html).toContain('Rated 5 out of 5')
    expect(html).toContain('As conscious travelers we must always be concerned about our planet.')
    expect(html).toContain('alt="Customer avatar 1"')
    expect(html).toContain('alt="Customer avatar 4"')
    expect(html.match(/rocket-customer-/g)).toHaveLength(4)
    // Quote glyph (both paths) + star geometry.
    expect(html).toContain(
      'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2',
    )
    expect(html).toContain(
      'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16',
    )
  })

  it('renders the screenshots section with heading and four images', () => {
    expect(html).toContain('id="screens"')
    expect(html).toMatch(/>Featured Screens</)
    expect(html).toContain('clean screens designed to keep every task one tap away')
    expect(html.match(/rocket-screen-/g)).toHaveLength(4)
  })

  it('renders the pricing section with three plans and purchase buttons', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Suitable Pricing Plans</)
    expect(html).toContain('Pick the plan that matches your team')
    for (const plan of ['Standard', 'Business', 'Ultimate']) {
      expect(html).toContain(`>${plan}</h3>`)
    }
    for (const price of ['£199', '£399', '£499']) {
      expect(html).toContain(`>${price}</p>`)
    }
    expect(html.match(/>Purchase Plan</g)).toHaveLength(3)
    expect(html).toContain('>Manual Backup Provided<')
  })

  it('ships exactly two React islands (dark-mode toggle + newsletter form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    expect(html).toContain('aria-label="Switch to dark mode"')
    expect(html).toContain('aria-label="Subscribe"')
  })

  it('contains the footer columns, newsletter, socials, copyright and Component Dock credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Newsletter<\/h4>/)
    expect(html).toContain('You can trust us — we only send promo offers.')
    for (const column of ['Top Products', 'Quick Links', 'Features', 'Resources']) {
      expect(html).toContain(`>${column}</h4>`)
    }
    for (const link of ['Managed Website', 'Brand Assets', 'Automation', 'Agencies']) {
      expect(html).toContain(`>${link}</a>`)
    }
    expect(html.match(/Copyright © \d{4} Rocket\. All rights reserved\./)).toBeTruthy()
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the cyan/blue brand tokens, surfaces and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Cyan accent + deep blue primary (the brand gradient stops).
    expect(css).toContain('#46dbf9')
    expect(css).toContain('#204be3')
    // Dark surfaces and light section bands.
    expect(css).toContain('#04091e')
    // Tailwind minifies hex: #222222 → #222, #777777 → #777.
    expect(css).toContain('#222')
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('#f8fcff')
    expect(css).toContain('#777')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts (display + body).
    expect(css).toContain('Poppins')
    expect(css).toContain('Roboto')
    expect(css).not.toContain('Inter')
  })
})
