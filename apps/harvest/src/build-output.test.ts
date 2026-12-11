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
    expect(html).toContain('<title>Harvest — Farm &amp; Organic Shop Website Template</title>')
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
  })

  it('contains the header shell (brand + six section anchors + cart + toggle)', () => {
    expect(html).toContain('>est</span>')
    for (const anchor of ['#top', '#about', '#services', '#products', '#news', '#contact']) {
      expect(html).toContain(`href="${anchor}"`)
    }
    expect(html).toMatch(/>Home</)
    expect(html).toMatch(/>About</)
    expect(html).toMatch(/>Pages</)
    expect(html).toMatch(/>Shop</)
    expect(html).toMatch(/>News</)
    expect(html).toMatch(/>Contact</)
    expect(html).toContain('Your Cart (2)')
    expect(html).toContain('aria-hidden="true"')
  })

  it('renders the hero with the farm headline, CTAs and image', () => {
    expect(html).toContain('id="top"')
    expect(html).toMatch(
      /<h1[^>]*>[\s\S]*?The hearth of the farm is the true center of our universe\.[\s\S]*?<\/h1>/,
    )
    expect(html).toContain('Fresh organic produce grown with care')
    expect(html).toContain('href="#products"')
    expect(html).toContain('>Shop Now<')
    expect(html).toContain('>Learn More<')
    expect(html).toContain('https://picsum.photos/seed/harvest-hero/640/520')
  })

  it('renders the four benefit blocks with titles and copy', () => {
    expect(html).toContain('id="benefits"')
    for (const title of ['Best Services', 'Farm Experiences', '100% Natural', 'Farm Equipment']) {
      expect(html).toContain(`>${title}<`)
    }
    expect(html).toContain('from seed to harvest')
    expect(html).toContain('grown without synthetic chemicals or GMOs')
  })

  it('renders the about block with heading, copy, Read More and image', () => {
    expect(html).toContain('id="about"')
    expect(html).toMatch(/>Let Us Tell You Our Story</)
    expect(html).toContain('Separated they live in Bookmarksgrove right at the coast')
    expect(html).toContain('href="#farm-to-table"')
    expect(html).toContain('>Read More<')
    expect(html).toContain('https://picsum.photos/seed/harvest-about/640/480')
  })

  it('renders the farm-to-table process with four numbered steps', () => {
    expect(html).toContain('id="farm-to-table"')
    expect(html).toMatch(/>From Farm To Your Table</)
    for (const step of ['Grow', 'Harvest', 'Quality Check', 'Deliver']) {
      expect(html).toContain(`>${step}<`)
    }
    expect(html).toMatch(/>01</)
    expect(html).toMatch(/>04</)
  })

  it('renders four produce category cards', () => {
    expect(html).toContain('id="services"')
    expect(html).toMatch(/>Our Produce Is Mainstay For Us</)
    for (const title of [
      'Fruit &amp; Vegetable',
      'Meat &amp; Eggs',
      'Milk &amp; Cheese',
      'Rice &amp; Corn',
    ]) {
      expect(html).toContain(`>${title}<`)
    }
    for (const seed of ['harvest-cat-1', 'harvest-cat-2', 'harvest-cat-3', 'harvest-cat-4']) {
      expect(html).toContain(`https://picsum.photos/seed/${seed}/480/320`)
    }
  })

  it('renders four product cards with prices, one sale badge and store buttons', () => {
    expect(html).toContain('id="products"')
    expect(html).toMatch(/>Our Product Are Highest Quality</)
    for (const name of [
      'Fresh Organic Strawberries',
      'Farm Eggs (Dozen)',
      'Organic Raw Honey',
      'Heirloom Tomato Basket',
    ]) {
      expect(html).toContain(`>${name}<`)
    }
    expect(html).toContain('$17.99')
    expect(html).toContain('$9.99')
    expect(html).toContain('$59.99')
    expect(html).toContain('$19.99')
    expect(html).toMatch(/>Sale</)
    expect(html.match(/class="mr-2 text-sm font-normal text-gray-400 line-through"/g)).toHaveLength(
      1,
    )
    expect(html).toContain('$29.99')
    expect(html.match(/>Go to Store</g)).toHaveLength(4)
  })

  it('ships the newsletter band with the subscribe island', () => {
    expect(html).toContain('id="newsletter"')
    expect(html).toContain('id="newsletter-email"')
    expect(html).toContain('get fresh harvest updates')
    expect(html).toMatch(/>Subscribe</)
    expect(html).toContain('for="newsletter-email"')
  })

  it('renders six farming practice cards', () => {
    expect(html).toContain('id="practices"')
    expect(html).toMatch(/>Farming Practices To Preserve Land &amp; Water</)
    for (const title of [
      'Chicken Farmed For Meat',
      'Pig Farm Management',
      'Beef Cattle Farming',
      'Improved Rice Cultivation',
      'Soil Improvement Techniques',
      'Intensive Fruit Farming',
    ]) {
      expect(html).toContain(`>${title}<`)
    }
  })

  it('renders three testimonial quotes with authors', () => {
    expect(html).toContain('id="testimonials"')
    expect(html).toMatch(/>What Our Customers Say</)
    expect(html).toContain('Mrs Lara Sullivan')
    expect(html).toContain('Ajoy Das')
    expect(html).toContain('Akash Khan')
    expect(html).toContain('https://picsum.photos/seed/harvest-testimonial-1/64/64')
  })

  it('renders the contact section with both headings, labeled fields and details', () => {
    expect(html).toContain('id="contact"')
    expect(html).toMatch(/>Get In Touch With Us</)
    expect(html).toMatch(/>Contact Details</)
    expect(html).toContain('for="name"')
    expect(html).toContain('for="email"')
    expect(html).toContain('for="subject"')
    expect(html).toContain('for="message"')
    expect(html).toMatch(/>Send Message</)
    expect(html).toContain('120 Raymond Rd, New York')
    expect(html).toContain('href="tel:+842****9000"')
    expect(html).toContain('href="mailto:info.deercreative@gmail.com"')
  })

  it('renders four news posts with meta, titles and Read more links', () => {
    expect(html).toContain('id="news"')
    expect(html).toMatch(/>From Our Farm News</)
    expect(html).toContain('The Best Time To Harvest Organic Strawberries')
    expect(html).toContain('Five Herbs Every Home Garden Should Grow')
    expect(html).toContain('How We Keep Our Soil Healthy Year After Year')
    expect(html).toContain('From Pasture To Plate: Our Grass-Fed Beef')
    expect(html.match(/Post on 18 Aug 2018/g)).toHaveLength(4)
    expect(html.match(/>Read more</g)).toHaveLength(4)
  })

  it('renders five certification badges', () => {
    expect(html).toContain('id="badges"')
    expect(html).toMatch(/>Our Certifications &amp; Guarantees</)
    for (const title of [
      'USDA Organic',
      'Non-GMO',
      'Fair Trade',
      'Eco-Friendly',
      'Quality Assured',
    ]) {
      expect(html).toContain(`>${title}<`)
    }
  })

  it('ships exactly three React islands (toggle, newsletter, contact form)', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(html.match(/client="load"/g)).toHaveLength(3)
    expect(html).toContain('Dark mode')
  })

  it('contains the footer columns, address, copyright and credit', () => {
    expect(html).toMatch(/>About Us</)
    expect(html).toMatch(/>Quick Link</)
    expect(html).toMatch(/>Recent News</)
    expect(html).toMatch(/>Stay Connected</)
    expect(html).toContain('href="#top"')
    expect(html).toMatch(/Copyright © \d{4} Harvest\. All rights reserved\./)
    expect(html.match(/aria-label="Facebook"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Twitter"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Dribbble"/g)).toHaveLength(1)
    expect(html.match(/aria-label="Behance"/g)).toHaveLength(1)
    expect(html).toContain('href="https://www.componentdock.com/"')
    expect(html).toContain('Component Dock')
  })

  it('generates the app brand tokens, fonts and shared packages/ui styles into the stylesheet', () => {
    expect(css).not.toBe('')
    // App-local tokens from this app's `@theme`: green brand + hover tone,
    // paper band, night footer/button surface.
    expect(css).toContain('--color-brand')
    expect(css).toContain('#77b122')
    // brand-muted (#e8f5d5) is declared in `@theme` for design parity but
    // unused in markup, so Tailwind tree-shakes it out of the emitted CSS —
    // only tokens referenced by a utility survive (brand-strong below).
    expect(css).toContain('#5c8a1a')
    expect(css).toContain('--color-paper')
    expect(css).toContain('#f8f9fa')
    expect(css).toContain('--color-night')
    expect(css).toContain('#303030')
    // Original font via Google Fonts (Karla body + headings).
    expect(css).toContain('Karla')
    // Shared tokens.css ships with the workspace (pulled in by packages/ui).
    expect(css).toContain('--color-primary-400')
  })
})
