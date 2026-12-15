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

/** lightningcss shortens repeated-triplet hex (#999999 → #999) in some
 *  contexts — accept either form when asserting a token. */
function hasHex(css: string, hex: string) {
  const short =
    hex.length === 7 &&
    hex[1] === hex[3] &&
    hex[3] === hex[5] &&
    hex[2] === hex[4] &&
    hex[4] === hex[6]
      ? `#${hex.slice(1, 3)}`
      : null
  return css.includes(hex) || (short !== null && css.includes(short))
}

/** Count occurrences in a normalised haystack. */
function count(haystack: string, needle: string) {
  return haystack.split(needle).length - 1
}

describe('build output (dist/index.html)', () => {
  let html = ''
  /** whitespace-normalised copy — for prose assertions */
  let flat = ''
  /** flat with `> ` / ` <` collapsed — for `>text</tag>` assertions
   *  (the .astro bands author their text on its own source line) */
  let tight = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en"')
    expect(html).toContain('<title>Manorly — City Real Estate</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('<header')
    expect(html).toContain('<main')
    expect(html).toContain('<footer')
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(html.match(/<h2/g)).toHaveLength(3)
    // 4 project cards (default filter) + 4 services + 4 apartments +
    // 3 blog teasers + 4 footer columns, as the React reference ships.
    expect(html.match(/<h3/g)).toHaveLength(19)
    // The reference's typeface ships via Google Fonts (one link, Poppins).
    expect(html).toContain('family=Poppins:wght@300;400;500;600;700')
    expect(html).toContain('rel="preconnect" href="https://fonts.googleapis.com"')
  })

  it('renders the header island shell (mark, links, disclosures, menu toggle)', () => {
    expect(count(html, 'aria-label="Manorly home"')).toBe(1)
    // Wordmark ships in the header and the footer copyright bar.
    expect(count(tight, '>Manorly</span>')).toBe(2)
    expect(html).toContain('aria-label="Primary"')
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    // Disclosure buttons render their chevron in the static HTML.
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(2)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    // The mobile menu and the X glyph are absent while closed.
    expect(count(html, 'aria-label="Mobile"')).toBe(0)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
  })

  it('renders the hero with photo, eyebrow, headline and gradient wash', () => {
    expect(tight).toContain('id="home"')
    expect(count(tight, '>Dream</p>')).toBe(1)
    expect(count(tight, '>Properties Now In City</h1>')).toBe(1)
    expect(
      count(
        flat,
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.',
      ),
    ).toBe(1)
    expect(html).toContain('src="https://picsum.photos/seed/manorly-hero/1920/1200"')
    expect(count(html, 'alt="Aerial view of city apartment blocks between green terraces"')).toBe(1)
    expect(count(html, 'bg-[linear-gradient(5deg,#f73347_0%,rgba(18,1,248,0.2)_100%)]')).toBe(1)
  })

  it('renders the about band with its framed photo, CTA and counters', () => {
    expect(tight).toContain('id="about"')
    expect(
      count(tight, '>Hello City We are leader in <span class="text-brand">properties.</span></h2>'),
    ).toBe(1)
    expect(
      count(
        flat,
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed ips eiusmod tempor',
      ),
    ).toBe(1)
    expect(count(tight, '>Learn More</a>')).toBe(1)
    // The shared ButtonLink class set, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'h-10 mt-8 rounded-md bg-panel px-10 py-4 text-base font-bold uppercase text-ink hover:bg-brand hover:text-white',
      ),
    ).toBe(1)
    expect(html).toContain('src="https://picsum.photos/seed/manorly-about/900/1100"')
    for (const value of ['100', '300', '150']) {
      expect(count(tight, `>${value}</p>`)).toBe(1)
    }
    for (const label of ['project', 'clients', 'member']) {
      expect(count(tight, `>${label}</p>`)).toBe(1)
    }
  })

  it('renders the project island with its default filter and cards', () => {
    expect(tight).toContain('id="projects"')
    expect(
      count(tight, '>Hello City We are leader in <span class="text-brand">Projects.</span></h2>'),
    ).toBe(1)
    // React SSR emits `<!-- -->` between the counter's text children —
    // asserted on `flat` (the tight normaliser eats the space).
    expect(count(flat, '>4<!-- --> projects in <!-- -->Architecture</p>')).toBe(1)
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'src="https://picsum.photos/seed/manorly-project-1/640/720"')).toBe(1)
    // Default Architecture view: 2 Exclusive + 2 New badges, 4 captions.
    expect(count(tight, '>Exclusive Project</span>')).toBe(2)
    expect(count(tight, '>New Project</span>')).toBe(2)
    expect(count(tight, '>Etiam tortor aliquet habitant</p>')).toBe(4)
  })

  it('renders the services grid, repeating Design & Build as the reference does', () => {
    expect(tight).toContain('id="services"')
    expect(count(tight, '>House Planning</h3>')).toBe(1)
    expect(count(tight, '>House Build</h3>')).toBe(1)
    expect(count(tight, '>Design &amp; Build</h3>')).toBe(2)
    // lucide House / Hammer / PencilRuler / Building2 body paths ×1 each.
    expect(count(html, 'd="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"')).toBe(1)
    expect(count(html, 'd="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"')).toBe(1)
    expect(
      count(
        html,
        'd="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"',
      ),
    ).toBe(1)
    expect(
      count(html, 'd="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"'),
    ).toBe(1)
  })

  it('renders the red services call-out and its CTA', () => {
    expect(count(tight, '>Hello City We are leader in Services.</h2>')).toBe(1)
    expect(count(flat, 'Quis ipsum pendisse ultrices gravida')).toBe(1)
    expect(count(tight, '>Learn more</a>')).toBe(1)
    // The shared ButtonLink class set, resolved with the real tailwind-merge.
    expect(
      count(
        html,
        'h-10 shrink-0 rounded-md bg-white px-10 py-4 text-base font-bold uppercase text-brand hover:bg-ink hover:text-white',
      ),
    ).toBe(1)
  })

  it('renders the gallery island with four cards, stats and like buttons', () => {
    expect(tight).toContain('id="gallery"')
    expect(count(tight, '>Luxuries</span>')).toBe(1)
    // The gallery label's "Apartment" + the three blog category spans all
    // ship `>Apartment</span>` — four occurrences total.
    expect(count(tight, '>Apartment</span>')).toBe(4)
    for (let index = 1; index <= 4; index += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/manorly-gallery-${index}/720/540"`)
    }
    // The SSR stat text ships `<!-- -->` around the join — asserted on flat.
    expect(count(flat, '>04<!-- --> <!-- -->beds</span>')).toBe(4)
    expect(count(flat, '>03<!-- --> <!-- -->baths</span>')).toBe(4)
    expect(count(flat, '>2400<!-- --> <!-- -->sqft</span>')).toBe(4)
    expect(count(html, 'aria-label="Like Riverside Duplex"')).toBe(1)
    // lucide Heart glyph, one per card.
    expect(
      count(
        html,
        'd="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"',
      ),
    ).toBe(4)
  })

  it('renders the blog band with three teaser cards', () => {
    expect(tight).toContain('id="blog"')
    for (let index = 1; index <= 3; index += 1) {
      expect(html).toContain(`src="https://picsum.photos/seed/manorly-blog-${index}/720/480"`)
    }
    // Prose join — asserted on `flat` (tight eats the space after `</span>`).
    expect(count(flat, '<span class="text-brand">Apartment</span> / March 20, 2019')).toBe(1)
    expect(count(tight, '>2 comment</span>')).toBe(1)
    expect(count(tight, '>0 like</span>')).toBe(3)
    expect(count(tight, '>Lights without darkness that said good deep years very.</h3>')).toBe(1)
    // lucide MessageCircle + ThumbsUp glyphs, one set per card.
    expect(
      count(
        html,
        'd="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"',
      ),
    ).toBe(3)
    expect(
      count(
        html,
        'd="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"',
      ),
    ).toBe(3)
  })

  it('renders the footer columns, island newsletter form and credit', () => {
    expect(tight).toContain('id="contact"')
    for (const heading of ['About Us', 'Contact Info', 'Important Link', 'Newsletter']) {
      expect(count(tight, `>${heading}</h3>`)).toBe(1)
    }
    expect(count(html, 'href="tel:+188****3388"')).toBe(1)
    expect(count(html, 'href="mailto:hello@manorly.com"')).toBe(1)
    // The NewsletterForm island server-renders its input + button; the
    // validation messages are idle (absent) in the static HTML.
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'placeholder="Email address"')).toBe(1)
    expect(count(tight, '>Subscribe</button>')).toBe(1)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(flat, 'Copyright © All rights reserved. Made with')).toBe(1)
    // The credit keeps its single space before the anchor.
    expect(count(html, 'Made with <a')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'target="_blank"')).toBe(1)
  })

  it('ships exactly four React islands and thirteen seeded photos', () => {
    // Header (disclosures + mobile menu), Projects (category filter),
    // Gallery (per-card like) and NewsletterForm (validated submit).
    expect(html.match(/<astro-island/g)).toHaveLength(4)
    expect(html.match(/client="load"/g)).toHaveLength(4)
    // hero + about + 4 projects + 4 apartments + 3 blog teasers.
    expect(count(html, 'src="https://picsum.photos/')).toBe(13)
    // Every photo carries alt text (no decorative empty alts ship).
    expect(html.match(/alt=""/g) ?? []).toHaveLength(0)
  })

  it('generates the manorly tokens, Poppins stack and shared indigo base', () => {
    expect(css).not.toBe('')
    // App palette: brand red + hero-wash deep + mist + panel + ink + muted.
    expect(hasHex(css, '#ff3334')).toBe(true)
    expect(hasHex(css, '#f73347')).toBe(true)
    expect(hasHex(css, '#f9f9ff')).toBe(true)
    expect(hasHex(css, '#f4f4f4')).toBe(true)
    expect(hasHex(css, '#030305')).toBe(true)
    expect(hasHex(css, '#999999')).toBe(true)
    // Poppins replaces the shared Inter stack; Inter is pruned.
    expect(css).toMatch(/--font-sans:\s*['"]?Poppins['"]?,/)
    expect(css).not.toContain('Inter')
    // Unlike ramp-redeclaring apps, manorly keeps the shared indigo
    // primary scale (the reference keys the design on app-local tokens).
    expect(hasHex(css, '#4f46e5')).toBe(true)
    // The brand hover rules exist.
    expect(css).toContain('.hover\\:text-brand:hover')
    expect(css).toContain('.hover\\:bg-brand:hover')
  })
})
