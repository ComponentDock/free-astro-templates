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
    expect(html).toContain('<title>Boost — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
  })

  it('contains the navbar island shell (brand, section links, dark toggle)', () => {
    expect(flat).toContain('Boost<span class="text-brand">.</span>')
    expect(flat).toContain('aria-label="Primary"')
    for (const [label, href] of [
      ['Home', '#home'],
      ['Features', '#features'],
      ['Pricing', '#pricing'],
      ['Blog', '#blog'],
      ['Contact', '#contact'],
    ]) {
      expect(flat).toContain(`>${label}</a>`)
      expect(html).toContain(`href="${href}"`)
    }
    // The shared ghost/sm Button SSRs its initial label.
    expect(flat).toContain('>Dark mode</button>')
  })

  it('renders the hero with headline, CTA and preview image', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Boost Productivity with Boost')
    expect(flat).toContain('A complete all-in-one productivity suite for modern teams.')
    // Hero CTA + the contact band's CTA share the label.
    expect(flat.match(/>Try it for free<\/a>/g)).toHaveLength(2)
    expect(flat).toContain('https://picsum.photos/seed/boost-hero/1200/900')
  })

  it('renders the six feature tiles with their icon geometry', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('>The Features</h2>')
    for (const title of [
      'Powerful Apps',
      'Strategic Partners',
      'Business in Mind',
      'Innovative Technologies',
      'Many Features',
      'Easy to use',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // Rocket path, Briefcase rect, Cpu rect, Smile circle geometry.
    expect(flat).toContain('d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"')
    expect(flat).toContain('x="2" y="6" width="20" height="14" rx="2"')
    expect(flat).toContain('x="4" y="4" width="16" height="16" rx="2"')
    expect(flat).toContain('<circle cx="12" cy="12" r="10">')
  })

  it('renders the More Features cards with their seeded photos', () => {
    expect(flat).toContain('id="more"')
    expect(flat).toContain('>More Features</h2>')
    expect(flat).toContain('https://picsum.photos/seed/boost-more-1/800/600')
    expect(flat).toContain('https://picsum.photos/seed/boost-more-2/800/600')
  })

  it('renders the three testimonials with authors and icon geometry', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('>What People Says</h2>')
    for (const [title, author] of [
      ['User Collaboration', 'Olivia Bennett'],
      ['Mobile Integration', 'Liam Carter'],
      ['Smart Analytics', 'Sophia Reed'],
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
      expect(flat).toContain(author)
    }
    // Users circle, Smartphone rect, chart-column path geometry.
    expect(flat).toContain('<circle cx="9" cy="7" r="4">')
    expect(flat).toContain('x="5" y="2" width="14" height="20" rx="2" ry="2"')
    expect(flat).toContain('d="M18 17V9"')
    // The reference's curly-quote blockquote marks.
    expect(flat).toContain('“Boost brought our remote team together')
  })

  it('renders the three pricing tiers with prices, checks and buy links', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Pricing for All</h2>')
    for (const [name, price] of [
      ['Starter', '$30'],
      ['Professional', '$72'],
      ['Enterprise', '$130'],
    ]) {
      expect(flat).toContain(`>${name}</h3>`)
      expect(flat).toContain(`>${price}</span>`)
    }
    // 15 lucide Check rows (5 per tier) + three Buy Now links.
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(15)
    expect(flat.match(/>Buy Now<\/a>/g)).toHaveLength(3)
    // The highlighted Professional card keeps the brand border.
    expect(flat).toContain('border-2 border-brand bg-white p-8 shadow-lg')
  })

  it('renders the blog section with three post cards', () => {
    expect(flat).toContain('id="blog"')
    expect(flat).toContain('News &amp; Updates')
    expect(flat.match(/Best For Web Startups and Web Apps/g)).toHaveLength(3)
    expect(flat).toContain('Ham Brook')
    expect(flat).toContain('James Phelps')
    expect(flat.match(/Continue Reading/g)).toHaveLength(3)
    expect(flat).toContain('https://picsum.photos/seed/boost-blog-1/800/500')
    expect(flat).toContain('https://picsum.photos/seed/boost-blog-3/800/500')
    // Two ` · ` meta separators per card.
    expect(flat.match(/·/g)).toHaveLength(6)
  })

  it('renders the contact section with the CTA band, info rows and form island', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('Join over 1,700 companies that trust us.')
    expect(flat).toContain('>Get In Touch</h2>')
    expect(flat).toContain('203 Fake St. Mountain View, San Francisco, California, USA')
    expect(flat).toContain('+1 232 3235 324')
    expect(flat).toContain('href="mailto:info@yourdomain.com"')
    // lucide MapPin circle + Mail rect geometry.
    expect(flat).toContain('<circle cx="12" cy="10" r="3">')
    expect(flat).toContain('x="2" y="4" width="20" height="16" rx="2"')
    // The ContactForm island SSRs its fields and submit button.
    expect(flat).toContain('>First Name</label>')
    expect(flat).toContain('>Subject</label>')
    expect(flat).toContain('>Message</label>')
    expect(flat).toContain('>Send Message</button>')
  })

  it('renders the footer with columns, socials, newsletter island, copyright and credit', () => {
    expect(flat).toContain('>About Us</h3>')
    expect(flat).toContain('>Quick Links</h3>')
    expect(flat).toContain('>Follow Us</h3>')
    expect(flat).toContain('>Subscribe Newsletter</h3>')
    expect(flat).toContain('Get product news and tips in your inbox.')
    expect(flat).toContain('>Terms</a>')
    expect(flat).toContain('>Contact Us</a>')
    expect(flat).toContain('id="newsletter-email"')
    expect(flat).toContain(`Copyright © ${new Date().getFullYear()} Boost. All rights reserved.`)
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // The four brand socials render once each (footer only).
    for (const name of ['Facebook', 'Twitter', 'Dribbble', 'Behance']) {
      expect(html.match(new RegExp(`aria-label="${name}"`, 'g'))).toHaveLength(1)
    }
  })

  it('ships exactly three React islands (Navbar, ContactForm, NewsletterForm)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    // Six picsum hits in total (hero + two More Features + three blog);
    // no image carries a loading attribute, matching the reference.
    expect(html.match(/https:\/\/picsum\.photos\/seed\/boost-/g)).toHaveLength(6)
    expect(html.match(/loading="lazy"/g) ?? []).toHaveLength(0)
  })

  it('generates the boost tokens and font into the stylesheet', () => {
    expect(css).not.toBe('')
    // App palette: orange brand + paper + line + ink + mist.
    expect(css).toContain('#fd7e14')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('#dee2e6')
    expect(css).toContain('#212529')
    expect(css).toContain('#6c757d')
    // Font declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Open Sans')
    expect(css).not.toContain('Inter')
    // The app does NOT redeclare a primary ramp (the design has none), so
    // the shared indigo's used steps still ship: `@source packages/ui`
    // scans the shared Button's literal `bg-primary-600` /
    // `hover:bg-primary-700` / `focus-visible:ring-primary-500/40`
    // classes, which Tailwind generates (source-based, not render-based).
    // The unused shared steps are pruned, as is the shared Inter font.
    expect(css).toContain('#6366f1')
    expect(css).toContain('#4f46e5')
    expect(css).toContain('#4338ca')
    expect(css).not.toContain('#eef2ff')
  })
})
