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

/** Count occurrences in a haystack. */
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
  /** the navbar island's SSR output (header … main) */
  let navbar = ''
  let hero = ''
  let about = ''
  let skills = ''
  let projects = ''
  let experience = ''
  let testimonials = ''
  let faq = ''
  let contact = ''
  let footer = ''

  const slice = (from: string, to?: string) => {
    const start = html.indexOf(`id="${from}"`)
    const end = to ? html.indexOf(`id="${to}"`) : html.indexOf('</main>')
    return html.slice(start, end)
  }

  beforeAll(() => {
    buildOnce()
    html = readFileSync(distHtml, 'utf8')
    flat = html.replace(/\s+/g, ' ')
    tight = flat.replace(/> +/g, '>').replace(/ +<\//g, '</')
    const assetsDir = path.join(appDir, 'dist', '_astro')
    const styles = readdirSync(assetsDir).filter((file) => file.endsWith('.css'))
    css = styles.map((file) => readFileSync(path.join(assetsDir, file), 'utf8')).join('\n')
    navbar = html.slice(html.indexOf('<header'), html.indexOf('<main'))
    hero = slice('home', 'about')
    about = slice('about', 'skills')
    skills = slice('skills', 'projects')
    projects = slice('projects', 'experience')
    experience = slice('experience', 'testimonials')
    testimonials = slice('testimonials', 'faq')
    faq = slice('faq', 'contact')
    contact = slice('contact')
    footer = html.slice(html.indexOf('<footer'))
  }, 240_000)

  it('exports a light static page with the template title, description and landmarks', () => {
    // The design ships light by default (the reference is a light theme
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Arlo — Portfolio Template</title>')
    expect(
      count(
        flat,
        'Arlo — a personal portfolio template for developers and designers. About, expertise, featured work, career journey and contact.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, about, skills, projects, experience, testimonials, faq, contact.
    expect(html.match(/<section/g)).toHaveLength(8)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // about, skills, projects, experience, testimonials, faq, contact.
    expect(html.match(/<h2/g)).toHaveLength(7)
    // expertise 3 + projects 4 + experience 4 + footer columns 3.
    expect(html.match(/<h3/g)).toHaveLength(14)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the mobile menu (always in the DOM, hidden on
    // `md:` — exactly like the React reference; the footer has no navs).
    expect(html.match(/<nav/g)).toHaveLength(2)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
    expect(count(html, 'aria-label="Mobile"')).toBe(1)
    // Landmark/list censuses measured from the real dist.
    expect(html.match(/<ul/g)).toHaveLength(6)
    expect(html.match(/<ol/g)).toHaveLength(1)
    // 26 real list items (5 mobile + 2 contact + 3 socials + 12 footer +
    // 4 timeline); the plain `<li` pattern would also catch `<link` and
    // the two `<line` glyphs, so it is anchored.
    expect(html.match(/<li[ >]/g)).toHaveLength(26)
    expect(html.match(/<article/g)).toHaveLength(4)
    expect(html.match(/<figure/g)).toHaveLength(3)
    expect(html.match(/<form/g)).toHaveLength(1)
    // Section ids from the reference's anchor map.
    for (const id of [
      'home',
      'about',
      'skills',
      'projects',
      'experience',
      'testimonials',
      'faq',
      'contact',
    ]) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census (the mobile menu ships its five links even while
    // hidden): navbar wordmark + footer wordmark + 12 footer column links
    // = 14 for #home; every navbar link also ships once in the mobile
    // menu, plus the hero's two CTAs on #projects / #contact. The
    // testimonials and faq sections have no inbound anchor.
    expect(count(html, 'href="#home"')).toBe(14)
    expect(count(html, 'href="#about"')).toBe(2)
    expect(count(html, 'href="#skills"')).toBe(2)
    expect(count(html, 'href="#projects"')).toBe(3)
    expect(count(html, 'href="#experience"')).toBe(2)
    expect(count(html, 'href="#contact"')).toBe(3)
    expect(count(html, 'href="#testimonials"')).toBe(0)
    expect(count(html, 'href="#faq"')).toBe(0)
    // Component Dock credit (the `{' '}` expression keeps the exact space).
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    // Inter + Space Grotesk in one Google Fonts stylesheet + both
    // preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(
      count(html, 'family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700'),
    ).toBe(1)
  })

  it('renders the navbar island with the wordmark, links, hidden mobile menu and closed state', () => {
    // Header wordmark (nested span inside the anchor) + footer wordmark.
    expect(count(tight, '>Arlo</span>')).toBe(1)
    expect(count(tight, '>Arlo</a>')).toBe(1)
    // Every navbar link also ships in the always-present mobile menu;
    // About / Skills / Projects / Experience each repeat once more in the
    // footer's Explore column (Contact does not — the footer column
    // heading is `>Contact<`, not `</a>`).
    expect(count(tight, '>About</a>')).toBe(3)
    expect(count(tight, '>Skills</a>')).toBe(3)
    expect(count(tight, '>Projects</a>')).toBe(3)
    expect(count(tight, '>Experience</a>')).toBe(3)
    expect(count(tight, '>Contact</a>')).toBe(2)
    // The mobile menu ships in the SSR output, hidden (`md:hidden` on the
    // nav and on the hamburger).
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'md:hidden')).toBe(2)
    // The closed menu keeps `hidden` alongside the responsive variant.
    expect(count(navbar, 'class="md:hidden hidden"')).toBe(1)
    // The island SSR starts in light mode (toggle offers the dark switch),
    // carries the Moon glyph, the hamburger, and ships the menu closed.
    expect(count(navbar, 'aria-label="Switch to dark mode"')).toBe(1)
    expect(count(navbar, 'aria-label="Switch to light mode"')).toBe(0)
    expect(count(navbar, 'M20.985 12.486a9 9 0 1 1-9.473-9.472')).toBe(1)
    expect(count(navbar, 'aria-label="Open menu"')).toBe(1)
    expect(count(navbar, 'aria-label="Close menu"')).toBe(0)
    expect(count(navbar, 'd="M4 5h16"')).toBe(1)
    expect(count(navbar, 'd="M18 6 6 18"')).toBe(0)
    // The yellow "A" tile on the wordmark.
    expect(count(navbar, 'rounded-full bg-primary-400')).toBe(1)
    // Hamburger closed (aria-expanded="false") + three collapsed FAQ
    // panels ship false; the first FAQ panel ships true.
    expect(count(html, 'aria-expanded="true"')).toBe(1)
    expect(count(html, 'aria-expanded="false"')).toBe(4)
  })

  it('renders the static hero with the h1, blurb and both CTAs', () => {
    expect(count(flat, "Hello, I'm Arlo")).toBe(1)
    expect(count(flat, 'I design &amp; build digital experiences')).toBe(1)
    expect(
      count(
        flat,
        "I'm a full-stack developer and designer who turns ideas into fast, accessible, beautiful products — from first sketch to production.",
      ),
    ).toBe(1)
    expect(count(hero, 'View My Work')).toBe(1)
    expect(count(hero, "Let's Talk")).toBe(1)
    // Both resolved ButtonLink class sets (hero primary + hero outline,
    // via the real tailwind-merge). The primary set also prefixes the
    // contact CTA (`… text-sm w-full`), hence the global count of 2.
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm',
      ),
    ).toBe(2)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 px-4 text-sm',
      ),
    ).toBe(1)
    // lucide ArrowRight (two paths).
    expect(count(hero, 'd="M5 12h14"')).toBe(1)
    expect(count(hero, 'd="m12 5 7 7-7 7"')).toBe(1)
  })

  it('renders the about and expertise bands', () => {
    expect(count(about, '>About Me<')).toBe(1)
    expect(count(about, 'over 8 years of experience')).toBe(1)
    expect(count(about, 'clean, maintainable code')).toBe(1)

    expect(count(skills, '>My Expertise<')).toBe(1)
    expect(count(skills, 'A versatile skill set spanning frontend development')).toBe(1)
    for (const title of ['Frontend', 'Backend', 'Design']) {
      expect(count(skills, `>${title}</h3>`)).toBe(1)
    }
    expect(count(skills, 'React, TypeScript, and modern CSS')).toBe(1)
    expect(count(skills, 'Node.js, databases, and APIs')).toBe(1)
    expect(count(skills, 'From wireframes to design systems')).toBe(1)
    // Three icon chips (shared class with the four project cards = 7 page-wide).
    expect(count(skills, 'rounded-xl bg-primary-100')).toBe(3)
    // lucide Code2 (CodeXml) / Server (2 rects + 2 lines) / Palette
    // (path + four filled dots).
    expect(count(skills, 'd="m14.5 4-5 16"')).toBe(1)
    expect(count(skills, '<rect x="2" y="2" width="20" height="8" rx="2" ry="2">')).toBe(1)
    expect(count(skills, '<rect x="2" y="14" width="20" height="8" rx="2" ry="2">')).toBe(1)
    expect(count(skills, 'x1="6" y1="6" x2="6.01" y2="6"')).toBe(1)
    expect(count(skills, 'x1="6" y1="18" x2="6.01" y2="18"')).toBe(1)
    expect(count(skills, 'r="0.5" fill="currentColor"')).toBe(4)
  })

  it('renders the four featured-work cards', () => {
    expect(count(projects, '>Featured Work<')).toBe(1)
    expect(count(projects, 'A selection of projects that showcase my approach')).toBe(1)
    for (const title of [
      'E-commerce Platform',
      'Design System',
      'Analytics Dashboard',
      'Mobile Fitness App',
    ]) {
      expect(count(projects, `>${title}</h3>`)).toBe(1)
    }
    expect(count(projects, 'real-time inventory')).toBe(1)
    expect(count(projects, 'token-driven component library')).toBe(1)
    expect(count(projects, 'streaming data, drill-down reports')).toBe(1)
    expect(count(projects, 'cross-platform fitness companion')).toBe(1)
    expect(count(projects, 'rounded-xl bg-primary-100')).toBe(4)
    // lucide ShoppingCart (2 circles) / Layout (rect) / BarChart3 /
    // Smartphone (rect + path).
    expect(count(projects, '<circle cx="18" cy="20" r="2" fill="none">')).toBe(1)
    expect(count(projects, '<circle cx="8" cy="20" r="2" fill="none">')).toBe(1)
    expect(count(projects, '<rect x="3" y="3" width="18" height="18" rx="2">')).toBe(1)
    expect(count(projects, 'd="M13 17V5"')).toBe(1)
    expect(count(projects, '<rect x="5" y="2" width="14" height="20" rx="2" ry="2">')).toBe(1)
    expect(count(projects, 'd="M12 18h.01"')).toBe(1)
  })

  it('renders the career timeline', () => {
    expect(count(experience, '>Career Journey<')).toBe(1)
    expect(count(experience, 'A timeline of my professional growth')).toBe(1)
    expect(experience.match(/<ol/g)).toHaveLength(1)
    expect(experience.match(/<li[ >]/g)).toHaveLength(4)
    for (const title of [
      'Senior Developer',
      'Full-stack Developer',
      'Frontend Developer',
      'Junior Developer',
    ]) {
      expect(count(experience, `>${title}</h3>`)).toBe(1)
    }
    for (const period of ['2022 — Present', '2019 — 2022', '2017 — 2019', '2015 — 2017']) {
      expect(count(experience, period)).toBe(1)
    }
    // Company names also occur in the testimonials' roles — scoped here.
    for (const company of ['TechCorp', 'Innovate Labs', 'Pixelworks', 'Startup Hub']) {
      expect(count(experience, company)).toBe(1)
    }
    expect(count(experience, 'mentoring engineers')).toBe(1)
    // Four timeline dots on the left rail.
    expect(count(experience, '-left-[41px]')).toBe(4)
  })

  it('renders the three testimonial figures', () => {
    expect(count(testimonials, '>What Clients Say<')).toBe(1)
    expect(count(testimonials, 'Feedback from people I have had the pleasure')).toBe(1)
    expect(testimonials.match(/<figure/g)).toHaveLength(3)
    for (const name of ['Sarah Mitchell', 'David Chen', 'Emily Rodriguez']) {
      expect(count(testimonials, `>${name}</p>`)).toBe(1)
    }
    expect(count(testimonials, 'complete redesign ahead of schedule')).toBe(1)
    expect(count(testimonials, 'transformed our product')).toBe(1)
    expect(count(testimonials, 'most reliable developer')).toBe(1)
    // lucide Quote — two paths per figure.
    expect(
      count(testimonials, 'a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2'),
    ).toBe(6)
  })

  it('renders the faq island with the first question open', () => {
    expect(count(faq, '>Frequently Asked Questions<')).toBe(1)
    expect(count(faq, 'Find answers to common questions about my services')).toBe(1)
    // Four questions ship always; only the first answer is in the SSR
    // output (the accordion is stateful — the other answers are covered
    // by the island tests).
    expect(count(faq, 'What services do you offer?')).toBe(1)
    expect(count(faq, 'How do we get started?')).toBe(1)
    expect(count(faq, 'How many projects do you take on at a time?')).toBe(1)
    expect(count(faq, 'Do you work with startups and agencies?')).toBe(1)
    expect(count(faq, 'End-to-end product development')).toBe(1)
    expect(count(faq, 'discovery call to discuss your project')).toBe(0)
    expect(count(faq, '2-3 projects at a time')).toBe(0)
    expect(count(faq, 'MVPs to large-scale platforms')).toBe(0)
    // First panel open, the other three closed.
    expect(count(faq, 'aria-expanded="true"')).toBe(1)
    expect(count(faq, 'aria-expanded="false"')).toBe(3)
    // lucide ChevronDown ×4, the first one rotated open.
    expect(count(faq, 'd="m6 9 6 6 6-6"')).toBe(4)
    expect(count(faq, 'rotate-180')).toBe(1)
  })

  it('renders the static contact band with the form and mailto CTA', () => {
    expect(count(contact, "Let's Work Together")).toBe(1)
    expect(count(contact, 'Have a project in mind or just want to chat?')).toBe(1)
    // The address appears twice: the detail list and the mailto href.
    expect(count(contact, 'hello@arlo.dev')).toBe(2)
    expect(count(contact, 'href="mailto:hello@arlo.dev"')).toBe(1)
    expect(count(contact, 'San Francisco, CA')).toBe(1)
    // lucide Mail (path + rect) and MapPin (path + circle).
    expect(count(contact, '<rect x="2" y="4" width="20" height="16" rx="2">')).toBe(1)
    expect(count(contact, 'd="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')).toBe(1)
    expect(count(contact, '<circle cx="12" cy="10" r="3" fill="none">')).toBe(1)
    // The form: three labelled fields, no submit button (the CTA is the
    // mailto link — the reference's handler-free form ships as markup).
    expect(count(contact, '<form')).toBe(1)
    expect(count(contact, 'id="name"')).toBe(1)
    expect(count(contact, 'id="email"')).toBe(1)
    expect(count(contact, 'id="message"')).toBe(1)
    expect(count(contact, 'rows="4"')).toBe(1)
    expect(count(contact, 'placeholder="Jane Doe"')).toBe(1)
    expect(count(contact, 'placeholder="jane@example.com"')).toBe(1)
    expect(count(contact, 'placeholder="Tell me about your project..."')).toBe(1)
    expect(count(contact, '<button')).toBe(0)
    expect(count(contact, '>Send Message</a>')).toBe(1)
    // The send CTA is the resolved primary ButtonLink + `w-full`.
    expect(
      count(
        contact,
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-full',
      ),
    ).toBe(1)
    // Two inputs share one class set; the textarea adds `resize-none`.
    expect(
      count(
        contact,
        'mt-1 w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900',
      ),
    ).toBe(2)
    expect(
      count(
        contact,
        'mt-1 w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900',
      ),
    ).toBe(1)
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    expect(
      count(
        footer,
        'A designer-developer crafting fast, accessible, beautiful digital experiences.',
      ),
    ).toBe(1)
    expect(count(tight, '>Arlo</a>')).toBe(1)
    // Three socials with the inline brand paths (one each).
    for (const label of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(footer, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(footer, 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5')).toBe(1)
    expect(count(footer, 'M4 4l7.2 9.4L4.4 20h2.5l5.4-5.4')).toBe(1)
    expect(count(footer, 'M16 8a6 6 0 0 1 6 6v7h-4v-7')).toBe(1)
    expect(count(footer, '<rect x="2" y="9" width="4" height="12">')).toBe(1)
    expect(count(footer, '<circle cx="4" cy="4" r="2">')).toBe(1)
    // Three columns; the wordmark + the 12 column links all anchor to #home.
    for (const heading of ['>Explore<', '>Resources<', '>Contact<']) {
      expect(count(footer, heading)).toBe(1)
    }
    expect(count(footer, 'href="#home"')).toBe(13)
    for (const link of ['>Blog</a>', '>Pricing</a>', '>Gallery</a>', '>Email</a>']) {
      expect(count(footer, link)).toBe(1)
    }
    // Copyright line + credit.
    expect(count(tight, '>© 2026 Arlo. All rights reserved.</')).toBe(1)
  })

  it('ships exactly two React islands and zero photos', () => {
    // Navbar (dark flip + mobile menu) and Faq (accordion) are the only
    // client:load islands; every other band is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'ssr client="load"')).toBe(2)
    expect(count(html, 'props="{}"')).toBe(2)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    // This design ships no images at all.
    expect(html.match(/<img/g) ?? []).toHaveLength(0)
    expect(count(html, 'https://picsum.photos/')).toBe(0)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'alt=""')).toBe(0)
  })

  it('generates the Arlo yellow tokens, Inter / Space Grotesk stacks and dark variants', () => {
    expect(css).not.toBe('')
    // Yellow primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#fefce8')).toBe(true)
    expect(hasHex(css, '#fef08a')).toBe(true)
    expect(hasHex(css, '#fde047')).toBe(true)
    expect(hasHex(css, '#facc15')).toBe(true)
    expect(hasHex(css, '#eab308')).toBe(true)
    expect(hasHex(css, '#ca8a04')).toBe(true)
    expect(hasHex(css, '#713f12')).toBe(true)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typefaces: Inter (body, shared with the token
    // default) + Space Grotesk (display).
    expect(css).toMatch(/--font-sans:\s*"Inter"/)
    expect(css).toMatch(/--font-display:\s*"Space Grotesk"/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
