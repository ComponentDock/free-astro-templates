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
    expect(html).toContain('<title>Closeknit — share with the people you actually meant</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main id="main-content"')
    expect(html).toContain('<footer')
    expect(html).toContain('href="#main-content"')
    expect(html).toContain('Skip to content')
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
  })

  it('ships exactly nine islands, all hydrated with client="load"', () => {
    const islands = html.match(/<astro-island /g) ?? []
    expect(islands).toHaveLength(9)
    for (const island of html.match(/<astro-island[^>]*>/g) ?? []) {
      expect(island).toContain('client="load"')
    }
    for (const name of [
      'Chrome',
      'Navbar',
      'Hero',
      'CounterBand',
      'PeopleCards',
      'PricingPlans',
      'Testimonials',
      'FaqAccordion',
      'NewsletterForm',
    ]) {
      expect(html).toContain(`opts="{&quot;name&quot;:&quot;${name}&quot;`)
    }
  })

  it('renders the sticky header with the wordmark, eight links and the CTA', () => {
    expect(html).toContain('>Closeknit</span>')
    for (const anchor of [
      '#feed',
      '#circles',
      '#people',
      '#privacy',
      '#pricing',
      '#faq',
      '#contact',
    ]) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of [
      'Feed',
      'Circles',
      'People',
      'Privacy',
      'About',
      'Plans',
      'Blog',
      'Contact',
    ]) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toContain('Create your circle')
    expect(html).toContain('aria-label="Open menu"')
    expect(html).toContain('backdrop-blur-lg')
  })

  it('renders the hero with badge, gradient headline, controls, stats and figure', () => {
    expect(html).toContain('id="top"')
    expect(html).toContain('No public feed. No follower count. No algorithm.')
    expect(html).toMatch(/>Share with the people</)
    expect(html).toContain('you actually meant')
    expect(html).toContain('text-gradient')
    expect(html).toContain('See how it works')
    expect(html).toContain('Watch Demo')
    for (const value of ['9 avg', '0', '100%', '2.8k']) {
      expect(html).toContain(`>${value}</dd>`)
    }
    expect(html).toContain('https://picsum.photos/seed/closeknit-hero/1600/900')
  })

  it('renders the counter band with the four verbatim strings and labels', () => {
    expect(html).toContain('aria-label="Key numbers"')
    for (const label of [
      'Average circle size',
      'Chronological feed',
      'Ads, ever',
      'Median export time',
    ]) {
      expect(html).toContain(`>${label}</div>`)
    }
    expect(html).toContain('>9 avg<')
    expect(html).toContain('>31 sec<')
  })

  it('renders the five-post masonry feed with badges, counts and placeholder images', () => {
    expect(html).toContain('id="feed"')
    expect(html).toContain('Everything, in the order it happened')
    expect(html).toContain('columns-1 gap-5 sm:columns-2')
    for (const author of [
      'Léa Moreau',
      'Idris Bello',
      'Hana Petrova',
      'Marcus Reid',
      'Nour Haddad',
    ]) {
      expect(html).toContain(`>${author}</div>`)
    }
    expect(html).toContain('>Photo</span>')
    expect(html).toContain('>Poll</span>')
    expect(html).toContain('https://picsum.photos/seed/closeknit-post-1/800/600')
    expect(html).toContain('alt=""')
    // heart + comment geometries (lucide) and the masonry asymmetry
    expect(html).toContain('M2 9.5a5.5 5.5 0 0 1 9.591-3.676')
    expect(html).toContain('M2.992 16.342a2 2 0 0 1 .094 1.167')
  })

  it('renders the six circle cards with pills, members and activity', () => {
    expect(html).toContain('id="circles"')
    expect(html).toContain('A circle for each part of your life')
    for (const name of [
      'Sunday Climbers',
      'Flat 3B',
      'Book Club',
      'Extended Family',
      'Allotment Plot 14',
      'Old Course Mates',
    ]) {
      expect(html).toContain(`>${name}</a>`)
    }
    expect(html).toContain('>Private</span>')
    expect(html).toContain('>Invite only</span>')
    expect(html).toContain('6 members')
    expect(html).toContain('Active this month')
    expect(html).toContain('https://picsum.photos/seed/closeknit-circle-1/640/320')
  })

  it('renders the people cards, privacy defaults and the call-out', () => {
    expect(html).toContain('id="people"')
    expect(html).toContain('Real connections, not a follower count')
    expect(html).toContain('@lea')
    expect(html).toContain('In 2 circles with you')
    expect(html).toContain('In 1 circle with you')
    expect(html).toContain('aria-pressed="false"')

    expect(html).toContain('id="privacy"')
    expect(html).toContain('The settings other networks bury')
    expect(html).toContain('role="img"')
    expect(html).toContain('aria-label="Permanently off"')
    expect(html).toContain('aria-label="Always available"')
    expect(html).toContain('Search engine indexing')
    expect(html).toContain('targeted advertising')
  })

  it('renders the pricing tiers behind the billing switch', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toContain('You are the customer, so there is a price')
    expect(html).toContain('role="switch"')
    expect(html).toContain('aria-label="Toggle annual billing"')
    expect(html).toContain('aria-checked="false"')
    expect(html).toContain('Most Popular')
    expect(html).toContain('Save 20%')
    expect(html).toContain('>$<!-- -->0</span>')
    expect(html).toContain('>$<!-- -->5</span>')
    expect(html).toContain('>$<!-- -->12</span>')
    expect(html).toContain('Billed monthly')
    expect(html).toContain('Up to 3 circles')
  })

  it('renders the testimonials, the exclusive FAQ and the closing call-out', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toContain('Smaller turned out to be the feature')
    expect(html).toContain('aria-label="Rated 5 out of 5"')

    expect(html).toContain('id="faq"')
    expect(html).toContain('The things people check first')
    expect(html).toContain('aria-expanded="false"')

    expect(html).toContain('id="contact"')
    expect(html).toContain('Start with one circle')
    expect(html).toContain('Read the privacy defaults')
    expect(html).toContain('radial-gradient(circle at 1px 1px, white 1px, transparent 0)')
  })

  it('renders the footer with columns, contact details and the Component Dock credit', () => {
    expect(html).toContain('© 2026 Closeknit. All rights reserved.')
    expect(html).toContain('Privacy Policy')
    expect(html).toContain('Terms of Service')
    expect(html).toContain('Style Guide')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
    expect(html).toContain('href="tel:5035550142"')
    expect(html).toContain('href="mailto:hello@closeknit.app"')
    expect(html).toContain('Stay Updated')
    expect(html).toContain('id="newsletter-email"')
    expect(html).toContain('Follow Closeknit on X')
  })

  it('renders the mobile action bar with well-formed controls', () => {
    expect(html).toContain('href="tel:5035550142"')
    expect(html).toContain('Call Now')
    expect(html).toContain('Book a Tour')
  })

  it('styles the app with the sky brand, Manrope and no shared indigo', () => {
    // Sky brand #0284c7 (Tailwind may minify to the 6-digit shorthand).
    expect(css).toContain('#0284c7')
    // The shared tokens' indigo must not leak through the redeclaration.
    expect(css).not.toContain('#4f46e5')
    // Manrope is linked from the page head.
    expect(html).toContain('family=Manrope')
    // Fuchsia accent ramp for hearts and the two accent pills.
    expect(css).toContain('#d946ef')
    expect(css).toContain('#fae8ff')
    // The gradient headline is the page's only gradient text (Tailwind
    // compiles `to right` to the equivalent `90deg`).
    expect(css).toContain('linear-gradient(90deg,#0284c7,#38bdf8)')
  })
})
