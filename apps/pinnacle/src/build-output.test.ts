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
    // This design ships dark by default (the reference is a dark-navy
    // theme and the island toggle starts dark).
    expect(html).toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Pinnacle — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // Six bands: hero, about, overview, portfolio, estimate,
    // testimonials.
    expect(html.match(/<section/g)).toHaveLength(6)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // about / portfolio / estimate / testimonials.
    expect(html.match(/<h2/g)).toHaveLength(4)
    // 4 portfolio cards + 5 footer column headings.
    expect(html.match(/<h3/g)).toHaveLength(9)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar + the footer's four link columns (the mobile
    // menu ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(5)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    // This design ships the Oswald + Roboto webfont link (preconnect +
    // stylesheet).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    // Section ids from the reference's anchor map — the "Service"
    // nav link points at #service, which the reference does not
    // define either.
    for (const id of ['home', 'about', 'projects', 'contact']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'id="service"')).toBe(0)
  })

  it('renders the navbar with the wordmark, desktop links and island shell', () => {
    expect(count(flat, 'Pinnacle<span class="text-brand">.</span>')).toBe(1)
    expect(count(flat, 'font-display text-2xl font-bold uppercase tracking-wide text-white')).toBe(
      1,
    )
    expect(
      count(
        html,
        'text-sm font-medium uppercase tracking-wide text-white/80 transition-colors hover:text-brand',
      ),
    ).toBe(5)
    for (const label of ['Home', 'About', 'Projects', 'Service', 'Contact']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    // Island SSR: the toggle starts dark (label offers "Light mode"),
    // the hamburger carries its lucide Menu glyph, and the mobile menu
    // ships closed.
    expect(count(tight, '>Light mode</button>')).toBe(1)
    expect(count(tight, '>Dark mode</button>')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(0)
    expect(count(html, 'aria-label="Mobile menu"')).toBe(0)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
  })

  it('renders the hero carousel with the h1, the Details link and three photos', () => {
    expect(count(html, 'aria-label="Hero"')).toBe(1)
    expect(count(tight, '>Dream Heaven City</h1>')).toBe(1)
    expect(count(tight, '>Details</a>')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/pinnacle-hero-1/1600/900"')).toBe(1)
    expect(count(html, 'alt="City skyline at dusk"')).toBe(1)
    // The caption card sits on a brand-yellow bottom border.
    expect(count(flat, 'border-b-4 border-brand bg-night/80')).toBe(1)
    // Carousel controls: prev/next chevrons + three dots (one active).
    expect(count(html, 'aria-label="Previous slide"')).toBe(1)
    expect(count(html, 'aria-label="Next slide"')).toBe(1)
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
    expect(count(html, 'aria-label="Go to slide')).toBe(3)
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'aria-current="false"')).toBe(2)
    // The two inactive slides ship hidden with empty alt text.
    expect(count(html, 'alt=""')).toBe(2)
    expect(count(html, 'src="https://picsum.photos/seed/pinnacle-hero-2/1600/900"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/pinnacle-hero-3/1600/900"')).toBe(1)
  })

  it('renders the about band with the 26 badge, heading and Read More link', () => {
    expect(count(html, 'id="about"')).toBe(1)
    expect(count(html, 'aria-label="About us"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/pinnacle-about/800/600"')).toBe(1)
    expect(count(html, 'alt="About us — architectural design"')).toBe(1)
    expect(count(tight, '>About our Company</p>')).toBe(1)
    expect(count(tight, ">We've been creating Awesome Since 1992</h2>")).toBe(1)
    // The badge: the number and its label, on the yellow overlay.
    expect(
      count(flat, '>26<span class="mt-1 block text-sm font-normal uppercase tracking-[2px]">'),
    ).toBe(1)
    expect(count(flat, 'Years of Creativity')).toBe(1)
    expect(count(flat, 'absolute bottom-[11%] left-[13%] bg-brand')).toBe(1)
    // About's link uses mt-6; the portfolio cards' identical link
    // markup uses mt-4.
    expect(count(flat, 'mt-6 inline-flex items-center gap-3 border-y border-ink/40')).toBe(1)
  })

  it('renders the overview stats band with four counters and lucide geometry', () => {
    expect(count(html, 'aria-label="Company stats"')).toBe(1)
    expect(count(flat, 'bg-night py-16')).toBe(1)
    for (const [value, label] of [
      ['286+', 'Projects done'],
      ['942+', 'Happy Clients'],
      ['263+', 'Real professionals'],
      ['2000+', 'Cups of Coffee'],
    ] as const) {
      expect(count(tight, `>${value}<`)).toBe(1)
      expect(count(flat, label)).toBe(1)
    }
    // lucide Building2 / Smile / Users / Coffee geometries (the four
    // translucent cards fill yellow on hover).
    expect(count(html, 'd="M14 21v-3a2 2 0 0 0-4 0v3"')).toBe(1)
    expect(count(html, 'd="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(1)
    expect(count(html, '<circle cx="9" cy="7" r="4"')).toBe(1)
    expect(count(html, 'd="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7')).toBe(1)
    // Four translucent cards fill yellow on hover (the hero chevrons
    // and the footer socials share the hover pair, so scope to the
    // card markup).
    expect(
      count(
        flat,
        'flex items-center gap-5 bg-white/10 px-6 py-5 transition-colors hover:bg-brand hover:text-ink',
      ),
    ).toBe(4)
  })

  it('renders the portfolio island with four cards and the Load More button', () => {
    expect(count(html, 'id="projects"')).toBe(1)
    expect(count(html, 'aria-label="Portfolio"')).toBe(1)
    expect(count(tight, '>OUR PORTFOLIO</p>')).toBe(1)
    expect(count(tight, '>Latest Completed Projects</h2>')).toBe(1)
    // Four cards ship; the two extra cards exist only after hydration.
    expect(count(flat, 'Pure Bedroom Architecture')).toBe(8) // 4 h3 + 4 alt
    expect(count(flat, 'December, 2018')).toBe(4)
    expect(count(flat, 'mt-4 inline-flex items-center gap-3 border-y border-ink/40')).toBe(4)
    expect(count(html, 'src="https://picsum.photos/seed/pinnacle-portfolio-1/700/500"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/pinnacle-portfolio-4/700/500"')).toBe(1)
    expect(count(tight, '>Load More Projects</button>')).toBe(1)
    expect(count(flat, 'Lakeside Villa')).toBe(0)
    expect(count(flat, 'Skyline Loft')).toBe(0)
  })

  it('renders the estimate band and the testimonials', () => {
    // Estimate
    expect(count(html, 'aria-label="Project estimate"')).toBe(1)
    expect(count(tight, '>Get to Know Project Estimate?</h2>')).toBe(1)
    expect(count(tight, '>Get Estimate</a>')).toBe(1)
    expect(count(flat, 'bg-brand py-20')).toBe(1)
    // Testimonials
    expect(count(html, 'aria-label="Testimonials"')).toBe(1)
    expect(count(tight, '>OUR TESTIMONIAL</p>')).toBe(1)
    expect(count(tight, '>What People Say About Us</h2>')).toBe(1)
    expect(count(html, '<blockquote')).toBe(2)
    expect(count(flat, '>Falcon Astle</p>')).toBe(2)
    expect(count(flat, '>Google Android</p>')).toBe(2)
    expect(count(flat, '&ldquo;If you are looking at blank cassettes')).toBe(2)
  })

  it('renders the footer columns, newsletter island, socials and credit', () => {
    expect(count(html, 'id="contact"')).toBe(1)
    expect(count(flat, 'bg-night text-white/70')).toBe(1)
    // Five column headings: the four link columns + Newsletter.
    for (const heading of ['Top Products', 'Quick Links', 'Features', 'Resources', 'Newsletter']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(html, 'aria-label="Top Products"')).toBe(1)
    expect(count(html, 'aria-label="Resources"')).toBe(1)
    // Newsletter island SSR: the field and submit button, no status yet.
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'aria-label="Subscribe"')).toBe(1)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(flat, 'You can trust us. We only send promo offers,')).toBe(1)
    // Copyright bar + Component Dock credit (the footer columns link
    // internal anchors only, so the marketplace href appears once).
    expect(count(tight, '>© 2026 Pinnacle. All rights reserved.</p>')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // Four social circles with the inline brand paths.
    for (const label of ['Facebook', 'X', 'Instagram', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(flat, 'flex h-9 w-9 items-center justify-center rounded-full bg-white/10')).toBe(4)
    expect(count(html, 'd="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12')).toBe(1)
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57')).toBe(1)
  })

  it('ships exactly four React islands, eight photos and five lazy ones', () => {
    // NavControls, Hero, Portfolio and NewsletterForm — all
    // client:load; every other band is static `.astro` markup.
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(count(html, 'client="load"')).toBe(4)
    // 3 hero + 1 about + 4 portfolio. The hero photos are the LCP
    // image and ship eager; the below-fold photos are lazy.
    expect(html.match(/<img/g)).toHaveLength(8)
    expect(count(html, 'loading="lazy"')).toBe(5)
    // 8 `src=` attributes + 3 `<link rel="preload" as="image">` for
    // the hero slides the island SSR ships.
    expect(count(html, 'https://picsum.photos/')).toBe(11)
  })

  it('generates the pinnacle tokens, Oswald/Roboto stack and yellow ramp', () => {
    expect(css).not.toBe('')
    // App palette: yellow brand + brand-dark + ink + mist + paper +
    // night.
    expect(hasHex(css, '#f9cc41')).toBe(true)
    expect(hasHex(css, '#e2b62a')).toBe(true)
    expect(hasHex(css, '#262533')).toBe(true)
    expect(hasHex(css, '#8f8f8f')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    // The yellow primary ramp replaces the shared scale.
    expect(hasHex(css, '#fef9e7')).toBe(true)
    expect(hasHex(css, '#fdf0c4')).toBe(true)
    expect(hasHex(css, '#fbe28e')).toBe(true)
    expect(hasHex(css, '#f9d455')).toBe(true)
    expect(hasHex(css, '#f0b91f')).toBe(true)
    expect(hasHex(css, '#d9a312')).toBe(true)
    expect(hasHex(css, '#b5840e')).toBe(true)
    expect(hasHex(css, '#8f680c')).toBe(true)
    expect(hasHex(css, '#6b4d09')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typefaces: Oswald display + Roboto body
    // (lightningcss normalises the quotes to double).
    expect(css).toMatch(/--font-sans:\s*"Roboto"/)
    expect(css).toMatch(/--font-display:\s*"Oswald"/)
    // The brand hovers and the class-based dark variant exist.
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.hover\\:bg-brand-dark:hover')
    expect(css).toContain('.hover\\:bg-brand:hover')
    expect(css).toContain('.dark\\:bg-night')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
