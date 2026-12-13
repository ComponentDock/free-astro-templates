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
    // Astro escapes `&` in expression output.
    expect(html).toContain('<title>Soar — Domain &amp; Hosting Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Poppins')
    expect(html).toContain('family=Work+Sans')
    expect(html).toContain(
      'a free domain and hosting landing template with a hero, domain search, services, pricing plans, fun facts, testimonials, how-it-works tabs, newsletter, and blog, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, four anchors, pill, toggle)', () => {
    expect(flat).toContain('>Soar</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#domain', '#pricing', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Domain', 'Pricing', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('>Get started</a>')
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb and the two CTAs', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('>Design. Development. Hosting.</h1>')
    expect(flat).toContain(
      'Far far away, behind the word mountains, far from the countries Vokalia',
    )
    expect(flat).toContain('>Get started</a>')
    expect(flat).toContain('Get domain</a>')
    expect(flat).toContain('bg-gradient-to-br from-primary-400 to-accent-500')
    // Hand-merged ButtonLink classes (real twMerge resolution keeps h-10 text-sm).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-white px-9 py-3.5 font-semibold text-primary-700 shadow-lg transition-colors hover:bg-gray-100',
    )
    expect(flat).toContain(
      'focus-visible:ring-offset-2 bg-primary-600 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full border-2 border-white/80 px-9 py-3.5 font-semibold text-white transition-colors hover:bg-white/10',
    )
    // lucide Search geometry (path + circle) in the domain CTA.
    expect(flat).toContain('d="m21 21-4.34-4.34"')
    expect(flat).toContain('<circle cx="11" cy="11" r="8"')
  })

  it('renders the domain search with the form island and TLD prices', () => {
    expect(flat).toContain('id="domain"')
    expect(flat).toContain('>Get A Domain Name</h2>')
    expect(flat).toContain('With FREE Email, DNS, Theft Protection, and other features.')
    expect(flat).toContain('placeholder="Find your domain name"')
    expect(flat).toContain('>Search</button>')
    for (const [tld, price] of [
      ['.com', '$9.75'],
      ['.net', '$9.90'],
      ['.biz', '$8.95'],
      ['.me', '$7.95'],
    ]) {
      expect(flat).toContain(`>${tld}</span>`)
      expect(flat).toContain(`>${price}</span>`)
    }
  })

  it('renders the services section with three tinted icon cards', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('>Why choose us</h2>')
    for (const title of ['100% Uptime Guarantee', 'Safe and Secured', 'Our Dedicated Support']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    expect(flat).toContain('bg-primary-50 text-primary-400')
    expect(flat).toContain('bg-[#e1faee] text-accent-600')
    expect(flat).toContain('bg-[#e8f8fb] text-skyblue')
    // lucide Globe, ShieldCheck and Headphones geometry.
    expect(flat).toContain('d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"')
    expect(flat).toContain('d="m9 12 2 2 4-4"')
    expect(flat).toContain(
      'd="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"',
    )
  })

  it('renders the pricing section with four plans and CTAs', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Our Best Pricing</h2>')
    for (const [name, price] of [
      ['Free', '$0'],
      ['Startup', '$19'],
      ['Premium', '$49'],
      ['Pro', '$99'],
    ]) {
      expect(flat).toContain(`>${name}</h3>`)
      expect(flat).toContain(`>${price}</span>`)
    }
    expect(flat.match(/>Get Started<\/a>/g)).toHaveLength(4)
    // Featured card ring + featured/default CTA class sets (twMerge-resolved).
    expect(flat).toContain('border-primary-400 ring-2 ring-primary-400/30')
    expect(flat).toContain(
      'focus-visible:ring-primary-500/40 h-10 mt-6 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors bg-primary-400 text-white hover:bg-primary-500',
    )
    expect(flat).toContain(
      'transition-colors bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700',
    )
    // lucide Check geometry (16 rows across the four plans).
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(16)
    expect(flat).toContain('Enjoy All The Features')
  })

  it('renders the fun facts band with four stats', () => {
    expect(flat).toContain('id="fun-facts"')
    expect(flat).toContain('>Some fun facts</h2>')
    expect(flat).toContain('More than 100,000 websites hosted')
    for (const [value, label] of [
      ['10,000+', 'CMS Installation'],
      ['200+', 'Awards Won'],
      ['75,000+', 'Registered Domains'],
      ['100,000+', 'Satisfied Customers'],
    ]) {
      expect(flat).toContain(`>${value}</dd>`)
      expect(flat).toContain(`>${label}</dt>`)
    }
  })

  it('renders the testimonials with the quote and attribution', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('>Our satisfied customer says</h2>')
    expect(flat).toContain('>Dennis Green</div>')
    expect(flat).toContain('>Marketing Manager</div>')
    // lucide Quote geometry (two paths).
    expect(flat).toContain(
      'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
    )
  })

  it('renders the how-it-works tabs island with its default panel', () => {
    expect(flat).toContain('id="how-it-works"')
    expect(flat).toContain('>How it works</h2>')
    expect(flat).toContain('role="tablist"')
    for (const label of ['Next gen VPS', 'Performance', 'Effectiveness']) {
      expect(flat).toContain(`>${label}</button>`)
    }
    expect(flat).toContain('>Next gen VPS hosting</h3>')
    expect(flat).toContain('aria-selected="true"')
    // lucide Server geometry (two rects + two lines).
    expect(flat).toContain('<rect width="20" height="8" x="2" y="2" rx="2" ry="2"')
    expect(flat).toContain('<line x1="6" x2="6.01" y1="6" y2="6"')
  })

  it('renders the newsletter section with the form island', () => {
    expect(flat).toContain('id="newsletter"')
    expect(flat).toContain('>Subscribe to our Newsletter</h2>')
    expect(flat).toContain('placeholder="Enter your email"')
    expect(flat).toContain('>Subscribe</button>')
    // lucide Send geometry.
    expect(flat).toContain(
      'd="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"',
    )
  })

  it('renders the blog section with three posts and meta rows', () => {
    expect(flat).toContain('id="blog"')
    expect(flat).toContain('>Recent Blog</h2>')
    for (const title of [
      'Even the all-powerful Pointing has no control about the blind texts',
      'A small line of blind text by the name of Lorem Ipsum',
      'The far World of Grammar and the road to Vokalia',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (const seed of ['soar-blog-1', 'soar-blog-2', 'soar-blog-3']) {
      expect(flat).toContain(`https://picsum.photos/seed/${seed}/640/480`)
    }
    expect(flat).toContain('August 12, 2018')
    expect(flat).toContain('>Admin</span>')
    // lucide Calendar / User / MessageCircle geometry.
    expect(flat).toContain('<rect x="3" y="3" width="18" height="18" rx="2"')
    expect(flat).toContain('<circle cx="12" cy="7" r="4"')
    expect(flat).toContain(
      'd="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"',
    )
  })

  it('renders the footer with columns, socials, copyright and credit', () => {
    expect(flat).toContain('id="contact"')
    for (const heading of ['Quick Links', 'Useful Links', 'Contact Information']) {
      expect(flat).toContain(`>${heading}</h2>`)
    }
    expect(flat).toContain('198 West 21th Street, Suite 721 New York NY 10016')
    expect(flat).toContain('href="tel:+123****7890"')
    expect(flat).toContain('href="mailto:info@yoursite.com"')
    expect(flat.match(/© \d{4} Soar\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three socials in the footer.
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    expect(flat).toContain('href="https://github.com"')
    expect(flat).toContain('href="https://x.com"')
    expect(flat).toContain('href="https://linkedin.com"')
  })

  it('ships exactly four React islands (Navbar, DomainSearchForm, HowItWorksTabs, NewsletterForm, client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(html.match(/client="load"/g)).toHaveLength(4)
  })

  it('generates the soar tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Teal primary ramp, green accent, skyblue, limegreen and ink.
    expect(css).toContain('#2ebdc4')
    expect(css).toContain('#13474a')
    expect(css).toContain('#68e5b2')
    expect(css).toContain('#3fd698')
    expect(css).toContain('#78d5ef')
    expect(css).toContain('#22d47b')
    expect(css).toContain('#3a4348')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Poppins')
    expect(css).toContain('Work Sans')
  })
})
