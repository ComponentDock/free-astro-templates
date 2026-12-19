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

  it('exports the static page with the template title, description and landmarks', () => {
    expect(html).toContain('<html lang="en">')
    expect(html).toContain('<title>Jobfield — Job Board Template</title>')
    // Light by default: no dark class ships until the toggle flips it.
    expect(count(html, 'class="dark')).toBe(0)
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'job-board landing template')).toBe(1)
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, featured jobs, categories, companies, how-it-works,
    // testimonials, faq, job alerts, CTA (the footer is a <footer>; the
    // stats row is a gradient <div>, exactly like the reference).
    expect(html.match(/<section/g)).toHaveLength(9)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(count(tight, '>Find Your Dream Job</h1>')).toBe(1)
    // featured jobs, categories, companies, how-it-works, testimonials,
    // faq, job alerts, CTA — the hero owns the only h1.
    expect(html.match(/<h2/g)).toHaveLength(8)
    // jobs 6 + categories 8 + companies 6 + how-it-works 3 (SSR seekers)
    // + FAQ 5 + footer columns 4.
    expect(html.match(/<h3/g)).toHaveLength(32)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // The Navbar island only.
    expect(html.match(/<nav/g)).toHaveLength(1)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    // footer contact list + 4 link columns.
    expect(html.match(/<ul/g)).toHaveLength(5)
    expect(html.match(/<li[ >]/g)).toHaveLength(19)
    // The SSR'd first testimonial.
    expect(html.match(/<figure/g)).toHaveLength(1)
    expect(html.match(/<blockquote/g)).toHaveLength(1)
    // One Inter stylesheet + both preconnects; the href keeps its raw
    // `?family=` / `&display=swap` separators (single family → no
    // `&family=` / `&amp;family=` form ships).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, '?family=Inter:wght@300;400;500;600;700;800&display=swap')).toBe(1)
    expect(count(html, '&amp;family=')).toBe(0)
    expect(count(html, 'rel="preconnect"')).toBe(2)
  })

  it('ships the seeded lazy images of the reference (no preloads)', () => {
    expect(html.match(/<img/g)).toHaveLength(13)
    expect(count(html, 'src="https://picsum.photos/')).toBe(13)
    // Every photo is lazy — the reference sets no eager hero image.
    expect(count(html, 'loading="lazy"')).toBe(13)
    expect(count(html, 'loading="eager"')).toBe(0)
    expect(count(html, 'rel="preload"')).toBe(0)
    // 6 job logos + 6 company logos at 96×96.
    expect(count(html, '/96/96')).toBe(12)
    // The SSR'd first testimonial avatar.
    expect(count(html, '/seed/jobfield-13/100/100')).toBe(1)
  })

  it('ships exactly seven client:load islands in their empty SSR states', () => {
    expect(html.match(/<astro-island/g)).toHaveLength(7)
    expect(count(html, 'client="load"')).toBe(7)
    expect(count(html, 'props="{}"')).toBe(7)
    // Nothing stateful has run — the cookie banner and back-to-top ship
    // their initial states and no confirmation exists.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="region"')).toBe(1)
    expect(count(html, 'aria-label="Cookie consent"')).toBe(1)
    expect(count(html, 'aria-label="Back to top"')).toBe(1)
    // Navbar island SSR: light mode, closed drawer.
    expect(count(html, 'aria-label="Toggle dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Toggle mobile menu"')).toBe(1)
    expect(count(html, 'aria-controls="mobile-menu"')).toBe(1)
    expect(count(html, 'id="mobile-menu"')).toBe(1)
    expect(count(html, 'id="mobile-menu" class="')).toBe(1)
    expect(count(html, 'lg:hidden dark:border-gray-800 dark:bg-gray-950 hidden')).toBe(1)
    // 5 FAQ questions + the mobile menu toggle, all collapsed.
    expect(count(html, 'aria-expanded="false"')).toBe(6)
    expect(count(html, 'aria-expanded="true"')).toBe(0)
    // Closed hamburger ships the Menu geometry, never the X.
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    // Light mode ships the Moon glyph (the Sun circle only after toggle).
    expect(count(html, 'M20.985 12.486a9 9 0 1 1')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="4"')).toBe(0)
    // HowItWorks island SSRs the job-seeker tab (seekers pressed).
    expect(count(html, 'aria-pressed="true"')).toBe(1)
    expect(count(html, 'aria-pressed="false"')).toBe(1)
    // Testimonials island SSRs slide 1 of 4.
    expect(count(html, 'aria-current="true"')).toBe(1)
    expect(count(html, 'aria-current="false"')).toBe(3)
    // Stats island SSRs the zeroed counters.
    expect(count(html, 'data-counter=')).toBe(4)
    expect(count(flat, '>0+<')).toBe(2)
    expect(count(flat, '>0K+<')).toBe(1)
    expect(count(flat, '>0.0<')).toBe(1)
  })

  it('ships both static forms with the reference no-op submit', () => {
    expect(html.match(/<form/g)).toHaveLength(2)
    // The reference's forms only call preventDefault() — the Astro port
    // carries the inline no-op instead of client JS.
    expect(count(html, 'onsubmit="return false"')).toBe(2)
    expect(count(html, 'role="search"')).toBe(1)
    expect(count(html, 'aria-label="Job search"')).toBe(1)
    expect(count(html, 'aria-label="Job alerts"')).toBe(1)
    expect(html.match(/<input/g)).toHaveLength(3)
    expect(html.match(/<select/g)).toHaveLength(1)
    // All Categories … Engineering.
    expect(html.match(/<option/g)).toHaveLength(9)
    expect(count(tight, '>Search Jobs</button>')).toBe(1)
    expect(count(tight, '>Get Job Alerts</button>')).toBe(1)
    expect(count(flat, 'Free forever. Unsubscribe anytime. No spam.')).toBe(1)
  })

  it('ships the reference sections, copy and anchors', () => {
    for (const heading of [
      'Latest Opportunities',
      'Explore by Category',
      'Companies Hiring Now',
      'Your Path to Success',
      'Success Stories',
      'Frequently Asked Questions',
      'Never Miss an Opportunity',
      'Ready to Take the Next Step?',
    ]) {
      expect(count(flat, heading)).toBe(1)
    }
    expect(count(flat, '2500+')).toBe(1)
    expect(count(flat, 'Trending:')).toBe(1)
    // Six job cards: one Featured badge, five Full-time.
    expect(count(flat, '>Featured<')).toBe(1)
    expect(count(flat, '>Full-time<')).toBe(5)
    // 8 category counts + 6 company openings.
    expect(count(flat, 'open positions')).toBe(14)
    // Three companies carry the live pulse dot.
    expect(count(html, 'aria-label="Hiring now"')).toBe(3)
    expect(count(html, 'aria-label="Rated 5 out of 5"')).toBe(1)
    expect(count(flat, 'Apply Now')).toBe(6)
    // Astro strips the newline before the icon exactly like the JSX.
    expect(count(tight, 'Apply Now<svg')).toBe(6)
    expect(count(tight, '>Apply Now</a>')).toBe(0)
    expect(count(tight, '>Find Jobs Now</a>')).toBe(1)
    expect(count(tight, '>View All Jobs</a>')).toBe(1)
    expect(count(tight, '>Browse Categories</a>')).toBe(1)
    expect(count(tight, '>View All Companies</a>')).toBe(1)
    // Navbar island ×2 + CTA band + footer For Employers column.
    expect(count(tight, '>Post a Job</a>')).toBe(4)
    // Navbar island wordmark + footer brand.
    expect(count(tight, '>Jobfield</a>')).toBe(2)
    // The seeker steps SSR; the employer steps are client-only.
    expect(count(flat, 'Create Your Profile')).toBe(1)
    expect(count(flat, 'Discover Opportunities')).toBe(1)
    expect(count(flat, 'Post Your Opening')).toBe(0)
    // The island escapes the ampersand exactly like the reference SSR.
    expect(count(flat, 'Apply &amp; Get Hired')).toBe(1)
    expect(count(flat, 'Apply & Get Hired')).toBe(0)
    // Quotes ship as raw characters (JSX entities decode at compile).
    expect(count(flat, '“')).toBe(1)
    expect(count(flat, '&ldquo;')).toBe(0)
    expect(count(flat, '’')).toBe(2)
    expect(count(flat, '&rsquo;')).toBe(0)
    // Two `&amp;` in the whole document: the island step title and the
    // static "Data & Analytics" company industry.
    expect(count(flat, 'Data &amp; Analytics')).toBe(1)
    expect(count(flat, '&amp;')).toBe(2)
    expect(count(flat, '© 2026 Jobfield. All rights reserved.')).toBe(1)
    expect(count(flat, 'More templates at <a')).toBe(1)
    expect(count(flat, 'More templates at<a')).toBe(0)
    expect(count(flat, 'https://www.componentdock.com/')).toBe(1)
    expect(count(flat, 'Component Dock')).toBe(1)
    expect(count(flat, 'hello@jobfield.com')).toBe(2)
    expect(count(flat, 'tel:+155****3847')).toBe(1)
    expect(count(flat, '200 Tech Boulevard, San Francisco, CA 94105')).toBe(1)
    expect(count(flat, 'We use cookies to enhance your experience')).toBe(1)
  })

  it('ships the reference anchor census', () => {
    // navbar ×2 (desktop + drawer) + 6 trending + 6 Apply Now + 8 category
    // cards + 6 company openings + View All Jobs + View All Companies +
    // Find Jobs Now.
    expect(count(flat, 'href="#jobs"')).toBe(31)
    // navbar desktop + drawer both link the Companies section.
    expect(count(flat, 'href="#companies"')).toBe(2)
    // navbar About ×2 (desktop + drawer) point at the FAQ section.
    expect(count(flat, 'href="#faq"')).toBe(2)
    // The Browse Categories link only.
    expect(count(flat, 'href="#categories"')).toBe(1)
    // navbar wordmark + footer brand + 4 columns × 4 links + 3 legal +
    // 4 socials, with a real hero target.
    expect(count(flat, 'href="#home"')).toBe(25)
    expect(count(html, 'id="home"')).toBe(1)
    // Dead anchors: Pricing/Blog/Contact ×2 + the three Post a Job links
    // (navbar desktop, navbar drawer, CTA band).
    expect(count(flat, 'href="#"')).toBe(9)
    expect(count(flat, 'target="_blank"')).toBe(0)
  })

  it('ships the resolved shared-component class sets verbatim', () => {
    // Every set below was resolved with the repo's real tailwind-merge
    // (packages/ui ButtonLink/Button `cn` order) before the markup was
    // written; the islands SSR the real components, which resolve the
    // same strings at runtime.
    const navDesktop =
      'items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 hidden px-5 py-2.5 text-sm font-medium sm:inline-flex'
    const navMobile =
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm w-full py-3'
    const primarySmSemibold =
      'inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-6 py-3 text-sm font-semibold'
    const outlineSmSemibold =
      'inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 bg-white px-6 py-3 text-sm font-semibold dark:bg-gray-950'
    const primaryBase =
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-6 py-3 text-base'
    const outlineBase =
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 px-6 py-3 text-base'
    const btnDecline =
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 px-4 text-sm rounded-full'
    const btnAccept =
      'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 px-4 text-sm rounded-full'

    expect(count(flat, navDesktop)).toBe(1)
    expect(count(flat, navMobile)).toBe(1)
    expect(count(flat, primarySmSemibold)).toBe(1)
    // Browse Categories and View All Companies resolve to the same
    // outline set (identical variant + className) — two anchors.
    expect(count(flat, outlineSmSemibold)).toBe(2)
    expect(count(flat, primaryBase)).toBe(1)
    expect(count(flat, outlineBase)).toBe(1)
    expect(count(flat, btnDecline)).toBe(1)
    expect(count(flat, btnAccept)).toBe(1)
  })

  it('ships the lucide geometries of the reference', () => {
    // Hero search MapPin + 6 job cards + footer = 8.
    expect(count(html, 'd="M20 10c0 4.993-5.539')).toBe(8)
    expect(count(html, '<circle cx="12" cy="10" r="3"')).toBe(8)
    // Apply Now arrows ×6.
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(6)
    // Hero keyword icon + HowItWorks seeker step 2.
    expect(count(html, '<circle cx="11" cy="11" r="8"')).toBe(2)
    // Hero Advanced Filters only.
    expect(count(html, 'd="M10 5H3"')).toBe(1)
    // Navbar island + footer brand.
    expect(count(html, 'd="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"')).toBe(2)
    expect(count(html, '<rect x="2" y="6" width="20" height="14" rx="2"')).toBe(2)
    // The SSR'd testimonial's five stars.
    expect(count(html, 'd="M11.525 2.295a.53.53 0 0 1 .95 0')).toBe(5)
    // FAQ chevrons ×5 (island SSR), carousel chevrons ×1 each.
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(5)
    expect(count(html, 'd="m15 18-6-6 6-6"')).toBe(1)
    expect(count(html, 'd="m9 18 6-6-6-6"')).toBe(1)
    // Job alerts + footer.
    expect(count(html, 'd="m22 7-8.991 5.727')).toBe(2)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2"')).toBe(2)
    expect(count(html, 'd="M13.832 16.568')).toBe(1)
    // BackToTop island.
    expect(count(html, 'd="m5 12 7-7 7 7"')).toBe(1)
    // Palette dots keep lucide's `.5` radius.
    expect(count(html, 'r=".5"')).toBe(4)
    expect(count(html, 'r="0.5"')).toBe(0)
    // Target rings (Sales) + the seeker profile circle share r="10".
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(2)
    // The four footer brand marks.
    expect(count(html, 'M18.901 1.153h3.68')).toBe(1)
    expect(count(html, 'M20.447 20.452h-3.554')).toBe(1)
    expect(count(html, 'M24 12.073c0-6.627')).toBe(1)
    expect(count(html, 'M12 0C8.74 0 8.333.015')).toBe(1)
  })

  it('ships the brand tokens, fonts and dark variants in the built CSS', () => {
    // The indigo brand scale + emerald accent scale ship (this design's
    // brand IS indigo — the shared scale is re-declared 1:1).
    for (const hex of [
      '#4f46e5',
      '#4338ca',
      '#e0e7ff',
      '#d1fae5',
      '#10b981',
      '#059669',
      '#047857',
    ]) {
      expect(count(css, hex)).toBeGreaterThanOrEqual(1)
    }
    expect(count(css, 'hero-float')).toBeGreaterThanOrEqual(2)
    expect(count(css, 'Inter')).toBeGreaterThanOrEqual(1)
    expect(count(css, 'scroll-behavior')).toBe(1)
    // The class-based dark variants are generated (the toggle flips
    // `.dark`), even though the build ships light.
    expect(count(css, '.dark\\:bg-gray-950')).toBeGreaterThanOrEqual(1)
    expect(count(css, '.dark\\:bg-gray-900')).toBeGreaterThanOrEqual(1)
  })
})
