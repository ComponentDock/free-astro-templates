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
    expect(html).toContain('<title>Appmint — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Libre+Baskerville')
    expect(html).toContain('Open+Sans:wght@400;500;600;700;800')
    expect(html).toContain(
      'a free app landing template with features, app preview, video, screenshots, testimonials, pricing, team, and a contact form, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, eight anchors, toggle)', () => {
    expect(flat).toContain('>Appmint</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of [
      '#home',
      '#features',
      '#app',
      '#video',
      '#screenshot',
      '#team',
      '#pricing',
      '#contact',
    ]) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of [
      'Home',
      'Features',
      'App',
      'Video',
      'Screenshot',
      'Team',
      'Pricing',
      'Contact',
    ]) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb and both CTAs', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Welcome To Appmint App Store.')
    expect(flat).toContain(
      'Rapidiously monetize market-driven web services. Completely synthesize end-to-end models and emerging niches. Continually visualize long-term high-impact niches without ubiquitous methodologies.',
    )
    expect(flat).toContain('>Get App Now</a>')
    expect(flat).toContain('>Discover More</a>')
    // Hand-merged ButtonLink classes (twMerge resolution keeps h-10 text-sm).
    expect(flat).toContain('rounded-full bg-white px-10 py-3.5 text-ocean hover:bg-teal-50')
    expect(flat).toContain(
      'rounded-full border border-white/60 bg-transparent px-10 py-3.5 text-white',
    )
    expect(flat).toContain('bg-gradient-to-br from-teal via-ocean to-navy')
  })

  it('renders the features section with four tiles and lucide geometry', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('aria-label="Features"')
    expect(flat).toContain('Welcome to app features')
    expect(flat).toContain('>App Features</h2>')
    for (const title of [
      'Premium Quality',
      'Chat with love',
      '3d Display',
      'Rapidiously Monetize',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat).toContain('>Learn More</a>')
    // lucide Gem (first path), HeartHandshake, BadgeCheck + MonitorSmartphone rect.
    expect(flat).toContain('d="M10.5 3 8 9l4 13 4-13-2.5-6"')
    expect(flat).toContain('d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676')
    expect(flat).toContain('m16 9-5.5 5.5L8 12')
    expect(flat).toContain('<rect x="16" y="12" width="6" height="10" rx="2"')
  })

  it('renders the app split with three items and the seeded preview', () => {
    expect(flat).toContain('id="app"')
    expect(flat).toContain("What's inside")
    expect(flat).toContain('>All you want from app</h2>')
    for (const title of ['Awesome Beauty Camera', 'Live Chat Support', 'Retina Ready']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat).toContain('https://picsum.photos/seed/appmint-app/480/640')
    // lucide Camera circle + Monitor rect/lines.
    expect(flat).toContain('<circle cx="12" cy="13" r="3"')
    expect(flat).toContain('<rect x="2" y="3" width="20" height="14" rx="2"')
    expect(flat).toContain('<line x1="8" y1="21" x2="16" y2="21"')
  })

  it('renders the video band with the play disc', () => {
    expect(flat).toContain('id="video"')
    expect(flat).toContain('>Description With Video</h2>')
    expect(flat).toContain('aria-label="Play The Video"')
    expect(flat).toContain('>Play The Video</p>')
    expect(flat).toContain("url('https://picsum.photos/seed/appmint-video/1600/700')")
    expect(flat).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
  })

  it('renders the work section with four steps and Step badges', () => {
    expect(flat).toContain('aria-label="How it works"')
    expect(flat).toContain('>How it work</h2>')
    for (const title of ['Unique Design', 'Data Analysis', 'Temparature Test', 'Show Progress']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (let step = 1; step <= 4; step += 1) {
      expect(flat).toContain(`Step ${step}`)
    }
    // lucide chart-column (BarChart3 alias) + Gauge paths.
    expect(flat).toContain('d="M3 3v16a2 2 0 0 0 2 2h16"')
    expect(flat).toContain('d="m12 14 4-4"')
  })

  it('renders the screenshots gallery with four seeded shots', () => {
    expect(flat).toContain('id="screenshot"')
    expect(flat).toContain('>Awesome Screenshot</h2>')
    for (let shot = 1; shot <= 4; shot += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/appmint-shot-${shot}/420/760`)
    }
  })

  it('renders the testimonials with two quotes and the Quote glyph', () => {
    expect(flat).toContain('aria-label="Testimonials"')
    expect(flat).toContain("What's say our Clients")
    expect(flat).toContain('Sofiya Rahman')
    expect(flat).toContain('Product Manager, AppLabs')
    expect(flat).toContain('Jason Doe')
    expect(flat).toContain('Founder, Pixelworks')
    // lucide Quote — two paths per card, two cards.
    expect(
      flat.match(/d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2/g),
    ).toHaveLength(2)
  })

  it('renders the download band with both store buttons', () => {
    expect(flat).toContain('id="download"')
    expect(flat).toContain('>Get Download Appmint app !</h2>')
    expect(flat).toContain('>Download From Google Play</span>')
    expect(flat).toContain('>Download On The App Store</span>')
    // lucide Apple geometry (both paths).
    expect(flat).toContain('d="M12 6.528V3a1 1 0 0 1 1-1h0"')
    expect(flat).toContain('d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11')
  })

  it('renders the team grid with four members and seeded avatars', () => {
    expect(flat).toContain('id="team"')
    expect(flat).toContain('>Our Expert Team</h2>')
    for (const name of ['Alex Morgan', 'Sofiya Rahman', 'Jason Doe', 'Emma Wilson']) {
      expect(flat).toContain(`>${name}</h3>`)
    }
    for (let member = 1; member <= 4; member += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/appmint-team-${member}/320/320`)
    }
  })

  it('renders the pricing table with four plans and the popular badge', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Pricing Table</h2>')
    for (const plan of ['Basic', 'Premium', 'Standard', 'Business']) {
      expect(flat).toContain(`>${plan}</h3>`)
    }
    for (const price of ['$9', '$19', '$14', '$49']) {
      expect(flat).toContain(price)
    }
    expect(flat).toContain('Most Popular')
    expect(flat).toContain('For growing app teams')
    // 16 lucide Check rows (4 features x 4 plans).
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(16)
    expect(flat).toContain('>Choose Premium</button>')
    expect(flat).toContain('>Choose Basic</button>')
  })

  it('renders the blog with three post cards', () => {
    expect(flat).toContain('aria-label="Blog"')
    expect(flat).toContain('>From Blog</h2>')
    for (const title of [
      'Experience And Resources By Your Side',
      'The Most Effective App For mobile',
      'We Help Your Time Work For Your Company',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat.match(/>Read More<\/a>/g)).toHaveLength(3)
    for (let post = 1; post <= 3; post += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/appmint-blog-${post}/640/400`)
    }
  })

  it('renders the contact section with the form island and info cards', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('Contact Us')
    expect(flat).toContain('>Get In Touch</h2>')
    // The form island is server-rendered into the HTML.
    expect(flat).toContain('>Name</label>')
    expect(flat).toContain('>Email address</label>')
    expect(flat).toContain('>Message</label>')
    expect(flat).toContain('>Send Message</button>')
    for (const card of ['Visit Us', 'Call Us', 'Email Us', 'Follow Us']) {
      expect(flat).toContain(`>${card}</h3>`)
    }
    expect(flat).toContain('43 Raymouth Rd. Baltimore, London 3910')
    expect(flat).toContain('+1 (123) 456-7890')
    expect(flat).toContain('hello@appmint.app')
    // lucide MapPin (path + circle), Phone (path), Mail (path + rect).
    expect(flat).toContain('<circle cx="12" cy="10" r="3"')
    expect(flat).toContain('d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3')
    expect(flat).toContain('d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
  })

  it('renders the footer with columns, socials, copyright and credit', () => {
    expect(flat).toContain('>About Appmint</h3>')
    expect(flat).toContain('>Explore</h3>')
    expect(flat).toContain('>Resources</h3>')
    expect(flat).toContain('>Contact</h3>')
    expect(flat).toContain('43 Raymouth Rd. Baltemoer, London 3910')
    expect(flat).toContain('info@appmint.app')
    expect(flat).toContain('Documentation')
    expect(flat.match(/Copyright © \d{4} Appmint\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('Made with <span aria-hidden="true">♥</span> by Appmint')
    expect(flat).toContain('href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three socials in the contact card + three in the footer.
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(6)
  })

  it('ships exactly two React islands (Navbar, ContactForm — client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
  })

  it('generates the appmint tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Teal/cyan palette (design keys on it, not on the shared primary).
    expect(css).toContain('#00e2d9')
    expect(css).toContain('#1193d4')
    expect(css).toContain('#81ee8e')
    expect(css).toContain('#00c9fd')
    // Declared-but-unused accents still ship (@theme static).
    expect(css).toContain('#2deab6')
    expect(css).toContain('#ef494d')
    // Navy / ink surfaces.
    expect(css).toContain('#1a264a')
    expect(css).toContain('#292929')
    // Fonts declared in @theme.
    expect(css).toContain('Open Sans')
    expect(css).toContain('Libre Baskerville')
  })
})
