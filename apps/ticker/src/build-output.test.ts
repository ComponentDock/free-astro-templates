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

/** lightningcss shortens repeated-triplet hex (#999999 → #999) in some
 *  contexts — accept either form when asserting a token. */
function hasHex(css: string, hex: string) {
  const short =
    hex.length === 7 &&
    hex[1] === hex[3] &&
    hex[3] === hex[5] &&
    hex[2] === hex[4] &&
    hex[4] === hex[6]
      ? `#${hex.slice(1, 3)}`
      : null
  return css.includes(hex) || (short !== null && css.includes(short))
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

  it('exports a dark static page with the template title, description and landmarks', () => {
    // Dark is the DEFAULT: the reference ships <html class="dark"> and the
    // Navbar island SSRs its dark state (no stored preference at build time).
    expect(html).toContain('<html lang="en" class="dark">')
    expect(html).toContain('<title>Ticker — Trading Education Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(flat, 'a free trading education landing template with a scrolling live-price ticker'),
    ).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, stats, markets, courses, mentors, testimonials, pricing, faq
    // (island), cta — the footer is a <footer>, not a <section>.
    expect(html.match(/<section/g)).toHaveLength(9)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // markets, courses, mentors, testimonials, pricing, faq (island), cta.
    expect(html.match(/<h2/g)).toHaveLength(7)
    // markets 8 + courses 5 + mentors 4 + pricing 3 + custom 1 + faq 8 +
    // footer columns 4.
    expect(html.match(/<h3/g)).toHaveLength(33)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The Navbar island only (footer columns are plain divs + uls).
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    // pricing 3 + footer 4.
    expect(html.match(/<ul/g)).toHaveLength(7)
    // pricing features 13 + footer columns 17.
    expect(html.match(/<li[ >]/g)).toHaveLength(30)
    // The three testimonial figures.
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // hero avatars 4 + courses 5 + mentors 4 + testimonials 3 — every
    // image ships lazy; no island renders an image, so nothing preloads.
    expect(html.match(/<img/g)).toHaveLength(16)
    expect(count(html, 'src="https://picsum.photos/')).toBe(16)
    expect(count(html, 'loading="lazy"')).toBe(16)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'rel="preload" as="image"')).toBe(0)
    expect(count(html, '/seed/ticker-7/96/96')).toBe(1)
    expect(count(html, '/800/450')).toBe(5)
    expect(count(html, '/200/200')).toBe(7)
    // One Inter+JetBrains Mono+Sora stylesheet + both preconnects; the
    // href keeps its raw `&family=` / `&display=swap` separators.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, '&family=')).toBe(2)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, 'family=Inter:wght@400;500;600;700&amp')).toBe(0)
    // Exactly two islands ship: Navbar + Faq, both client:load.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
  })

  it('ships the ticker strip as a duplicated mono marquee', () => {
    expect(count(html, 'class="ticker-animate')).toBe(1)
    expect(count(html, 'aria-label="Live market prices"')).toBe(1)
    expect(count(html, 'role="list"')).toBe(1)
    // six items rendered twice for the seamless translateX(-50%) loop.
    expect(html.match(/role="listitem"/g)).toHaveLength(12)
    expect(count(html, 'font-mono text-sm font-medium')).toBe(36)
    expect(count(html, 'text-success-500 dark:text-success-400')).toBe(8)
    expect(count(html, 'text-danger-500')).toBe(4)
    expect(count(html, '+2.4%')).toBe(2)
    expect(count(html, '-0.3%')).toBe(2)
    expect(count(html, '-1.5%')).toBe(2)
    expect(count(html, 'EUR/USD')).toBe(2)
  })

  it('ships the dark navbar island state with the sun glyph and the closed drawer', () => {
    // No stored preference at build time → the island SSRs dark=true.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'd="M12 2v2"')).toBe(1) // Sun rays (dark state)
    expect(count(html, '<circle cx="12" cy="12" r="4" fill="none">')).toBe(1) // Sun centre
    expect(count(html, 'M20.985 12.486a9 9 0 1 1-9.473-9.472')).toBe(0) // Moon absent
    // Closed hamburger ships the Menu geometry, never the X.
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // The always-present drawer ships hidden (twMerge keeps both classes).
    expect(count(html, 'id="mobile-menu" class=')).toBe(1)
    expect(count(html, 'lg:hidden dark:border-gray-800 dark:bg-gray-950 hidden')).toBe(1)
    expect(count(html, 'aria-label="Toggle mobile menu"')).toBe(1)
    // 8 FAQ triggers + the hamburger, none open at build time.
    expect(count(html, 'aria-expanded="false"')).toBe(9)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    // The accordion chevron never carries rotate-180 in the SSR output.
    expect(count(html, 'rotate-180')).toBe(0)
  })

  it('renders the hero, portfolio card and social proof', () => {
    expect(count(tight, '>Learn to Trade from <span')).toBe(1)
    expect(count(tight, '>Millionaire')).toBe(1)
    expect(count(flat, '1,247 traders online now')).toBe(1)
    expect(count(flat, 'from 2,847 traders')).toBe(1)
    // "4.9/5" also ships in two course cards (4.9/5 ratings).
    expect(count(tight, '>4.9/5</span>')).toBe(3)
    expect(count(flat, 'Live Portfolio')).toBe(1)
    expect(count(flat, 'Total Balance')).toBe(1)
    expect(count(flat, '$124,723.45')).toBe(1)
    expect(count(flat, '+18.2% all time')).toBe(1)
    expect(count(flat, 'BTC Long +12.4% just now')).toBe(1)
    expect(count(html, '<polyline')).toBe(1)
    expect(count(html, 'id="ticker-chart-fill"')).toBe(1)
    expect(count(html, 'aria-label="Rated 4.9 out of 5"')).toBe(1)
    // The two hero CTAs: gradient + outline, resolved ButtonLink sets.
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 bg-gradient-to-br from-primary-500 to-primary-600 px-8 py-4 text-base font-semibold text-white',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 dark:border-gray-700 h-10 bg-white px-8 py-4 text-base font-semibold text-gray-900 hover:border-gray-400 hover:bg-white dark:bg-gray-900 dark:text-white dark:hover:bg-gray-900',
      ),
    ).toBe(1)
  })

  it('renders every section band with its heading and content', () => {
    // Stats strip
    expect(count(flat, 'Combined profits from our trading community')).toBe(1)
    expect(count(flat, 'Across all verified student trades')).toBe(1)
    expect(count(flat, 'Learning and trading with us daily')).toBe(1)
    // Markets — 8 cards, each with a "Learn more" link
    expect(count(tight, '>Choose Your Market</h2>')).toBe(1)
    expect(count(flat, 'Learn more')).toBe(8)
    expect(count(flat, 'Cryptocurrency')).toBeGreaterThanOrEqual(2) // card + footer column
    expect(count(flat, 'Algorithmic Trading')).toBeGreaterThanOrEqual(1)
    // Courses — 5 cards
    expect(count(tight, '>Master the Markets</h2>')).toBe(1)
    expect(count(flat, 'Enroll')).toBe(5)
    expect(count(flat, '18,500 students')).toBe(1)
    expect(count(flat, '$99')).toBe(1)
    // Mentors — 4 cards with socials
    expect(count(tight, '>Learn from Millionaire Traders</h2>')).toBe(1)
    for (const mentor of ['Alex Krieger', 'Sarah Chen', 'Marcus Williams', 'Elena Kowalski']) {
      expect(count(flat, mentor)).toBeGreaterThanOrEqual(4)
    }
    expect(count(html, 'aria-label="Alex Krieger Twitter profile"')).toBe(1)
    // Testimonials — 3 figures
    expect(count(tight, '>Traders Who Changed Their Lives</h2>')).toBe(1)
    expect(count(html, 'aria-label="Rated 5 out of 5"')).toBe(3)
    expect(count(html, '&ldquo;')).toBe(3)
    // Pricing — 3 plans + custom card
    expect(count(tight, '>Invest in Your Trading Future</h2>')).toBe(1)
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Need a Custom Solution?')).toBe(1)
    expect(count(flat, 'Contact Sales')).toBe(1)
    expect(count(flat, 'Get Started')).toBe(1)
    expect(count(flat, 'Go Elite')).toBe(1)
    // FAQ island — pill, gradient heading, eight questions
    expect(count(tight, '>FAQ</span>')).toBe(1)
    expect(count(tight, '>Common')).toBe(1)
    expect(count(html, '>Questions</span>')).toBe(1)
    expect(count(html, 'bg-clip-text')).toBe(2) // hero + faq spans
    expect(count(html, 'text-transparent')).toBe(2)
    expect(count(flat, 'Do I need any prior trading experience?')).toBe(1)
    expect(count(flat, 'Do you guarantee profits or specific returns?')).toBe(1)
    // CTA banner
    expect(count(tight, '>Ready to Start Your Trading Journey?</h2>')).toBe(1)
    expect(count(flat, 'Join 50,000+ students learning from millionaire mentors')).toBe(1)
  })

  it('renders the footer columns, disclaimer and Component Dock credit', () => {
    expect(count(flat, 'Trading education from millionaire mentors.')).toBe(1)
    expect(count(flat, '© 2026 Ticker. All rights reserved.')).toBe(1)
    expect(count(flat, 'Disclaimer: Trading involves significant risk of loss')).toBe(1)
    expect(count(flat, 'Terms of Service')).toBe(1)
    expect(count(flat, 'Privacy Policy')).toBe(1)
    expect(count(flat, 'Disclaimer')).toBe(2) // footer column + disclaimer line
    expect(count(flat, 'Prediction Markets')).toBe(3) // markets card + 2 footer columns
    // The credit line ships its space: "More templates at <a …>".
    expect(count(flat, 'More templates at <a')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(flat, 'Component Dock')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
  })

  it('keeps the anchor map of the reference (dangling ids reproduced 1:1)', () => {
    expect(count(html, 'href="#home"')).toBe(22)
    expect(count(html, 'id="home"')).toBe(1)
    expect(count(html, 'href="#courses"')).toBe(10)
    expect(count(html, 'href="#mentors"')).toBe(15)
    expect(count(html, 'href="#markets"')).toBe(2)
    expect(count(html, 'href="#pricing"')).toBe(16)
    expect(count(html, 'href="#faq"')).toBe(3)
    // Nothing links the CTA or testimonials bands, and there are no
    // decorative "#" anchors or external links in the reference.
    expect(count(html, 'href="#cta"')).toBe(0)
    expect(count(html, 'href="#testimonials"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
    expect(count(html, 'href="#main"')).toBe(0)
    expect(count(html, '<main')).toBe(1)
  })

  it('ships the resolved ButtonLink class sets verbatim', () => {
    // Navbar island SSR (React runs the repo's real tailwind-merge).
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 bg-gradient-to-br from-primary-500 to-primary-600 px-5 py-2.5 text-sm font-semibold text-white',
      ),
    ).toBe(1)
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 bg-gradient-to-br from-primary-500 to-primary-600 px-5 py-3 text-sm font-semibold text-white',
      ),
    ).toBe(1)
    // Static anchors (resolved with the repo's real tailwind-merge before
    // authoring — same strings the React SSR would emit).
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm mt-8 w-full bg-gradient-to-br from-primary-500 to-primary-600 text-white',
      ),
    ).toBe(1) // Trader plan
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 px-4 text-sm mt-8 w-full border border-gray-300 bg-white text-gray-900 hover:border-gray-400 hover:bg-white dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-900',
      ),
    ).toBe(2) // Free + Elite
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 h-10 px-4 text-sm mt-8 w-full bg-white dark:bg-gray-900 dark:hover:bg-gray-900',
      ),
    ).toBe(1) // Contact Sales
    expect(
      count(
        html,
        'inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 bg-gradient-to-br from-primary-500 to-primary-600 px-10 py-5 text-lg font-semibold text-white',
      ),
    ).toBe(1) // CTA banner
    // "Start Trading": nav ×2 (island SSR) + pricing featured = the
    // `</a>` form; hero + CTA banner follow with the ArrowRight geometry.
    expect(count(tight, '>Start Trading</a>')).toBe(3)
    expect(count(html, 'Start Trading<svg')).toBe(2)
    expect(count(tight, '>Sign in</a>')).toBe(2)
  })

  it('ships the lucide geometry counts of the reference', () => {
    // CandlestickChart tile: navbar island + markets Stock Trading + footer.
    expect(count(html, 'M9 5v4')).toBe(3)
    expect(count(html, '<rect x="7" y="9" width="4" height="6" rx="1"')).toBe(3)
    // Stars: hero 5 + courses 25 + testimonials 15.
    expect(count(html, 'M11.525 2.295a.53.53 0 0 1 .95 0')).toBe(45)
    // ArrowRight tail: hero 1 + markets 8 + courses 5 + CTA 1.
    expect(count(html, 'm12 5 7 7-7 7')).toBe(15)
    // Pricing Check bullets (13 features).
    expect(count(html, 'M20 6 9 17l-5-5')).toBe(13)
    // FAQ chevrons (island, 8 questions).
    expect(count(html, 'm6 9 6 6 6-6')).toBe(8)
    // Quote glyph first path ×3 testimonials.
    expect(count(html, 'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1')).toBe(3)
    // TrendingUp: hero BTC pill + Prediction Markets card.
    expect(count(html, 'M16 7h6v6')).toBe(2)
    // Play: five course level chips.
    expect(count(html, 'M5 5a2 2 0 0 1 3.008-1.728')).toBe(5)
    // DollarSign's lucide <line> (Forex card) — the only line on the page.
    expect(count(html, '<line x1="12" y1="2" x2="12" y2="22"')).toBe(1)
    // BrainCircuit's four filled dots keep lucide's ".5" radius.
    expect(count(html, 'r=".5"')).toBe(4)
    // Brand socials: 4 mentor cards + footer = 5 each.
    expect(count(html, 'M18.901 1.153h3.68l-8.04 9.19L24 22.846')).toBe(5)
    expect(count(html, 'M20.447 20.452h-3.554v-5.569')).toBe(5)
    expect(count(html, 'M12 .297c-6.63 0-12 5.373-12 12')).toBe(5)
  })

  it('ships the ticker tokens, fonts and marquee keyframes in the built CSS', () => {
    // Amber primary ramp + success/danger accents + surfaces.
    for (const hex of [
      '#ebb25f',
      '#dc932e',
      '#cc7800',
      '#ab5900',
      '#8f4700',
      '#713408',
      '#2ecb84',
      '#1c985a',
      '#1e7f4e',
      '#de3b3d',
      '#f6f9fc',
      '#08090a',
      '#030304',
    ]) {
      expect(hasHex(css, hex), `${hex} should ship`).toBe(true)
    }
    // The shared indigo primary scale is fully overridden/unused → absent.
    for (const hex of ['#6366f1', '#4f46e5', '#4338ca', '#eef2ff', '#e0e7ff']) {
      expect(hasHex(css, hex), `${hex} should be absent`).toBe(false)
    }
    // The three families + the display/mono utilities.
    expect(css).toContain('Sora')
    expect(css).toContain('JetBrains Mono')
    expect(css).toContain('Inter')
    expect(css).toContain('font-display')
    expect(css).toContain('font-mono')
    // The marquee keyframes and the class-based dark variant.
    expect(count(css, 'ticker-animate')).toBeGreaterThanOrEqual(1)
    expect(css).toContain('ticker-scroll')
    expect(css).toContain('.dark\\:bg-gray-950')
  })
})
