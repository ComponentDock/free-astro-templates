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
    expect(html).toContain('<title>Verve — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Work+Sans:wght@400;500;600;700')
    expect(html).toContain(
      'a free app landing template with services, portfolio, testimonials, achievements and blog sections, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, five anchors, toggle)', () => {
    expect(flat).toContain('>Verve</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#services', '#works', '#blog', '#contact']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Home', 'Services', 'Portfolio', 'Blog', 'Contact']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, blurb, watch-video CTA and blue wash', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('>I love to</h1>')
    expect(flat).toContain('A small river named Duden flows by their place')
    expect(flat).toContain('>Watch Video</a>')
    expect(flat).toContain('url(https://picsum.photos/seed/verve-hero/1600/900)')
    expect(flat).toContain('linear-gradient(rgba(68, 142, 246, 0.9), rgba(68, 142, 246, 0.9))')
    // Hand-merged ButtonLink class (real twMerge resolution keeps h-10 text-sm).
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-white px-9 py-3.5 font-semibold text-gray-800 shadow-lg hover:bg-gray-100',
    )
    // lucide Play triangle (filled).
    expect(flat).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
  })

  it('renders the services section with four tinted icon cards', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('Verve provides a fully featured text services platform!')
    for (const title of [
      'Unlimited Features',
      'Multiple Functions',
      'Advanced Visualizations',
      'Community &amp; Supports',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (const tint of [
      'bg-primary-50 text-primary-300',
      'text-mint',
      'text-accent-500',
      'text-peach',
    ]) {
      expect(flat).toContain(tint)
    }
    // lucide infinity, layers, bar-chart, users geometry.
    expect(flat).toContain('d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"')
    expect(flat).toContain(
      'd="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"',
    )
    expect(flat).toContain('d="M3 3v16a2 2 0 0 0 2 2h16"')
    expect(flat).toContain('<circle cx="9" cy="7" r="4"')
  })

  it('renders the CTA band with the revenue headline and dark pill', () => {
    expect(flat).toContain('id="cta"')
    expect(flat).toContain('Turn every channel into a revenue channel and drive business growth')
    expect(flat).toContain('View more details<svg')
    expect(flat).toContain('url(https://picsum.photos/seed/verve-cta/1600/600)')
    expect(flat).toContain(
      'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-full bg-gray-900 px-9 py-3.5 font-semibold text-white hover:bg-gray-800',
    )
  })

  it('renders the works section with three project cards', () => {
    expect(flat).toContain('id="works"')
    expect(flat).toContain('>Recent Works</h2>')
    for (const title of ['Illustration', 'Application', 'Web Design']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (let n = 1; n <= 3; n += 1) {
      expect(flat).toContain(`https://picsum.photos/seed/verve-${n}/640/480`)
    }
    expect(flat).toContain(
      'rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 overflow-hidden p-0',
    )
  })

  it('renders the testimonials with three quote figures', () => {
    expect(flat).toContain('id="testimonials"')
    expect(flat).toContain('>Our satisfied customer says</h2>')
    expect(flat.match(/>Dennis Green</g)).toHaveLength(3)
    for (const role of ['Marketing Manager', 'Interface Designer', 'UI Designer']) {
      expect(flat).toContain(`>${role}</div>`)
    }
    expect(flat).toContain('Far far away, behind the word mountains')
    // lucide Quote geometry (two paths).
    expect(flat).toContain(
      'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"',
    )
  })

  it('renders the achievements band with three stats', () => {
    expect(flat).toContain('id="achievements"')
    expect(flat).toContain('>Our achievements</h2>')
    for (const value of ['12,000+', '60+', '24/7']) {
      expect(flat).toContain(`>${value}</dd>`)
    }
    expect(flat).toContain('Customers are satisfied with our professional support')
  })

  it('renders the blog section with three posts and meta rows', () => {
    expect(flat).toContain('id="blog"')
    expect(flat).toContain('>Recent Blog</h2>')
    for (const title of [
      'Pointing has no control about the blind texts',
      'A small line of blind text by the name of Lorem Ipsum',
      'The far World of Grammar and the road to Vokalia',
    ]) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    for (const seed of ['verve-blog-1', 'verve-blog-2', 'verve-blog-3']) {
      expect(flat).toContain(`https://picsum.photos/seed/${seed}/640/480`)
    }
    expect(flat).toContain('July 12, 2018')
    expect(flat).toContain('>Admin</span>')
    expect(flat).toContain('3 Comments')
    expect(flat).toContain('<rect x="3" y="3" width="18" height="18" rx="2"')
  })

  it('renders the footer with columns, newsletter island, socials, copyright and credit', () => {
    expect(flat).toContain('id="contact"')
    for (const heading of ['Quick Links', 'Contact Information', 'Newsletter']) {
      expect(flat).toContain(`>${heading}</h2>`)
    }
    expect(flat).toContain('198 West 21th Street, Suite 721 New York NY 10016')
    expect(flat).toContain('href="tel:+123****5598"')
    expect(flat).toContain('href="mailto:info@yoursite.com"')
    // Newsletter island shell (input + button ship inside the island).
    expect(flat).toContain('placeholder="Email address"')
    expect(flat).toContain('>Subscribe</button>')
    expect(flat.match(/© \d{4} Verve\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Three socials in the footer.
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    expect(flat).toContain('href="https://github.com"')
    expect(flat).toContain('href="https://x.com"')
    expect(flat).toContain('href="https://linkedin.com"')
  })

  it('ships exactly two React islands (Navbar + NewsletterForm, client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
  })

  it('generates the verve tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Cyan primary ramp, hero blue, pink accent, tints and ink.
    expect(css).toContain('#78d5ef')
    expect(css).toContain('#124f66')
    expect(css).toContain('#448ef6')
    expect(css).toContain('#ee76ad')
    expect(css).toContain('#79efb4')
    expect(css).toContain('#404044')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Font declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Work Sans')
  })
})
