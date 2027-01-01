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
    expect(html).toContain('<title>Blueprint — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700')
    expect(html).toContain('family=Poppins:wght@400;500;600;700')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
  })

  it('contains the navbar island shell (brand, section links, premium pill, dark toggle)', () => {
    expect(flat).toContain('>Blueprint</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    expect(flat).toContain('aria-label="Switch to dark mode"')
    expect(flat).toContain('h-10 hidden rounded-full bg-mint-400 px-5 py-2')
    for (const [label, href] of [
      ['Home', '#home'],
      ['Works', '#works'],
      ['Services', '#services'],
      ['Blog', '#blog'],
      ['Pricing', '#pricing'],
      ['Contact', '#contact'],
    ]) {
      expect(flat).toContain(`>${label}</a>`)
      expect(html).toContain(`href="${href}"`)
    }
    // The pill ships twice: the navbar island and the hero CTA.
    expect(flat.match(/>Get premium</g)).toHaveLength(2)
  })

  it('renders the hero with headline, sub-headline, CTA and preview image', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Take on your biggest projects and goals')
    expect(flat).toContain("with Blueprint's high quality features")
    // twMerge-resolved shared ButtonLink classes (real tailwind-merge run).
    expect(flat).toContain(
      'h-10 text-sm rounded-full bg-mint-400 px-10 py-4 font-semibold text-white shadow-lg',
    )
    expect(flat).toContain('https://picsum.photos/seed/blueprint-hero/880/560')
    expect(flat).toContain('alt="Blueprint app dashboard preview"')
    expect(flat).toContain('loading="eager"')
  })

  it('renders the three feature tiles with their icon geometry', () => {
    expect(flat).toContain('id="works"')
    for (const title of ['Automatic Backup Data', 'Page Builder', 'Create your own template']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // DatabaseBackup ellipse + paths, LayoutTemplate rect, FileCode2 paths.
    expect(flat).toContain('<ellipse cx="12" cy="5" rx="9" ry="3">')
    expect(flat).toContain(
      'd="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16"',
    )
    expect(flat).toContain('x="3" y="3" width="18" height="7" rx="1"')
    expect(flat).toContain(
      'd="M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35"',
    )
  })

  it('renders the collaborate band with the vimeo play action', () => {
    expect(flat).toContain('id="works-band"')
    expect(flat).toContain('Collaborate with your design team in a new way')
    expect(flat).toContain('href="https://vimeo.com/channels/staffpicks/93951774"')
    expect(flat).toContain('aria-label="Play demo video"')
    expect(flat).toContain('h-8 w-8 fill-current')
    expect(flat).toContain(
      'd="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"',
    )
  })

  it('renders the two step rows with feature icons and CTAs', () => {
    expect(flat).toContain('id="services"')
    expect(flat).toContain('>Real template creation</h2>')
    expect(flat).toContain('>Finish template creation</h2>')
    expect(flat.match(/>Start collaborating</g)).toHaveLength(2)
    expect(flat).toContain('https://picsum.photos/seed/blueprint-mobile-1/420/560')
    expect(flat).toContain('https://picsum.photos/seed/blueprint-mobile-2/420/560')
    // Row 2 flips the image — Astro escapes `&` in the attribute value.
    expect(html).toContain('lg:[&amp;>*:first-child]:order-2')
    // Lightbulb, Compass circle, FlaskConical geometry.
    expect(flat).toContain('d="M9 18h6"')
    expect(flat).toContain('<circle cx="12" cy="12" r="10">')
    expect(flat).toContain('d="M6.453 15h11.094"')
    // ArrowRight geometry on both CTAs + the twMerge-resolved class set.
    expect(flat).toContain('d="M5 12h14"')
    expect(flat).toContain('d="m12 5 7 7-7 7"')
    expect(flat).toContain(
      'bg-primary-600 focus-visible:ring-primary-500/40 h-10 text-sm mt-9 inline-flex',
    )
  })

  it('renders the three stats with labels and icon geometry', () => {
    for (const [value, label] of [
      ['1500', 'Of customers are satisfied with our professional support'],
      ['500', 'Amazing preset options to be mixed and combined'],
      ['1200', 'Average response time on live chat support channel'],
    ]) {
      expect(flat).toContain(`>${value}</p>`)
      expect(flat).toContain(label)
    }
    // Award circle, Timer lines + circle.
    expect(flat).toContain('<circle cx="12" cy="8" r="6">')
    expect(flat).toContain('x1="10" y1="2" x2="14" y2="2"')
    expect(flat).toContain('<circle cx="12" cy="14" r="8">')
  })

  it('renders the blog section with three post cards', () => {
    expect(flat).toContain('id="blog"')
    expect(flat).toContain('News from our Blog')
    expect(flat.match(/Building the Mention Sales Application on Blueprint/g)).toHaveLength(3)
    expect(flat.match(/>by Dave Miller</g)).toHaveLength(3)
    expect(flat).toContain('https://picsum.photos/seed/blueprint-blog-1/640/400')
    expect(flat).toContain('https://picsum.photos/seed/blueprint-blog-2/640/400')
    expect(flat).toContain('https://picsum.photos/seed/blueprint-blog-3/640/400')
  })

  it('renders the trust band with the subscribe form island', () => {
    expect(flat).toContain('Already trusted by over 10,000 users')
    expect(flat).toContain(
      'Subscribe to receive Blueprint tips from instructors right to your inbox.',
    )
    expect(flat).toContain('id="subscribe-email"')
    expect(flat).toContain('placeholder="Your email address"')
    expect(flat).toContain('>Subscribe Now</button>')
  })

  it('renders the four pricing plans with prices and select buttons', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Pricing</h2>')
    for (const [name, price] of [
      ['Starter', '$9'],
      ['Basic', '$27'],
      ['Pro', '$74'],
      ['Unlimited', '$140'],
    ]) {
      expect(flat).toContain(`>${name}</h3>`)
      expect(flat).toContain(`>${price}</span>`)
    }
    expect(flat.match(/>Select Plan</g)).toHaveLength(4)
    expect(flat).toContain('h-10 mt-8 w-full rounded-full bg-mint-400 px-6 py-3')
  })

  it('renders the footer with columns, socials, copyright and credit', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>About Blueprint</h2>')
    expect(flat).toContain('>Information</h2>')
    expect(flat).toContain('>Recent Blog</h2>')
    expect(flat).toContain('>Contact Info</h2>')
    expect(flat).toContain('href="tel:+888****8899"')
    expect(flat).toContain('href="mailto:info@blueprint.dev"')
    // lucide MapPin circle + Phone path + Mail rect geometry.
    expect(flat).toContain('<circle cx="12" cy="10" r="3">')
    expect(flat).toContain('d="M13.832 16.568a1 1 0 0 0 1.213-.303')
    expect(flat).toContain('x="2" y="4" width="20" height="16" rx="2"')
    expect(flat).toContain(`© ${new Date().getFullYear()} Blueprint. All rights reserved.`)
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
  })

  it('ships exactly one social link group (footer)', () => {
    // GitHub / X / LinkedIn render once each (footer only).
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
  })

  it('ships exactly two React islands (Navbar + TrustForm, client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // Lazy images: two step photos + three blog photos; six picsum hits
    // in total (the hero ships eager).
    expect(html.match(/loading="lazy"/g)).toHaveLength(5)
    expect(html.match(/https:\/\/picsum\.photos\/seed\/blueprint-/g)).toHaveLength(6)
  })

  it('generates the blueprint tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Blue primary ramp (brand) + indigo accent + mint accent + smoke + ink.
    expect(css).toContain('#499bea')
    expect(css).toContain('#2168b3')
    expect(css).toContain('#eef6fd')
    expect(css).toContain('#798eea')
    expect(css).toContain('#93a5ef')
    expect(css).toContain('#4aca85')
    expect(css).toContain('#5ed092')
    expect(css).toContain('#303133')
    // lightningcss may shorten the repeated-pair hex (#7f7f7f → #7f7).
    expect(css).toMatch(/#7f7f7f|#7f7\b/)
    // Shared indigo #6366f1/#4f46e5 must NOT ship (app's @theme wins).
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4f46e5')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('Nunito')
    expect(css).toContain('Poppins')
  })
})
