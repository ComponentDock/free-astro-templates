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
    expect(html).toContain('<title>Postie — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=IBM+Plex+Sans')
    expect(html).toContain('family=IBM+Plex+Serif')
    expect(html).toContain(
      'a free app landing template with a hero, about points, a how-it-works process, features, testimonials, pricing plans, and a footer, built with Astro',
    )
  })

  it('contains the navbar island shell (brand, four anchors, toggle)', () => {
    expect(flat).toContain('>Postie</a>')
    expect(flat).toContain('aria-label="Main navigation"')
    for (const anchor of ['#home', '#about', '#features', '#pricing']) {
      expect(flat).toContain(`href="${anchor}"`)
    }
    for (const label of ['Intro', 'About', 'Features', 'Pricing']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    expect(flat).toContain('aria-label="Switch to dark mode"')
  })

  it('renders the hero with headline, CTAs and the seeded phone image', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('An Amazing App <span')
    expect(flat).toContain('That Does It All.</span>')
    expect(flat).toContain('Get The App</a>')
    expect(flat).toContain('Scroll Down')
    expect(flat).toContain('src="https://picsum.photos/seed/postie-hero/560/640"')
    // lucide Mail (path + rect) and ChevronDown geometry.
    expect(flat).toContain('d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')
    expect(flat).toContain('<rect x="2" y="4" width="20" height="16" rx="2"')
    expect(flat).toContain('d="m6 9 6 6 6-6"')
  })

  it('renders the about section with four point cards', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>The Most Popular And Number 1 Mail App.</h2>')
    for (const point of ['Smart.', 'User-Friendly.', 'Powerful.', 'Secure.']) {
      expect(flat).toContain(`>${point}</span>`)
    }
    // lucide Zap, UserCheck (path + circle), Shield, Smartphone (rect).
    expect(flat).toContain(
      'd="M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"',
    )
    expect(flat).toContain('d="m16 11 2 2 4-4"')
    expect(flat).toContain('<circle cx="9" cy="7" r="4"')
    expect(flat).toContain('d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01')
    expect(flat).toContain('<rect x="5" y="2" width="14" height="20" rx="2" ry="2"')
  })

  it('renders the how-it-works section with four steps', () => {
    expect(flat).toContain('id="process"')
    expect(flat).toContain('>How The App Works?</h2>')
    expect(flat).toContain('Four simple steps from sign-up to your first sent message.')
    for (const title of ['Sign Up', 'Create', 'Compose', 'Send']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // lucide UserPlus lines, MailPlus, FilePen, Send geometry.
    expect(flat).toContain('<line x1="19" x2="19" y1="8" y2="14"')
    expect(flat).toContain('<line x1="22" x2="16" y1="11" y2="11"')
    expect(flat).toContain('d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"')
    expect(flat).toContain('d="M19 16v6"')
    expect(flat).toContain('d="M16 19h6"')
    expect(flat).toContain('d="M14 2v5a1 1 0 0 0 1 1h5"')
    expect(flat).toContain(
      'd="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"',
    )
  })

  it('renders the features section with five cards', () => {
    expect(flat).toContain('id="features"')
    expect(flat).toContain('>Loaded With Features You Would Surely Love.</h2>')
    expect(flat).toContain('Everything you need to manage your mail, your way.')
    for (const title of ['Cloud Based', 'Always Secure', 'Play Games', 'Group Chat']) {
      expect(flat).toContain(`>${title}</h3>`)
    }
    // `&` in a frontmatter string ships escaped through expression output.
    expect(flat).toContain('>Voice &amp; Video</h3>')
    // lucide Cloud, Video (path + rect), Lock (rect + path), Gamepad2
    // (path + 4 lines), MessagesSquare (2 paths) geometry.
    expect(flat).toContain('d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"')
    expect(flat).toContain('<rect x="2" y="6" width="14" height="12" rx="2"')
    expect(flat).toContain('<rect x="3" y="11" width="18" height="11" rx="2" ry="2"')
    expect(flat).toContain('d="M7 11V7a5 5 0 0 1 10 0v4"')
    expect(flat).toContain('<line x1="6" x2="10" y1="11" y2="11"')
    expect(flat).toContain('<line x1="15" x2="15.01" y1="12" y2="12"')
    expect(flat).toContain('d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59')
    expect(flat).toContain('d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586')
    expect(flat).toContain('d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502')
  })

  it('renders the testimonials section with three quotes', () => {
    expect(flat).toContain("1 Million+ Users Can't Be Wrong.</h2>")
    for (const name of ['Jordan Lee', 'Sam Rivera', 'Taylor Kim']) {
      expect(flat).toContain(`>${name}</div>`)
    }
    for (const role of ['Product Designer', 'Engineering Lead', 'Support Manager']) {
      expect(flat).toContain(`>${role}</div>`)
    }
    expect(flat).toContain('Postie completely replaced our office mail setup')
    expect(flat).toContain('Our support team lives inside Postie now.')
    expect(flat).toContain('&ldquo;')
  })

  it('renders the pricing section with three plans and twelve Check rows', () => {
    expect(flat).toContain('id="pricing"')
    expect(flat).toContain('>Simple, transparent pricing</h2>')
    for (const plan of ['Basic', 'Pro Plan', 'Ultimate Plan']) {
      expect(flat).toContain(`>${plan}</h3>`)
    }
    expect(flat).toContain('>Free</span>')
    expect(flat).toContain('>$10</span>')
    expect(flat).toContain('>$20</span>')
    expect(flat).toContain('/ Per Month')
    expect(flat.match(/>Get Started<\/a>/g)).toHaveLength(3)
    // lucide Check ×12 (4 features × 3 plans).
    expect(flat.match(/d="M20 6 9 17l-5-5"/g)).toHaveLength(12)
    expect(flat).toContain('>5GB Storage<')
    expect(flat).toContain('>1TB Storage<')
  })

  it('renders the footer with widget columns, socials, copyright and credit', () => {
    expect(flat).toContain('>Product</h3>')
    expect(flat).toContain('>Company</h3>')
    expect(flat).toContain('>Support</h3>')
    expect(html.match(/aria-label="(GitHub|X|LinkedIn)"/g)).toHaveLength(3)
    expect(flat).toContain('href="https://github.com"')
    expect(flat).toContain('href="https://x.com"')
    expect(flat).toContain('href="https://linkedin.com"')
    expect(flat.match(/© \d{4} Postie\. All rights reserved\./)).not.toBeNull()
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // Recreation copy: the footer blurb names the stack it ships.
    expect(flat).toContain('crafted with Astro and Tailwind CSS.')
  })

  it('ships exactly one React island (Navbar, client:load)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    // Navbar island initial state: lucide Moon geometry.
    expect(flat).toContain(
      'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617-.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
    )
  })

  it('generates the postie tokens and fonts into the stylesheet', () => {
    expect(css).not.toBe('')
    // Green primary ramp (brand #00a650), dark green, ink, smoke.
    expect(css).toContain('#00a650')
    expect(css).toContain('#006933')
    expect(css).toContain('#121619')
    expect(css).toContain('#6b747b')
    // Shared indigo #6366f1 must NOT ship (app's @theme redeclares the ramp).
    expect(css).not.toContain('#6366f1')
    // Fonts declared in @theme + loaded via Google Fonts.
    expect(css).toContain('IBM Plex Sans')
    expect(css).toContain('IBM Plex Serif')
  })
})
