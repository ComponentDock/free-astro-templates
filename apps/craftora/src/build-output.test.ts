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
    expect(html).toContain('<title>Craftora — Web Agency Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/craftora-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
  })

  it('renders the contact top bar with phone, email and plain socials', () => {
    expect(flat).toContain('Phone:')
    expect(flat).toContain('href="tel:+129****4238"')
    expect(flat).toContain('+1 292 3293 4238')
    expect(flat).toContain('href="mailto:info@yourdomain.com"')
    expect(flat).toContain('info@yourdomain.com')
    for (const social of ['Facebook', 'X', 'Instagram', 'LinkedIn']) {
      expect(flat).toContain(`aria-label="${social}"`)
    }
  })

  it('contains the sticky navbar shell (brand + five anchors + closed dropdown)', () => {
    expect(flat).toContain('>Craftora</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#work', '#about', '#blog', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Work', 'About', 'Blog', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    // Dropdown starts closed; the toggle owns its state.
    expect(flat).toContain('aria-expanded="false"')
    expect(flat).not.toContain('Web Applications')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with the rotating headline, blurb, CTA and photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('We Are Expert in')
    expect(flat).toContain('>Web Apps<')
    expect(flat).toContain('We Make Beautiful Things')
    expect(flat).toContain('href="#contact"')
    expect(flat).toContain('>Hire Us</a>')
    expect(flat).toContain('https://picsum.photos/seed/craftora-hero/1920/1080')
    expect(flat).toContain('alt="Craftora hero workspace"')
    expect(flat).toContain('bg-black/40')
  })

  it('renders the welcome band with play button and four services', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('bg-band')
    expect(flat).toContain('Welcome To Craftora An Awward Winning Web Agency')
    expect(flat).toContain('aria-label="Play the welcome video"')
    expect(flat).toContain('https://vimeo.com/317571768')
    expect(flat).toContain('alt="Craftora studio team at work"')
    for (const service of [
      'Web Design',
      'Branding &amp; Identity',
      'Art Direction',
      'Copywriting',
    ]) {
      expect(flat).toContain(`>${service}</h3>`)
    }
    expect(flat.match(/Read More/g)).toHaveLength(4)
    // lucide Smartphone (rect + path), Puzzle, Paintbrush, MessageCircle geometry.
    expect(flat).toContain('x="5" y="2" width="14" height="20"')
    expect(flat).toContain('d="M12 18h.01"')
    expect(flat).toContain('d="m14.622 17.897-10.68-2.913"')
    expect(flat).toContain(
      'd="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"',
    )
    // lucide Play geometry (filled via fill-current).
    expect(flat).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
  })

  it('renders the values section with three ghost-numbered cards', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>01.</span>')
    expect(flat).toContain('>02.</span>')
    expect(flat).toContain('>03.</span>')
    for (const title of ['Our Values', 'Our Mission', 'Our Philosophy']) {
      expect(flat).toContain(`>${title}</h2>`)
    }
    expect(flat).toContain('text-ghost')
  })

  it('renders the featured projects with hover-reveal cards and CTA', () => {
    expect(flat).toContain('id="work"')
    expect(flat).toContain('Featured Projects')
    expect(flat).toContain('after:w-[100px]')
    for (let index = 1; index <= 3; index += 1) {
      expect(flat).toContain(`alt="Project Name ${index} preview"`)
      expect(flat).toContain(`https://picsum.photos/seed/craftora-work-${index}/600/450`)
    }
    expect(flat).toContain('>Web Application</span>')
    expect(flat).toContain('>Branding</span>')
    expect(flat).toContain('>Website</span>')
    expect(flat).toContain('group-hover:opacity-100')
    expect(flat).toContain('>Show All Works</a>')
  })

  it('renders the testimonials carousel with the first quote and controls', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('aria-label="John Smith"')
    expect(flat).toContain('Craftora helped us launch a brand we are truly proud of')
    expect(flat).toContain('alt="John Smith"')
    expect(flat).toContain('aria-label="Previous testimonial"')
    expect(flat).toContain('aria-label="Next testimonial"')
    expect(flat.match(/aria-label="Go to testimonial \d"/g)).toHaveLength(4)
    expect(flat).toContain('aria-current="true"')
    // The other three quotes live in the island's JS payload, not the DOM —
    // they are asserted by Testimonials.test.tsx instead.
  })

  it('renders the blog section with three article cards', () => {
    expect(flat).toContain('id="blog"')
    expect(flat).toContain('>Blog</h2>')
    expect(flat.match(/Create Beautiful Website In Less Than An Hour/g)).toHaveLength(3)
    expect(flat.match(/Ham Brook/g)).toHaveLength(1)
    expect(flat.match(/James Phelps/g)).toHaveLength(2)
    expect(flat.match(/Jan 18, 2019/g)).toHaveLength(3)
    expect(flat.match(/>News<\/a>/g)).toHaveLength(3)
    expect(flat.match(/Continue Reading\.\.\./g)).toHaveLength(3)
    expect(flat.match(/<article/g)).toHaveLength(3)
    for (let index = 1; index <= 3; index += 1) {
      expect(flat).toContain(`alt="Blog post ${index} illustration"`)
    }
  })

  it('renders the call-to-action band', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain("Hire Us &amp; Let's Get Started")
  })

  it('renders the footer columns, newsletter island, socials and credit', () => {
    expect(flat).toContain('<footer')
    for (const title of ['About Us', 'Features', 'Follow Us', 'Subscribe Newsletter']) {
      expect(flat).toContain(`>${title}</h2>`)
    }
    expect(flat).toContain('Neque facere laudantium magnam')
    for (const link of ['About Us', 'Services', 'Testimonials', 'Contact Us']) {
      expect(flat).toContain(`>${link}</a>`)
    }
    expect(flat).toContain('aria-label="Newsletter subscription"')
    expect(flat).toContain('placeholder="Enter Email"')
    expect(flat).toContain('>Send</button>')
    // Social circles: four in the top bar, four in the footer.
    expect(flat.match(/aria-label="(Facebook|X|Instagram|LinkedIn)"/g)).toHaveLength(8)
    expect(flat.match(/Copyright © \d{4} Craftora\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
  })

  it('ships exactly four React islands (navbar, hero words, carousel, newsletter)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(html.match(/client="load"/g)).toHaveLength(4)
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('generates the indigo brand tokens and the font into the stylesheet', () => {
    expect(css).not.toBe('')
    // Brand indigo/navy: primary ramp keyed on #0d0cb5.
    expect(css).toContain('#0d0cb5')
    expect(css).toContain('#0b0a9c')
    expect(css).toContain('#4d4bcf')
    // Section backgrounds (lightningcss minifies repeated-digit hex).
    expect(css).toMatch(/#ccc(ccc)?\b/)
    expect(css).toMatch(/#333(333)?\b/)
    expect(css).toMatch(/#4d4(d4d)?\b/)
    expect(css).toMatch(/#737(373)?\b/)
    expect(css).toContain('#f2f4f5')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts (body + display).
    expect(css).toContain('Quicksand')
  })
})
