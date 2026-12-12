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
    expect(html).toContain('<title>Vetora — Pet Care &amp; Veterinary Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + seven section anchors + CTA + toggle)', () => {
    expect(html).toContain('Vetora<span')
    expect(html).toContain('Pet Care</span>')
    for (const anchor of [
      '#top',
      '#about',
      '#groomers',
      '#services',
      '#blog',
      '#pricing',
      '#contact',
    ]) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Home</)
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Groomers</)
    expect(html).toMatch(/>Services</)
    expect(html).toMatch(/>Blog</)
    expect(html).toMatch(/>Pricing</)
    expect(html).toMatch(/>Contact</)
    expect(html).toMatch(/>Free Consultation</)
  })

  it('renders the hero with headline, appointment CTA, phone and seeded photo', () => {
    expect(html).toContain('id="top"')
    expect(html).toMatch(/<h1[^>]*>[\s\S]*?The Kind of Care Your Pets[\s\S]*?Deserve[\s\S]*?<\/h1>/)
    expect(html).toContain('Vetora Pet Care')
    expect(html).toMatch(/>Make An Appointment</)
    expect(html).toContain('href="tel:+112****9102"')
    expect(html).toContain('11-234-5678-9102')
    expect(html).toContain('https://picsum.photos/seed/vetora-hero/1600/800')
    // Phone lucide geometry inlined as an SVG path.
    expect(html).toContain('M13.832 16.568a1 1 0 0 0 1.213-.303')
  })

  it('renders the three intro service blocks with seeded icon geometry', () => {
    expect(html).toContain('id="about"')
    for (const service of ['Veterinary Service', 'Pet Grooming', 'Pet Setting']) {
      expect(html).toContain(`>${service}<`)
    }
    expect(html).toContain('Far far away, behind the word mountains')
    // HeartPulse + Scissors + Sofa geometries inlined as SVG paths.
    expect(html).toContain('M2 9.5a5.5 5.5 0 0 1 9.591-3.676')
    expect(html).toContain('M8.12 8.12 12 12')
    expect(html).toContain('M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3')
    expect(html).toMatch(/>Read more</)
  })

  it('renders the services section with heading, stats, CTA and checklist', () => {
    expect(html).toContain('id="services"')
    expect(html).toContain('Welcome to Vetora')
    expect(html).toMatch(/>We Are Best Agency For Your Pets</)
    expect(html).toMatch(/>Make An Appointment</)
    expect(html).toContain('>500+<')
    expect(html).toContain('>20+<')
    expect(html).toContain('>850+<')
    expect(html).toContain('>1200+<')
    expect(html).toContain('Qualified Groomer')
    expect(html).toContain('Years of Experienced')
    expect(html).toContain('Animal Lover')
    expect(html).toContain('Best Pet Care')
    expect(html).toMatch(/>Select Your Services</)
    for (const service of ['Pet Adoption', 'Pet Grooming', 'Vaccination']) {
      expect(html).toContain(`>${service}<`)
    }
    // CircleCheck geometry: circle + check path.
    expect(html).toContain('cx="12" cy="12" r="10"')
    expect(html).toContain('m16 9-5.5 5.5L8 12')
  })

  it('renders the groomers section with four team cards and seeded photos', () => {
    expect(html).toContain('id="groomers"')
    expect(html).toMatch(/>Our Groomers</)
    for (const groomer of ['Lloyd Wilson', 'Rachel Parker', 'Ian Smith', 'Alicia Henderson']) {
      expect(html).toContain(groomer)
    }
    expect(html).toContain('CEO, Founder')
    expect(html).toContain('Trainer')
    for (let index = 1; index <= 4; index += 1) {
      expect(html).toContain(`https://picsum.photos/seed/vetora-groomer-${index}/300/300`)
    }
  })

  it('renders the testimonials with heading, three quotes and authors', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toMatch(/>happy Customers Says</)
    expect(html).toContain('Lloyd Gomez')
    expect(html).toContain('Emily Carter')
    expect(html).toContain('Marcus Reed')
    expect(html).toContain('Booking a vet visit was effortless')
  })

  it('renders the pricing table with three plans', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toMatch(/>Affordable Packages</)
    expect(html).toContain('>$49<')
    expect(html).toContain('>$79<')
    expect(html).toContain('>$109<')
    expect(html).toContain('/mos')
    for (const plan of ['Basic', 'Personal', 'Business']) {
      expect(html).toContain(`>${plan}<`)
    }
    expect(html).toContain('5 Dog Walk')
    expect(html).toContain('3 Vet Visit')
    expect(html).toContain('3 Pet Spa')
    expect(html).toContain('Free Supports')
    expect(html.match(/>Get Started</g)).toHaveLength(3)
  })

  it('renders the blog with three posts and Read more links', () => {
    expect(html).toContain('id="blog"')
    expect(html).toMatch(/>Latest Blog Updates</)
    expect(html).toContain('Shelter and Feed Animals that Are in Need')
    expect(html).toContain('Signs Your Pet Needs a Vet Visit Soon')
    expect(html).toContain('Grooming Tips for a Shiny, Healthy Coat')
    expect(html).toMatch(/>Read more</)
    // 3 intro cards + 3 blog posts.
    expect(html.match(/Read more/g)).toHaveLength(6)
    for (let index = 1; index <= 3; index += 1) {
      expect(html).toContain(`https://picsum.photos/seed/vetora-blog-${index}/480/280`)
    }
  })

  it('ships exactly one React island (the dark-mode toggle)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(1)
    expect(html.match(/client="load"/g)).toHaveLength(1)
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, copyright and Component Dock credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Services</)
    expect(html).toMatch(/>Menu</)
    expect(html).toMatch(/>Have a Questions\?</)
    expect(html).toContain('203 Fake St. Mountain View, San Francisco, California, USA')
    expect(html).toContain('+2 392 3929 210')
    expect(html).toContain('info@yourdomain.com')
    expect(html).toMatch(/Copyright © \d{4} Vetora\. All rights reserved\./)
    expect(html.match(/aria-label="GitHub"/g)).toHaveLength(1)
    expect(html.match(/aria-label="X"/g)).toHaveLength(1)
    expect(html.match(/aria-label="LinkedIn"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, font and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: pink brand + strong hover,
    // accent green, paper band, night footer.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#fd4c82')
    expect(css).toContain('#e0356b')
    expect(css).toContain('#91c235')
    expect(css).toContain('--color-paper')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('--color-night')
    expect(css).toContain('#1a1a2e')
    // Original font via Google Fonts (Roboto body + headings).
    expect(css).toContain('Roboto')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
