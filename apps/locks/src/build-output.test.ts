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
 * scratch census script (`locks-census.mjs`) before this file was written.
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
  /** flat copy starting at <body> — for document-order assertions */
  let body = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The exported HTML ships no `dark` class: light is the default, and
    // the reference's Navbar toggle persists NOTHING (no localStorage, no
    // head script — measured `localStorage` = 0 below).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Locks — Hair Salon Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free hair salon template with a photo hero, contact info bar')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Cookie&family=Poppins:wght@300;400;500;600;700')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<footer id="contact"')).toBe(1) // the footer owns #contact
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the reference conditionally renders the mobile nav (client-only).
    expect(count(html, '<nav')).toBe(1)
    expect(count(flat, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0) // client-only

    // Two inline scripts (the island loader + the island runtime polyfill)
    // and NO head theme script: the reference persists nothing.
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly one client:load island — Navbar — in its closed default state', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1) // the island takes no props
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    // SSR states: the mobile menu ships closed and dark mode off — no
    // client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(flat, '>☾<')).toBe(1) // dark not yet toggled
    expect(count(flat, '>☀<')).toBe(0)
    expect(count(flat, 'M4 5h16')).toBe(1) // the Menu glyph (menu closed)
    expect(count(flat, 'M18 6 6 18')).toBe(0) // no X until opened
  })

  it('composes twelve bands with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(12)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'about',
      'services',
      'pricing',
      'team',
      'gallery',
      'blog',
    ])
    // InfoBar / Discount / Counter carry aria-labels instead of ids (as in
    // the reference); the footer owns `#contact`.
    expect(count(flat, 'aria-label="Contact info"')).toBe(1)
    expect(count(flat, 'aria-label="Discount"')).toBe(1)
    expect(count(flat, 'aria-label="Salon statistics"')).toBe(1)
    // Section markers in document order (tag-stripped body text).
    const markers = [
      'Premium Hair Salon', // hero kicker (first body occurrence)
      'We will make you stylish',
      'Book an Appointment',
      '000 (123) 456 7890', // info bar
      '198 West 21th Street',
      'Open Monday-Friday 8:00am - 9:00pm',
      'Welcome to Locks', // welcome h2
      'Our Services',
      'What We Do',
      'Plan & Pricing',
      'Save up to 25% Off',
      'All Services Discount',
      'Our Hair Stylist',
      'Shaves 01', // shop
      'Our Gallery',
      'Creative Makeup', // stats band
      'Recent from blog',
      'About Us', // footer widget
      'Have a Questions?',
      'Locks Hair Salon. All rights reserved.', // © bar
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
          .replace(/&apos;/g, "'")
          .replace(/&#39;/g, "'")
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['We will make you stylish'])

    // Welcome first, then the eight band heads.
    expect(html.match(/<h2[ >]/g)).toHaveLength(9)
    expect(texts('h2')).toEqual([
      'Welcome to Locks A Hair Salon',
      'Our Services',
      'What We Do',
      'Plan & Pricing',
      'Save up to 25% Off',
      'Our Hair Stylist',
      'Our Shop',
      'Our Gallery',
      'Recent from blog',
    ])

    // 4 services + 4 what-we-do + 4 pricing rows + 4 team + 4 shop +
    // 3 blog posts + 4 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(27)
    expect(texts('h3')).toEqual([
      'Haircuts & Styling',
      'Beard Treatment',
      'Coloring Services',
      'Beard Waxing',
      'Hair Style',
      'Trimming',
      'Traditional Haircuts Mens',
      'Hair Style for Womens',
      "Men's Haircut",
      'Children Haircut',
      'Beard Cut',
      "Women's Haircut",
      'Tom Smith',
      'Mark Wilson',
      'Patrick Jacobson',
      'Ivan Dorchsner',
      'Shaves 01',
      'Shaves 02',
      'Shaves 03',
      'Shaves 04',
      "Men's hairstyle for all face shapes",
      "Men's hairstyle for all face shapes",
      "Men's hairstyle for all face shapes",
      'About Us',
      'Recent Blog',
      'Services',
      'Have a Questions?',
    ])

    // Content census (every count measured against the real dist/).
    // "Play video" and the hero alt live in attributes — flat, not text.
    expect(count(flat, 'aria-label="Play video"')).toBe(1)
    expect(count(flat, 'alt="Hair stylist at work"')).toBe(1)
    expect(count(text, 'Haircuts & Styling')).toBe(1)
    expect(count(text, 'Beard Waxing')).toBe(1)
    expect(count(text, 'Hair Style')).toBe(2) // card + "…for Womens"
    expect(count(text, 'Trimming')).toBe(2) // what-we-do card + footer service link
    expect(count(text, 'Traditional Haircuts Mens')).toBe(1)
    expect(count(text, '$20.00')).toBe(2) // Men's + Beard Cut
    expect(count(text, '$29.00')).toBe(1)
    expect(count(text, '$49.91')).toBe(1)
    expect(count(text, 'Save up to 25% Off')).toBe(1)
    expect(count(text, 'All Services Discount')).toBe(1)
    expect(count(text, 'Book an Appointment')).toBe(1)
    expect(count(text, 'Make an Appointment')).toBe(1)
    for (const name of ['Tom Smith', 'Mark Wilson', 'Patrick Jacobson', 'Ivan Dorchsner']) {
      expect(count(text, name)).toBe(1)
    }
    for (const tile of ['Shaves 01', 'Shaves 02', 'Shaves 03', 'Shaves 04']) {
      expect(count(text, tile)).toBe(1)
    }
    expect(count(text, '$150')).toBe(4)
    expect(count(text, 'Add to cart')).toBe(4)
    for (const stat of ['705', '1000', '3000', '900']) {
      expect(count(text, stat)).toBe(1)
    }
    for (const label of ['Creative Makeup', 'Number of Awards', 'Happy Clients', 'Piercing Done']) {
      expect(count(text, label)).toBe(1)
    }
    expect(count(text, "Men's hairstyle for all face shapes")).toBe(3)
    expect(count(text, 'Sept 10, 2018 · Admin · 3')).toBe(3)
    expect(count(text, 'Services & Pricing')).toBe(1) // the island's nav label
    expect(count(text, '203 Fake St. Mountain View, San Francisco, California, USA')).toBe(1)
    expect(count(text, '+2 392 3929 210')).toBe(1)
    expect(count(text, 'info@yourdomain.com')).toBe(1)
    for (const social of ['GitHub', 'LinkedIn', 'Facebook', 'Instagram']) {
      expect(count(flat, `aria-label="${social}"`)).toBe(1)
    }
    expect(count(flat, 'aria-label="X"')).toBe(2) // info strip + footer
    // Anchor map (measured): navbar wordmark + navbar Home + footer
    // wordmark + info-strip socials ×3 + footer socials ×3 → #home (9);
    // navbar About → #about (1); navbar Services & Pricing + footer
    // services ×5 → #services (6); navbar Gallery → #gallery (1);
    // navbar Blog + footer recent posts ×2 → #blog (3); hero CTA +
    // navbar Contact + discount CTA + shop tiles ×4 → #contact (7).
    expect(count(html, 'href="#home"')).toBe(9)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#services"')).toBe(6)
    expect(count(html, 'href="#gallery"')).toBe(1)
    expect(count(html, 'href="#blog"')).toBe(3)
    expect(count(html, 'href="#contact"')).toBe(7)
    expect(count(html, 'href="#pricing"')).toBe(0)
    expect(count(html, 'href="#team"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5) — authored with its space.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'at<a')).toBe(0)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/locks/, test files included.)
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

  it('ships the brand tokens, the fonts and the sixteen photos', () => {
    // Tokens from the spec, present in the built stylesheet (the mist
    // token minifies #999999 → #999 — measured on the real output).
    for (const token of ['#ce9c6b', '#b07d46', '#785028', '#101010', '#f8f9fa']) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-mist:#999')
    expect(css).toMatch(/--font-sans:"Poppins"/)
    expect(css).toMatch(/--font-display:"Cookie"/)
    expect(css).not.toContain('Inter') // shared default — overridden away
    expect(css).not.toContain('#6366f1') // shared indigo — absent (tan wins)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(count(css, ':where(.dark')).toBe(21)

    // Photography: sixteen seeded photos — the hero, the discount band,
    // four shop tiles, six gallery tiles, the stats band and three blog
    // cards; no local assets and no CSS background-image bands.
    expect(count(html, '<img')).toBe(16)
    expect(count(html, 'picsum.photos/seed/locks-')).toBe(16)
    expect([...html.matchAll(/seed\/(locks-[^/"]+)/g)].map((match) => match[1])).toEqual([
      'locks-hero',
      'locks-discount',
      'locks-shop-1',
      'locks-shop-2',
      'locks-shop-3',
      'locks-shop-4',
      'locks-gallery-1',
      'locks-gallery-2',
      'locks-gallery-3',
      'locks-gallery-4',
      'locks-gallery-5',
      'locks-gallery-6',
      'locks-counter',
      'locks-blog-1',
      'locks-blog-2',
      'locks-blog-3',
    ])
    expect(count(html, 'loading="lazy"')).toBe(6) // the six gallery tiles
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
    expect(count(css + html, 'background-image')).toBe(0)

    // Geometry: twenty-three inline SVGs (the island Menu glyph, the hero
    // Play, three info-bar icons, the welcome Gem, four service icons,
    // four what-we-do icons, three footer icons and the six brand marks);
    // the circle bodies (MapPin ×2, Clock, Scissors ×2 ×2, Palette ×4,
    // Sparkles, User, Flower2) and one rect (the Mail envelope); the six
    // brand marks are the only filled roots.
    expect(count(html, '<svg')).toBe(23)
    expect(count(html, '<path')).toBe(42)
    expect(count(html, '<circle')).toBe(14)
    expect(count(html, '<rect')).toBe(1)
    expect(count(html, 'fill="currentColor"')).toBe(6)

    // Entity profile: three raw `&amp;` (the island's "Services & Pricing"
    // + the services h3 + the pricing h2), two `&#39;` (the pricing titles
    // interpolated from frontmatter strings), three `&apos;` (the authored
    // blog h3), eight `&quot;` (the island's SSR opts + the welcome copy),
    // one raw `display=swap` on the fonts URL.
    expect(count(flat, '&amp;')).toBe(3)
    expect(count(html, '&#39;')).toBe(2)
    expect(count(html, '&apos;')).toBe(3)
    expect(count(html, '&quot;')).toBe(8)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })
})
