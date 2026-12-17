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
    expect(html).toContain('<title>Cortex — AI Agent Platform Template</title>')
    expect(
      count(
        flat,
        'Cortex — an AI agent platform template. Build, deploy and orchestrate autonomous AI agents at scale.',
      ),
    ).toBe(1)
    expect(html).toContain('name="viewport"')
    expect(html).toContain('name="description"')
    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // hero, features, social proof, contact (island), faq (island), cta band.
    expect(html.match(/<section/g)).toHaveLength(6)
    // The hero carries the page's only level-1 heading.
    expect(html.match(/<h1/g)).toHaveLength(1)
    // features, social proof, contact, faq, cta band.
    expect(html.match(/<h2/g)).toHaveLength(5)
    // features 6 + faq 4 + contact detail cards 4 + footer columns 3.
    expect(html.match(/<h3/g)).toHaveLength(17)
    expect(html.match(/<h4/g) ?? []).toHaveLength(0)
    expect(html.match(/<h5/g) ?? []).toHaveLength(0)
    expect(html.match(/<h6/g) ?? []).toHaveLength(0)
    // Desktop navbar nav + the footer's three link-column navs (the
    // mobile menu ships only while open).
    expect(html.match(/<nav/g)).toHaveLength(4)
    expect(count(html, 'aria-label="Main navigation"')).toBe(1)
    expect(count(html, 'aria-label="Mobile navigation"')).toBe(0)
    for (const label of ['Platform', 'Resources', 'Company']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    // The hero stats strip + the footer's brand list and three column
    // lists (the FAQ/contact markup uses divs, not lists).
    expect(html.match(/<dl/g)).toHaveLength(1)
    expect(html.match(/<dt/g)).toHaveLength(4)
    expect(html.match(/<dd/g)).toHaveLength(4)
    expect(html.match(/<ul/g)).toHaveLength(4)
    // Two testimonial figures with blockquotes; the code panel.
    expect(html.match(/<figure/g)).toHaveLength(2)
    expect(html.match(/<blockquote/g)).toHaveLength(2)
    expect(html.match(/<pre/g)).toHaveLength(1)
    // This design ships no photos at all (the reference has none).
    expect(html.match(/<img/g) ?? []).toHaveLength(0)
    // Manrope via one Google Fonts stylesheet + both preconnects.
    expect(count(html, 'fonts.googleapis.com')).toBe(2)
    expect(count(html, 'fonts.gstatic.com')).toBe(1)
    expect(count(html, 'family=Manrope:wght@300;400;500;600;700;800')).toBe(1)
    // Section ids from the reference's anchor map.
    for (const id of ['home', 'platform', 'about', 'contact', 'faq']) {
      expect(count(html, `id="${id}"`)).toBe(1)
    }
    // Anchor census (mobile menu closed in the SSR output): navbar
    // wordmark + footer wordmark + 12 footer column links + 3 footer
    // bottom links; navbar Platform/Integrations + hero + CTA band;
    // navbar Pricing/Blog + hero; navbar About; navbar Contact link +
    // navbar CTA + CTA band.
    expect(count(html, 'href="#home"')).toBe(17)
    expect(count(html, 'href="#platform"')).toBe(4)
    expect(count(html, 'href="#faq"')).toBe(3)
    expect(count(html, 'href="#about"')).toBe(1)
    expect(count(html, 'href="#contact"')).toBe(3)
    // Component Dock credit.
    expect(count(html, 'href="https://www.componentdock.com/"')).toBe(1)
    expect(count(tight, '>Component Dock</a>')).toBe(1)
    expect(count(flat, 'More templates at')).toBe(1)
  })

  it('renders the navbar island with the wordmark, links and closed menu', () => {
    // Header wordmark (a nested span inside the anchor) + footer wordmark.
    expect(count(tight, '>Cortex</span>')).toBe(1)
    expect(count(tight, '>Cortex</a>')).toBe(1)
    // Desktop navbar links (the mobile menu ships closed). Platform and
    // Pricing appear once; About / Blog / Contact also occur in the
    // footer's column links.
    expect(count(tight, '>Platform</a>')).toBe(1)
    expect(count(tight, '>Pricing</a>')).toBe(1)
    expect(count(tight, '>Integrations</a>')).toBe(1)
    expect(count(tight, '>About</a>')).toBe(2)
    expect(count(tight, '>Blog</a>')).toBe(2)
    expect(count(tight, '>Contact</a>')).toBe(2)
    expect(count(tight, '>Start Building</a>')).toBe(1)
    // The island SSR starts in light mode (toggle offers the dark switch),
    // carries the Moon glyph, the hamburger, and ships the menu closed.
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
    // Hamburger closed + the three collapsed FAQ panels.
    expect(count(html, 'aria-expanded="false"')).toBe(4)
    expect(count(html, 'aria-expanded="true"')).toBe(1)
    // Bot logo geometry: island navbar + the Agent Builder feature card.
    expect(count(html, 'd="M12 8V4H8"')).toBe(2)
    expect(count(html, '<rect x="4" y="8" width="16" height="12" rx="2">')).toBe(2)
    // The Start Building CTA ships the ButtonLink class set resolved
    // with the real tailwind-merge (note `hidden` wins over `inline-flex`).
    expect(
      count(
        flat,
        'items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 hidden rounded-lg px-4 py-2 text-sm sm:inline-flex',
      ),
    ).toBe(1)
  })

  it('renders the static hero with the h1, both CTAs, stats and code panel', () => {
    expect(count(flat, 'Trusted by 10,000+ developers worldwide')).toBe(1)
    expect(count(flat, 'Build Autonomous')).toBe(1)
    expect(count(html, '<span class="text-primary-400">AI Agents</span>')).toBe(1)
    expect(
      count(
        flat,
        'Design, deploy, and orchestrate intelligent AI agents that automate complex tasks.',
      ),
    ).toBe(1)
    // Both CTA labels ship in the hero + CTA band (each anchor carries an
    // icon child, so the labels never touch `</a>`).
    expect(count(tight, '>Start Building Free')).toBe(2)
    expect(count(tight, '>View Documentation</a>')).toBe(1)
    // The two resolved ButtonLink class sets (hero + CTA band, 2 each).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 w-full rounded-lg px-6 py-3 text-base sm:w-auto',
      ),
    ).toBe(2)
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 h-10 w-full rounded-lg border-gray-700 bg-transparent px-6 py-3 text-base text-white hover:border-gray-500 hover:bg-gray-900 sm:w-auto',
      ),
    ).toBe(2)
    // Stats strip: four figures + four labels ("Integrations" also
    // occurs in the navbar link, hence the flat count of 2).
    for (const [value, label] of [
      ['100K+', 'Agents Deployed'],
      ['5B+', 'Tasks Completed'],
      ['200+', 'Uptime'],
    ] as const) {
      expect(count(tight, `>${value}<`)).toBe(1)
      expect(count(tight, `>${label}<`)).toBe(1)
    }
    expect(count(flat, 'Integrations')).toBe(2)
    expect(count(tight, '>99.99%<')).toBe(1)
    // Code panel: tab chrome + the Python agent example (text
    // expressions are HTML-escaped, so the quotes ship as `&quot;`).
    expect(count(flat, 'agent.py')).toBe(1)
    expect(count(flat, 'from cortex import Agent, Tool')).toBe(1)
    expect(count(html, '&quot;research-assistant&quot;')).toBe(1)
    expect(count(html, '"research-assistant"')).toBe(0)
    expect(count(flat, 'Summarize the latest AI research papers')).toBe(1)
    // lucide Sparkles (badge) / ArrowRight ×2 (hero + CTA band) /
    // BookOpen ×2 (hero + CTA band).
    expect(count(html, 'd="M11.017 2.814a1 1 0 0 1 1.966 0')).toBe(1)
    expect(count(html, 'd="M5 12h14"')).toBe(2)
    expect(count(html, 'd="m12 5 7 7-7 7"')).toBe(2)
    expect(count(html, 'd="M12 5v16"')).toBe(2)
  })

  it('renders the six feature cards and the two testimonial figures', () => {
    expect(count(tight, '>Everything You Need to Build AI Agents</h2>')).toBe(1)
    expect(count(flat, 'A complete platform for shipping production-grade agents')).toBe(1)
    for (const title of [
      'Workflow Orchestration',
      'Multi-Agent Teams',
      'API Gateway',
      'Monitoring &amp; Observability',
    ]) {
      expect(count(flat, title)).toBe(1)
    }
    // "Agent Builder" and "Knowledge Base" also occur in the footer's
    // Platform column.
    expect(count(flat, 'Agent Builder')).toBe(2)
    expect(count(flat, 'Knowledge Base')).toBe(2)
    for (const blurb of [
      'Design conversational and autonomous agents with a visual builder',
      'Chain agents, tools, and human-in-the-loop steps',
      'Connect documents and data sources so your agents answer with context',
      'Coordinate specialized agents that collaborate',
      'Expose your agents as secure, versioned APIs',
      'Trace every run, tool call, and token',
    ]) {
      expect(count(flat, blurb)).toBe(1)
    }
    // lucide Workflow / Database / Users / Plug / Activity geometries.
    expect(count(html, '<rect x="3" y="3" width="8" height="8" rx="2">')).toBe(1)
    expect(count(html, '<rect x="13" y="13" width="8" height="8" rx="2">')).toBe(1)
    expect(count(html, 'd="M7 11v4a2 2 0 0 0 2 2h4"')).toBe(1)
    expect(count(html, '<ellipse cx="12" cy="5" rx="9" ry="3">')).toBe(1)
    expect(count(html, 'd="M3 5V19A9 3 0 0 0 21 19V5"')).toBe(1)
    expect(count(html, '<circle cx="9" cy="7" r="4">')).toBe(1)
    expect(count(html, 'd="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"')).toBe(1)
    expect(count(html, 'd="M12 22v-5"')).toBe(1)
    expect(count(html, 'd="M15 8V2"')).toBe(1)
    expect(count(html, 'd="M9 8V2"')).toBe(1)
    expect(
      count(html, 'd="M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z"'),
    ).toBe(1)
    expect(count(html, 'd="M22 12h-2.48a2 2 0 0 0-1.93 1.46')).toBe(1)

    expect(count(tight, '>Trusted by AI Teams Everywhere</h2>')).toBe(1)
    expect(
      count(flat, 'See how engineering teams are building production AI agents with Cortex.'),
    ).toBe(1)
    for (const name of ['Sarah Chen', 'Marcus Webb']) {
      expect(count(flat, name)).toBe(1)
    }
    for (const role of ['CTO, DataPilot AI', 'Head of Engineering, Northwind Labs']) {
      expect(count(flat, role)).toBe(1)
    }
    expect(count(flat, 'The orchestration layer handles all the complexity')).toBe(1)
    expect(count(flat, '40% lower latency')).toBe(1)
    // Opening/closing curly quotes around each figure's blockquote.
    expect(count(html, '&ldquo;')).toBe(2)
    expect(count(html, '&rdquo;')).toBe(2)
  })

  it('renders the contact island with the form, detail cards and empty state', () => {
    expect(count(tight, '>Talk to Our Team</h2>')).toBe(1)
    expect(count(flat, 'Have questions about building AI agents')).toBe(1)
    for (const label of [
      'Full Name',
      'Email Address',
      'Phone Number',
      'Project Type',
      'Project Details',
    ]) {
      expect(count(flat, label)).toBe(1)
    }
    expect(count(tight, '>Send Message')).toBe(1)
    expect(count(html, '<input')).toBe(3)
    expect(count(html, '<select')).toBe(1)
    expect(count(html, '<textarea')).toBe(1)
    // Empty state: no success panel and no error alerts in the SSR output.
    expect(count(html, 'role="status"')).toBe(0)
    expect(count(html, 'role="alert"')).toBe(0)
    // Four detail cards.
    for (const detail of [
      '(555) 345-6789',
      'agents@cortex.dev',
      '200 Pioneer Square, Seattle, WA 98104',
      'Mon – Fri: 7:00 AM – 6:00 PM',
    ]) {
      expect(count(flat, detail)).toBe(1)
    }
    expect(count(flat, 'Office Hours')).toBe(1)
    // The submit button ships Button's resolved class set (Button's base
    // carries the disabled: modifiers ButtonLink's does not).
    expect(
      count(
        flat,
        'inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500/40 h-10 mt-6 w-full rounded-lg px-6 py-3 text-base sm:w-auto',
      ),
    ).toBe(1)
    // lucide Phone / Mail / MapPin / Clock / Send geometries.
    expect(count(html, 'd="M13.832 16.568a1 1 0 0 0 1.213-.303')).toBe(1)
    expect(count(html, 'd="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"')).toBe(1)
    expect(count(html, '<rect x="2" y="4" width="20" height="16" rx="2">')).toBe(1)
    expect(count(html, 'd="M20 10c0 4.993-5.539 10.193')).toBe(1)
    expect(count(html, '<circle cx="12" cy="10" r="3">')).toBe(1)
    expect(count(html, '<circle cx="12" cy="12" r="10">')).toBe(1)
    expect(count(html, 'd="M12 6v6l4 2"')).toBe(1)
    expect(count(html, 'd="M14.536 21.686a.5.5 0 0 0 .937-.024')).toBe(1)
    expect(count(html, 'd="m21.854 2.147-10.94 10.939"')).toBe(1)
  })

  it('renders the faq island with the first question open', () => {
    expect(count(tight, '>Frequently Asked Questions</h2>')).toBe(1)
    expect(
      count(flat, 'Common questions about the Cortex platform and AI agent development.'),
    ).toBe(1)
    for (const question of [
      'What is an AI agent and how is it different from a chatbot?',
      'Which LLM providers does Cortex support?',
      'How does pricing work for agent executions?',
      'Can I deploy agents in my own infrastructure?',
    ]) {
      expect(count(flat, question)).toBe(1)
    }
    // First panel open on load (its answer is visible), the other three
    // panels ship with the `hidden` attribute.
    expect(count(html, 'aria-expanded="true"')).toBe(1)
    expect(count(html, 'aria-expanded="false"')).toBe(4) // hamburger + 3 collapsed panels
    expect(count(html, 'hidden=""')).toBe(3)
    expect(count(html, 'id="faq-panel-0"')).toBe(1)
    expect(count(html, 'aria-controls="faq-panel-0"')).toBe(1)
    expect(
      count(flat, 'An AI agent is an autonomous system that can reason, plan, use tools'),
    ).toBe(1)
    expect(
      count(flat, 'Yes. Cortex offers both cloud-hosted and self-hosted deployment options'),
    ).toBe(1)
    // lucide ChevronDown ×4, the first one rotated open.
    expect(count(html, 'd="m6 9 6 6 6-6"')).toBe(4)
    expect(count(html, 'rotate-180')).toBe(1)
  })

  it('renders the CTA band and the footer columns, socials and Component Dock credit', () => {
    expect(count(tight, '>Ready to Build Your First Agent?</h2>')).toBe(1)
    expect(count(flat, 'Join 10,000+ developers building the future of AI automation.')).toBe(1)
    expect(count(tight, '>Read the Docs</a>')).toBe(1)
    // Footer brand blurb.
    expect(
      count(
        flat,
        'The AI agent platform for building, deploying, and orchestrating autonomous agents at scale.',
      ),
    ).toBe(1)
    // Column links (Platform: Agent Builder/Workflows/Knowledge Base/API
    // are asserted above where unique; the rest here).
    for (const link of [
      'Workflows</a>',
      'Tutorials</a>',
      'Community</a>',
      'Careers</a>',
      'Press</a>',
    ]) {
      expect(count(tight, `>${link}`)).toBe(1)
    }
    expect(count(tight, '>Documentation</a>')).toBe(1)
    // Copyright bar + bottom links.
    expect(count(tight, '>© 2026 Cortex. All rights reserved.</')).toBe(1)
    for (const link of ['Privacy Policy', 'Terms of Service', 'Style Guide']) {
      expect(count(flat, link)).toBe(1)
    }
    // Three socials with the inline brand paths (one each).
    for (const label of ['GitHub', 'X', 'LinkedIn']) {
      expect(count(html, `aria-label="${label}"`)).toBe(1)
    }
    expect(count(html, 'd="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5')).toBe(1)
    expect(count(html, 'd="M4 4l7.2 9.4L4.4 20h2.5l5.4-5.4')).toBe(1)
    expect(count(html, 'd="M16 8a6 6 0 0 1 6 6v7h-4v-7')).toBe(1)
    expect(count(html, '<rect x="2" y="9" width="4" height="12">')).toBe(1)
    expect(count(html, '<circle cx="4" cy="4" r="2">')).toBe(1)
  })

  it('ships exactly three React islands and no photos', () => {
    // Navbar (dark flip + mobile menu), Contact (form validation) and
    // Faq (accordion) are the only client:load islands; every other
    // section is static markup.
    expect(html.match(/<astro-island/g)).toHaveLength(3)
    expect(count(html, 'client="load"')).toBe(3)
    expect(count(html, 'ssr client="load"')).toBe(3)
    expect(count(html, 'props="{}"')).toBe(3)
    expect(count(html, '/_astro/Navbar.')).toBe(1)
    expect(count(html, '/_astro/Contact.')).toBe(1)
    expect(count(html, '/_astro/Faq.')).toBe(1)
    // The reference ships no photos, so none are added here.
    expect(count(html, '<img')).toBe(0)
    expect(count(html, 'loading="lazy"')).toBe(0)
    expect(count(html, 'src="https://picsum.photos/')).toBe(0)
    expect(count(html, '<link rel="preload" as="image"')).toBe(0)
    expect(count(html, 'alt=""')).toBe(0)
  })

  it('generates the Cortex emerald tokens, Manrope stack and dark variants', () => {
    expect(css).not.toBe('')
    // Emerald primary ramp replaces the shared indigo scale.
    expect(hasHex(css, '#059669')).toBe(true)
    expect(hasHex(css, '#047857')).toBe(true)
    expect(hasHex(css, '#10b981')).toBe(true)
    expect(hasHex(css, '#34d399')).toBe(true)
    expect(hasHex(css, '#ecfdf5')).toBe(true)
    expect(hasHex(css, '#064e3b')).toBe(true)
    expect(hasHex(css, '#4f46e5')).toBe(false)
    expect(hasHex(css, '#6366f1')).toBe(false)
    expect(hasHex(css, '#4338ca')).toBe(false)
    expect(hasHex(css, '#eef2ff')).toBe(false)
    // This design's own typeface: Manrope (lightningcss normalises the
    // quotes to double); the shared Inter default is gone.
    expect(css).toMatch(/--font-sans:\s*"Manrope"/)
    expect(css).not.toMatch(/--font-sans:\s*"Inter"/)
    // The class-based dark variant exists for the reference's flips.
    expect(css).toContain('.dark\\:bg-gray-950')
    expect(css).toContain('.dark\\:bg-gray-900')
  })
})
