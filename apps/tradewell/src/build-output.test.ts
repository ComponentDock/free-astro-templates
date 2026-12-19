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
 * Every assertion below was measured against the real `dist/` output with
 * scratch census scripts before this file was written.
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
  /** flat with `> ` / ` <` collapsed — for `>text</tag>` assertions
   *  (the .astro bands author their text on its own source line) */
  let tight = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports the static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Tradewell — Investing Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free investing/fintech landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The navbar island's <nav> + the footer social <nav>.
    expect(html.match(/<nav/g)).toHaveLength(2)
    // hero, stats, features, markets, security, pricing, testimonials,
    // faq, cta — the footer is a <footer>, the ticker bar is divs.
    expect(html.match(/<section/g)).toHaveLength(9)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(count(tight, '>Invest Smarter, <span')).toBe(1)
    expect(count(tight, 'Trade Better</span></h1>')).toBe(1)
    // features, markets, security, pricing (island), testimonials, faq
    // (island), cta — the hero owns the only h1, stats has no heading.
    expect(html.match(/<h2/g)).toHaveLength(7)
    for (const heading of [
      'Everything You Need to <span class="text-primary-600 dark:text-primary-400">Invest Confidently</span></h2>',
      'Trade Multiple <span class="text-primary-600 dark:text-primary-400">Asset Classes</span></h2>',
      'Your Assets Are <span class="text-primary-300">Protected &amp; Secure</span></h2>',
      'Simple, Transparent<!-- --><span class="text-primary-600 dark:text-primary-400">Pricing</span></h2>',
      'Loved by <span class="text-primary-600 dark:text-primary-400">12 Million+ Investors</span></h2>',
      '>Frequently Asked Questions</h2>',
      '>Ready to Start Building Wealth?</h2>',
    ]) {
      expect(count(tight, heading)).toBe(1)
    }
    // features 8 + markets 6 + security 6 + pricing island 3 + faq
    // island 8 + footer columns 3.
    expect(html.match(/<h3/g)).toHaveLength(34)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // holdings + 3 pricing feature lists + footer contact + 3 columns.
    expect(html.match(/<ul/g)).toHaveLength(8)
    expect(html.match(/<li[ >]/g)).toHaveLength(39)
    // The six testimonial figures.
    expect(html.match(/<figure/g)).toHaveLength(6)
    expect(html.match(/<blockquote/g)).toHaveLength(6)
    // One stylesheet with three families + both preconnects; the href keeps
    // its raw `&family=` separators (raw `&amp;family=` form = 0).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(
      count(
        html,
        '?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap',
      ),
    ).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, 'rel="preconnect"')).toBe(2)
    // Every section target exists exactly once.
    for (const id of ['home', 'invest', 'markets', 'pricing', 'faq']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
  })

  it('ships the static marquee ticker, duplicated for a seamless loop', () => {
    expect(count(html, 'border-b border-gray-200 bg-gray-100')).toBe(1)
    expect(count(html, 'animate-ticker')).toBe(1)
    // Two quote lists (live + aria-hidden duplicate).
    expect(count(html, 'flex shrink-0 items-center gap-8')).toBe(2)
    expect(count(html, 'aria-hidden="false"')).toBe(1)
    expect(count(html, 'aria-hidden="true"')).toBe(107)
    // Ticker-only symbols ship twice (the hero holdings add one SPY copy).
    expect(count(tight, '>DIA</span>')).toBe(2)
    expect(count(tight, '>+0.36%</span>')).toBe(2)
    expect(count(tight, '>−1.33%</span>')).toBe(2)
    expect(count(tight, '>SPY</span>')).toBe(3)
    // Gains green / losses red: 6 up quotes ×2 + 4 hero holdings +
    // the floating dividend card + 6 testimonial metric chips = 23;
    // 2 down quotes ×2 = 4.
    expect(count(html, 'text-accent-600 dark:text-accent-400')).toBe(23)
    expect(count(html, 'text-danger-500 dark:text-danger-400')).toBe(4)
  })

  it('ships exactly three client:load islands in their SSR states', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, 'component-export="default"')).toBe(3)
    expect(count(html, 'opts="')).toBe(3)
    // Nothing stateful has run — no confirmation/status output exists.
    expect(count(html, 'role="status"')).toBe(0)
    // Navbar island SSR: light mode, closed drawer.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    // The drawer ships both `lg:hidden` and the closed `hidden` (twMerge
    // keeps them — they are different variants).
    expect(
      count(
        html,
        'id="mobile-menu" class="border-t border-gray-200 bg-white px-4 pb-4 lg:hidden dark:border-gray-800 dark:bg-gray-950 hidden"',
      ),
    ).toBe(1)
    // hamburger + the eight collapsed FAQ triggers.
    expect(count(html, 'aria-expanded="false"')).toBe(9)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    // Billing switch ships monthly (aria-checked false).
    expect(count(html, 'role="switch"')).toBe(1)
    expect(count(html, 'aria-checked="false"')).toBe(1)
    expect(count(html, 'aria-checked="true"')).toBe(0)
    // Closed hamburger ships the Menu geometry, never the X.
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // Light mode ships the Moon glyph (the Sun rays/circle only after
    // the toggle flips it).
    expect(count(html, 'M20.985 12.486a9 9 0 1 1-9.473')).toBe(1)
    expect(count(html, 'M12 2v2')).toBe(0)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // FAQ island SSRs the reference's all-closed default.
    expect(count(tight, '>Is Tradewell really free?<span')).toBe(1)
    expect(count(tight, '>Do you have an API for automated trading?<span')).toBe(1)
    expect(count(html, 'rotate-180')).toBe(0)
    // Pricing island SSRs the monthly prices; the yearly state ships
    // only after the switch is pressed.
    expect(count(html, '$9.99')).toBe(1)
    expect(count(html, '$29.99')).toBe(1)
    expect(count(html, '$7.99')).toBe(0)
    expect(count(html, '$23.99')).toBe(0)
    expect(count(html, 'Most Popular')).toBe(1)
    expect(count(html, 'Save 20%')).toBe(1)
    for (const tier of ['>Basic</h3>', '>Pro</h3>', '>Premium</h3>']) {
      expect(count(tight, tier)).toBe(1)
    }
    for (const cta of ['>Start for Free</a>', '>Start Pro Trial</a>', '>Go Premium</a>']) {
      expect(count(tight, cta)).toBe(1)
    }
    // The island h2 carries React's text-node separator; the static h2s
    // around it do not.
    expect(count(html, 'Simple, Transparent<!-- --> ')).toBe(1)
    expect(count(html, 'Everything You Need to <span')).toBe(1)
    // Three island chunks ship.
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Pricing.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
  })

  it('ships the hero with its mockup, CTAs and social proof', () => {
    expect(count(tight, '>$0 Commission Trading</span>')).toBe(1)
    expect(count(html, '$47,382.54')).toBe(1)
    expect(count(html, '+12.4% YTD')).toBe(1)
    expect(count(html, 'viewBox="0 0 300 90"')).toBe(1)
    expect(count(html, 'url(#chart-fill)')).toBe(1)
    expect(count(html, 'aria-label="Portfolio performance line chart"')).toBe(1)
    expect(count(html, 'aria-label="Portfolio preview"')).toBe(1)
    expect(count(html, 'role="img"')).toBe(1)
    for (const holding of [
      '>Apple Inc.</span>',
      '>Bitcoin</span>',
      '>NVIDIA Corp.</span>',
      'S&amp;P 500 ETF',
    ]) {
      expect(count(tight, holding)).toBe(1)
    }
    expect(count(tight, '>Order Filled</p>')).toBe(1)
    expect(count(tight, '>Disbursed</p>')).toBe(1)
    expect(count(html, 'animate-float')).toBe(2)
    // The 48px grid overlay in the hero and the CTA card.
    expect(count(html, 'rgb(15 23 42 / 0.04)')).toBe(2)
    expect(count(html, 'rgb(255 255 255 / 0.2)')).toBe(2)
    expect(count(html, 'aria-label="Rated 4.9 out of 5"')).toBe(1)
    expect(count(html, '4.9/5')).toBe(2)
    // Avatar stack (JD also appears as a testimonial initial; PN does not
    // appear in the stack).
    expect(count(tight, '>JD</span>')).toBe(2)
    expect(count(tight, '>PN</span>')).toBe(1)
    // Text-then-icon CTA adjacency, exactly like the reference's JSX.
    expect(count(tight, '>Start Investing<svg')).toBe(1)
    expect(count(tight, '</svg>Watch Demo')).toBe(1)
  })

  it('ships the stats, features, markets and security bands', () => {
    expect(count(html, 'aria-label="Platform statistics"')).toBe(1)
    for (const value of ['>12M+</p>', '>$180B+</p>', '>5M+</p>', '>50+</p>']) {
      expect(count(tight, value)).toBe(1)
    }
    for (const card of [
      '>Commission-Free Trading</h3>',
      '>Fractional Shares</h3>',
      '>Instant Deposits</h3>',
      '>Professional Research</h3>',
      '>Award-Winning App</h3>',
      '>Bank-Level Security</h3>',
      '>Developer API</h3>',
      '>Tax Optimization</h3>',
    ]) {
      expect(count(tight, card)).toBe(1)
    }
    for (const card of [
      '>Stocks</h3>',
      '>ETFs</h3>',
      '>Crypto</h3>',
      '>Options</h3>',
      '>Bonds</h3>',
      '>Futures</h3>',
    ]) {
      expect(count(tight, card)).toBe(1)
    }
    for (const card of [
      '>SIPC Protected</h3>',
      '>FDIC Insured Cash</h3>',
      '>256-bit Encryption</h3>',
      '>Two-Factor Auth</h3>',
      '>SEC Registered</h3>',
      '>24/7 Monitoring</h3>',
    ]) {
      expect(count(tight, card)).toBe(1)
    }
    // The navy band and its ampersand heading.
    expect(count(html, 'bg-primary-950 py-20 lg:py-28')).toBe(1)
    expect(count(tight, 'Protected &amp; Secure</span></h2>')).toBe(1)
  })

  it('ships the testimonials, CTA and footer chrome', () => {
    // Six figures with authored smart quotes (6 open + 6 close) and the
    // metric chips.
    expect(count(html, '“')).toBe(6)
    expect(count(html, '”')).toBe(6)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, 'aria-label="Rated 5 out of 5"')).toBe(6)
    for (const metric of [
      '>+47%</span>',
      '>500+</span>',
      '>200+</span>',
      '>$85K</span>',
      '>$3,200</span>',
      '>68%</span>',
    ]) {
      expect(count(tight, metric)).toBe(1)
    }
    // CTA band: heading, both CTAs, three bullets.
    expect(count(tight, 'Get Started Free<svg')).toBe(1)
    expect(count(tight, '>View Pricing</a>')).toBe(1)
    for (const bullet of [
      'No account minimums',
      'Commission-free trading',
      'SIPC insured up to $500K',
    ]) {
      expect(count(html, bullet)).toBe(1)
    }
    // Footer: brand, contact rows, socials, columns, copyright, credit.
    expect(count(tight, '>Tradewell</a>')).toBe(2)
    expect(count(html, 'tel:+155****2834')).toBe(1)
    expect(count(html, 'mailto:hello@tradewell.com')).toBe(1)
    expect(count(tight, '>(555) 492-2834</a>')).toBe(1)
    expect(count(tight, '>500 Wall Street, New York, NY 10005</span>')).toBe(1)
    expect(count(html, 'aria-label="Social links"')).toBe(1)
    for (const label of [
      'Tradewell on X',
      'Tradewell on LinkedIn',
      'Tradewell on Facebook',
      'Tradewell on Instagram',
    ]) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    for (const column of ['>Products</h3>', '>Company</h3>', '>Resources</h3>']) {
      expect(count(tight, column)).toBe(1)
    }
    expect(count(flat, '© 2026 Tradewell. All rights reserved.')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(flat, '>Component Dock</a>')).toBe(1)
    // No external links ship: the reference routes everything in-page.
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('measures the anchor graph of the reference', () => {
    // navbar wordmark + footer brand + 15 column links + 4 socials +
    // 3 legal links.
    expect(count(html, 'href="#home"')).toBe(24)
    // About (desktop + drawer) + the three tier CTAs.
    expect(count(html, 'href="#"')).toBe(5)
    expect(count(html, 'href="#invest"')).toBe(2)
    // nav desktop + drawer + the hero Watch Demo CTA.
    expect(count(html, 'href="#markets"')).toBe(3)
    // nav desktop + drawer + drawer CTA + hero + both CTA buttons.
    expect(count(html, 'href="#pricing"')).toBe(7)
    expect(count(html, 'href="#faq"')).toBe(2)
    expect(count(html, 'href="#login"')).toBe(1)
    expect(count(html, 'href="tel:')).toBe(1)
    expect(count(html, 'href="mailto:')).toBe(1)
    expect(count(html, 'href="#main"')).toBe(0)
  })

  it('ships the reference copy and entity forms', () => {
    expect(count(flat, 'Tradewell')).toBe(15)
    expect(count(tight, '>Get Started</a>')).toBe(2)
    expect(count(flat, 'Get Started')).toBe(3)
    expect(count(tight, '>Start Investing<svg')).toBe(1)
    expect(count(tight, 'Invest Smarter, <span')).toBe(1)
    // Exactly four ampersands ship: the Security heading, the hero
    // holdings name (expression-escaped) and the two pricing island
    // feature strings (React SSR-escaped).
    expect(count(html, '&amp;')).toBe(4)
    expect(count(html, 'Protected &amp; Secure')).toBe(1)
    expect(count(html, 'S&amp;P 500 ETF')).toBe(1)
    expect(count(html, 'Commission-free stocks &amp; ETFs')).toBe(1)
    expect(count(html, 'Options &amp; futures trading')).toBe(1)
    // Island opts JSONs only — six escaped quotes per island.
    expect(count(html, '&quot;')).toBe(18)
    // No apostrophe exists anywhere in the copy.
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, "'")).toBe(0)
    expect(count(html, 'hello@tradewell.com')).toBe(2)
  })

  it('resolves the shared ButtonLink class sets verbatim', () => {
    const sets: Record<string, [string, number]> = {
      heroPrimary: [
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 text-sm rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 px-8 py-3.5 font-semibold shadow-[0_4px_20px_-4px] shadow-primary-500/40 hover:from-primary-400 hover:to-primary-500',
        1,
      ],
      heroOutline: [
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 text-sm rounded-xl px-8 py-3.5 font-semibold',
        1,
      ],
      ctaPrimary: [
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-xl bg-white px-8 py-3.5 font-semibold text-primary-700 hover:bg-primary-50',
        1,
      ],
      ctaOutline: [
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border bg-transparent h-10 text-sm rounded-xl border-white/40 px-8 py-3.5 font-semibold text-white hover:bg-white/10 dark:border-white/40 dark:text-white dark:hover:bg-white/10',
        1,
      ],
      navDesktop: [
        'items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 hidden rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 px-5 py-2.5 text-sm font-semibold shadow-[0_4px_20px_-4px] shadow-primary-500/40 hover:from-primary-400 hover:to-primary-500 sm:inline-flex',
        1,
      ],
      navDrawer: [
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-full rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 py-3 font-semibold',
        1,
      ],
      tierFeatured: [
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-full rounded-xl font-semibold bg-gradient-to-br from-primary-500 to-primary-600 shadow-[0_4px_20px_-4px] shadow-primary-500/40 hover:from-primary-400 hover:to-primary-500',
        1,
      ],
      tierPlain: [
        'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-full rounded-xl font-semibold border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800',
        2,
      ],
    }
    for (const [name, [set, expected]] of Object.entries(sets)) {
      expect(count(html, set), name).toBe(expected)
    }
  })

  it('ships the head fonts, images policy and design tokens', () => {
    // The design carries no photos: markup-only mockup, icons as SVG.
    expect(html.match(/<img/g) ?? []).toHaveLength(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'loading="eager"')).toBe(0)
    // Brand tokens: blue scale (hue 250), green accent, red danger.
    for (const [token, expected] of [
      ['#2f6af0', 5],
      ['#2452d0', 1],
      ['#0c1530', 1],
      ['#dbe3fb', 1],
      ['#1cb87a', 1],
      ['#ccf8e6', 1],
      ['#12784f', 1],
      ['#d93a2b', 1],
      ['#fbdcd6', 1],
    ] as const) {
      expect(count(css, token), token).toBe(expected)
    }
    // The shared indigo scale is re-declared away by the app's
    // `@theme static` block (the brand IS blue), exactly like the port.
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // Three families in the built stylesheet: Inter (sans + display
    // fallback), Plus Jakarta Sans (display), JetBrains Mono (mono).
    expect(count(css, 'Inter')).toBe(2)
    expect(count(css, 'Plus Jakarta Sans')).toBe(1)
    expect(count(css, 'JetBrains Mono')).toBe(1)
    // Marquee + status pulse + float keyframes and the class-based dark
    // variants (the toggle flips `.dark`).
    expect(count(css, '@keyframes float')).toBe(1)
    expect(count(css, 'ticker-scroll')).toBe(2)
    expect(count(css, 'pulse-live')).toBe(5)
    expect(count(css, 'scroll-behavior')).toBe(1)
    expect(count(css, '.dark\\:')).toBe(43)
  })
})
