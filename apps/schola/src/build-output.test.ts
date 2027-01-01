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

  it('exports a light static page with the template title, description and landmarks', () => {
    // The design ships light by default (the reference is a light theme
    // and the island toggles start in light mode).
    expect(html).toContain('<html lang="en">')
    expect(html).not.toContain('<html lang="en" class="dark"')
    expect(html).toContain('<title>Schola — Education Landing Template</title>')
    // Documented copy paraphrase: the description names this stack.
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, categories, courses, features, instructors, testimonials,
    // pricing (island), cta band.
    expect(html.match(/<section/g)).toHaveLength(8)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // categories, courses, features, instructors, testimonials,
    // pricing (island), cta band.
    expect(html.match(/<h2/g)).toHaveLength(7)
    // hero card 1 + categories 8 + courses 5 + features 6 +
    // instructors 5 + pricing plans 3 + footer columns 4.
    expect(html.match(/<h3/g)).toHaveLength(32)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's four link-column navs (the
    // mobile menu ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(5)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Categories', 'Company', 'Support', 'Legal']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // The hero stats strip + the four footer column lists + the
    // pricing feature lists + the CTA trust list.
    expect(html.match(/<dl/g)).toHaveLength(1)
    expect(html.match(/<dt/g)).toHaveLength(4)
    expect(html.match(/<dd/g)).toHaveLength(4)
    expect(html.match(/<ul/g)).toHaveLength(8)
    // This design ships the DM Sans + Space Grotesk webfont link
    // (preconnect ×2 + stylesheet).
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    // Section ids from the reference's anchor map (the #about / #login /
    // #signup anchors stay unresolved, exactly like the React port —
    // see the spec's fidelity note).
    for (const id of ['home', 'categories', 'courses', 'instructors', 'pricing']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    expect(count(html, 'id="about"')).toBe(0)
    // Anchor census: navbar wordmark + footer wordmark + 18 footer
    // column links; navbar + hero View Pricing; navbar + hero CTA +
    // 8 category tiles + courses header + 5 cards + CTA band.
    expect(count(html, 'href="#home"')).toBe(20)
    expect(count(html, 'href="#categories"')).toBe(1)
    expect(count(html, 'href="#courses"')).toBe(17)
    expect(count(html, 'href="#instructors"')).toBe(1)
    expect(count(html, 'href="#pricing"')).toBe(2)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#login"')).toBe(1)
    // navbar Get Started + CTA band + three pricing plan CTAs.
    expect(count(html, 'href="#signup"')).toBe(5)
  })

  it('renders the navbar island with the wordmark, links and closed menu', () => {
    // Header wordmark + footer wordmark.
    expect(count(tight, '>Schola</span>')).toBe(2)
    // Desktop navbar links (the mobile menu ships closed).
    for (const label of ['Courses', 'Categories', 'Instructors', 'Pricing', 'About']) {
      expect(count(tight, `>${label}</a>`)).toBe(1)
    }
    expect(count(tight, '>Sign in</a>')).toBe(1)
    expect(count(tight, '>Get Started</a>')).toBe(1)
    // The island SSR starts in light mode (toggle offers the dark switch),
    // carries the lucide Moon glyph, the hamburger, and ships the mobile
    // menu closed.
    expect(count(html, 'aria-label="Switch to dark mode"')).toBe(1)
    expect(count(html, 'aria-label="Switch to light mode"')).toBe(0)
    expect(
      count(
        html,
        'd="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"',
      ),
    ).toBe(1)
    expect(count(html, 'aria-label="Open menu"')).toBe(1)
    expect(count(html, 'd="M4 5h16"')).toBe(1)
    expect(count(html, 'aria-label="Close menu"')).toBe(0)
    expect(count(html, 'd="M18 6 6 18"')).toBe(0)
    expect(count(html, 'aria-expanded="false"')).toBe(1)
    // The geometric gradient logo tile (outer + inner gradient spans).
    expect(
      count(html, 'absolute inset-0 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500'),
    ).toBe(2)
    expect(count(html, 'absolute inset-2 rounded bg-gradient-to-br')).toBe(1)
    expect(count(html, 'absolute inset-1.5 rounded bg-gradient-to-br')).toBe(1)
  })

  it('renders the static hero with the h1, both CTAs and the stats strip', () => {
    expect(count(flat, 'New: AI &amp; Machine Learning Track')).toBe(1)
    expect(count(flat, 'Forge Your Future with Expert-Led Courses')).toBe(1)
    expect(count(flat, 'Master in-demand skills with hands-on projects')).toBe(1)
    expect(count(tight, '>Browse Courses')).toBe(2) // hero (icon child) + CTA band
    expect(count(tight, '>View Pricing</a>')).toBe(1)
    // ButtonLink outline class set resolved with the real tailwind-merge.
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-transparent text-gray-700 h-10 text-sm rounded-xl border-2 border-gray-200 px-7 py-3.5 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800',
      ),
    ).toBe(1)
    // Course-card visual.
    expect(count(html, 'src="https://picsum.photos/seed/schola-course/800/450"')).toBe(1)
    expect(count(flat, 'Complete Machine Learning &amp; AI Bootcamp')).toBe(4) // hero alt + hero h3 + course alt + course h3
    expect(count(tight, '>42 hours<')).toBe(1)
    expect(count(flat, 'React Development Pro')).toBe(1)
    expect(count(flat, 'Certificate Earned!')).toBe(1)
    expect(count(html, 'w-3/4 rounded-full bg-gradient-to-r from-primary-500 to-accent-500')).toBe(
      1,
    )
    expect(count(html, 'src="https://picsum.photos/seed/schola-instructor/40/40"')).toBe(1)
    // lucide Award (hero badge) / ArrowRight / Star / PlayCircle / Clock.
    expect(count(html, 'd="m15.477 12.89 1.515 8.526')).toBe(2) // hero badge + features tile
    expect(count(html, '<circle cx="12" cy="8" r="6"')).toBe(1)
    expect(count(html, 'd="M5 12h14"')).toBe(3) // hero CTA + courses header + CTA band
    expect(count(html, 'd="M9 9.003a1 1 0 0 1 1.517-.859')).toBe(1)
    expect(count(html, 'd="M12 6v6l4 2"')).toBe(2) // hero + features
    // Stats strip.
    for (const [value, label] of [
      ['100K+', 'Active Learners'],
      ['500+', 'Expert Courses'],
      ['95%', 'Completion Rate'],
      ['4.9', 'Average Rating'],
    ] as const) {
      // "4.9" also prefixes the ratings (4.96 …), so assert it as the
      // exact dd text instead of a substring.
      if (value === '4.9') expect(count(tight, '>4.9<')).toBe(1)
      else expect(count(flat, value)).toBe(1)
      expect(count(flat, label)).toBe(1)
    }
  })

  it('renders the eight category tiles and the five course cards', () => {
    expect(count(tight, '>Browse by Category</h2>')).toBe(1)
    expect(count(flat, '12 courses')).toBe(8)
    const chipClasses = [
      'bg-red-100 text-red-600',
      'bg-pink-100 text-pink-600',
      'bg-cyan-100 text-cyan-600',
      'bg-violet-100 text-violet-600',
      'bg-emerald-100 text-emerald-600',
      'bg-amber-100 text-amber-600',
      'bg-blue-100 text-blue-600',
      'bg-orange-100 text-orange-600',
    ]
    for (const chip of chipClasses) expect(count(html, chip)).toBe(1)
    for (const name of [
      'Software Engineering',
      'Creative Design',
      'Digital Marketing',
      'Data &amp; Analytics',
      'Cloud &amp; DevOps',
      'Leadership &amp; Management',
      'Cybersecurity',
      'Product Management',
    ]) {
      expect(count(flat, name)).toBeGreaterThanOrEqual(1)
    }
    // lucide Code2 / Palette / Megaphone / BarChart3 / Cloud / Users /
    // ShieldCheck / Briefcase geometries (one tile each).
    expect(count(html, 'd="m14.5 4-5 16"')).toBe(1)
    expect(count(html, 'd="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9')).toBe(1)
    expect(count(html, 'd="M11 6a13 13 0 0 0 8.4-2.8')).toBe(1)
    expect(count(html, 'd="M3 3v16a2 2 0 0 0 2 2h16"')).toBe(1)
    expect(count(html, 'd="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"')).toBe(1)
    expect(count(html, 'd="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"')).toBe(2) // categories + features
    expect(count(html, 'd="M20 13c0 5-3.5 7.5-7.66 8.95')).toBe(4) // cyber tile + 3 trust bullets
    expect(count(html, 'd="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"')).toBe(1)
    expect(count(html, '<rect x="2" y="6" width="20" height="14" rx="2"')).toBe(1)

    expect(count(tight, '>Featured Courses</h2>')).toBe(1)
    expect(count(tight, '>View All Courses')).toBe(1)
    expect(count(flat, 'Enroll Now')).toBe(5)
    // Badges: Bestseller on the hero chip + two course cards; Sale on
    // three course cards (the fourth "Sale" is the "Contact Sales" CTA).
    expect(count(flat, 'Bestseller')).toBe(3)
    expect(count(tight, '>Sale<')).toBe(3)
    expect(count(flat, 'bg-accent-500')).toBe(3)
    // Level chips + prices.
    for (const level of ['Intermediate', 'Advanced', 'Beginner']) {
      expect(count(flat, level)).toBeGreaterThanOrEqual(1)
    }
    for (const price of ['$89.99', '$79.99', '$84.99', '$94.99', '$74.99']) {
      expect(count(flat, price)).toBe(1)
    }
    for (const seed of ['schola-ml', 'schola-ux', 'schola-react', 'schola-aws', 'schola-python']) {
      expect(count(html, `seed/${seed}/`)).toBe(1)
    }
    expect(count(flat, 'Dr. Maya Chen')).toBe(5) // hero alt + span + course instructor + instructor alt + h3
  })

  it('renders the six feature tiles and the five instructor cards', () => {
    expect(count(tight, '>Everything You Need to Succeed</h2>')).toBe(1)
    expect(count(html, 'bg-primary-100 text-primary-600')).toBe(6)
    for (const title of [
      'Expert-Led Content',
      'Hands-On Projects',
      'Learn at Your Pace',
      'Career Support',
      'Community Access',
      'Certificates',
    ]) {
      expect(count(flat, title)).toBe(1)
    }
    // lucide Wrench / LifeBuoy / FileBadge geometries (Award, Clock and
    // Users are asserted with the hero/categories above).
    expect(count(html, 'd="M14.7 6.3a1 1 0 0 0 0 1.4')).toBe(1)
    expect(count(html, 'd="m4.93 4.93 4.24 4.24"')).toBe(1)
    expect(count(html, 'd="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10"')).toBe(4) // hero clock + features clock + life-buoy outer ×2
    expect(count(html, '<circle cx="6" cy="14" r="3"')).toBe(1)

    expect(count(tight, '>Learn from Industry Leaders</h2>')).toBe(1)
    for (const name of [
      'Dr. Maya Chen',
      'Marcus Thompson',
      'Elena Rodriguez',
      'James Okonkwo',
      'Priya Sharma',
    ]) {
      expect(count(flat, name)).toBeGreaterThanOrEqual(2)
    }
    for (const role of [
      'AI Research Scientist &amp; Educator',
      'Senior Product Designer',
      'Full-Stack Architect &amp; Tech Lead',
      'Growth Marketing Director',
      'Cloud Solutions Architect',
    ]) {
      expect(count(flat, role)).toBe(1)
    }
    for (const seed of [
      'schola-maya',
      'schola-marcus',
      'schola-elena',
      'schola-james',
      'schola-priya',
    ]) {
      expect(count(html, `seed/${seed}/`)).toBe(1)
    }
    expect(count(html, 'd="M12 5v16"')).toBe(5) // lucide BookOpen, one per card
  })

  it('renders the four testimonials and the CTA band', () => {
    expect(count(tight, '>What Our Learners Say</h2>')).toBe(1)
    expect(count(flat, "who've accelerated")).toBe(1)
    expect(html.match(/<figure/g)).toHaveLength(4)
    expect(html.match(/<blockquote/g)).toHaveLength(4)
    // Five amber stars per figure — 20 figure stars + hero + 5 courses +
    // 5 instructors = 31.
    expect(count(html, 'fill-amber-400')).toBe(31)
    expect(count(html, 'd="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2')).toBe(4)
    for (const name of ['David Park', 'Sophie Williams', 'Ahmed Hassan', 'Rachel Kim']) {
      expect(count(flat, name)).toBe(2) // alt + attribution
    }
    for (const role of [
      'Software Engineer at Spotify',
      'Product Designer at Airbnb',
      'Data Scientist at Tesla',
      'Growth Lead at Notion',
    ]) {
      expect(count(flat, role)).toBe(1)
    }
    for (const seed of ['schola-david', 'schola-sophie', 'schola-ahmed', 'schola-rachel']) {
      expect(count(html, `seed/${seed}/`)).toBe(1)
    }

    expect(count(tight, '>Ready to Start Your Learning Journey?</h2>')).toBe(1)
    expect(count(flat, 'Start for free today.')).toBe(1)
    // The CTA band's anchor carries an arrow icon child, so only the
    // pricing Explorer CTA ends with `</a>` right after the label.
    expect(count(tight, '>Get Started Free')).toBe(2) // CTA band + pricing Explorer CTA
    expect(count(tight, '>Get Started Free</a>')).toBe(1)
    for (const item of [
      'No credit card required',
      'Cancel anytime',
      '30-day money-back guarantee',
    ]) {
      // "30-day money-back guarantee" also opens the pricing note below.
      expect(count(flat, item)).toBeGreaterThanOrEqual(1)
    }
    expect(count(flat, '30-day money-back guarantee')).toBe(2)
    // Both ButtonLink class sets resolved with the real tailwind-merge.
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500/40 h-10 text-sm rounded-xl bg-white px-8 py-4 text-primary-700 shadow-lg hover:bg-white hover:opacity-90',
      ),
    ).toBe(1)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 text-sm rounded-xl border-white/30 bg-transparent px-8 py-4 text-white hover:border-white/30 hover:bg-white/10 hover:text-white',
      ),
    ).toBe(1)
  })

  it('renders the pricing island with three plans in monthly state', () => {
    expect(count(tight, '>Choose Your Learning Path</h2>')).toBe(1)
    expect(count(flat, 'Start free and upgrade when you&#x27;re ready')).toBe(1)
    for (const plan of ['Explorer', 'Professional', 'Enterprise']) {
      expect(count(tight, `>${plan}</h3>`)).toBe(1)
    }
    expect(count(flat, 'Most Popular')).toBe(1)
    expect(count(flat, 'Save 25%')).toBe(1)
    // Monthly by default: the switch ships unchecked, the /mo suffix on
    // all three plans, no yearly figures and no annual-billing note.
    expect(count(html, 'role="switch"')).toBe(1)
    expect(count(html, 'aria-checked="false"')).toBe(1)
    expect(count(html, 'aria-label="Switch to yearly billing"')).toBe(1)
    expect(count(html, 'aria-label="Switch to monthly billing"')).toBe(0)
    expect(count(flat, '/mo')).toBe(3)
    expect(count(flat, '/yr')).toBe(0)
    expect(count(flat, '$39')).toBe(1)
    expect(count(flat, 'Billed annually')).toBe(0)
    expect(count(flat, '30-day money-back guarantee. No questions asked.')).toBe(1)
    // 17 feature rows with the lucide Check geometry.
    expect(count(html, 'd="M20 6 9 17l-5-5"')).toBe(17)
    expect(count(flat, 'Dedicated account manager')).toBe(1)
    expect(count(flat, 'Get Started Free')).toBe(2) // CTA band + Explorer CTA
  })

  it('renders the footer columns, socials and Component Dock credit', () => {
    expect(
      count(
        flat,
        'Forge Your Future. Transform your career with expert-led courses trusted by 100,000+ learners worldwide.',
      ),
    ).toBe(1)
    for (const link of [
      'About Us',
      'Become an Instructor',
      'Terms of Service',
      'Privacy Policy',
      'Cookie Policy',
      'Licenses',
      'Help Center',
      'Accessibility',
      'Sitemap',
    ]) {
      expect(count(flat, link)).toBe(1)
    }
    expect(count(tight, `>© ${new Date().getFullYear()} Schola. All rights reserved.</`)).toBe(1)
    // Copyright bar + Component Dock credit.
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
    // Four socials with the inline brand paths (one each).
    for (const label of ['X', 'LinkedIn', 'YouTube', 'Instagram']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M18.901 1.153h3.68l-8.04 9.19')).toBe(1)
    expect(count(html, 'd="M20.45 20.45h-3.55v-5.57')).toBe(1)
    expect(count(html, 'd="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136')).toBe(1)
    expect(count(html, 'd="M12 2.163c3.204 0 3.584.012 4.85.07')).toBe(1)
  })

  it('ships exactly two React islands and sixteen photos', () => {
    // Navbar (dark flip + mobile menu) and Pricing (billing switch) are
    // the only client:load islands; every other section is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(2)
    expect(count(html, 'client="load"')).toBe(2)
    expect(count(html, 'ssr client="load"')).toBe(2)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Pricing.')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(2)
    // 2 hero + 5 courses + 5 instructors + 4 testimonials. The React
    // reference ships no loading attributes, so none are added here; all
    // photos live in static markup (no island images → no image preload).
    expect(html.match(/<img/g)).toHaveLength(16)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'src="https://picsum.photos/')).toBe(16)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    // Every photo carries alt text.
    expect(count(html, 'alt=""')).toBe(0)
    expect((html.match(/ alt="/g) ?? []).length).toBe(16)
  })

  it('generates the Schola teal tokens, DM Sans/Space Grotesk stack and utilities', () => {
    expect(css).not.toBe('')
    // Teal primary ramp replaces the shared scale.
    expect(hasHex(css, '#008574')).toBe(true)
    expect(hasHex(css, '#006f61')).toBe(true)
    expect(hasHex(css, '#e6f7f4')).toBe(true)
    expect(hasHex(css, '#003730')).toBe(true)
    // Orange accent ramp + ink.
    expect(hasHex(css, '#e65f2a')).toBe(true)
    expect(hasHex(css, '#fbe0d2')).toBe(true)
    expect(hasHex(css, '#a23d18')).toBe(true)
    expect(hasHex(css, '#111827')).toBe(true)
    // Shared indigo base is gone (later @theme wins).
    expect(hasHex(css, '#eef2ff')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    // This design's own typefaces: DM Sans (body) + Space Grotesk
    // (display) (lightningcss normalises the quotes to double).
    expect(css).toMatch(/--font-sans:\s*"DM Sans"/)
    expect(css).toMatch(/--font-display:\s*"Space Grotesk"/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
    // Demo utilities from the reference stylesheet.
    expect(css).toContain('.card-hover')
    expect(css).toContain('.btn-glow')
    // Hover states from the reference: the image zoom on group hover.
    expect(css).toContain('group-hover\\:scale-105')
  })
})
