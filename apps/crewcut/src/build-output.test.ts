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
 * scratch census script (`crewcut-census.mjs`) before this file was written.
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
  /** whitespace-normalised copy — for prose assertions */
  let flat = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a light-first document with the template title, description and landmarks', () => {
    // Light is the DEFAULT: the exported HTML ships no `dark` class, and the
    // reference persists nothing — so NO inline theme script and no
    // localStorage reference ship at all.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<title>Crewcut — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a gradient banner')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(count(html, 'family=Poppins:wght@400;500;600;700;800;900')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the drawer (aria-label "Mobile") is client-only (closed on load).
    expect(count(html, '<nav')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(flat, 'aria-label="Mobile"')).toBe(0)

    // Two inline scripts: the island loader + the island runtime polyfill.
    // No head theme script (the reference persists nothing).
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('ships exactly three client:load islands — Navbar, Contact, Newsletter', () => {
    expect(count(html, '<astro-island')).toBe(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(3)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'Contact', 'Newsletter']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the closed drawer, the unvalidated form shell and the
    // untouched newsletter input ship; no client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1) // the contact form shell
    expect(count(flat, 'aria-invalid="false"')).toBe(4) // name/email/subject/message
    expect(count(flat, 'aria-invalid="true"')).toBe(0)
    expect(count(html, 'id="newsletter-email"')).toBe(1)
    expect(count(html, 'aria-label="Subscribe"')).toBe(1)
    for (const id of ['contact-name', 'contact-email', 'contact-subject', 'contact-message']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // No validation errors or confirmations in the exported HTML.
    expect(count(flat, 'Please enter your name')).toBe(0)
    expect(count(flat, 'Please enter your email')).toBe(0)
    expect(count(flat, 'Please enter a valid email')).toBe(0)
    expect(count(flat, 'Thanks, Jane Doe!')).toBe(0)
    expect(count(flat, 'Thanks for subscribing!')).toBe(0)
  })

  it('composes the eight sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(8)
    // Gallery, Features and About carry NO id in the reference.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'service',
      'team',
      'price',
      'contact',
    ])
    // Section markers in document order.
    const markers = [
      'HairStyle is a Must try Fashion for all Occasion',
      'What We Can Do for You',
      'Upper Cutting',
      'Some Features that Made us Unique',
      'We Believe that Interior beautifies the Total Architecture',
      'Experienced Mentor Team',
      'Choose the Perfect Plan for you',
      'If you need, Just drop us a line',
      'About Us',
      'Copyright ©',
    ]
    const positions = markers.map((marker) => flat.indexOf(marker))
    expect(positions.every((position) => position >= 0)).toBe(true)
    expect([...positions].sort((a, b) => a - b)).toEqual(positions)
  })

  it('ships the reference heading structure and content', () => {
    const texts = (tag: string) =>
      [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((match) =>
        (match[1] ?? '')
          .replace(/<[^>]+>/g, '')
          .replace(/&#x27;/g, "'")
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['HairStyle is a Must try Fashion for all Occasion'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(6)
    expect(texts('h2')).toEqual([
      'What We Can Do for You',
      'Some Features that Made us Unique',
      'We Believe that Interior beautifies the Total Architecture',
      'Experienced Mentor Team',
      'Choose the Perfect Plan for you',
      'If you need, Just drop us a line',
    ])

    // 4 services + 6 features + 4 team + 3 plans + 4 contact columns +
    // 3 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(24)
    expect(texts('h3')).toEqual([
      'Beard Trimming',
      'Quality Gel Shave',
      'Effective Body Massage',
      'Stylish Hair Cutting',
      'Expert Technicians',
      'Professional Service',
      'Great Support',
      'Technical Skills',
      'Highly Recomended',
      'Positive Reviews',
      'Ethel Davis',
      'Rodney Cooper',
      'Dora Walker',
      'Lena Keller',
      'Standard',
      'Business',
      'Ultimate',
      'Visit Our Office',
      "Let's call us",
      "Let's Email Us",
      'Customer Support',
      'About Us',
      'Newsletter',
      'Follow Us',
    ])

    // Content census.
    expect(count(flat, 'Who are in extremely love with eco friendly system.')).toBe(5)
    expect(count(flat, 'Upper Cutting')).toBe(6)
    expect(count(flat, 'View More Changes')).toBe(1)
    expect(count(flat, 'See Details')).toBe(1)
    expect(count(flat, 'Play video')).toBe(1)
    expect(count(flat, 'Purchase Plan')).toBe(3)
    expect(count(flat, 'Send Message')).toBe(1)
    expect(['£199', '£399', '£499'].map((price) => count(flat, price))).toEqual([1, 1, 1])
    for (const member of ['Ethel Davis', 'Rodney Cooper', 'Dora Walker', 'Lena Keller']) {
      expect(count(flat, member)).toBe(2) // alt text + name heading
    }
    for (const service of [
      'Beard Trimming',
      'Quality Gel Shave',
      'Effective Body Massage',
      'Stylish Hair Cutting',
    ]) {
      expect(count(flat, service)).toBe(1)
    }
    for (const feature of [
      'Expert Technicians',
      'Professional Service',
      'Great Support',
      'Technical Skills',
      'Highly Recomended',
      'Positive Reviews',
    ]) {
      expect(count(flat, feature)).toBe(1)
    }
    // The four contact info columns (the two apostrophe titles ship as
    // `&#x27;` in the HTML source).
    for (const column of ['Visit Our Office', 'Customer Support']) {
      expect(count(flat, column)).toBe(1)
    }
    expect(count(flat, 'Let&#x27;s call us')).toBe(1)
    expect(count(flat, 'Let&#x27;s Email Us')).toBe(1)
    expect(count(flat, '56/8, bir uttam qazi nuruzzaman road,')).toBe(1)
    expect(count(flat, 'Phone 01: 012-6532-568-9746')).toBe(1)
    expect(count(flat, 'support@example.com')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled).
    expect(
      ['X', 'Facebook', 'Instagram'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    expect(count(flat, 'Stay update with our latest')).toBe(1)
    expect(count(flat, 'Let us be social')).toBe(1)
    expect(count(html, 'Copyright ©')).toBe(1)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5).
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, '>Component Dock<')).toBe(1)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/crewcut/, test files included.)
    // Every external link/image the page ships points at the fonts, the
    // seeded photo CDN or the marketplace footer — nothing else.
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

  it('ships the brand ramps, the Poppins font and seeded photos in the assets', () => {
    // Brand tokens from the spec, present in the built stylesheet (the CSS
    // minifier shortens #222222 → #222 and #777777 → #777).
    for (const token of [
      '#f61daf', // brand (pink)
      '#691cff', // brand-dark (purple)
      '#222', // ink
      '#777', // mist
      '#f9f9ff', // paper
      '#4cd3e3', // service icon accent (cyan)
      '#38a4ff', // service icon accent (blue)
      '#f4e700', // service icon accent (yellow)
      '#f44a40', // service icon accent (red)
    ]) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-ink:#222')
    expect(css).toContain('--color-mist:#777')
    expect(css).toMatch(/--font-sans:"Poppins"/)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(css).toContain(':where(.dark')
    // Twelve seeded photos (hero 1 + gallery 6 + about 1 + team 4), never
    // copied assets.
    expect(count(html, '<img')).toBe(12)
    expect(count(html, 'picsum.photos/seed/crewcut-')).toBe(12)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
  })
})
