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
    expect(html).toContain('<title>Hatch — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (cyan-bordered brand + five anchors + toggle)', () => {
    expect(html).toContain('>Hatch</a>')
    expect(html).toContain('border-l-4 border-azure')
    for (const anchor of ['#home', '#service', '#features', '#pricing', '#faq']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Service', 'Features', 'Pricing', 'FAQ']) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the dark hero with headline, blurb and pill CTA', () => {
    expect(html).toContain('id="home"')
    expect(html).toMatch(/>The Best App in the Universe</)
    expect(html).toContain(
      'raises the standard for conduct, clarity, and care in every interaction',
    )
    expect(html).toMatch(/>Load More Item</)
    expect(html).toContain('https://picsum.photos/seed/hatch-hero/1600/900')
  })

  it('renders the categories band with three cards and their icon geometries', () => {
    expect(html).toContain('id="categories"')
    expect(html).toMatch(/>Latest News from all categories</)
    for (const title of ['Maintenance', 'Residental Service', 'Commercial Service']) {
      expect(html).toContain(`>${title}</h3>`)
    }
    // Wrench + House paths and the Briefcase rect.
    expect(html).toContain(
      'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057',
    )
    expect(html).toContain('M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8')
    expect(html).toContain('<rect x="2" y="6" width="20" height="14" rx="2"')
  })

  it('renders the about split with heading, CTA and photo', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('>We Believe that Interior beautifies the Total Architecture</h2>')
    expect(html).toMatch(/>see details</)
    expect(html).toContain('https://picsum.photos/seed/hatch-about/640/560')
    expect(html).toContain('alt="Hatch app illustration"')
  })

  it('renders services and features bands sharing their heading', () => {
    expect(html).toContain('id="service"')
    expect(html).toContain('id="features"')
    expect(html.match(/>Some Features that Made us Unique</g)).toHaveLength(2)
    expect(html).toContain('Who are in extremely love with eco friendly system.')
    // Three shared tile titles appear once in services + once in features.
    for (const title of ['Expert Technicians', 'Professional Service', 'Great Support']) {
      expect(html.match(new RegExp(`>${title}</h3>`, 'g'))).toHaveLength(2)
    }
    // LifeBuoy circles, ShieldCheck + Zap paths.
    expect(html).toContain('<circle cx="12" cy="12" r="10"')
    expect(html).toContain('M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01')
    expect(html).toContain('M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002')
  })

  it('renders the video band with the accessible play button', () => {
    expect(html).toContain('aria-label="Play video"')
    expect(html).toContain('https://picsum.photos/seed/hatch-video/1600/700')
    expect(html).toContain(
      'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
    )
    expect(html).toContain('href="https://www.youtube.com/watch?v=ARA0AxrnHdM"')
    expect(html).toMatch(/>Being unique is the preference</)
  })

  it('renders the pricing section with three plans and purchase buttons', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Choose the Perfect Plan for you</)
    for (const plan of ['Standard', 'Business', 'Ultimate']) {
      expect(html).toContain(`>${plan}</h3>`)
    }
    for (const price of ['£199', '£399', '£499']) {
      expect(html).toContain(`>${price}</p>`)
    }
    expect(html.match(/>Purchase Plan</g)).toHaveLength(3)
    expect(html).toContain('>Manual Backup Provided<')
  })

  it('renders the FAQ questions, answers and the stats row', () => {
    expect(html).toContain('id="faq"')
    expect(html).toMatch(/>Frequently Asked Questions</)
    for (const question of [
      'Are your Templates responsive?',
      'Does it have all the plugin as mentioned?',
      'Can i use the these theme for my client?',
    ]) {
      expect(html).toContain(`>${question}<`)
    }
    expect(html).toContain('Fast, responsive, and pixel-perfect at every breakpoint')
    expect(html).toContain('aria-expanded="false"')
    const expected: [string, string][] = [
      ['5962', 'Projects Completed'],
      ['2394', 'New Projects'],
      ['1439', 'Tickets Submitted'],
      ['933', 'Cups of Coffee'],
    ]
    for (const [figure, label] of expected) {
      expect(html).toContain(`>${figure}</p>`)
      expect(html).toContain(`>${label}</p>`)
    }
    expect(html).toContain('bg-clip-text')
  })

  it('renders the gradient CTA with both store buttons', () => {
    expect(html).toMatch(/>Download This App Today!</)
    expect(html).toContain('>Available on App Store</span>')
    expect(html).toContain('>Available on Play Store</span>')
    // Apple paths + Smartphone rect.
    expect(html).toContain(
      'M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10',
    )
    expect(html).toContain('<rect x="5" y="2" width="14" height="20" rx="2"')
  })

  it('ships exactly three React islands (toggle + FAQ accordion + newsletter)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    expect(html).toContain('aria-label="Switch to dark mode"')
    expect(html).toContain('aria-label="Subscribe"')
    expect(html).toContain('aria-expanded="false"')
  })

  it('contains the footer columns, newsletter, socials, copyright and Component Dock credit', () => {
    expect(html).toContain('>Top Products</h4>')
    expect(html).toMatch(/>Newsletter<\/h4>/)
    expect(html).toContain('>Instagram Feed</h4>')
    expect(html).toContain('You can trust us — we only send promo offers.')
    for (const product of [
      'Managed Website',
      'Manage Reputation',
      'Power Tools',
      'Marketing Service',
    ]) {
      expect(html).toContain(`>${product}</a>`)
    }
    expect(html.match(/hatch-ig-\d\/120\/120/g)).toHaveLength(4)
    expect(html).toMatch(/Copyright © \d{4} Hatch\. All rights reserved\./)
    expect(html).toContain('aria-label="GitHub"')
    expect(html).toContain('aria-label="X"')
    expect(html).toContain('aria-label="LinkedIn"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('counts twelve card articles across the four card grids', () => {
    expect(html.match(/<article/g)).toHaveLength(12)
  })

  it('generates the blue/cyan brand tokens and the Poppins font into the stylesheet', () => {
    expect(css).not.toBe('')
    // Primary gradient stops: blue #3ea7ff + cyan #42d1ff.
    expect(css).toContain('#3ea7ff')
    expect(css).toContain('#42d1ff')
    // Dark footer surface + light bands + muted text (Tailwind minifies hex:
    // #222222 → #222, #777777 → #777).
    expect(css).toContain('#222')
    expect(css).toContain('#f9f9ff')
    expect(css).toContain('#777')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts (display + body).
    expect(css).toContain('Poppins')
    expect(css).not.toContain('Inter')
  })
})
