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
 * scratch census script (`razor-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Razor — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template with a photo hero')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(
      count(
        html,
        'family=Barlow+Condensed:wght@500;600;700;800&family=Poppins:wght@400;500;600;700',
      ),
    ).toBe(1)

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

  it('ships exactly two client:load islands — Navbar and AppointmentForm', () => {
    expect(count(html, '<astro-island')).toBe(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2) // every island takes no props
    expect(count(html, 'component-export="default"')).toBe(2)
    // One named chunk per island (plus the shared React runtime + glyphs).
    for (const name of ['Navbar', 'AppointmentForm']) {
      expect(count(html, `/_astro/${name}.`)).toBe(1)
    }
    // SSR states: the closed drawer, the untouched form shell ship; no
    // client-only state has run.
    expect(count(flat, 'aria-expanded="false"')).toBe(1)
    expect(count(flat, 'aria-expanded="true"')).toBe(0)
    expect(count(flat, 'Toggle dark mode')).toBe(1)
    expect(count(flat, 'Open menu')).toBe(1)
    expect(count(flat, 'Close menu')).toBe(0)
    expect(count(html, 'noValidate')).toBe(1) // the appointment form shell
    expect(count(flat, 'aria-invalid="false"')).toBe(4) // service/first/last/phone
    expect(count(flat, 'aria-invalid="true"')).toBe(0)
    // No validation errors or confirmations in the exported HTML.
    expect(count(flat, 'Please select a service')).toBe(0)
    expect(count(flat, 'Please enter your first name')).toBe(0)
    expect(count(flat, 'Please enter your last name')).toBe(0)
    expect(count(flat, 'Please enter your phone number')).toBe(0)
    expect(count(flat, 'Thanks, Jane! Your appointment has been requested.')).toBe(0)
  })

  it('composes the eleven sections with the reference ids, in order', () => {
    expect(count(html, '<section')).toBe(11)
    // Counters, VideoBand and Testimonials carry NO id in the reference.
    expect([...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((match) => match[1])).toEqual([
      'home',
      'services',
      'about',
      'team',
      'gallery',
      'pricing',
      'contact',
      'blog',
    ])
    // Section markers in document order.
    const markers = [
      'Welcome to Razor',
      'Our Services',
      'A Smooth Barber Experience In Your Town',
      'Places',
      'Our Expert Team',
      'Watch Our Video Popular Hair Style',
      'Photos of Our Events',
      'Price &amp; Plans',
      'People Say About Our Barber',
      'Make An Appointment',
      'Recent Post',
      'Have a Question?',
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
          .replace(/&amp;/g, '&')
          .replace(/\s+/g, ' ')
          .trim(),
      )

    expect(html.match(/<h1[ >]/g)).toHaveLength(1)
    expect(texts('h1')).toEqual(['We Will Make Your Style of Your Dreams'])

    expect(html.match(/<h2[ >]/g)).toHaveLength(9)
    expect(texts('h2')).toEqual([
      'Our Services',
      'A Smooth Barber Experience In Your Town',
      'Our Expert Team',
      'Watch Our Video Popular Hair Style',
      'Photos of Our Events',
      'Price & Plans',
      'People Say About Our Barber',
      'Make An Appointment',
      'Recent Post',
    ])

    // 4 services + 4 team + 3 plans + 3 posts + 3 footer widgets.
    expect(html.match(/<h3[ >]/g)).toHaveLength(17)
    expect(texts('h3')).toEqual([
      'Hair Styles',
      'Beard Trim',
      'Hot Shave',
      'Hair Shampoo',
      'James Edison',
      'Roger Scott',
      'David Moore',
      'Leo Carter',
      'Basic',
      'Standard',
      'Premium',
      'Beginners Guide to Hair Styling',
      '5 Beard Care Tips from Our Barbers',
      'Choosing the Right Haircut for Your Face',
      'Explore',
      'Info',
      'Have a Question?',
    ])

    // Content census (every count measured against the real dist/).
    expect(count(flat, 'Learn More About Us')).toBe(1)
    expect(count(flat, 'Make an Appointment')).toBe(1) // the about pill (case-sensitive)
    expect(count(flat, 'Get Started')).toBe(3)
    // The form submit button + the footer Info link share this exact label.
    expect(count(flat, 'Make Appointment')).toBe(2)
    expect(count(flat, 'Play video')).toBe(1)
    expect(['$78', '$88', '$98'].map((price) => count(flat, price))).toEqual([1, 1, 1])
    for (const member of ['James Edison', 'Roger Scott', 'David Moore', 'Leo Carter']) {
      // alt text + name heading (Roger Scott also carries a testimonial
      // figcaption, which is why he reads 3).
      expect(count(flat, member)).toBe(member === 'Roger Scott' ? 3 : 2)
    }
    // Service titles: alt text + heading each (the option list spells
    // "Hair Style" singular, so it never matches "Hair Styles"; "Beard
    // Trim" and "Hair Shampoo" additionally appear in the plan lists and
    // twice per <option> — value + text).
    expect(count(flat, 'Hair Styles')).toBe(2)
    expect(count(flat, 'Hot Shave')).toBe(2)
    expect(count(flat, 'Beard Trim')).toBe(7)
    expect(count(flat, 'Hair Shampoo')).toBe(5)
    // Counter labels: "Events" and "Photos" also occur in the gallery
    // heading "Photos of Our Events".
    expect(count(flat, 'Places')).toBe(1)
    expect(count(flat, 'Speakers')).toBe(1)
    expect(count(flat, 'Events')).toBe(2)
    expect(count(flat, 'Photos')).toBe(2)
    for (const plan of ['Basic', 'Standard', 'Premium']) {
      expect(count(flat, plan)).toBe(1)
    }
    // The hours row inside the appointment island.
    expect(count(flat, 'Mon – Sat: 9:00 – 20:00')).toBe(1)
    expect(count(flat, 'Sunday: Closed')).toBe(1)
    expect(count(flat, '+1 234 567 890')).toBe(1)
    // Footer contact column.
    expect(count(flat, '203 Fake St. Mountain View, San Francisco, California, USA')).toBe(1)
    expect(count(flat, '+2 392 3929 210')).toBe(1)
    expect(count(flat, 'info@yourdomain.com')).toBe(1)
    // Footer social roundels (inline brand paths, aria-labelled).
    expect(
      ['X', 'Facebook', 'Instagram'].map((label) => count(html, `aria-label="${label}"`)),
    ).toEqual([1, 1, 1])
    expect(count(flat, 'Have a Question?')).toBe(1)
    expect(count(flat, 'Copyright ©')).toBe(1)
    expect(count(flat, 'made with ♥ by')).toBe(1)
  })

  it('carries the Component Dock credit and no provenance', () => {
    // Component Dock credit (AGENTS.md rule 5).
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(html, 'Component Dock')).toBe(1)
    // (Provenance is swept outside the test files — no literal source-site
    // name may appear ANYWHERE under apps/razor/, test files included.)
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

  it('ships the brand ramps, the fonts and seeded photos in the assets', () => {
    // Brand tokens from the spec, present in the built stylesheet (the CSS
    // minifier shortens #777777 → #777).
    for (const token of [
      '#bf925b', // brand (gold)
      '#9a7340', // brand-dark
      '#090601', // ink
      '#777', // mist
      '#ebe8de', // paper
    ]) {
      expect(css).toContain(token)
    }
    expect(css).toContain('--color-ink:#090601')
    expect(css).toContain('--color-mist:#777')
    expect(css).toMatch(/--font-sans:"Poppins"/)
    expect(css).toMatch(/--font-display:"Barlow Condensed"/)
    // Class-based dark variant compiled in (toggled by the Navbar island).
    expect(css).toContain(':where(.dark')
    // Twenty-two seeded photos (hero 1 + services 4 + about 1 + counters 1
    // + team 4 + video 1 + gallery 6 + appointment 1 + blog 3), never
    // copied assets.
    expect(count(html, '<img')).toBe(22)
    expect(count(html, 'picsum.photos/seed/razor-')).toBe(22)
    expect(count(html, 'src="/')).toBe(0) // no local asset imports
  })
})
