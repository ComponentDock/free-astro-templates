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
 *
 * Every assertion below was measured against the real `dist/` output with a
 * scratch census script (`serenity-census.mjs` + `serenity-census2.mjs`)
 * before this file was written.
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

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped, entity-decoded body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The exported HTML ships no `dark` class: light is the default. The
    // Navbar island adds `.dark` on the client only when the persisted
    // `serenity-theme` choice says so — never in the static export.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Serenity — Spa &amp; Beauty</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free spa &amp; beauty template with a full-height hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Open+Sans:wght@300;400;600;700&family=Prata')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer id="contact"')).toBe(1) // the footer owns #contact
    // Three navs in the SSR output: the island's Main nav plus the two
    // footer columns — the reference's `Mobile` nav is client-only.
    expect(count(html, '<nav')).toBe(3)
    expect(count(flat, 'aria-label="Main"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0) // client-only
    expect(count(flat, 'Skip to main content')).toBe(1)

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script: the reference ships none either — the
    // persisted `.dark` class is applied by the island after hydration.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly one client:load island in its SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1) // the island takes no props
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1)

    // Navbar SSR: drawer closed, moon glyph (light), menu glyph (closed).
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(flat, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (drawer closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened
    expect(count(flat, 'M20.985 12.486')).toBe(1) // the Moon glyph (light)
    expect(count(flat, 'M12 2v2')).toBe(0) // no Sun until toggled
    expect(count(text, 'Serenity home')).toBe(0) // aria-label, not text
    expect(count(flat, 'aria-label="Serenity home"')).toBe(1)
    for (const label of [
      'Home',
      'About',
      'Treatments',
      'Specialists',
      'Pricing',
      'Blog',
      'Contact',
    ]) {
      expect(count(flat, `>${label}</a>`)).toBeGreaterThanOrEqual(1)
    }
  })

  it('composes ten bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(10)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'treatments',
      'therapies',
      'pricing',
      'testimony',
      'counter',
      'blog',
      'gallery',
    ])
    // Section markers in document order (tag-stripped body text) — every
    // position measured against the real dist/. The navbar's own link
    // labels share no text with band content, so only band-unique markers
    // appear here.
    const markers = [
      'Spa & Beauty Center', // hero h1
      'Get in Touch', // hero pill
      'Benefits of Doing Spa & Massage', // intro h2
      'Book Your Treatment', // first intro card
      'Spa & Wellness Services', // services h2
      'Aromatherapy', // first service card
      'Signature Treatments', // treatments h2
      'Salt & Aroma', // first treatment tile
      'Massage Therapies', // therapies h2
      'Relaxation', // first therapy card
      'Pricing Treatments', // pricing h2
      'Year Card', // first pricing card
      'Successful Stories', // testimony h2
      'Gabby Smith', // first blockquote
      'Happy Customers', // first counter stat
      'Recent Posts', // blog h2
      'Is wellness the new luxury', // first post
      'See the latest photos', // gallery h2
      'Popular Links', // footer column
      'info@yourdomain.com', // contact row
      `© ${new Date().getFullYear()}`, // year resolved at build time
      'Component Dock',
    ]
    const positions = markers.map((marker) => text.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure and content', () => {
    const texts = (tag: string) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) =>
        (match[1] ?? '')
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'")
          .replace(/&#x27;/g, "'")
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['Spa & Beauty Center'])

    // Eight band headings + the three footer column headings.
    expect(html.match(/<h2[ >]/g)).toHaveLength(11)
    expect(texts('h2')).toEqual([
      'Benefits of Doing Spa & Massage',
      'Spa & Wellness Services',
      'Signature Treatments',
      'Massage Therapies',
      'Pricing Treatments',
      'Successful Stories',
      'Recent Posts',
      'See the latest photos',
      'Popular Links',
      'Quick Links',
      'Have a Questions?',
    ])

    // Three intro + four service + four treatment + four therapy + three
    // pricing + three blog card titles.
    expect(html.match(/<h3[ >]/g)).toHaveLength(21)
    expect(texts('h3')).toEqual([
      'Book Your Treatment',
      'Great Gift Packages',
      'Special Offer & Deal',
      'Aromatherapy',
      'Skin Care',
      'Herbal Spa',
      'Body Massage',
      'Salt & Aroma',
      'Hydro',
      'Hot Stone',
      'Aroma',
      'Relaxation',
      'Athlete',
      'Thai',
      'Rose',
      'Year Card',
      'Monthly Card',
      'Weekly Card',
      'Is wellness the new luxury',
      'Spa rituals for a calmer mind',
      'Why regular massage matters',
    ])

    expect(html.match(/<h4[ >]/g)).toHaveLength(3)
    expect(texts('h4')).toEqual([
      'Enjoy All The Features',
      'Enjoy All The Features',
      'Enjoy All The Features',
    ])
  })

  it('carries the full content census measured against the real dist/', () => {
    expect(count(text, 'Serenity')).toBe(3) // navbar + footer wordmarks, © bar
    expect(count(text, 'Relax · Rejuvenate · Restore')).toBe(1)
    expect(count(text, 'Spa & Beauty Center')).toBe(1)
    expect(count(text, 'Get in Touch')).toBe(1)
    expect(count(text, 'Benefits of Doing Spa & Massage')).toBe(1)
    expect(count(text, 'Spa & Wellness Services')).toBe(1)
    expect(count(text, 'Signature Treatments')).toBe(1)
    expect(count(text, 'Spa Therapies')).toBe(1)
    expect(count(text, 'Massage Therapies')).toBe(1)
    expect(count(text, 'Pricing Treatments')).toBe(1)
    expect(count(text, 'Enjoy All The Features')).toBe(3)
    expect(count(text, 'Get Started')).toBe(3)
    expect(count(text, 'Successful Stories')).toBe(1)
    expect(count(text, 'Gabby Smith')).toBe(1)
    expect(count(text, 'Floyd Weather')).toBe(1)
    expect(count(text, 'James Dee')).toBe(1)
    expect(count(text, 'Spa Visitor')).toBe(3)
    expect(count(text, '2560')).toBe(1)
    expect(count(text, 'Happy Customers')).toBe(1)
    expect(count(text, 'Years of Experience')).toBe(1)
    expect(count(text, 'Lesson Conducted')).toBe(1)
    expect(count(text, 'Recent Posts')).toBe(1)
    expect(count(text, 'Is wellness the new luxury')).toBe(1)
    expect(count(text, 'Spa rituals for a calmer mind')).toBe(1)
    expect(count(text, 'Why regular massage matters')).toBe(1)
    expect(count(text, 'Sep 25, 2019')).toBe(1)
    expect(count(text, 'Sep 12, 2019')).toBe(1)
    expect(count(text, 'Aug 30, 2019')).toBe(1)
    expect(count(text, 'Read More')).toBe(3)
    expect(count(text, 'See the latest photos')).toBe(1)
    expect(count(text, 'Popular Links')).toBe(1)
    expect(count(text, 'Quick Links')).toBe(1)
    expect(count(text, 'Have a Questions?')).toBe(1)
    expect(count(text, '203 Fake St. Mountain View, San Francisco, California, USA')).toBe(1)
    expect(count(text, '+2 392 3929 210')).toBe(1)
    expect(count(text, 'info@yourdomain.com')).toBe(1)
    expect(count(text, `© ${new Date().getFullYear()}`)).toBe(1) // year resolved at build time
    expect(count(text, 'Free Astro Template')).toBe(1)
    // Pricing figures (dollar amounts).
    expect(count(text, '449')).toBe(1)
    expect(count(text, '200')).toBe(1)
    expect(count(text, '85')).toBe(1)
    // Anchor map (measured): wordmark + Home + five Quick Links → #home;
    // About + hero Contact pill → #about; Treatments + four Popular Links →
    // #treatments; Specialists → #therapies; Pricing → #pricing; Blog + three
    // Read More → #blog; Contact + Get in Touch + three Get Started + four
    // socials → #contact; the skip link → #main. Nothing links to #services,
    // #treatments' tiles, #gallery or `/` (the reference's own shape).
    expect(count(html, 'href="#main"')).toBe(1)
    expect(count(html, 'href="#home"')).toBe(7)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#treatments"')).toBe(5)
    expect(count(html, 'href="#therapies"')).toBe(1)
    expect(count(html, 'href="#pricing"')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(4)
    expect(count(html, 'href="#contact"')).toBe(9)
    expect(count(html, 'href="#services"')).toBe(0)
    expect(count(html, 'href="#gallery"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/serenity/, test files included.)
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN or the marketplace footer.
    const externals = [...html.matchAll(/(?:href|src)="https:\/\/([^/"]+)/g)].map(
      (match) => match[1],
    )
    expect([...new Set(externals)].sort()).toEqual([
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'picsum.photos',
      'www.componentdock.com',
    ])
  })

  it('ships the brand tokens, the fonts and the eighteen photos', () => {
    // Tokens from the spec, present in the built stylesheet.
    for (const token of ['#d9bf77', '#212529', '#a6a6a6', '#f8f9fa', '#e9ecef']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-primary-600:#c6a95e')
    expect(css).toContain('--font-display:"Prata"')
    expect(css).toContain('--font-sans:"Open Sans"')
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (gold wins)
    // Class-based dark variant compiled in (the island flips it on <html>).
    expect(count(css, ':where(.dark')).toBe(36)

    // Photography: eighteen seeded photos — hero, four treatments, the
    // testimony and counter bands, three blog cards and the eight gallery
    // tiles. No Astro image preloads ship in this export (measured: 0).
    expect(count(html, '<img')).toBe(18)
    expect(count(html, 'rel="preload"')).toBe(0)
    expect(count(html, 'picsum.photos/seed/serenity-')).toBe(18)
    expect([...html.matchAll(/seed\/(serenity-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'serenity-hero-1',
      'serenity-treatment-1',
      'serenity-treatment-2',
      'serenity-treatment-3',
      'serenity-treatment-4',
      'serenity-testimony',
      'serenity-counter',
      'serenity-blog-1',
      'serenity-blog-2',
      'serenity-blog-3',
      'serenity-gallery-1',
      'serenity-gallery-2',
      'serenity-gallery-3',
      'serenity-gallery-4',
      'serenity-gallery-5',
      'serenity-gallery-6',
      'serenity-gallery-7',
      'serenity-gallery-8',
    ])
    // Gallery tiles carry alt text; decorative photos ship empty alt.
    for (let index = 1; index <= 8; index += 1) {
      expect(count(html, `alt="Serenity spa photo ${index}"`)).toBe(1)
    }
  })
})
