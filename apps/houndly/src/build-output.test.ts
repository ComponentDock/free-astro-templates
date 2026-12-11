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
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Houndly — Dog Care Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + seven section anchors + toggle)', () => {
    expect(html).toContain('>ly</span>')
    for (const anchor of ['#about', '#doctor', '#pricing', '#blog', '#services', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Home</)
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Doctor</)
    expect(html).toMatch(/>Pricing</)
    expect(html).toMatch(/>Blog</)
    expect(html).toMatch(/>Services</)
    expect(html).toMatch(/>Contact</)
  })

  it('renders the hero with serif headline, copy, CTA and dog image', () => {
    expect(html).toContain('id="top"')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?We Love[\s\S]*?Dogs[\s\S]*?<\/h1>/)
    expect(html).toContain('there live the blind texts')
    expect(html).toContain('href="#contact"')
    expect(html).toContain('Get In Touch')
    expect(html).toContain('https://picsum.photos/seed/houndly-hero/640/520')
  })

  it('renders the welcome block with heading, copy, button and image', () => {
    expect(html).toContain('id="about"')
    expect(html).toContain('Welcome To Our Website')
    expect(html).toContain('Separated they live in Bookmarksgrove right at the coast')
    expect(html).toContain('href="#services"')
    expect(html).toContain('>Read More<')
    expect(html).toContain('https://picsum.photos/seed/houndly-welcome/640/480')
  })

  it('renders the highlights with two feature columns and the vet intro', () => {
    expect(html).toContain('id="doctor"')
    expect(html).toMatch(/>Happy Pets</)
    expect(html).toMatch(/>Modern Equipment</)
    expect(html).toContain('Possimus aut consequuntur incidunt')
    expect(html).toContain('https://picsum.photos/seed/houndly-happy-pets/640/420')
    expect(html).toContain('https://picsum.photos/seed/houndly-modern-equipment/640/420')
    expect(html).toContain('Meet Jean Smith Our Dog Veterenarian')
    expect(html).toContain('A small river named Duden flows by their place')
    expect(html).toContain('https://picsum.photos/seed/houndly-vet/520/560')
    // Green feature checks (mint) render as inline SVG circles + check path.
    expect(html.match(/rounded-full bg-mint/g)).toHaveLength(10)
  })

  it('renders the pricing table with three plans and Buy Now buttons', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Pricing Table</)
    expect(html).toContain('$</span>50')
    expect(html).toContain('$</span>100')
    expect(html).toContain('$</span>200')
    expect(html).toContain('per year')
    expect(html.match(/Buy Now/g)).toHaveLength(3)
  })

  it('renders the FAQ heading and ships the accordion island with four questions', () => {
    expect(html).toContain('id="faq"')
    expect(html).toMatch(/>Frequently Ask Questions</)
    expect(html).toContain('Lorem ipsum dolor sit amet')
    expect(html).toContain('consectetur, adipisicing elit?')
    expect(html).toContain('aria-expanded="false"')
  })

  it('renders four testimonial quotes with their authors', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toMatch(/>Happy Customers</)
    expect(html).toContain('Ricky Fisher')
    expect(html).toContain('Ken Davis')
    expect(html).toContain('Mellisa Griffin')
    expect(html).toContain('Robert Steward')
    expect(html).toContain('https://picsum.photos/seed/houndly-testimonial-1/64/64')
  })

  it('renders the blog with four posts, a shared date and Read more links', () => {
    expect(html).toContain('id="blog"')
    expect(html).toMatch(/>Houndly Blog</)
    expect(html).toContain('How to make first aid for your dog when in the house')
    expect(html).toContain('Understanding your dog body language')
    expect(html).toContain('April 17, 2019')
    expect(html.match(/Read more/g)).toHaveLength(4)
  })

  it('renders six service cards with their titles', () => {
    expect(html).toContain('id="services"')
    expect(html).toMatch(/>Our Services</)
    expect(html).toContain('Everything your dog needs, from routine checkups')
    for (const service of [
      'Dog Checkup',
      'Dog Dermatology',
      'For Strong Teeth',
      'Dog First Aid',
      'Dog Dryer',
      'Expert Veterinarian',
    ]) {
      expect(html).toContain(`>${service}<`)
    }
  })

  it('renders the contact section with both headings, labeled fields and details', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Contact Form</)
    expect(html).toMatch(/>Contact Us</)
    expect(html).toContain('for="fname"')
    expect(html).toContain('for="lname"')
    expect(html).toContain('for="email"')
    expect(html).toContain('for="subject"')
    expect(html).toContain('for="message"')
    expect(html).toMatch(/>Send Message</)
    expect(html).toContain('Melbourne St, South Birbane 4101 Austraila')
    expect(html).toContain('href="tel:+000123456789"')
    expect(html).toContain('+(000) 123 4567 89')
    expect(html).toContain('href="mailto:info@yourdomain.com"')
  })

  it('ships exactly four React islands (toggle, FAQ, contact form, newsletter)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(html.match(/client="load"/g)).toHaveLength(4)
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, newsletter form, copyright and credit', () => {
    expect(html).toContain('id="newsletter-email"')
    expect(html).toMatch(/>About Us</)
    expect(html).toMatch(/>Quick Links</)
    expect(html).toMatch(/>Follow Us</)
    expect(html).toMatch(/>Subscribe Newsletter</)
    expect(html).toContain('for="newsletter-email"')
    expect(html.match(/Copyright © \d{4} Houndly\. All rights reserved\./)).toBeTruthy()
    expect(html.match(/aria-label="Facebook"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Twitter"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Dribbble"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Behance"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: burgundy brand + on-brand
    // tones, green check accent, paper band, dark premium card.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#9c2c2c')
    // brand-muted (#f3d9d9) is declared in `@theme` for design parity but
    // unused in markup, so Tailwind tree-shakes it out of the emitted CSS —
    // only tokens referenced by a utility survive (brand-strong below).
    expect(css).toContain('#7a2020')
    expect(css).toContain('#71bc42')
    expect(css).toContain('--color-paper')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('--color-night')
    expect(css).toContain('#212529')
    // Original fonts via Google Fonts (Open Sans body, Vollkorn headings).
    expect(css).toContain('Open Sans')
    expect(css).toContain('Vollkorn')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
