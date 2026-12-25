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
 * Every assertion below was measured against the real `dist/` output with
 * scratch census scripts (`medora-census.mjs` + `medora-census2.mjs`)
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
  /** `<body …>`…`</body>` markup slice — for tag-count assertions */
  let bodyHtml = ''
  /** whitespace-normalised copy — for prose + attribute assertions */
  let flat = ''
  /** tag-stripped body text — for prose assertions */
  let text = ''
  let css = ''

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    bodyHtml = html.slice(html.indexOf('<body'), html.indexOf('</body>'))
    flat = html.replace(/\s+/g, ' ')
    const body = flat.slice(flat.indexOf('<body'))
    text = body
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&ldquo;/g, '"')
      .replace(/&rdquo;/g, '"')
      .replace(/\s+/g, ' ')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
  }, 240_000)

  it('exports a default-state document with the template title, description and landmarks', () => {
    // The page ships the reference's default state: light. There is no dark
    // toggle in this design, so there is no head theme script and no
    // storage read; the island loader + runtime polyfill are the only
    // inline scripts.
    expect(html).toContain('<html lang="en">')
    expect(html).not.toMatch(/<html[^>]*class="dark"/)
    expect(count(html, '<title>Medora — Medical Clinic Template</title>')).toBe(1)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(
      count(
        html,
        'Medora — a free medical clinic website template with a utility bar, sticky header, hero, quick-access tiles, departments, doctors, facilities, appointment form, and footer, built with Astro, Tailwind CSS, and TypeScript.',
      ),
    ).toBe(1)
    // No Google Fonts request — the reference uses a system sans stack.
    expect(count(html, 'fonts.googleapis.com')).toBe(0)
    expect(count(html, 'fonts.gstatic.com')).toBe(0)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    expect(count(html, '<nav')).toBe(3) // island Primary + the two footer navs
    expect(count(html, 'aria-label="Primary"')).toBe(1)

    expect(count(html, '<script')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)

    expect(
      count(html, '<body class="flex min-h-screen flex-col bg-white font-sans text-ink">'),
    ).toBe(1)
  })

  it('ships exactly two client:load islands in their SSR default state', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, '</astro-island>')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // neither island takes props
    expect(count(html, 'component-export="default"')).toBe(2)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Navbar&quot;')).toBe(1)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;AppointmentForm&quot;')).toBe(1)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/AppointmentForm.')).toBe(1)

    // Navbar SSR default: drawer closed (no aria-expanded in this design —
    // the reference's button is label-only).
    expect(count(html, 'aria-expanded="false"')).toBe(0)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0)
    expect(count(html, 'aria-label="Mobile menu"')).toBe(0)

    // AppointmentForm SSR default: the untouched form, no confirmation.
    expect(count(html, '<form')).toBe(1)
    expect(count(html, 'noValidate')).toBe(1)
    expect(count(html, '<input')).toBe(4) // the utility search + 3 form fields
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<textarea')).toBe(1)
    expect(count(html, '<label')).toBe(6) // the utility search label + 5 fields
    expect(count(html, 'sr-only')).toBe(6)
    expect(count(html, '<option')).toBe(7) // placeholder + six departments
    expect(count(html, 'selected=""')).toBe(1)
    expect(count(html, 'aria-invalid="false"')).toBe(5)
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'aria-current="page"')).toBe(1)
    expect(
      count(
        html,
        '<button type="submit" class="inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-12 px-6 text-base w-full sm:w-auto">',
      ),
    ).toBe(1)
  })

  it('lays the bands out in the reference order with the reference section ids', () => {
    expect(count(html, '<section')).toBe(7)
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'home',
      'about',
      'departments',
      'doctors',
      'facilities',
      'appointment',
    ])
    // The quick-access band carries an aria-label instead of an id, as in
    // the reference.
    expect(count(html, '<section aria-label="Quick access"')).toBe(1)

    const markers = [
      'Emergency Line (+1) 555-0199-005',
      'Quality Care',
      'The Backbone of Our Clinic',
      'Welcome to Medora Clinic',
      'Our Departments',
      'Meet Our Doctors',
      'Modern Medical Facilities',
      'Clinic Information',
      'More templates at',
    ]
    let previous = -1
    for (const marker of markers) {
      const position = flat.indexOf(marker)
      expect(position, `marker "${marker}" should appear after the previous one`).toBeGreaterThan(
        previous,
      )
      previous = position
    }

    expect([...flat.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1])).toEqual([
      'Top utility bar',
      'Primary',
      'Open menu',
      'Hero',
      'Quick access',
      'About',
      'Departments',
      'Doctors',
      'Facilities',
      'Appointment',
      'Facebook',
      'X',
      'Instagram',
      'LinkedIn',
      'Quick links',
      'Departments',
    ])

    expect(count(text, 'Quality Care')).toBe(1)
  })

  it('ships the reference copy, seeded photos and the anchor map', () => {
    expect(count(text, 'Your Health Is Our Priority.')).toBe(1)
    expect(count(text, 'Learn More')).toBe(1)
    expect(count(text, 'Fees & Insurance')).toBe(1)
    expect(count(text, 'Welcome to Medora Clinic')).toBe(1)
    expect(count(text, 'Our Departments')).toBe(1)
    expect(count(text, 'Meet Our Doctors')).toBe(1)
    expect(count(text, 'Modern Medical Facilities')).toBe(1)
    expect(count(text, 'Schedule a Visit')).toBe(1)
    expect(count(text, 'Request an Appointment')).toBe(3) // utility link + h2 + tile
    expect(count(text, 'Request Appointment')).toBe(1) // the submit button
    expect(count(text, 'Select Department')).toBe(1)
    expect(count(text, 'Clinic Information')).toBe(1)
    expect(count(text, 'Dr. Emily Carter')).toBe(1)
    expect(count(text, '123 Wellness Avenue, Medical District, Springfield')).toBe(1)
    expect(count(text, 'Mon–Sat: 8:00 AM – 8:00 PM')).toBe(2) // appointment + footer
    expect(count(html, 'href="tel:+155****9005"')).toBe(2)
    expect(count(html, 'href="mailto:hello@medora.clinic"')).toBe(2)

    // The reference's apostrophe ships raw (Astro does not escape it here).
    expect(count(html, "We've")).toBe(1)
    expect(count(html, '&#39;ve')).toBe(0)

    expect(count(html, '<img')).toBe(7)
    expect(count(html, 'picsum.photos/seed/medora-')).toBe(7)
    expect([...html.matchAll(/picsum\.photos\/seed\/medora-[a-z0-9-]+/g)].map((m) => m[0])).toEqual(
      [
        'picsum.photos/seed/medora-hero',
        'picsum.photos/seed/medora-clinic',
        'picsum.photos/seed/medora-doctor-1',
        'picsum.photos/seed/medora-doctor-2',
        'picsum.photos/seed/medora-doctor-3',
        'picsum.photos/seed/medora-doctor-4',
        'picsum.photos/seed/medora-facility',
      ],
    )
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference ships none
    expect(count(html, 'rel="preload"')).toBe(0)

    expect(count(bodyHtml, '<h1')).toBe(1)
    expect(count(bodyHtml, '<h2')).toBe(5)
    expect(count(bodyHtml, '<h3')).toBe(15)

    const hrefs: Record<string, number> = {}
    for (const match of flat.matchAll(/href="([^"]+)"/g)) {
      const href = match[1]!
      if (href.startsWith('/_astro/')) continue // hashed asset, not a page anchor
      hrefs[href] = (hrefs[href] ?? 0) + 1
    }
    expect(hrefs).toEqual({
      '#home': 8,
      '#about': 2,
      '#departments': 11,
      '#doctors': 3,
      '#appointment': 5,
      'tel:+155****9005': 2,
      'mailto:hello@medora.clinic': 2,
      'https://www.componentdock.com/': 1,
    })
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'href="/"')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)

    // Component Dock credit with the reference's space before the link.
    expect(count(html, 'More templates at <a')).toBe(1)
    expect(count(html, 'at<a')).toBe(0)
    expect(count(text, 'Component Dock')).toBe(1)
    expect(count(text, 'Medora. All rights reserved.')).toBe(1)
  })

  it('ships the reference icon geometry and entity profile', () => {
    const body = flat.slice(flat.indexOf('<body'))
    expect(count(body, '<svg')).toBe(25)
    expect(count(body, '<path')).toBe(53)
    expect(count(body, '<circle')).toBe(10)
    expect(count(body, '<rect')).toBe(3)
    expect(count(html, 'fill="currentColor"')).toBe(4) // the four social marks

    expect(count(html, '&amp;')).toBe(1) // "Fees &amp; Insurance"
    expect(count(html, '&quot;')).toBe(12) // the two islands' opts JSON
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&apos;')).toBe(0)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&ldquo;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(0) // no font request ships
  })

  it('compiles the reference palette into the built stylesheet', () => {
    expect(css.length).toBeGreaterThan(20_000)
    expect(count(css, '#1a73e8')).toBeGreaterThanOrEqual(1) // brand blue
    expect(count(css, '#1464cc')).toBeGreaterThanOrEqual(1) // accent hover
    expect(count(css, '#111827')).toBeGreaterThanOrEqual(1) // ink
    expect(count(css, '#374151')).toBeGreaterThanOrEqual(1) // body
    expect(count(css, '#4b5563')).toBeGreaterThanOrEqual(1) // mist
    expect(count(css, '#f5f6f7')).toBeGreaterThanOrEqual(1) // paper
    expect(count(css, '#0f1b2d')).toBeGreaterThanOrEqual(1) // charcoal footer
    // The quick-access gradient stops.
    expect(count(css, '#0c65ae')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#3a9ef3')).toBeGreaterThanOrEqual(1)
    expect(count(css, '#6cb4f2')).toBeGreaterThanOrEqual(1)
    // System sans stack, no Google Font, no shared indigo.
    expect(count(css, 'ui-sans-serif')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'Inter')).toBe(0)
    expect(count(css, '#6366f1')).toBe(0)
    // The class-based dark variant is compiled (the shared ui components
    // register `dark:` utilities) but nothing in the page toggles it.
    expect(count(css, ':where(.dark')).toBe(16)
  })
})
