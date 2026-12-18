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
 * scratch census scripts before this file was written.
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

  it('exports a light static page with the template title, description and landmarks', () => {
    // The design ships light by default (the reference is a light theme
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Kreativ — Creative Agency Template</title>')
    expect(
      count(
        flat,
        'Kreativ — a bold creative agency template. Services, selected work, client testimonials and a project form.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, awards, services, work, testimonials, contact.
    expect(html.match(/<section/g)).toHaveLength(6)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // services, work (overlay + always-visible label per card), testimonials
    // intro, contact intro — services 4 + work 6 + contact 4.
    expect(html.match(/<h2/g)).toHaveLength(4)
    expect(html.match(/<h3/g)).toHaveLength(14)
    // The footer's three column titles.
    expect(html.match(/<h4/g)).toHaveLength(3)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The navbar's single <nav> — the reference's footer columns are plain
    // lists and the mobile menu is a div, not a nav.
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main"')).toBe(1)
    // Services feature lists (4) + footer socials + three footer columns.
    expect(html.match(/<ul/g)).toHaveLength(8)
    expect(html.match(/<li[ >]/g)).toHaveLength(31)
    // Three testimonial figures, each with its own blockquote.
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<blockquote/g)).toHaveLength(3)
    // Three project images + three testimonial avatars, all lazy.
    expect(html.match(/<img/g)).toHaveLength(6)
    expect(count(html, 'src="https://picsum.photos/')).toBe(6)
    expect(count(html, 'loading="lazy"')).toBe(6)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    // One Google family in one stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Inter:wght@400;500;600;700;800')).toBe(1)
    // Skip link + main landmark.
    expect(count(tight, 'Skip to main content')).toBe(1)
    expect(count(html, 'id="main"')).toBe(1)
    // Section ids the reference defines — plus the two DANGLING anchors it
    // links (#home, #about have no target element; reproduced 1:1).
    for (const id of ['contact', 'services', 'work', 'mobile-menu']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'id="home"')).toBe(0)
    expect(count(html, 'id="about"')).toBe(0)
    // Anchor census (navbar desktop + mobile menu + footer columns):
    // #home = 4 (navbar + footer wordmarks, Privacy, Terms), #work = 8
    // (navbar ×2 + hero CTA + View All + 3 cards + footer Navigation),
    // #services = 7 (navbar ×2 + footer Navigation + 4 footer services),
    // #about = 3 (dangling), #contact = 10 (navbar ×2 + navbar CTA +
    // hero secondary + 4 Learn More + footer Navigation), #main = 1.
    expect(count(html, 'href="#home"')).toBe(4)
    expect(count(html, 'href="#work"')).toBe(8)
    expect(count(html, 'href="#services"')).toBe(7)
    expect(count(html, 'href="#about"')).toBe(3)
    expect(count(html, 'href="#contact"')).toBe(10)
    expect(count(html, 'href="#main"')).toBe(1)
    // Four external socials in the Contact island + four in the footer.
    expect(count(html, 'target="_blank"')).toBe(8)
    expect(count(html, 'href="mailto:')).toBe(2)
    expect(count(html, 'href="tel:')).toBe(2)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // The credit's space ships (the {' '} expression before <a>).
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
  })

  it('renders the navbar island with the wordmark, links and closed dark toggle', () => {
    // Both wordmarks sit inside a <span> (header + footer brand block).
    expect(count(tight, '>Kreativ</span>')).toBe(2)
    expect(count(html, 'aria-label="Kreativ home"')).toBe(1)
    // Each nav label ships three times: desktop link, mobile link and the
    // footer's Navigation column (the footer's Services COLUMN is an h4
    // plus four different service links).
    expect(count(tight, '>Work</a>')).toBe(3)
    expect(count(tight, '>Services</a>')).toBe(3)
    expect(count(tight, '>About</a>')).toBe(3)
    expect(count(tight, '>Contact</a>')).toBe(3)
    // "Start a Project": navbar desktop + mobile + hero secondary.
    expect(count(tight, '>Start a Project</a>')).toBe(3)
    expect(count(flat, 'Start a Project')).toBe(3)
    // The island SSR starts in light mode (toggle offers the dark switch)
    // and ships the Moon glyph; the Sun never ships.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Switch to light mode"')).toBe(0)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'd="M12 2v2"')).toBe(0)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // The hamburger ships closed: Menu geometry, no X geometry, one
    // aria-expanded="false" and the always-present hidden mobile menu.
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(
      count(
        html,
        'id="mobile-menu" class="border-t border-gray-200 bg-white px-4 py-6 dark:border-gray-800 dark:bg-gray-950 lg:hidden hidden"',
      ),
    ).toBe(1)
    // The Sparkles tile geometry ships 3× (navbar + services Brand
    // Identity card + footer brand).
    expect(count(html, 'd="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558')).toBe(3)
    // The fixed blurred header and the body wrapper classes.
    expect(count(html, 'fixed left-0 right-0 top-0 z-50 bg-white/95')).toBe(1)
    expect(count(html, 'min-h-screen bg-white font-sans text-gray-900')).toBe(1)
    expect(count(html, 'sr-only focus:not-sr-only')).toBe(1)
    expect(count(html, 'hidden items-center gap-8 lg:flex')).toBe(1)
    expect(count(html, 'lg:inline-flex')).toBe(1)
  })

  it('renders the static hero with the badge, the h1, both CTAs, the stats and the blobs', () => {
    expect(count(flat, 'Award-Winning Creative Agency')).toBe(1)
    expect(count(html, 'animate-ping')).toBe(1)
    // The h1 keeps the reference's span split with plain spaces.
    expect(
      count(flat, 'We Create <span class="text-gradient">Bold Digital</span> Experiences'),
    ).toBe(1)
    // The subtext also ships as the footer blurb — twice globally.
    expect(
      count(flat, 'We craft bold digital experiences that captivate audiences and drive results.'),
    ).toBe(2)
    expect(count(flat, 'View Our Work')).toBe(1)
    expect(count(tight, '>View Our Work<')).toBe(1)
    // "Scroll" label — the hero's only occurrence.
    expect(count(tight, '>Scroll</span>')).toBe(1)
    // The four hero stats (the only elements that tight-match these).
    expect(count(tight, '>150+<')).toBe(1)
    expect(count(tight, '>50+<')).toBe(1)
    expect(count(tight, '>12<')).toBe(1)
    expect(count(tight, '>8<')).toBe(1)
    expect(count(flat, 'Projects Delivered')).toBe(1)
    expect(count(flat, 'Happy Clients')).toBe(1)
    // Both glow blobs + the ArrowRight geometry (hero CTA + View All).
    expect(count(html, 'blur-[128px]')).toBe(2)
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    // The scroll chevron (the page's only animate-bounce).
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(1)
    expect(count(html, 'animate-bounce')).toBe(1)
    // The fuchsia→orange gradient tile appears on the navbar, the footer
    // brand and the four service cards.
    expect(count(html, 'bg-gradient-to-br from-primary-500 to-accent-500')).toBe(6)
  })

  it('renders the awards strip with the four entries and years', () => {
    for (const award of [
      'Awwwards Site of the Day',
      'CSS Design Awards',
      'FWA of the Month',
      'Webby Awards Honoree',
    ]) {
      expect(count(flat, award)).toBe(1)
    }
    expect(count(tight, '>2024<')).toBe(2)
    expect(count(tight, '>2023<')).toBe(2)
    expect(count(html, 'border-y border-gray-200')).toBe(1)
  })

  it('renders the services band with four cards and their lucide geometries', () => {
    expect(count(tight, '>What We Do</h2>')).toBe(1)
    expect(
      count(
        flat,
        'We offer a full range of creative services to help your business stand out and succeed in the digital world.',
      ),
    ).toBe(1)
    for (const title of ['Web Design', 'Mobile Apps', 'Brand Identity', 'Digital Marketing']) {
      expect(count(tight, `>${title}</h3>`)).toBe(1)
    }
    // Four "Learn More" links (all → #contact).
    expect(count(flat, 'Learn More')).toBe(4)
    expect(count(tight, '>Learn More</a>')).toBe(4)
    // Palette path + its four currentColor dots (r ships as "0.5").
    expect(
      count(
        html,
        'd="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"',
      ),
    ).toBe(1)
    expect(count(html, 'cx="13.5" cy="6.5" r="0.5" fill="currentColor"')).toBe(1)
    expect(count(html, 'cx="8.5" cy="7.5" r="0.5" fill="currentColor"')).toBe(1)
    // Smartphone rect + Megaphone body + the Check glyph ×16.
    expect(count(html, '<rect x="5" y="2" width="14" height="20" rx="2"')).toBe(1)
    expect(count(html, 'd="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12')).toBe(1)
    expect(count(html, 'd="M20 6 9 17l-5-5"')).toBe(16)
    // Ampersands in the feature copy ship HTML-escaped (.astro text).
    expect(count(flat, 'iOS &amp; Android')).toBe(1)
    expect(count(flat, 'Analytics &amp; Reporting')).toBe(1)
  })

  it('renders the work band with three seeded project cards', () => {
    expect(count(tight, '>Selected Work</h2>')).toBe(1)
    expect(
      count(
        flat,
        'A showcase of our best projects across branding, web design, and digital experiences.',
      ),
    ).toBe(1)
    expect(count(flat, 'View All Projects')).toBe(1)
    // Each title ships 3× (img alt + overlay h3 + label h3).
    for (const title of ['Nova Fintech Rebrand', 'Mindful Wellness App', 'Urban Eats Platform']) {
      expect(count(flat, title)).toBe(3)
      expect(count(tight, `>${title}</h3>`)).toBe(2)
    }
    // Category tags ship twice per card (overlay + label).
    expect(count(tight, '>Branding</span>')).toBe(2)
    expect(count(flat, 'Branding')).toBe(2)
    for (const seed of ['kreativ-1', 'kreativ-2', 'kreativ-3']) {
      expect(count(html, `seed/${seed}/800/600`)).toBe(1)
    }
    expect(count(html, 'line-clamp-2')).toBe(3)
  })

  it('renders the testimonials band with the three quote cards', () => {
    expect(count(tight, '>What Clients Say</h2>')).toBe(1)
    // The .astro intro keeps plain apostrophes (literal text).
    expect(
      count(
        flat,
        "Don't just take our word for it. Here's what our clients have to say about working with us.",
      ),
    ).toBe(1)
    // Each name ships twice (figcaption + avatar alt).
    for (const name of ['David Kim', 'Lisa Thompson', 'Michael Torres']) {
      expect(count(flat, name)).toBe(2)
    }
    expect(count(flat, 'CEO, Nova Financial')).toBe(1)
    expect(count(flat, 'Founder, Mindful Inc.')).toBe(1)
    expect(count(flat, 'Marketing Director, Urban Eats')).toBe(1)
    // The island-adjacent quotes come from JS expressions, so Astro escapes
    // their delimiters and internal apostrophes.
    expect(count(flat, '&quot;Pixel Studio transformed our brand completely')).toBe(1)
    expect(count(flat, '&quot;Working with Pixel Studio was a game-changer')).toBe(1)
    expect(count(flat, '&quot;The team at Pixel Studio exceeded all expectations')).toBe(1)
    expect(count(flat, 'didn&#39;t just design a logo')).toBe(1)
    // Three seeded avatars.
    for (const seed of ['kreativ-avatar-1', 'kreativ-avatar-2', 'kreativ-avatar-3']) {
      expect(count(html, `seed/${seed}/100/100`)).toBe(1)
    }
  })

  it('renders the contact island in its empty state with the four info blocks', () => {
    // React-island SSR escapes the apostrophe in the heading.
    expect(count(tight, '>Let&#x27;s Work Together</h2>')).toBe(1)
    expect(count(flat, 'Have a project in mind?')).toBe(1)
    for (const block of ['Email Us', 'Call Us', 'Visit Us', 'Follow Us']) {
      expect(count(flat, block)).toBe(1)
    }
    // Contact details: email 4× (island href + text, footer href + text),
    // phone and address 2× each.
    expect(count(flat, 'hello@kreativ.studio')).toBe(4)
    expect(count(flat, '(555) 987-6543')).toBe(2)
    expect(count(flat, '456 Creative Ave, Suite 200')).toBe(2)
    expect(count(flat, 'Los Angeles, CA 90028')).toBe(2)
    // The island SSRs the EMPTY form: no status panel, no alerts.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    expect(count(flat, 'Message sent successfully!')).toBe(0)
    // 3 text inputs + 2 selects (11 options: 5 services + 4 budgets +
    // 2 placeholders) + 1 textarea.
    expect(html.match(/<input/g)).toHaveLength(3)
    expect(html.match(/<select/g)).toHaveLength(2)
    expect(html.match(/<textarea/g)).toHaveLength(1)
    expect(html.match(/<option/g)).toHaveLength(11)
    expect(count(flat, 'Send Message')).toBe(1)
    expect(count(html, 'Send Message</button>')).toBe(1)
    // The submit Button's class set, resolved by the real tailwind-merge
    // (shared Button base + the island's className).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm mt-8 w-full rounded-full py-4 sm:w-auto',
      ),
    ).toBe(1)
    // Info-block geometry: Mail rect, Phone path, MapPin circle, Users
    // circle, Send paths — one each inside the island.
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(1)
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(1)
    expect(count(html, '<circle cx="9" cy="7" r="4"')).toBe(1)
    expect(count(html, 'd="M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1)
    // Four social links per block — each label and brand path ships twice
    // (island + footer).
    for (const label of ['Twitter', 'Instagram', 'LinkedIn', 'Dribbble']) {
      expect(count(html, `aria-label="${label}"`)).toBe(2)
    }
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406')).toBe(2)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012')).toBe(2)
    expect(count(html, 'd="M20.447 20.452h-3.554')).toBe(2)
    expect(count(html, 'd="M12 24C5.385 24 0 18.615')).toBe(2)
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    // The brand blurb ships twice (hero subtext + footer).
    expect(
      count(flat, 'We craft bold digital experiences that captivate audiences and drive results.'),
    ).toBe(2)
    for (const title of ['Navigation', 'Services', 'Contact']) {
      expect(count(tight, `>${title}</h4>`)).toBe(1)
    }
    // Twelve column links: Navigation 4 (→#work/#services/#about/#contact)
    // + Services 4 (→#services) + Contact 3 (mailto/tel/address).
    expect(count(tight, '>Work</a>')).toBe(3)
    expect(count(flat, '© 2026 Kreativ. All rights reserved.')).toBe(1)
    expect(count(tight, '>Privacy Policy</a>')).toBe(1)
    expect(count(tight, '>Terms of Service</a>')).toBe(1)
  })

  it('ships exactly two React islands', () => {
    // Navbar (mobile menu + dark flip) and Contact (form validation) are
    // the only client:load islands; every other band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'ssr client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
  })

  it('generates the fuchsia + orange tokens, Inter stack and dark variants', () => {
    expect(css).not.toBe('')
    // The full fuchsia primary ramp (redeclared over the shared indigo).
    for (const hex of [
      '#fdf4ff',
      '#fae8ff',
      '#f5d0fe',
      '#f0abfc',
      '#e879f9',
      '#d946ef',
      '#c026d3',
      '#a21caf',
      '#86198f',
      '#701a75',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The full orange accent ramp (gradient end stop + glow blob).
    for (const hex of [
      '#fff7ed',
      '#ffedd5',
      '#fed7aa',
      '#fdba74',
      '#fb923c',
      '#f97316',
      '#ea580c',
      '#c2410c',
      '#9a3412',
      '#7c2d12',
    ]) {
      expect(hasHex(css, hex)).toBe(true)
    }
    // The shared indigo scale must NOT ship — this design's primary IS
    // fuchsia (the app @theme overrides every shared primary key).
    expect(css).not.toContain('#6366f1')
    expect(css).not.toContain('#4f46e5')
    expect(css).not.toContain('#eef2ff')
    // The gradient headline utility ships with its fuchsia→orange fill.
    expect(css).toContain('.text-gradient{')
    expect(css).toContain('linear-gradient(90deg,#d946ef,#f97316)')
    // The design's own typeface (lightningcss normalises the quotes).
    expect(css).toMatch(/--font-sans:\s*"?Inter/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
