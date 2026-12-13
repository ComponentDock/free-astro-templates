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
    expect(html).toContain('<title>Makerly — Creative Agency Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/makerly-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Playfair+Display')
  })

  it('contains the sticky navbar shell (brand + seven anchors)', () => {
    expect(flat).toContain('>Makerly</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of [
      '#home',
      '#about',
      '#services',
      '#projects',
      '#team',
      '#blog',
      '#contact',
    ]) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'About', 'Services', 'Projects', 'Team', 'Blog']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, CTAs and photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('We Are Makerly.')
    expect(flat).toContain('Design &amp; Development Service Provider.')
    expect(flat).toContain('More About Us')
    expect(flat).toContain('Watch Live Demo')
    expect(flat).toContain('href="https://vimeo.com/317571768"')
    expect(flat).toContain('https://picsum.photos/seed/makerly-hero/1920/1080')
    expect(flat).toContain('bg-ink')
  })

  it('renders the brand strip with six client names', () => {
    expect(flat).toContain('aria-label="Client brands"')
    for (const brand of ['Hexlab', 'Vantage', 'Northwind', 'Pixelcraft', 'Orbital', 'Summit Co']) {
      expect(flat).toContain(`>${brand}</p>`)
    }
  })

  it('renders the services section with three tiles and lucide geometry', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('We Provide These Services to Our Customers')
    for (const title of ['Story Boarding', 'Creative Design', 'Web Development']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide PenTool, Palette (4 filled dots) and Code geometry.
    expect(flat).toContain('d="M15.707 21.293a1 1 0 0 1-1.414 0')
    expect(flat).toContain('d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776')
    expect(flat.match(/r="0.5"/g)).toHaveLength(4)
    expect(flat).toContain('d="m16 18 6-6-6-6"')
  })

  it('renders the about section with the four stats', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('Some Info About Us')
    expect(flat).toContain('https://picsum.photos/seed/makerly-about/720/520')
    expect(flat).toContain('bg-counter')
    for (const [value, label] of [
      ['500+', 'Qualified Lawyer'],
      ['20,650+', 'Solved Cases'],
      ['2.5k+', 'Trusted Clients'],
      ['50+', 'Achievements'],
    ]) {
      expect(flat).toContain(`>${value}<`)
      expect(flat).toContain(`>${label}</p>`)
    }
  })

  it('renders the portfolio section with three cards and the CTA', () => {
    expect(flat).toContain('id="projects"')
    expect(flat).toContain('Recent Portfolio Showcase')
    for (const title of [
      'Santorini Island Dream',
      'Proper Guided Tour',
      'Holiday and Fun Package',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat).toContain('https://picsum.photos/seed/makerly-project-1/640/480')
    expect(flat).toContain('View all Works')
  })

  it('renders the team section with four members', () => {
    expect(flat).toContain('id="team"')
    expect(flat).toContain('Our Interactive Team Mates')
    for (const member of ['Randy Weaver', 'Marvel Maison', 'Diana Cole', 'Ethan Marsh']) {
      expect(flat).toContain(`>${member}</h3>`)
    }
    expect(flat).toContain('https://picsum.photos/seed/makerly-team-1/480/480')
  })

  it('renders the testimonials carousel with the first quote and controls', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('aria-label="Testimonials"')
    expect(flat).toContain('aria-label="Marvel Maison"')
    expect(flat).toContain('Vel vero dolore officiis')
    expect(flat).toContain('Chief Executive, Amazon')
    expect(flat).toContain('aria-label="Previous testimonial"')
    expect(flat).toContain('aria-label="Next testimonial"')
    expect(flat.match(/aria-label="Go to testimonial \d"/g)).toHaveLength(2)
    expect(flat).toContain('aria-current="true"')
    // The second quote lives in the island's JS payload, not the DOM — it is
    // asserted by Testimonials.test.tsx instead.
  })

  it('renders the CTA band with its heading and button', () => {
    expect(flat).toContain('aria-label="Project estimate"')
    expect(flat).toContain('Get to Know Project Estimate?')
    expect(flat).toContain('Get Estimate for Free')
    expect(flat).toContain('href="#contact"')
  })

  it('renders the blog section with three article cards', () => {
    expect(flat).toContain('id="blog"')
    expect(flat).toContain('Latest Posts From Our Blog')
    expect(flat.match(/25 June, 2018 \| By Mark Wiens/g)).toHaveLength(3)
    expect(flat).toContain('Addiction When Gambling Becomes A Problem')
    expect(flat).toContain('Design Trends That Define The Next Decade')
    expect(flat).toContain('Building Products People Actually Use')
    expect(flat.match(/Read more →/g)).toHaveLength(3)
    expect(flat).toContain('https://picsum.photos/seed/makerly-blog-1/640/420')
  })

  it('renders the footer with nav links, the newsletter island, socials and credit', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>About Makerly</h2>')
    expect(flat).toContain('>Navigation Links</h2>')
    expect(flat).toContain('>Newsletter</h2>')
    expect(flat).toContain('aria-label="Newsletter signup"')
    expect(flat).toContain('placeholder="Email Address"')
    expect(flat).toContain('>Subscribe</button>')
    expect(flat.match(/Copyright © \d{4} Makerly\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('aria-hidden="true">♥</span>')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Four socials on each of four team cards + four inverted in the footer.
    expect(flat.match(/aria-label="(Facebook|X|Instagram|LinkedIn)"/g)).toHaveLength(20)
  })

  it('ships exactly three React islands (navbar, testimonials, newsletter)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
  })

  it('generates the makerly tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Brand blue keyed on primary-400/500, plus the gradient partner ramp.
    expect(css).toContain('#4ba0f9')
    expect(css).toContain('#85c6ff')
    expect(css).toContain('#2b7fd9')
    // Accents and section backgrounds (lightningcss shortens repeated-digit
    // hex: #222222 → #222, #777777 → #777).
    expect(css).toContain('#f8b600')
    expect(css).toContain('#4cd3e3')
    expect(css).toMatch(/#f9f9ff\b/)
    expect(css).toMatch(/#f4f8ff\b/)
    expect(css).toMatch(/#222222\b|#222\b/)
    expect(css).toMatch(/#777777\b|#777\b/)
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original fonts via Google Fonts (body + display).
    expect(css).toContain('Playfair Display')
    expect(css).toContain('Roboto')
  })
})
