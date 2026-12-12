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
    expect(html).toContain('<title>Bundle — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/bundle-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
  })

  it('contains the header shell (brand + four anchors + toggle)', () => {
    expect(flat).toContain('>Bundle</a>')
    expect(flat).toContain('border-l-4 border-primary-400')
    for (const anchor of ['#home', '#features', '#pricing', '#screens']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'Pricing', 'Screens']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
    expect(flat).toContain('aria-label="Main navigation"')
  })

  it('renders the gradient hero with headline, blurb, CTA and phone mockup', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('from-brand-start to-brand-end')
    expect(flat).toContain('The Best App in the Universe')
    expect(flat).toContain('great software')
    expect(flat).toContain('>Explore Now</a>')
    expect(flat).toContain('https://picsum.photos/seed/bundle-phone/320/640')
    expect(flat).toContain('alt="Bundle app phone mockup"')
  })

  it('renders the features section with four Maintenance tiles', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('Unique Features')
    expect(flat.match(/Maintenance/g)).toHaveLength(4)
    expect(flat).toContain('proactive upkeep, updates, and care')
    expect(flat).toContain('encrypted storage, and dependable backups')
    expect(flat).toContain('Lightning-fast loading and instant responses')
    expect(flat).toContain('Friendly human support whenever you need it')
    // lucide Wrench + ShieldCheck + Zap + Headphones geometry.
    expect(flat).toContain(
      'd="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"',
    )
    expect(flat).toContain('d="m9 12 2 2 4-4"')
    expect(flat).toContain(
      'd="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"',
    )
    expect(flat).toContain(
      'd="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"',
    )
  })

  it('renders the two about splits with the shared heading and video overlay', () => {
    expect(flat).toContain('id="about"')
    expect(flat.match(/We Believe that Interior beautifies the Total Architecture/g)).toHaveLength(
      2,
    )
    expect(flat.match(/See Details/g)).toHaveLength(2)
    expect(flat).toContain('women face higher conduct standards')
    expect(flat).toContain('one video game lover in your neighbor')
    expect(flat).toContain('alt="Bundle interior dashboard"')
    expect(flat).toContain('alt="Bundle product tour video thumbnail"')
    expect(flat).toContain('aria-label="Play the Bundle video"')
    // lucide Play geometry.
    expect(flat).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
  })

  it('renders the pricing table with three Standard cards', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('Pricing Table')
    expect(flat.match(/>Standard<\/h3>/g)).toHaveLength(3)
    expect(flat.match(/For the individuals/g)).toHaveLength(3)
    expect(flat.match(/£199/g)).toHaveLength(3)
    expect(flat.match(/Purchase Plan/g)).toHaveLength(3)
    for (const feature of [
      '2.5 GB Free Photos',
      'Secure Online Transfer Indeed',
      'Unlimited Styles for interface',
      'Reliable Customer Service',
      'Manual Backup Provided',
    ]) {
      expect(flat.match(new RegExp(feature, 'g'))).toHaveLength(3)
    }
    // lucide Check geometry.
    expect(flat).toContain('d="M20 6 9 17l-5-5"')
  })

  it('renders the screenshots section with four placeholders', () => {
    expect(flat).toContain('id="screens"')
    expect(flat).toContain('Unique Screenshots')
    for (let index = 1; index <= 4; index += 1) {
      expect(flat).toContain(`alt="Bundle screenshot ${index}"`)
    }
  })

  it('renders the testimonial with quote and reviewer', () => {
    expect(flat).toContain('Testimonials')
    expect(flat).toContain('best computer accessory for your laptop')
    expect(flat).toContain('Mark Alviro Wiens')
    expect(flat).toContain('CEO at Google')
    expect(flat).toContain('alt="Mark Alviro Wiens"')
  })

  it('renders the download CTA with both store buttons', () => {
    expect(flat).toContain('Download This App Today!')
    expect(flat).toContain('Available on App Store')
    expect(flat).toContain('Available on Google Play')
    // lucide Download geometry.
    expect(flat).toContain('d="M12 15V3"')
    expect(flat).toContain('d="m7 10 5 5 5-5"')
  })

  it('renders the news section with three article cards', () => {
    expect(flat).toContain('id="news"')
    expect(flat).toContain('Latest News')
    for (const title of [
      'Benjamin Franklin Method Of Habit Formation',
      'Designing For Mobile-First Audiences',
      'The Art Of Reliable Software Releases',
    ]) {
      expect(flat).toContain(title)
    }
    expect(flat).toContain('10 April, 2018')
    expect(flat).toContain('22 May, 2018')
    expect(flat).toContain('3 June, 2018')
    expect(flat.match(/<article/g)).toHaveLength(3)
  })

  it('renders the footer columns, newsletter island, Instagram grid, socials and credit', () => {
    expect(flat).toContain('<footer')
    for (const title of ['Top Products', 'Newsletter', 'Instagram Feed']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (const link of [
      'Managed Website',
      'Manage Reputation',
      'Power Tools',
      'Marketing Service',
    ]) {
      expect(flat).toContain(`>${link}</a>`)
    }
    expect(flat).toContain('only send promo offers, not a single spam')
    expect(flat).toContain('aria-label="Newsletter subscription"')
    expect(flat).toContain('aria-label="Subscribe to the newsletter"')
    for (let index = 1; index <= 6; index += 1) {
      expect(flat).toContain(`alt="Instagram post ${index}"`)
    }
    expect(flat).toMatch(/Copyright © \d{4} Bundle\. All rights reserved\./)
    expect(flat).toContain('Terms &amp; Conditions')
    expect(flat).toContain('>Privacy Policy</a>')
    expect(flat).toContain('aria-label="GitHub"')
    expect(flat).toContain('aria-label="X"')
    expect(flat).toContain('aria-label="LinkedIn"')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
  })

  it('ships exactly two React islands (theme toggle + newsletter form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('generates the purple brand tokens and the fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Brand purple: gradient endpoints + primary ramp.
    expect(css).toContain('#7249fb')
    expect(css).toContain('#bc2bff')
    expect(css).toContain('#6247ea')
    // Light band, dark footer, muted body copy (lightningcss minifies
    // #222222 → #222 and #777777 → #777).
    expect(css).toContain('#f9f9ff')
    expect(css).toMatch(/#222(222)?\b/)
    expect(css).toMatch(/#777(777)?\b/)
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts (body + display).
    expect(css).toContain('Roboto')
    expect(css).toContain('Open Sans')
  })
})
