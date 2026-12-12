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
    expect(html).toContain('<title>Flowly — App Landing Page Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + five section anchors + CTA + toggle)', () => {
    expect(html).toContain('>Flowly</a>')
    for (const anchor of ['#features', '#services', '#pricing', '#faq', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Features</)
    expect(html).toMatch(/>Services</)
    expect(html).toMatch(/>Pricing</)
    expect(html).toMatch(/>FAQ</)
    expect(html).toMatch(/>Contact</)
    expect(html).toMatch(/>Download</)
    expect(html).toMatch(/>Dark mode</)
  })

  it('renders the hero with headline, supporting copy and CTAs', () => {
    expect(html).toContain('id="home"')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?Get things done with Flowly[\s\S]*?<\/h1>/)
    expect(html).toContain('Lorem ipsum dolor sit amet')
    expect(html).toContain('Powerful app for better productivity')
    expect(html).toContain('https://picsum.photos/seed/flowly-hero/1200/900')
    expect(html).toContain('App Store &amp; Google Play')
    // Apple + Play lucide geometries inlined as SVG paths.
    expect(html).toContain(
      'M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21',
    )
    expect(html).toContain(
      'M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z',
    )
  })

  it('renders the features section with four cards and icon geometries', () => {
    expect(html).toContain('id="features"')
    expect(html).toMatch(/>Some of the best features Of Our App!</)
    for (const title of [
      'Easy to Costomize',
      'Extreme Security',
      'Customer Support',
      'Creative Design',
    ]) {
      expect(html).toContain(`>${title}<`)
    }
    // Sliders (vertical) geometry.
    expect(html).toContain('M10 8h4')
    // ShieldCheck geometry (path + check).
    expect(html).toContain('m9 12 2 2 4-4')
    // Palette geometry (path + fill dots).
    expect(html).toContain('M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9')
    expect(html).toContain('cx="13.5" cy="6.5"')
  })

  it('renders the services section with three blocks and icon geometries', () => {
    expect(html).toContain('id="services"')
    expect(html).toMatch(/>How Can We Help Your with Flowly!</)
    for (const title of ['Easily Manage', 'Get Payments Easily', 'Quick Messaging']) {
      expect(html).toContain(`>${title}<`)
    }
    // Workflow geometry (two rects + connector path).
    expect(html).toContain('x="3" y="3" width="8" height="8"')
    expect(html).toContain('M7 11v4a2 2 0 0 0 2 2h4')
    // CreditCard geometry (rect + line).
    expect(html).toContain('x="2" y="5" width="20" height="14"')
    expect(html).toContain('x1="2" y1="10" x2="22" y2="10"')
    // MessageSquare geometry.
    expect(html).toContain('M22 17a2 2 0 0 1-2 2H6.828')
  })

  it('renders the video demo with heading, play button and screenshots', () => {
    expect(html).toContain('id="video"')
    expect(html).toMatch(/>See Flowly in Action</)
    expect(html).toContain('aria-label="Play the Flowly demo video"')
    for (const seed of ['flowly-shot-1', 'flowly-shot-2', 'flowly-shot-3']) {
      expect(html).toContain(`https://picsum.photos/seed/${seed}/600/420`)
    }
  })

  it('renders the pricing section with three tiers and Get Started CTAs', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Choose Your Very Best Pricing Plan.</)
    for (const price of ['$9', '$29', '$99']) {
      expect(html).toContain(`>${price}<`)
    }
    expect(html.match(/>Get Started</g)?.length).toBe(3)
    expect(html).toContain('Advanced analytics')
  })

  it('renders the testimonials section with four cards and star ratings', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toMatch(/>What Our Customers Have to Say</)
    for (const name of ['Sarah Johnson', 'Michael Chen', 'Emily Rodriguez', 'David Kim']) {
      expect(html).toContain(`>${name}<`)
    }
    expect(html.match(/aria-label="5 out of 5 stars"/g)?.length).toBe(4)
    expect(html).toContain('M11.525 2.295a.53.53 0 0 1 .95 0')
    expect(html).toContain('M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2')
  })

  it('renders the FAQ section with six collapsed questions', () => {
    expect(html).toContain('id="faq"')
    expect(html).toMatch(/>Frequently Asked Questions</)
    const questions = [
      'How do I get started with Flowly?',
      'Is there a free trial available?',
      'Can I switch between plans?',
      'Is my data secure?',
      'What payment methods do you accept?',
      'How can I contact support?',
    ]
    for (const question of questions) {
      expect(html).toContain(`>${question}<`)
    }
    expect(html.match(/aria-expanded="false"/g)?.length).toBe(6)
    // ChevronDown geometry inlined in the island markup.
    expect(html).toContain('d="m6 9 6 6 6-6"')
  })

  it('renders the download CTA, integrations and metrics sections', () => {
    expect(html).toContain('id="download"')
    expect(html).toMatch(/>Our App Available For Any Device Download now</)
    expect(html).toMatch(/>Download App</)
    expect(html).toContain('id="integrations"')
    expect(html).toMatch(/>Integrates With Your Favorite Tools</)
    for (const tool of ['Slack', 'Trello', 'Dropbox', 'GitHub', 'Figma', 'Notion']) {
      expect(html).toContain(`>${tool}<`)
    }
    expect(html).toContain('id="metrics"')
    expect(html).toMatch(/>Say Hello To The Collaboration Hub.</)
    for (const stat of ['50K+', '250K+', '4.9', '120+']) {
      expect(html).toContain(`>${stat}<`)
    }
  })

  it('ships exactly three React islands (dark-mode toggle + FAQ accordion + newsletter form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    expect(html).toContain('Dark mode')
    expect(html).toContain('placeholder="Enter your email"')
    expect(html).toContain('aria-label="Subscribe"')
  })

  it('contains the footer columns, copyright and Component Dock credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Quick Links</)
    expect(html).toMatch(/>Support</)
    expect(html).toMatch(/>Newsletter</)
    expect(html).toContain(
      'A powerful app for better productivity — trusted by teams in over 120 countries.',
    )
    expect(html).toContain('Subscribe for product updates and productivity tips.')
    expect(html).toMatch(/Copyright © \d{4} Flowly\. All rights reserved\./)
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local purple primary scale (redeclared after the shared
    // tokens.css import) — the shared indigo must be gone.
    expect(css).toContain('--color-primary-600')
    expect(css).toContain('#8f1bdc')
    expect(css).not.toContain('#4f46e5')
    // Pink accent (gradient end + stars).
    expect(css).toContain('--color-accent')
    expect(css).toContain('#f9218d')
    // Heading/section-band tokens (minified hexes asserted via token names).
    expect(css).toContain('--color-ink')
    expect(css).toContain('--color-paper')
    expect(css).toContain('--color-lavender')
    expect(css).toContain('--color-mist')
    // Original fonts via Google Fonts (display + body).
    expect(css).toContain('Nunito')
    expect(css).toContain('Poppins')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
