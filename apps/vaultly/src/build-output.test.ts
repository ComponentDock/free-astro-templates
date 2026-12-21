// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Build-output test: `.astro` files cannot be instrumented by the coverage
 * provider, so the static page is verified where it actually ships — in
 * `dist/` (see docs/verification.md). If the build has not run yet, this
 * test runs it first, so `npx vitest run` is self-contained.
 *
 * Every assertion below was measured against the real `dist/` output with a
 * scratch census script (`vaultly-census.mjs`) before this file was written.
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

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose assertions */
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a light-first document with the template title, description and landmarks', () => {
    // Light is the DEFAULT: the exported HTML ships no `dark` class (the
    // inline head script only ADDS it in the browser, from localStorage).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Vaultly — AI Financial Advisor</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free AI financial advisor landing template with an AI chat mockup')).toBe(
      1,
    )
    expect(count(html, 'family=Inter:wght@400;500;600;700')).toBe(1)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(2) // the island's Main + Mobile navs
    expect(count(html, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'Skip to content')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(1)
    // The prevent-flash head script ships inline (one reference to the key).
    expect(count(html, "localStorage.getItem('theme')")).toBe(1)
    // Three inline scripts (head prevent-flash + the island loader + the
    // island runtime polyfill), no classic external script tags.
    expect(html.match(/<script(?![^>]*\bsrc=)[^>]*>/g) ?? []).toHaveLength(3)
    expect(html.match(/<script[^>]*\bsrc=/g) ?? []).toHaveLength(0)
  })

  it('ships exactly two client:load islands and no framework JS elsewhere', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'Faq']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // Two island opts/props JSONs × 6 quotes each = 12.
    expect(count(html, '&quot;')).toBe(12)
    // SSR states: the accordion ships closed, the drawer ships closed, and
    // no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(7) // hamburger + 6 FAQ items
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'aria-pressed="true"')).toBe(1) // the dashboard's first tab
    expect(count(flat, 'aria-pressed="false"')).toBe(2)
    expect([...html.matchAll(/id="faq-answer-(\d)"/g)].map((match) => match[1])).toEqual([
      '0',
      '1',
      '2',
      '3',
      '4',
      '5',
    ])
    expect(count(flat, 'role="dialog"')).toBe(0)
    expect(count(flat, 'role="status"')).toBe(0)
    expect(count(flat, 'role="alert"')).toBe(0)
    expect(count(flat, 'aria-current')).toBe(0)
    expect(count(flat, 'aria-live')).toBe(0)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(flat, 'aria-label="Finley home"')).toBe(2) // navbar + footer
    expect(count(flat, 'aria-label="5 out of 5 stars"')).toBe(3)
    expect(count(flat, 'aria-label="Send message"')).toBe(1)
    expect(count(flat, 'aria-label="Message Finley"')).toBe(1)
    // Light default: the Moon glyph ships, the Sun does not; the hamburger
    // lines ship, the X does not.
    const glyphs = readFileSync(path.join(appDir, 'src', 'components', 'glyphs.ts'), 'utf8')
    const needle = (name: string) =>
      new RegExp(`export const ${name}Paths = \\[\\s*'([^']+)'`).exec(glyphs)?.[1] ?? 'MISSING'
    expect(count(html, needle('moon'))).toBe(1)
    expect(count(html, needle('sun'))).toBe(0)
    expect(count(html, needle('menu'))).toBe(1)
    expect(count(html, needle('x'))).toBe(0)
    // The hero chat input ships its static shell; there is no form to
    // validate anywhere on the page.
    expect(count(html, 'placeholder="Message Finley anything about your finances..."')).toBe(1)
    expect(count(html, 'noValidate')).toBe(0)
  })

  it('contains every section of the reference in order with its content', () => {
    // Eight <section> tags, ids in the reference's document order.
    expect(html.match(/<section[ >]/g)).toHaveLength(8)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'features',
      'how-it-works',
      'dashboard',
      'testimonials',
      'pricing',
      'faq',
      'contact',
    ])
    // One h1 with the gradient accent line.
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    const h1Texts = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h1Texts).toEqual(['Your Personal AI Financial Advisor'])
    expect(count(html, 'bg-clip-text text-transparent')).toBe(1)
    // The seven h2s, in the reference's section order (the FAQ's ships
    // inside its island).
    expect(html.match(/<h2[ >]/g)).toHaveLength(7)
    const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h2Texts).toEqual([
      'Everything You Need to Build Wealth',
      'Get Started in Minutes',
      'Your Complete Financial Picture',
      'Loved by 150,000+ Users',
      'Simple, Transparent Pricing',
      'Frequently Asked Questions',
      'Ready to Take Control of Your Finances?',
    ])
    // 6 feature + 4 step + 3 plan + 4 footer column headings.
    expect(html.match(/<h3[ >]/g)).toHaveLength(17)
    const h3Texts = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((match) =>
      (match[1] ?? '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    expect(h3Texts).toEqual([
      '24/7 AI Advisor',
      'Smart Portfolio Management',
      'Goal-Based Planning',
      'Bank-Level Security',
      'Tax Optimization',
      'Proactive Alerts',
      'Connect Your Accounts',
      'Tell Finley Your Goals',
      'Get Your Personalized Plan',
      'Automate &amp; Grow',
      'Free',
      'Plus',
      'Premium',
      'Product',
      'Company',
      'Resources',
      'Legal',
    ])

    // Section markers in document order.
    const markers = [
      'AI-Powered Financial Planning',
      'Get expert-level financial guidance 24/7',
      'Everything You Need to Build Wealth',
      'Get Started in Minutes',
      'Your Complete Financial Picture',
      'Loved by 150,000+ Users',
      'Simple, Transparent Pricing',
      'Frequently Asked Questions',
      'Ready to Take Control of Your Finances?',
      '© 2026 Finley. All rights reserved.',
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)

    // Hero: badge, stats, both CTAs and the chat mockup.
    expect(count(flat, 'AI-Powered Financial Planning')).toBe(1)
    expect(count(flat, 'Start Free Trial')).toBe(3) // hero + Plus plan + CTA band
    expect(count(flat, 'See How It Works')).toBe(1)
    expect(count(flat, 'Your Personal')).toBe(2) // the h1 + the step title
    expect(count(flat, 'AI Financial Advisor')).toBe(2) // the title + the h1
    for (const stat of ['$2.5B+', '150K+', '4.9/5']) {
      expect(count(flat, stat)).toBeGreaterThanOrEqual(1)
    }
    expect(count(flat, 'Assets Advised')).toBe(1)
    expect(count(flat, 'Happy Users')).toBe(1)
    expect(count(flat, 'App Rating')).toBe(1)
    expect(count(flat, 'Online • Ready to help')).toBe(1)
    expect(
      count(flat, 'I want to save $50,000 for a house down payment in 3 years. Is that realistic?'),
    ).toBe(1)
    expect(count(flat, 'Based on your current income of $85,000 and expenses')).toBe(1)
    expect(count(flat, '$1,389/month')).toBe(1)
    expect(count(flat, 'How much should I save for retirement?')).toBe(1)
    expect(count(flat, 'Rebalance my portfolio')).toBe(1)
    // Features and how-it-works: every card title once.
    for (const title of [
      '24/7 AI Advisor',
      'Smart Portfolio Management',
      'Goal-Based Planning',
      'Bank-Level Security',
      'Tax Optimization',
      'Proactive Alerts',
      'Connect Your Accounts',
      'Tell Finley Your Goals',
      'Get Your Personalized Plan',
      'Start Your Free Trial',
    ]) {
      expect(count(flat, title)).toBe(1)
    }
    // Dashboard figures.
    expect(count(flat, 'Finley Dashboard')).toBe(1)
    expect(count(flat, 'Portfolio Allocation')).toBe(1)
    expect(count(flat, 'Total Net Worth')).toBe(1)
    expect(count(flat, '$127,450.32')).toBe(1)
    expect(count(flat, '+24.5%')).toBe(1)
    expect(count(flat, 'Across 7 connected accounts')).toBe(1)
    expect(count(flat, 'Portfolio Rebalanced')).toBe(1)
    expect(count(flat, '+$4,250.00')).toBe(1)
    expect(count(flat, 'VTI Dividend')).toBe(1)
    expect(count(flat, '+$128.40')).toBe(1)
    // Testimonials.
    expect(count(flat, 'Sarah Chen')).toBe(1)
    expect(count(flat, 'Marcus Johnson')).toBe(1)
    expect(count(flat, 'Emily Rodriguez')).toBe(1)
    expect(count(flat, 'Small Business Owner')).toBe(1)
    expect(count(flat, 'Software Engineer')).toBe(1)
    expect(count(flat, 'First-Time Homebuyer')).toBe(1)
    // Pricing.
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Free forever')).toBe(1)
    expect(count(flat, '$12')).toBe(3) // the plan + the two dashboard figures
    expect(count(flat, '$29')).toBe(1)
    expect(count(flat, '3 AI chats per month')).toBe(1)
    expect(count(flat, 'Priority support')).toBe(1)
    expect(count(flat, 'Estate planning')).toBe(1)
    expect(count(flat, 'Talk to Sales')).toBe(2) // the Premium plan + the CTA band
    // FAQ.
    expect(count(flat, 'Still have questions?')).toBe(1)
    expect(count(flat, 'Contact support')).toBe(1)
    expect(count(flat, 'How does the AI financial advisor work?')).toBe(1)
    expect(count(flat, 'Can I cancel my free trial anytime?')).toBe(1)
    // CTA band and footer.
    expect(count(flat, 'Join 150,000+ people who')).toBe(1)
    expect(count(flat, '30-day free trial • No credit card required • Cancel anytime')).toBe(1)
    expect(count(flat, 'Finley Advisors LLC, an SEC-registered investment advisor')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'Disclosures')).toBe(1)
    expect(count(flat, 'Security')).toBe(2) // the Bank-Level Security card + the Legal column
  })

  it('carries the Component Dock credit, an anchor map and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5), with the reference's space
    // between the text and the anchor.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    // The anchor map: every in-page link resolves, plus the reference's 22
    // dead `href="#"` placeholders (navbar 2, pricing CTAs 3, footer 16,
    // CTA band 1).
    expect(count(html, 'href="#"')).toBe(22)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    const anchorMap: Record<string, number> = {}
    for (const match of html.matchAll(/href="#([^"]+)"/g)) {
      const key = match[1] ?? ''
      anchorMap[key] = (anchorMap[key] ?? 0) + 1
    }
    expect(anchorMap).toEqual({
      main: 1,
      home: 2,
      features: 2,
      'how-it-works': 3,
      pricing: 7,
      about: 2,
      contact: 1,
    })
    // Every external URL the page ships points at the fonts or the
    // marketplace footer — nothing else (this design authors no photos).
    const externals = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map(
      (match) => match[1],
    )
    expect([...new Set(externals)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'www.componentdock.com',
    ])
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'picsum.photos')).toBe(0)
  })

  it('ships the brand ramps, the three font families and the geometry census', () => {
    // Brand tokens from the spec, all present in the built stylesheet.
    for (const token of [
      '#f5f3fe', // primary-50
      '#bcadf8', // primary-300
      '#7a5cf5', // primary-500
      '#6d49f4', // primary-600 (buttons, logo tile, gradient start)
      '#5b3ee0', // primary-700 (hover)
      '#260c66', // primary-800
      '#11023a', // primary-900
      '#0b0324', // primary-950
      '#ccf2ef', // secondary-100 (pill backgrounds)
      '#33b3a9', // secondary-300
      '#00978a', // secondary-500
      '#00756a', // secondary-700
      '#00322d', // secondary-900
    ]) {
      expect(css).toContain(token)
    }
    // The shared indigo primary is fully re-declared away by the purple ramp.
    for (const shared of ['#6366f1', '#4f46e5', '#4338ca']) {
      expect(css).not.toContain(shared)
    }
    // Class-based dark variant + all three families compiled in.
    expect(css).toContain(':where(.dark')
    expect(css).toContain('Inter')
    expect(css).toContain('Jakarta')
    expect(css).toContain('JetBrains')

    // Geometry: 58 inline SVGs (51 static Icon renders + 7 island Glyph
    // renders), 90 paths, 7 circles (Target ×2 ×3 + the Sparkles dot),
    // 8 rects (Bot ×4 + LayoutDashboard ×4).
    expect(count(html, '<svg')).toBe(58)
    expect(count(html, '<path')).toBe(90)
    expect(count(html, '<circle')).toBe(7)
    expect(count(html, '<rect')).toBe(8)
    expect(count(html, '<rect width="16" height="12" x="4" y="8" rx="2">')).toBe(4) // Bot bodies
    expect(count(html, '<rect width="7" height="9" x="3" y="3" rx="1">')).toBe(1) // dashboard
    expect(count(html, 'r="10"')).toBe(2) // the two Target icons
    expect(count(html, 'fill-current')).toBe(15) // 3 × 5 testimonial stars
    expect(count(html, 'fill-amber-400')).toBe(0) // stars fill via fill-current
    // Icon usage per glyph (static + island renders together).
    const glyphs = readFileSync(path.join(appDir, 'src', 'components', 'glyphs.ts'), 'utf8')
    const needle = (name: string) =>
      new RegExp(`export const ${name}Paths = \\[\\s*'([^']+)'`).exec(glyphs)?.[1] ?? 'MISSING'
    expect(count(html, needle('bot'))).toBe(4) // navbar + chat + features + footer
    expect(count(html, needle('chevronDown'))).toBe(6) // the FAQ island's items
    expect(count(html, needle('arrowRight'))).toBe(2) // hero + CTA band
    expect(count(html, needle('star'))).toBe(15)
    expect(count(html, needle('check'))).toBe(14) // 4 + 5 + 5 plan features
  })

  it('ships the reference entity profile', () => {
    // Entities: one authored ampersand (the "Automate & Grow" step title,
    // escaped by the template), the raw fonts query, five straight
    // apostrophes authored as `&#39;` in the static bands (the hero chat
    // reply, "you're", "who've") and one React-escaped apostrophe from the
    // FAQ island ("What's").
    expect(count(html, '&amp;')).toBe(1)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
    expect(count(html, '&#39;')).toBe(5)
    expect(count(html, '&#x27;')).toBe(1)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&rdquo;')).toBe(0)
    // Curly quotes ship literally: three testimonial pairs and Marcus
    // Johnson's "Finley’s" apostrophe.
    expect(count(html, '“')).toBe(3)
    expect(count(html, '”')).toBe(3)
    expect(count(html, '’')).toBe(1)
    // Six raw apostrophes — the inline head script's literals only.
    expect(count(html, "'")).toBe(6)
  })
})
