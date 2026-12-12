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
    expect(html).toContain('<title>Pitchly — Business Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html).toContain('https://picsum.photos/seed/pitchly-')
    expect(flat.match(/<h1/g)).toHaveLength(1)
  })

  it('contains the sticky navbar shell (brand + eight anchors)', () => {
    expect(flat).toContain('>Pitchly</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of [
      '#home',
      '#service',
      '#features',
      '#pricing',
      '#team',
      '#faq',
      '#blog',
      '#contact',
    ]) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Service', 'Features', 'Pricing', 'Team', 'FAQ', 'Blog']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb, watch-video link and photo', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain("It's all about Promoting your Business")
    expect(flat).toContain('Libero ex inventore vel error')
    expect(flat).toContain('href="https://vimeo.com/317571768"')
    expect(flat).toContain('Watch video')
    expect(flat).toContain('https://picsum.photos/seed/pitchly-hero/1920/1080')
    expect(flat).toContain('bg-night')
  })

  it('renders the highlight tiles with lucide geometry', () => {
    expect(flat).toContain('id="service"')
    for (const title of ['Easy to Use', 'Awesome Design', 'Easy to Customize']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide Zap, Palette (4 dots) and Sliders geometry.
    expect(flat).toContain('d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9')
    expect(flat.match(/r="0.5"/g)).toHaveLength(4)
    expect(flat).toContain('d="M10 8h4"')
  })

  it('renders the special features section with three tiles', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('>Special Features</h2>')
    for (const title of ['Creative Design', 'Unlimited Features', 'Full Free Chat']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide Lightbulb, Infinity, MessageCircle geometry.
    expect(flat).toContain('d="M9 18h6"')
    expect(flat).toContain('d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"')
    expect(flat).toContain('1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092')
  })

  it('renders the pricing section with three plans over a photo', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Affordable Price</h2>')
    expect(flat).toContain('https://picsum.photos/seed/pitchly-pricing/1920/1080')
    for (const [plan, price] of [
      ['Basic', '$20'],
      ['Standard', '$39'],
      ['Unlimited', '$59'],
    ]) {
      expect(flat).toContain(`>${plan}</h3>`)
      expect(flat).toContain(`>${price}<`)
    }
    expect(flat.match(/>100 MB Disk Space</g)).toHaveLength(3)
    expect(flat.match(/>Purchase<\/button>/g)).toHaveLength(3)
  })

  it('renders the team section with four members', () => {
    expect(flat).toContain('id="team"')
    expect(flat).toContain('>Special Team</h2>')
    for (const member of ['Jemy Sedonce', 'Deborah Brown', 'Harry Banks', 'Victoria Clark']) {
      expect(flat).toContain(`>${member}</h3>`)
    }
    expect(flat).toContain('https://picsum.photos/seed/pitchly-team-1/300/300')
  })

  it('renders the testimonials carousel with the first quote and controls', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('>Client Says</h2>')
    expect(flat).toContain('aria-label="AR Rahman"')
    expect(flat).toContain('Vel vero dolore officiis')
    expect(flat).toContain('aria-label="Previous testimonial"')
    expect(flat).toContain('aria-label="Next testimonial"')
    expect(flat.match(/aria-label="Go to testimonial \d"/g)).toHaveLength(3)
    expect(flat).toContain('aria-current="true"')
    // The other two quotes live in the island's JS payload, not the DOM —
    // they are asserted by Testimonials.test.tsx instead.
  })

  it('renders the FAQ heading with the accordion closed', () => {
    expect(flat).toContain('id="faq"')
    expect(flat).toContain('>Frequently Asked Questions</h2>')
    expect(flat).toContain('Sedeiusmod tempor inccsetetur aliquatraiy?')
    // Answers only render when open — all start collapsed. The FAQ answers
    // carry the unique "eiusmodas temporo" phrasing (the showcase blurb
    // shares "Ut enim ad minim veniam", so assert the unique substring).
    expect(flat.match(/aria-expanded="false"/g)).toHaveLength(3)
    expect(flat).not.toContain('eiusmodas temporo')
  })

  it('renders the client strip with five names', () => {
    expect(flat).toContain('id="clients"')
    for (const client of ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Wayne Enterprises']) {
      expect(flat).toContain(`>${client}</li>`)
    }
  })

  it('renders the blog section with three article cards', () => {
    expect(flat).toContain('id="blog"')
    expect(flat.match(/Beautiful Place for your Great Journey/g)).toHaveLength(4)
    expect(flat.match(/Feb 01, 2017/g)).toHaveLength(3)
    expect(flat.match(/<article/g)).toHaveLength(3)
    for (let index = 1; index <= 3; index += 1) {
      expect(flat).toContain(`alt="Blog post ${index} illustration"`)
    }
  })

  it('renders the contact footer with details, form island, socials and credit', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>Contact with us</h2>')
    expect(flat).toContain('<strong>Address:</strong> Box 564, Disneyland USA')
    expect(flat).toContain('+880****6495 · +880****0471')
    expect(flat).toContain('youremail@example.com · example@mail.com')
    expect(flat).toContain('aria-label="Contact form"')
    expect(flat).toContain('placeholder="Your message"')
    expect(flat).toContain('>Submit</button>')
    expect(flat.match(/Copyright © \d{4} Pitchly\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    expect(flat.match(/aria-label="(Facebook|X|Instagram|LinkedIn)"/g)).toHaveLength(4)
  })

  it('ships exactly six React islands (navbar, screens, showcase, testimonials, faq, form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(6)
    expect(html.match(/client="load"/g)).toHaveLength(6)
  })

  it('generates the sky-blue brand tokens and the font into the stylesheet', () => {
    expect(css).not.toBe('')
    // Brand sky-blue: primary ramp keyed on #138fc2.
    expect(css).toContain('#138fc2')
    expect(css).toContain('#2f60c3')
    expect(css).toContain('#75cbe7')
    // Section backgrounds (lightningcss minifies repeated-digit hex).
    expect(css).toMatch(/#f2fefe\b/)
    expect(css).toMatch(/#515656\b/)
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts (body + display).
    expect(css).toContain('Poppins')
  })
})
