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

/** lightningcss shortens repeated-triplet hex (#fafafa → #faf) in some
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

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Beamline — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    // The reference's typeface ships via Google Fonts.
    expect(html).toContain(
      'family=Nunito+Sans:opsz,wght@6..12,300;6..12,400;6..12,600;6..12,700;6..12,800',
    )
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (wordmark, links, toggle, hamburger)', () => {
    expect(tight).toContain('>Beamline<span class="text-brand">.</span></a>')
    // Wordmark ships twice (navbar + footer).
    expect(count(tight, '>Beamline<span class="text-brand">.</span>')).toBe(2)
    expect(tight).toContain('aria-label="Primary"')
    // Bare link labels ship once each — the footer's similar-but-different
    // labels ("Projects", "About Us", "Contact"…) do not collide.
    expect(count(tight, '>Home</a>')).toBe(1)
    expect(count(tight, '>About</a>')).toBe(1)
    expect(count(tight, '>Team</a>')).toBe(2) // navbar + footer "Team"
    expect(count(tight, '>Services</a>')).toBe(1)
    expect(count(tight, '>Project</a>')).toBe(1)
    expect(count(tight, '>Blog</a>')).toBe(1)
    expect(count(tight, '>Contact</a>')).toBe(2) // navbar + footer "Contact"
    expect(tight).toContain('>Dark mode</button>')
    expect(tight).toContain('aria-label="Open menu"')
    // The mobile menu is closed in the static HTML.
    expect(tight).not.toContain('aria-label="Mobile menu"')
    expect(tight).not.toContain('Close menu')
  })

  it('renders the hero with the headline, blurb and both CTAs', () => {
    expect(tight).toContain('id="home"')
    expect(tight).toContain('>Modern Innovative Architecture</h1>')
    expect(flat).toContain('From as low as $20. A small river named Duden flows by their place')
    expect(tight).toContain('>Explore Projects</a>')
    expect(flat).toContain('Watch our video')
    expect(html).toContain('src="https://picsum.photos/seed/beamline-hero/1600/900"')
    expect(html).toContain('alt="Underside of a modern white geometric roof against the sky"')
    // The filled lucide Play geometry inside the brand circle.
    expect(html).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
  })

  it('renders the process band with the three cards and the CTA card', () => {
    expect(tight).toContain('id="services"')
    for (const title of ['Design Process', 'Supervision', 'Budget Planning']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    expect(count(tight, '>Build a Home For You</h3>')).toBe(1)
    expect(count(tight, '>Request A Quote</a>')).toBe(1)
    expect(flat).toContain(
      'A small river named Duden flows by their place and supplies it with the necessary regelialia.',
    )
    // DraftingCompass / ShieldCheck / House geometries.
    expect(html).toContain('d="M19.136 12a10 10 0 0 1-14.271 0"')
    expect(html).toContain('d="m9 12 2 2 4-4"')
    expect(html).toContain('d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"')
  })

  it('renders the quote island shell idle with the form and the about column', () => {
    expect(tight).toContain('id="quote"')
    expect(tight).toContain('>Be Part of our Business</p>')
    expect(tight).toContain('>Request A Quote</h3>')
    for (const placeholder of ['First Name', 'Last Name', 'Phone', 'Message']) {
      expect(html).toContain(`placeholder="${placeholder}"`)
    }
    expect(html).toContain('aria-label="Select your services"')
    for (const option of [
      'Construction',
      'Renovation',
      'Interior Design',
      'Exterior Design',
      'Painting',
    ]) {
      expect(html).toContain(`<option value="${option}">${option}</option>`)
    }
    expect(tight).toContain('>Request A Quote</button>')
    expect(html).toContain('src="https://picsum.photos/seed/beamline-quote/900/700"')
    expect(html).toContain('alt="Modern building facade with white vertical slats"')
    expect(tight).toContain('id="about"')
    expect(tight).toContain('>Beamline</h2>')
    expect(flat).toContain('It is a paradisematic country, in which roasted parts of sentences')
    expect(flat).toContain('the Little Blind Text should turn around and return')
  })

  it('renders the stats band with the four counters over the photo', () => {
    expect(html).toContain('src="https://picsum.photos/seed/beamline-stats/1600/400"')
    const stats: [string, string][] = [
      ['25', 'Years of Experienced'],
      ['120', 'Project Done'],
      ['35', 'Licensed Architect'],
      ['800', 'Happy Customers'],
    ]
    for (const [value, label] of stats) {
      expect(tight).toContain(`>${value}</p>`)
      expect(tight).toContain(`>${label}</p>`)
    }
  })

  it('renders the projects section with the six cards and CTAs', () => {
    expect(tight).toContain('id="projects"')
    expect(tight).toContain('>Our Unique Latest Projects</h2>')
    const titles = [
      'Geometric Building',
      'Twin Office',
      'Cultural Complex Centre',
      'Riverside Pavilion',
      'Skyline Loft',
      'Harbour View House',
    ]
    for (const title of titles) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    for (const n of [1, 2, 3, 4, 5, 6]) {
      expect(html).toContain(`src="https://picsum.photos/seed/beamline-project-${n}/600/450"`)
    }
    expect(count(tight, '>View Portfolio</a>')).toBe(6)
  })

  it('renders the testimonials with the three authors and quote glyphs', () => {
    expect(tight).toContain('id="team"')
    expect(tight).toContain('>Happy Clients</h2>')
    for (const name of ['Roger Scott', 'Lara Jimenez', 'Michael Chen']) {
      expect(count(tight, `>${name}</p>`)).toBe(1)
    }
    expect(count(tight, '<figcaption class="mt-6">')).toBe(3)
    expect(flat).toContain('Marketing Manager')
    expect(flat).toContain('Far far away, behind the word mountains')
    // The lucide Quote geometry ships once per figure (the M16 path).
    expect(count(html, 'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1')).toBe(3)
  })

  it('renders the pricing section with the three plans', () => {
    expect(tight).toContain('id="pricing"')
    expect(tight).toContain('>Price &amp; Plans</h2>')
    expect(count(tight, '>Planning Solution</h3>')).toBe(3)
    for (const price of ['78', '88', '98']) {
      expect(count(tight, `>$</span>${price}`)).toBe(1)
    }
    expect(count(tight, '>Get Started</button>')).toBe(3)
    // The featured (middle) plan card is the brand-green one.
    expect(
      count(
        html,
        'class="rounded-lg p-8 text-center shadow-sm transition-shadow hover:shadow-md bg-brand text-white"',
      ),
    ).toBe(1)
    expect(flat).toContain('10 Construction Drawings')
  })

  it('renders the blog section with the four post cards', () => {
    expect(tight).toContain('id="blog"')
    expect(tight).toContain('>Recent Blog</h2>')
    expect(count(tight, '>Make Peace With Your Broken Pieces</h3>')).toBe(4)
    for (const n of [1, 2, 3, 4]) {
      expect(html).toContain(`src="https://picsum.photos/seed/beamline-blog-${n}/500/350"`)
    }
    expect(count(flat, 'June 01, 2020 · Admin · 3 Comments')).toBe(1)
    expect(count(flat, 'June 01, 2020 · Admin · 6 Comments')).toBe(1)
    expect(count(tight, '>Read More')).toBe(4)
    // The lucide ArrowRight geometry ships in every "Read More" link.
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(4)
  })

  it('renders the footer columns, socials, contact row and credit', () => {
    expect(tight).toContain('id="contact"')
    for (const heading of ['Community', 'About Us', 'Company']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    for (const label of ['Facebook', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(html).toContain('href="https://facebook.com"')
    expect(html).toContain('href="https://twitter.com"')
    expect(html).toContain('href="https://linkedin.com"')
    expect(flat).toContain('203 Fake St. Mountain View, San Francisco, California, USA')
    expect(flat).toContain('+2 392 3929 210')
    expect(flat).toContain('info@yourdomain.com')
    expect(flat).toContain('© 2026 Beamline. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(html).toContain('class="underline underline-offset-4"')
  })

  it('ships exactly two React islands (Navbar, Quote) and thirteen photos', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // All photos ship as `src` attributes (islands are server-rendered).
    expect(count(html, 'src="https://picsum.photos/')).toBe(13)
    // Empty alts: the stats photo + the four blog photos.
    expect(count(html, 'alt=""')).toBe(5)
  })

  it('generates the beamline tokens, green ramp and Nunito Sans stack', () => {
    expect(css).not.toBe('')
    // App palette: brand green + hover green + ink + mist + paper + coal.
    expect(hasHex(css, '#96bb7c')).toBe(true)
    expect(hasHex(css, '#7da363')).toBe(true)
    expect(hasHex(css, '#212529')).toBe(true)
    expect(hasHex(css, '#6c757d')).toBe(true)
    expect(hasHex(css, '#f8f9fa')).toBe(true)
    expect(hasHex(css, '#0f101c')).toBe(true)
    // The green primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(hasHex(css, '#f2f7ee')).toBe(true)
    expect(hasHex(css, '#35472c')).toBe(true)
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Nunito Sans declared; shared Inter pruned.
    expect(css).toContain('Nunito Sans')
    expect(css).not.toContain('Inter')
    // Class-based dark mode ships its variant selector.
    expect(css).toContain(':where(.dark,.dark *)')
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:bg-brand:hover')
  })
})
