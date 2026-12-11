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
    expect(html).toContain('<title>Barkly — Dog Care Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + ten section anchors + toggle)', () => {
    expect(html).toContain('>ly</span>')
    for (const anchor of ['#about', '#trainers', '#pricing', '#faq', '#testimonials', '#gallery', '#blog', '#services', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Home</)
    expect(html).toMatch(/>Trainers</)
    expect(html).toMatch(/>Pricing</)
    expect(html).toMatch(/>FAQ</)
    expect(html).toMatch(/>Testimonials</)
    expect(html).toMatch(/>Gallery</)
    expect(html).toMatch(/>Services</)
    expect(html).toMatch(/>Contact</)
  })

  it('renders the hero with headline, subtitle and dog image', () => {
    expect(html).toContain('id="top"')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?We Care For[\s\S]*?Your Dog[\s\S]*?<\/h1>/)
    expect(html).toContain('We always try to provide your dog the best')
    expect(html).toContain('https://picsum.photos/seed/barkly-hero/640/520')
  })

  it('renders the welcome block with paw icon and three feature rows', () => {
    expect(html).toContain('Welcome to Barkly Pet Care')
    expect(html).toContain('there live the blind texts')
    expect(html).toContain('Love &amp; Care')
    expect(html).toMatch(/>Fearsome</)
    expect(html).toMatch(/>Beautiful</)
    expect(html).toContain('href="#services"')
    expect(html.match(/Read More/g)).toHaveLength(3)
    expect(html).toContain('https://picsum.photos/seed/barkly-feature-1/640/480')
    expect(html).toContain('https://picsum.photos/seed/barkly-feature-3/640/480')
  })

  it('renders the about section with heading, paragraphs and play badge', () => {
    expect(html).toContain('id="about"')
    expect(html).toMatch(/>About Us</)
    expect(html).toContain('A small river named Duden flows by their place')
    expect(html).toContain('https://picsum.photos/seed/barkly-about/640/480')
  })

  it('renders the trainers band with three trainers on the brand background', () => {
    expect(html).toContain('id="trainers"')
    expect(html).toMatch(/>Our Trainers</)
    expect(html).toContain('Jessica White')
    expect(html).toContain('Valerie Elash')
    expect(html).toContain('Alicia Jones')
    expect(html).toContain('https://picsum.photos/seed/barkly-trainer-1/480/480')
  })

  it('renders the pricing table with three plans and Buy Now buttons', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Pricing Table</)
    expect(html).toContain('$</span>47')
    expect(html).toContain('$</span>250')
    expect(html).toContain('$</span>850')
    expect(html).toContain('Possimus aut consequuntur incidunt')
    expect(html.match(/Buy Now/g)).toHaveLength(3)
  })

  it('renders the FAQ heading and ships the accordion island with four questions', () => {
    expect(html).toContain('id="faq"')
    expect(html).toMatch(/>Frequently Ask Questions</)
    expect(html).toContain('Should I stop letting my dog sleep with me at night?')
    expect(html).toContain('Is it okay to dress up your dog?')
    expect(html).toContain('Why do dogs like belly rubs so much?')
    expect(html).toContain('Is a warm dry nose a sign of illness in dogs?')
    expect(html).toContain('aria-expanded="false"')
  })

  it('renders four testimonial quotes with their authors', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toMatch(/>Happy Customers</)
    expect(html).toContain('Ricky Fisher')
    expect(html).toContain('Ken Davis')
    expect(html).toContain('Mellisa Griffin')
    expect(html).toContain('Robert Steward')
    expect(html).toContain('there live the blind texts')
  })

  it('renders the gallery with six seeded photos', () => {
    expect(html).toContain('id="gallery"')
    expect(html).toMatch(/>Photo Gallery</)
    for (let index = 1; index <= 6; index += 1) {
      expect(html).toContain(`https://picsum.photos/seed/barkly-gallery-${index}/640/480`)
    }
  })

  it('renders the blog with four posts, a shared date and Read more links', () => {
    expect(html).toContain('id="blog"')
    expect(html).toMatch(/>Barkly Blog</)
    expect(html).toContain('5 Things You Need To Know About Dog Massage')
    expect(html).toContain('Understanding Your Dog Body Language')
    expect(html).toContain('April 17, 2019')
    expect(html.match(/Read more/g)).toHaveLength(4)
  })

  it('renders six service cards with their titles', () => {
    expect(html).toContain('id="services"')
    expect(html).toMatch(/>Our Services</)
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
    expect(html.match(/Send/g)).toHaveLength(2)
    expect(html).toMatch(/Copyright © \d{4} Barkly\. All rights reserved\./)
    expect(html.match(/aria-label="Facebook"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Twitter"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Dribbble"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Behance"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: sage brand + on-brand tones,
    // paper section band, night footer surface.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#a2c0be')
    expect(css).toContain('#567876')
    expect(css).toContain('#405a58')
    expect(css).toContain('--color-paper')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('--color-night')
    // Original fonts via Google Fonts (Open Sans body, Vollkorn quotes).
    expect(css).toContain('Open Sans')
    expect(css).toContain('Vollkorn')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
