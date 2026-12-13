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
    expect(html).toContain('<title>Embark — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Nunito')
    expect(html).toContain(
      'a free product landing template with pricing, features, testimonials, a contact form, and an auth modal, built with Astro',
    )
  })

  it('contains the navbar shell (brand, six anchors, Sign in, toggle)', () => {
    expect(flat).toContain('>Embark.</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of [
      '#home',
      '#features',
      '#pricing',
      '#testimonials',
      '#about',
      '#contact',
    ]) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Features', 'Pricing', 'Testimonials', 'About', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Sign in</button>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
    // The modal renders nothing while closed (open state lives in the island).
    expect(flat).not.toContain('role="dialog"')
  })

  it('renders the hero with headline, blurb and both CTAs', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Promote Your Products with Component Dock')
    expect(flat).toContain(
      'Showcase your product with a stunning, fast landing page. Far far away, behind the word mountains',
    )
    expect(flat).toContain('>See Features</a>')
    expect(flat.match(/>Pricing<\/a>/g)).toHaveLength(2) // navbar + hero CTA
    // Hand-merged ButtonLink classes (twMerge resolution keeps h-10 text-sm).
    expect(flat).toContain('rounded-full bg-white px-10 py-3.5 text-primary-600 hover:bg-blue-50')
    expect(flat).toContain('border border-white/60 bg-transparent px-10 py-3.5 text-white')
    expect(flat).toContain('bg-gradient-to-br from-primary-500 via-primary-600 to-blue-700')
  })

  it('renders the pricing section with three plans and the billing toggle', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('Digital Services')
    expect(flat).toContain('Simple, Transparent Pricing')
    expect(flat).toContain('Save 20%')
    for (const plan of ['Starter', 'Pro', 'Enterprise']) {
      expect(flat).toContain(`>${plan}</h3>`)
    }
    expect(flat).toContain('Most Popular')
    // React SSR splits `$` and the number into adjacent text nodes.
    expect(flat).toContain('$<!-- -->29')
    expect(flat).toContain('$<!-- -->99')
    expect(flat).toContain('Save $72/year')
    expect(flat).toContain('Save $240/year')
    expect(flat).toContain('>Get Started Free</button>')
    expect(flat).toContain('>Start Free Trial</button>')
    expect(flat).toContain('>Contact Sales</button>')
    // lucide Check geometry — five features per plan, three plans.
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(15)
    expect(flat).toContain('aria-pressed="true"')
    expect(flat).toContain('aria-pressed="false"')
  })

  it('renders the features section with four cards and lucide geometry', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('aria-label="Features"')
    expect(flat).toContain('Advantage of using our products')
    for (const title of [
      'Grow Your Business',
      'Build Products',
      'Success Every Day',
      'Bring Ideas to Life',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide TrendingUp (two paths).
    expect(flat).toContain('d="M16 7h6v6"')
    expect(flat).toContain('d="m22 7-8.5 8.5-5-5L2 17"')
    // lucide Boxes (first path).
    expect(flat).toContain(
      'd="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"',
    )
    // lucide CalendarCheck (rect + paths).
    expect(flat).toContain('<rect x="3" y="3" width="18" height="18" rx="2"')
    expect(flat).toContain('d="m9 15 2 2 4-4"')
    // lucide Lightbulb (first path).
    expect(flat).toContain(
      'd="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"',
    )
  })

  it('renders the testimonials section with three quote cards', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('Our Customers Feedback')
    expect(flat).toContain('James Anderson')
    expect(flat).toContain('Facebook, Product Lead')
    expect(flat).toContain('Emma Rodriguez')
    expect(flat).toContain('Michael Chen')
    expect(flat.match(/aria-label="5 out of 5 stars"/g)).toHaveLength(3)
    expect(flat.match(/fill-amber-400/g)).toHaveLength(15)
    // lucide Quote — the first of the two paths, once per card.
    expect(
      flat.match(/d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2/g),
    ).toHaveLength(3)
  })

  it('renders the about split with photo, Our News list and seeded thumbnails', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>About Us</h2>')
    expect(flat).toContain('>Our News</h2>')
    expect(flat).toContain('https://picsum.photos/seed/embark-about/640/480')
    for (const seed of ['embark-news-0', 'embark-news-1', 'embark-news-2']) {
      expect(flat).toContain(`https://picsum.photos/seed/${seed}/120/90`)
    }
    expect(flat).toContain('March 12, 2026')
    expect(flat).toContain('February 28, 2026')
    expect(flat).toContain('January 19, 2026')
    expect(flat.match(/>Read more<\/a>/g)).toHaveLength(3)
  })

  it('renders the contact section with form island and info cards', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('Contact Us')
    expect(flat).toContain("Let's Start a Conversation")
    expect(flat).toContain("We'd love to hear from you")
    // The form island is server-rendered into the HTML.
    expect(flat).toContain('>First name</label>')
    expect(flat).toContain('>Last name</label>')
    expect(flat).toContain('>Email address</label>')
    expect(flat).toContain('>Message</label>')
    expect(flat).toContain('>Send Message</button>')
    for (const card of ['Visit Us', 'Call Us', 'Email Us', 'Follow Us']) {
      expect(flat).toContain(`>${card}</h3>`)
    }
    expect(flat).toContain('43 Raymouth Rd. Baltimore, London 3910')
    expect(flat).toContain('+1 (123) 456-7890')
    expect(flat).toContain('hello@embark.com')
    // lucide MapPin (path + circle), Phone (path), Mail (path + rect).
    expect(flat).toContain('<circle cx="12" cy="10" r="3"')
    expect(flat).toContain(
      'd="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"',
    )
    expect(flat).toContain('d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
  })

  it('renders the footer with columns, contact info, socials and credit', () => {
    expect(flat).toContain('>About Embark.</h3>')
    expect(flat).toContain('>Projects</h3>')
    expect(flat).toContain('>Services</h3>')
    expect(flat).toContain('>Contact</h3>')
    expect(flat).toContain('La Lega Stadium')
    expect(flat).toContain('Landscape Design')
    expect(flat).toContain('43 Raymouth Rd. Baltemoer, London 3910')
    expect(flat).toContain('info@mydomain.com')
    expect(flat.match(/Copyright © \d{4} Embark\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('Made with <span aria-hidden="true">♥</span> by Embark')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three socials in the contact card + three in the footer.
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(6)
  })

  it('ships exactly three React islands (Header, Pricing, ContactForm — client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
  })

  it('generates the embark tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Blue brand scale keyed on primary-500 (#407bff).
    expect(css).toContain('#407bff')
    expect(css).toMatch(/#1a60ff\b|#004af0\b/)
    // Unused declared steps still ship (@theme static).
    expect(css).toContain('#f0f4ff')
    expect(css).toContain('#85aaff')
    // Ink / paper / navy surfaces.
    expect(css).toContain('#212529')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('#16213e')
    // The shared indigo primary must be gone: the app's scale won.
    expect(css).not.toContain('#4f46e5')
    // Original font via Google Fonts.
    expect(css).toContain('Nunito')
  })
})
