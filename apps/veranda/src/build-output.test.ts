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
    expect(html).toContain(
      '<title>Veranda — a moderated community for people who build in public</title>',
    )
    expect(html).toContain('<header')
    expect(html).toContain('<main id="main-content"')
    expect(html).toContain('<footer')
    expect(html).toContain('href="#main-content"')
    expect(html).toContain('Skip to content')
    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(html).toContain('family=Outfit:wght@300;400;500;600;700;800')
  })

  it('ships exactly eight islands, all hydrated with client="load"', () => {
    const islands = html.match(/<astro-island /g) ?? []
    expect(islands).toHaveLength(8)
    for (const island of html.match(/<astro-island[^>]*>/g) ?? []) {
      expect(island).toContain('client="load"')
    }
    for (const name of [
      'Chrome',
      'Navbar',
      'Hero',
      'CounterBand',
      'PricingPlans',
      'Testimonials',
      'FaqAccordion',
      'NewsletterForm',
    ]) {
      expect(html).toContain(`opts="{&quot;name&quot;:&quot;${name}&quot;`)
    }
  })

  it('renders the sticky header with the wordmark, nine links and the CTA', () => {
    expect(html).toContain('>Veranda</span>')
    for (const anchor of [
      '#members',
      '#channels',
      '#discussions',
      '#events',
      '#pricing',
      '#faq',
      '#contact',
    ]) {
      expect(html).toContain(`href="${anchor}"`)
    }
    for (const label of [
      'About',
      'Channels',
      'Discussions',
      'Events',
      'Members',
      'Membership',
      'Guidelines',
      'Blog',
      'Contact',
    ]) {
      expect(html).toMatch(new RegExp(`>${label}</a>`))
    }
    expect(html).toContain('Join the Community')
    expect(html).toContain('aria-label="Open menu"')
    expect(html).toContain('backdrop-blur-lg')
  })

  it('renders the hero with badge, gradient headline, controls, stats and photo', () => {
    expect(html).toContain('14,000 builders, one front porch')
    expect(html).toContain('Every good idea starts')
    expect(html).toContain('as a conversation')
    expect(html).toContain('text-gradient')
    expect(html).toContain('Browse Discussions')
    expect(html).toContain('Watch Demo')
    for (const value of ['14.2k', '38', '1.4k', '92%']) {
      expect(html).toContain(`>${value}</dd>`)
    }
    expect(html).toContain('https://picsum.photos/seed/veranda-1/1600/900')
    expect(html).toContain('data-parallax="0.15"')
    expect(html).toContain('data-parallax="-0.1"')
  })

  it('ships the four counter literals with their labels', () => {
    expect(html).toContain('aria-label="Key numbers"')
    for (const literal of ['14,200', '92%', '&lt; 3h', '240']) {
      expect(html).toContain(`>${literal}<`)
    }
    for (const label of [
      'Active members',
      'Questions answered',
      'Median first reply',
      'Events last year',
    ]) {
      expect(html).toContain(`>${label}</div>`)
    }
  })

  it('renders the six channel cards in the reference order', () => {
    expect(html).toContain('id="channels"')
    expect(html).toContain('Find the room where your problem is normal')
    const order = [
      'Design Critique',
      'Show &amp; Tell',
      'Ask the Room',
      'Hiring &amp; Gigs',
      'Reading Group',
      'Off Topic',
    ]
    let cursor = -1
    for (const name of order) {
      const next = html.indexOf(`>${name}</a>`, cursor + 1)
      expect(next, `channel ${name} in order`).toBeGreaterThan(cursor)
      cursor = next
    }
    expect(html).toContain('>4,120<span')
    expect(html).toContain('posts/wk')
    expect(html).toContain('bg-primary-100 text-primary-700')
    expect(html).toContain('bg-accent-100 text-accent-700')
    expect(html).toContain('bg-gray-100 text-gray-700')
  })

  it('renders the five-thread discussion list with the answered chips', () => {
    expect(html).toContain('id="discussions"')
    expect(html).toContain('What the community is working through today')
    expect(html).toContain('Live now')
    expect(html).toContain('See all discussions')
    for (const title of [
      'How do you price a redesign when the client has no brief?',
      'Six months of building in public — what actually moved the needle',
      'Critique wanted: onboarding flow for a two-sided marketplace',
      'Is anyone else finding async standups worse than the meeting?',
      'Contract template for a three-month retainer — what am I missing?',
    ]) {
      expect(html).toContain(title)
    }
    expect(html.match(/Answered/g)).toHaveLength(3)
    expect(html).toContain(
      'aria-label="How do you price a redesign when the client has no brief? — 128 votes, 34 replies"',
    )
  })

  it('renders the three member figures and the four event cards', () => {
    expect(html).toContain('id="members"')
    expect(html).toContain('Member spotlight')
    expect(html).toContain('Top contributor')
    expect(html).toContain('Channel moderator')
    expect(html).toContain('312')
    expect(html).toContain('helpful answers')

    expect(html).toContain('id="events"')
    expect(html).toContain('Show up live, or catch the recording')
    expect(html).toContain('Portfolio teardown, live and unedited')
    expect(html).toContain('Office hours with the moderator team')
    expect(html).toContain('12 of 40 seats left')
    expect(html).toContain('View the full calendar')
  })

  it('renders the pricing tiers behind the billing switch', () => {
    expect(html).toContain('id="pricing"')
    expect(html).toContain('Free to read, paid to belong')
    expect(html).toContain('role="switch"')
    expect(html).toContain('aria-label="Toggle annual billing"')
    expect(html).toContain('aria-checked="false"')
    expect(html).toContain('Most Popular')
    expect(html).toContain('Save 20%')
    expect(html).toContain('$<!-- -->0')
    expect(html).toContain('$<!-- -->9')
    expect(html).toContain('$<!-- -->29')
    expect(html.match(/Billed monthly/g)).toHaveLength(3)
    expect(html).toContain('Start reading')
    expect(html).toContain('Become a patron')
    expect(html).toContain('line-through')
  })

  it('renders the three-quote carousel band', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toContain('Why people stay')
    expect(html).toContain('Small enough to be known, big enough to be useful')
    expect(html).toContain('Five out of five stars')
    expect(html).toContain('Dan Whitfield')
    expect(html).toContain('Nadia Ferreira')
    expect(html).toContain('Marcus Hale')
    expect(html).toContain('data-testid="carousel"')
  })

  it('renders the five closed FAQ questions', () => {
    expect(html).toContain('id="faq"')
    expect(html).toContain('Before you join')
    for (const question of [
      'Is the community public or private?',
      'How is this different from a Slack or Discord group?',
      'What does moderation actually look like?',
      'Can I cancel at any time?',
      'Do you sell ads or member data?',
    ]) {
      expect(html).toContain(question)
    }
    // none open by default: no panel ships in the HTML
    expect(html).not.toContain('id="faq-panel-0"')
    expect(html).toContain('aria-expanded="false"')
  })

  it('renders the closing band and the four-block footer with the credit', () => {
    expect(html).toContain('id="contact"')
    expect(html).toContain('The room is already talking')
    expect(html).toContain('When you want to join in')
    expect(html).toContain('Browse discussions first')
    expect(html).toContain('from-primary-600 to-primary-800')

    expect(html).toContain('210 Union Street, Portland, OR 97204')
    expect(html).toContain('tel:5552140980')
    expect(html).toContain('hello@veranda.example')
    expect(html).toContain('© 2026 Veranda. All rights reserved.')
    expect(html).toContain('Stay Updated')
    expect(html).toContain('aria-label="Veranda on X"')
    expect(html).toContain('aria-label="Veranda on GitHub"')
    expect(html).toContain('aria-label="Veranda RSS feed"')
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('More templates at Component Dock')
  })

  it('carries the shared indigo brand and the rose accent in the built CSS', () => {
    // this design is the indigo one: the shared tokens.css ramp must survive
    expect(css).toContain('#4f46e5')
    expect(css).toContain('#3730a3')
    expect(css).toContain('#f43f5e')
    expect(css).toContain('Outfit')
    expect(css).not.toContain('#f2fefe')
  })

  it('contains no source-site reference anywhere in the built page', () => {
    // the source site's name is spelled out only here, never as a literal
    const sourceSite = ['color', 'lib'].join('')
    expect(html.toLowerCase()).not.toContain(sourceSite)
    expect(css.toLowerCase()).not.toContain(sourceSite)
  })
})
