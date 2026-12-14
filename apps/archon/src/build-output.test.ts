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

/** lightningcss shortens repeated-triplet hex (#f5f5f5 → #f5) in some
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

/** Count occurrences in the whitespace-normalised HTML (source line breaks
 *  survive into exported text nodes, so `>Text</tag>` never matches raw). */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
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

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Archon — Architecture Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html.match(/<blockquote/g)).toHaveLength(2)
    // The reference's typeface ships via Google Fonts.
    expect(html).toContain('fonts.googleapis.com/css2?family=Montserrat')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the navbar island shell (brand, links, dropdown, CTA, toggle)', () => {
    expect(flat).toContain('Archon<span class="text-brand">.</span>')
    expect(flat).toContain('href="#home"')
    expect(flat).toContain('>Inner Page</a>')
    expect(flat).toContain('>Contact us</a>')
    expect(flat).toContain('>Dropdown')
    expect(flat).toContain('aria-expanded="false"')
    expect(flat).toContain('aria-label="Open menu"')
    expect(flat).toContain('>Dark mode</button>')
    // Navbar CTA + hero quote button + services CTA + footer nav ×3.
    expect(html.match(/href="#footer"/g)).toHaveLength(7)
  })

  it('renders the hero with the tagline, Get Quote box and share row', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain(
      'Awesome free HTML template for <strong class="font-extrabold text-brand">modern websites</strong>.',
    )
    expect(flat).toContain('Portrait of Adam Aderson')
    expect(flat).toContain('>Get Quote</h2>')
    expect(flat).toContain('We craft spaces that speak')
    expect(count(flat, '>Get a quote</a>')).toBe(2)
    expect(flat).toContain('Share me please!')
    expect(flat).toContain('aria-label="Share on Facebook"')
    expect(flat).toContain('aria-label="Share on Twitter"')
    expect(flat).toContain('https://picsum.photos/seed/archon-hero/1200/500')
    expect(flat).toContain('https://picsum.photos/seed/archon-adam/48/48')
  })

  it('renders the mission blocks with the three counters', () => {
    expect(flat).toContain('id="mission"')
    expect(flat).toContain('Structures that speak to the sky')
    expect(flat).toContain('A practice built on craft and curiosity')
    // Two "Our Mission" labels + the pill button.
    expect(count(flat, '>Our Mission<')).toBe(3)
    expect(flat).toContain('href="#services"')
    for (const [value, label] of [
      ['30,210', 'Share'],
      ['9,102', 'Likes'],
      ['40,244', 'Love'],
    ]) {
      expect(flat).toContain(`>${value}</span>`)
      expect(flat).toContain(`>${label}</p>`)
    }
    expect(flat).toContain('https://picsum.photos/seed/archon-mission-1/600/500')
    expect(flat).toContain('https://picsum.photos/seed/archon-mission-2/600/500')
    // lucide Share2 (3 circles + 2 lines) geometry.
    expect(html.match(/<circle cx="18" cy="5" r="3"/g) ?? []).toHaveLength(1)
    expect(html.match(/<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/g) ?? []).toHaveLength(1)
  })

  it('renders the services intro and the four cards', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('Everything a building needs, under one roof')
    // The services pill + the footer navigation's "Contact Us" link.
    expect(count(flat, '>Contact Us</a>')).toBe(2)
    for (const title of ['Square', 'Technology', 'Brilliant Ideas', 'Blueprint']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat).toContain('Clean lines and honest materials')
    expect(flat).toContain('Precise drawings that make ambitious plans')
    // lucide Square / Cpu / Lightbulb / DraftingCompass geometry.
    expect(html.match(/<rect x="3" y="3" width="18" height="18" rx="2"/g)).toHaveLength(1)
    expect(html.match(/<rect x="8" y="8" width="8" height="8" rx="1"/g)).toHaveLength(1)
    expect(html.match(/<circle cx="12" cy="5" r="2"/g)).toHaveLength(1)
  })

  it('renders the news band with four dated cards and the blog button', () => {
    expect(flat).toContain('id="news"')
    expect(flat).toContain('Ideas &amp; Publications')
    expect(flat).toContain('Keep up to date')
    expect(html.match(/April 28, 2020/g)).toHaveLength(4)
    for (const title of [
      'The Quiet Beauty of Raw Concrete',
      'Why Natural Light Changes Everything',
      'Materials That Age with Grace',
      'Small Spaces, Big Ideas',
    ]) {
      expect(flat).toContain(`>${title}</a>`)
    }
    expect(html.match(/Read more/g)).toHaveLength(4)
    expect(count(flat, '>Our Blog Posts</a>')).toBe(1)
    // lucide ArrowRight geometry (4 Read more links + the subscribe
    // island's submit button).
    expect(html.match(/d="M5 12h14"/g)).toHaveLength(5)
  })

  it('renders the testimonials island shell with the first testimonial', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('What They Say')
    expect(flat).toContain('>Testimonials</h2>')
    expect(flat).toContain('Portrait of Adam Aderson')
    expect(flat).toContain('difficult site and a big idea')
    expect(flat).toContain('>Prev</button>')
    expect(flat).toContain('>Next</button>')
    expect(flat).toContain('https://picsum.photos/seed/archon-testimonial-1/140/140')
  })

  it('renders the footer widgets, subscribe island shell, copyright and credit', () => {
    expect(flat).toContain('id="footer"')
    expect(count(flat, '>About Us</h3>')).toBe(1)
    expect(flat).toContain('There live the blind texts')
    expect(count(flat, '>Learn more</a>')).toBe(1)
    expect(count(flat, '>Navigation</h3>')).toBe(1)
    expect(count(flat, '>Overview</a>')).toBe(2)
    expect(flat).toContain('Privacy Policy')
    expect(flat).toContain('Gallery')
    for (const name of ['Facebook', 'Twitter', 'LinkedIn', 'Google', 'YouTube']) {
      expect(flat).toContain(`aria-label="${name}"`)
    }
    expect(flat).toContain('>Subscribe</h3>')
    expect(flat).toContain('placeholder="Enter your email"')
    expect(flat).toContain('aria-label="Subscribe"')
    // Idle state ships: no validation messages in the static HTML.
    expect(flat).not.toContain('Please enter a valid email address')
    expect(flat).not.toContain('Thanks for subscribing')
    expect(html.match(/May 3, 2020/g)).toHaveLength(4)
    expect(flat).toContain('Designing for the Human Scale')
    expect(flat).toContain('Cities of Tomorrow')
    expect(flat).toContain('© 2026 Archon. All rights reserved.')
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('>Component Dock</a>')
  })

  it('ships exactly three React islands (Navbar, Testimonials, SubscribeForm)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    // Five seeded photos ship as `src` attributes: hero, author, two
    // mission images, the first testimonial (the other two live in the
    // island's JS payload — which also carries one bare picsum URL).
    expect(html.match(/src="https:\/\/picsum\.photos\//g)).toHaveLength(5)
  })

  it('generates the archon tokens, coral ramp and Montserrat stack', () => {
    expect(css).not.toBe('')
    // App palette: brand coral + hover coral + ink + paper + mist + coal + line.
    expect(css).toContain('#ff926b')
    expect(css).toContain('#ffa585')
    expect(hasHex(css, '#000000')).toBe(true)
    expect(hasHex(css, '#f5f5f5')).toBe(true)
    expect(hasHex(css, '#878787')).toBe(true)
    expect(hasHex(css, '#191919')).toBe(true)
    expect(hasHex(css, '#e6e6e6')).toBe(true)
    // The coral primary ramp replaced the shared indigo one (declared
    // after the tokens.css import, so later @theme wins).
    expect(css).toContain('#fff5f1')
    expect(css).toContain('#f07f56')
    expect(css).toContain('#8f3a21')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
    // Montserrat declared in @theme; the shared Inter font is pruned.
    expect(css).toContain('Montserrat')
    expect(css).not.toContain('Inter')
    // This app DOES declare --color-line (unlike the zest port).
    expect(css).toContain('--color-line')
  })
})
