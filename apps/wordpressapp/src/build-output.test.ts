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
    expect(html).toContain('<title>WordpressApp — App Landing Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(flat.match(/<h1/g)).toHaveLength(1)
    expect(html).toContain('fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700')
    expect(html).toContain('built with Astro, Tailwind CSS, and TypeScript')
  })

  it('contains the navbar island shell (brand, section links, dark toggle)', () => {
    expect(flat).toContain('WordpressApp<span class="text-brand">.</span>')
    expect(flat).toContain('aria-label="Primary"')
    for (const [label, href] of [
      ['Home', '#home'],
      ['Features', '#features'],
      ['About', '#about'],
      ['Contact', '#contact'],
    ]) {
      expect(flat).toContain(`>${label}</a>`)
      expect(html).toContain(`href="${href}"`)
    }
    // The shared ghost/sm Button SSRs its initial label.
    expect(flat).toContain('>Dark mode</button>')
  })

  it('renders the hero with headline, CTAs, phone mockup and wave', () => {
    expect(flat).toContain('id="home"')
    expect(flat).toContain('Eye catching design &amp; sleek aesthetics')
    expect(flat).toContain('beautifully designed and extremely intuitive to use.')
    expect(flat).toContain('>Buy now</a>')
    expect(flat).toContain('href="#features"')
    expect(flat).toContain('>More info</a>')
    expect(flat).toContain('href="#about"')

    // Phone mockup calendar app.
    expect(flat).toContain('data-testid="phone-mockup"')
    expect(flat).toContain('Good Morning!')
    expect(flat).toContain('FEBRUARY')
    expect(flat).toContain('rounded-full bg-punch px-1 py-0.5 text-white')
    expect(flat).toContain('New subpage for Janet')
    expect(flat).toContain('Catch up with Tom')
    expect(flat).toContain('Lunch with Diane')
    // Weekday row S M T W T F S + 14 calendar days (1..14).
    expect(flat).toMatch(/>S<\/span>.*>M<\/span>.*>T<\/span>.*>W<\/span>/)

    // White wave transition into the content area.
    expect(flat).toContain(
      'd="M0,48 C240,96 480,0 720,24 C960,48 1200,72 1440,32 L1440,80 L0,80 Z"',
    )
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
    // Rocket path, Handshake path, Briefcase rect, Cpu rect, Layers path,
    // Smile circle geometry.
    expect(flat).toContain('d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"')
    expect(flat).toContain('m11 17 2 2a1 1 0 1 0 3-3')
    expect(flat).toContain('x="2" y="6" width="20" height="14" rx="2"')
    expect(flat).toContain('x="4" y="4" width="16" height="16" rx="2"')
    expect(flat).toContain('M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83')
    expect(flat).toContain('<circle cx="12" cy="12" r="10">')
  })

  it('renders the app split section with heading, blurb, CTA and showcase image', () => {
    expect(flat).toContain('id="about"')
    expect(flat).toContain('>Built for every device</h2>')
    expect(flat).toContain('One seamless experience across your phone, tablet, and desktop.')
    expect(flat).toContain('>Get started</a>')
    expect(flat).toContain('href="#contact"')
    // The reference grid renders the showcase image twice (image | text,
    // then image) — ported 1:1 from the React pipeline's app.
    expect(html.match(/https:\/\/picsum\.photos\/seed\/wordpressapp-split/g)).toHaveLength(2)
  })

  it('renders the footer with columns, socials, newsletter island, copyright and credit', () => {
    expect(flat).toContain('id="contact"')
    expect(flat).toContain('>About Us</h3>')
    expect(flat).toContain('>Quick Links</h3>')
    expect(flat).toContain('>Follow Us</h3>')
    expect(flat).toContain('>Subscribe Newsletter</h3>')
    expect(flat).toContain('Get product news and tips in your inbox.')
    for (const label of ['Terms', 'Policy', 'About Us', 'Services', 'Contact Us']) {
      expect(flat).toContain(`>${label}</a>`)
    }
    // The NewsletterForm island SSRs its field and submit button.
    expect(flat).toContain('id="newsletter-email"')
    expect(flat).toContain('>Send</button>')
    expect(flat).toContain(
      `Copyright © ${new Date().getFullYear()} WordpressApp. All rights reserved.`,
    )
    expect(flat).toContain('More templates at <a href="https://www.componentdock.com/"')
    expect(flat).toContain('Component Dock')
    // The three brand socials render once each (footer only).
    for (const name of ['GitHub', 'X', 'LinkedIn']) {
      expect(html.match(new RegExp(`aria-label="${name}"`, 'g'))).toHaveLength(1)
    }
  })

  it('ships exactly two React islands (Navbar, NewsletterForm)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(html.match(/client="load"/g)).toHaveLength(2)
    // Three picsum hits total (hero avatar + the split image twice);
    // no image carries a loading attribute, matching the reference.
    expect(html.match(/https:\/\/picsum\.photos\/seed\/wordpressapp-/g)).toHaveLength(3)
    expect(html.match(/loading="lazy"/g) ?? []).toHaveLength(0)
  })

  it('generates the wordpressapp tokens and font into the stylesheet', () => {
    expect(css).not.toBe('')
    // App palette: purple brand + punch + grape + paper + line + ink + mist.
    expect(css).toContain('#6a1b9a')
    expect(css).toContain('#ec2d8e')
    expect(css).toContain('#4a148c')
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
