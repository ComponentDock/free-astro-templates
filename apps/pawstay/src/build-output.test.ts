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
    expect(html).toContain('<title>Pawstay — Pet Sitting Services Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + seven section anchors + CTA + toggle)', () => {
    expect(html).toContain('>stay</span>')
    for (const anchor of [
      '#top',
      '#about',
      '#services',
      '#gallery',
      '#pricing',
      '#blog',
      '#contact',
    ]) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Home</)
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Services</)
    expect(html).toMatch(/>Gallery</)
    expect(html).toMatch(/>Pricing</)
    expect(html).toMatch(/>Blog</)
    expect(html).toMatch(/>Contact</)
    expect(html).toMatch(/>Get Started</)
  })

  it('renders the hero with headline, subtitle and photo', () => {
    expect(html).toContain('id="top"')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?Highest Quality Care For Pets[\s\S]*?Love[\s\S]*?<\/h1>/)
    expect(html).toContain('Our trusted sitters give them the same warmth')
    expect(html).toContain('https://picsum.photos/seed/pawstay-hero/640/520')
    expect(html).toMatch(/>Learn More</)
  })

  it('renders the three intro service blocks with seeded icon geometry', () => {
    expect(html).toContain('id="services"')
    for (const service of ['Dog Walking', 'Pet Daycare', 'Pet Grooming']) {
      expect(html).toContain(`>${service}<`)
    }
    expect(html).toContain('Leisurely walks around the neighborhood')
    expect(html).toContain('Baths, trims, and brush-outs')
    // Footprints + paw + scissors geometry inlined as SVG paths.
    expect(html).toContain('M4 16v-2.38C4 11.5')
    expect(html).toContain('M9 10a5 5 0 0 1 5 5v3.5')
    expect(html).toContain('M8.12 8.12 12 12')
  })

  it('renders the why-choose-us strip with heading and four features', () => {
    expect(html).toContain('id="about"')
    expect(html).toMatch(/>Why Choose Us\?</)
    for (const feature of [
      'Care Advices',
      'Customer Supports',
      'Emergency Services',
      'Veterinary Help',
    ]) {
      expect(html).toContain(`>${feature}<`)
    }
    expect(html).toContain('M19.414 14.414C21 12.828')
  })

  it('renders the counter strip with four stats', () => {
    expect(html).toContain('aria-label="Our results"')
    expect(html).toContain('>354+<')
    expect(html).toContain('>120+<')
    expect(html).toContain('>980+<')
    expect(html).toContain('>15+<')
    expect(html).toContain('Happy Clients')
    expect(html).toContain('Pets Cared For')
  })

  it('renders the FAQ heading and ships the single-open accordion island', () => {
    expect(html).toContain('id="faq"')
    expect(html).toMatch(/>Frequently Asks Questions</)
    expect(html).toContain('How to train your pet dog?')
    expect(html).toContain('How to manage your pets?')
    expect(html).toContain('What is the best grooming for your pets?')
    expect(html).toContain('What are those requirements for sitting pets?')
    expect(html).toContain('aria-expanded="false"')
  })

  it('renders the two testimonial cards with authors', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toMatch(/>Happy Clients &amp; Feedbacks</)
    expect(html).toContain('Sofia Martinez')
    expect(html).toContain('James Wilson')
    expect(html).toContain('I left my golden retriever with them for a week')
  })

  it('renders the pricing table with three plans and the billing toggle', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Choose Your Plan</)
    // React SSR splits interpolated text: `$<!-- -->29`.
    expect(html).toMatch(/\$<!-- -->29</)
    expect(html).toMatch(/\$<!-- -->59</)
    expect(html).toMatch(/\$<!-- -->99</)
    expect(html).toContain('Save 20%')
    expect(html).toContain('3 Dog Walks per week')
    expect(html).toContain('Training Sessions')
    expect(html).toMatch(/>Monthly</)
    expect(html).toMatch(/>Yearly</)
    expect(html).toContain('aria-pressed="true"')
  })

  it('renders the gallery with six seeded photos and breed labels', () => {
    expect(html).toContain('id="gallery"')
    expect(html).toMatch(/>Pets Gallery</)
    for (let index = 1; index <= 6; index += 1) {
      expect(html).toContain(`https://picsum.photos/seed/pawstay-gallery-${index}/480/360`)
    }
    for (const breed of [
      'Persian Cat',
      'Pomeranian',
      'Sphynx Cat',
      'British Shorthair',
      'Beagle',
      'Pug',
    ]) {
      expect(html).toContain(breed)
    }
  })

  it('renders the blog with three posts and Read More links', () => {
    expect(html).toContain('id="blog"')
    expect(html).toMatch(/>Latest news from our blog</)
    expect(html).toContain('The Best Diet for Senior Dogs')
    expect(html).toContain('How to Introduce a New Kitten to Your Home')
    expect(html).toContain('Keeping Cats Entertained Indoors')
    expect(html.match(/Read More/g)).toHaveLength(3)
    expect(html).toContain('https://picsum.photos/seed/pawstay-blog-1/480/320')
  })

  it('renders the consultation section with heading and labeled form fields', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Free Consultation</)
    expect(html).toContain('for="appointment-name"')
    expect(html).toContain('for="appointment-email"')
    expect(html).toContain('for="appointment-pet"')
    expect(html).toContain('for="appointment-message"')
    expect(html).toMatch(/>Book Consultation</)
    expect(html).toContain('Tell us about your pet and we will get back to you')
  })

  it('ships exactly four React islands (toggle, FAQ, pricing, form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(html.match(/client="load"/g)).toHaveLength(4)
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, copyright and Component Dock credit', () => {
    expect(html).toMatch(/>Latest News</)
    expect(html).toMatch(/>Quick Links</)
    expect(html).toMatch(/>Have a Questions\?</)
    expect(html).toContain('120 Raymond Rd, New York')
    expect(html).toMatch(/Copyright © \d{4} Pawstay\. All rights reserved\./)
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: green brand + strong hover,
    // accent blue, paper band, night surface.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#00bd56')
    expect(css).toContain('#00a34a')
    expect(css).toContain('#207dff')
    expect(css).toContain('--color-paper')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('--color-night')
    expect(css).toContain('#212529')
    // Original font via Google Fonts (Montserrat body + headings).
    expect(css).toContain('Montserrat')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
