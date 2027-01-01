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
 * scratch census script (`clipper-census.mjs`) before this file was written.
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
    expect(html).toContain('<title>Clipper — Barber Shop Template</title>')
    expect(count(html, 'name="viewport"')).toBe(1)
    expect(count(html, 'name="description"')).toBe(1)
    expect(count(flat, 'a free barber shop template')).toBe(1)
    expect(count(flat, 'built with Astro, Tailwind CSS, and TypeScript')).toBe(1)

    expect(count(html, '<header')).toBe(1)
    expect(count(html, '<main')).toBe(1)
    expect(count(html, '<footer')).toBe(1)
    // The Navbar island's desktop nav is the only <nav> in the SSR output —
    // the drawer (aria-label "Mobile") is client-only.
    expect(count(html, '<nav')).toBe(1)
    expect(count(html, 'aria-label="Primary"')).toBe(1)
  })

  it('ships exactly one client:load island — Navbar', () => {
    expect(count(html, '<astro-island')).toBe(1)
    expect(count(html, 'client="load"')).toBe(1)
    expect(count(html, 'component-export="default"')).toBe(1)
    expect(count(html, 'opts="{&quot;name&quot;:&quot;Navbar&quot;,&quot;value&quot;:true}"')).toBe(
      1,
    )
    expect(count(html, 'component-url="/_astro/Navbar.')).toBe(1)
    expect(count(html, 'props="{}"')).toBe(1)
    // Two inline scripts: the island loader + the island runtime polyfill.
    // No head theme script (the reference persists nothing).
    expect(count(html, '<script>')).toBe(2)
    expect(count(html, '<script src')).toBe(0)
    expect(count(html, 'localStorage')).toBe(0)
  })

  it('composes six sections with the reference ids and the footer contact id', () => {
    expect(count(html, '<section')).toBe(6)
    const ids = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => m[1])
    // The quick-info strip and the CTA band carry NO id in the reference.
    expect(ids).toEqual(['home', 'services', 'features', 'about'])
    // The footer's #contact id lives on the <footer>.
    expect(count(html, '<footer id="contact"')).toBe(1)
  })

  it('ships the reference heading structure', () => {
    expect(count(html, '<h1')).toBe(1)
    expect(count(html, '<h2')).toBe(4)
    expect(count(html, '<h3')).toBe(12)
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h1s).toEqual(['Clipper'])
    const h2s = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h2s).toEqual([
      'Services',
      'Barber Features',
      'Appoint a Haircut Today and Get 25% discount',
      'Good Looking Style',
    ])
    const h3s = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) =>
      m[1]!.replace(/\s+/g, ' ').trim(),
    )
    expect(h3s).toEqual([
      'Haircuting',
      'Beard Shaving',
      'Cream &amp; Shampoo',
      'Shave &amp; Haircut',
      'Cream &amp; Shampoo',
      'Mustache Expert',
      'Haircut Styler',
      'Razor For Beards',
      'Haircomb',
      'Links',
      'Latest Blog',
      'Connect',
    ])
  })

  it('ships the hero, the static bands and their copy', () => {
    // The hero is a script wordmark over the photo — no buttons, no copy.
    // "Barber Shop" also occurs in the <title>, so the caption is asserted
    // as a standalone text node (measured: 1).
    expect(count(flat, '>Barber Shop<')).toBe(1)
    expect(count(flat, 'Barber Shop')).toBe(2) // caption + "…Barber Shop Template" title
    expect(count(html, 'aria-label="Quick info"')).toBe(1)
    expect(count(flat, '+1 234 5633 342')).toBe(1)
    expect(count(flat, '249 Division Rad')).toBe(1)
    expect(count(flat, 'Daily: 8 am - 10 pm')).toBe(1)
    expect(count(flat, 'Call us 24/7 we will get back to you ASAP')).toBe(1)
    expect(count(flat, 'Mon-Fri, Sunday · Saturday: Closed')).toBe(1)
    // Services: heading, blurb, the plain Previous/Next buttons (no
    // behaviour in the reference) and three Read More links.
    expect(count(flat, '>Services<')).toBe(1)
    expect(count(flat, 'behind the word mountains')).toBe(1)
    expect(count(html, 'aria-label="Previous services"')).toBe(1)
    expect(count(html, 'aria-label="Next services"')).toBe(1)
    expect(count(flat, '>Read More<')).toBe(3)
    // Features.
    expect(count(flat, '>Barber Features<')).toBe(1)
    expect(count(flat, 'We craft every cut with precision')).toBe(1)
    expect(count(flat, 'Expert hands, sharp tools')).toBe(6)
    // CTA band.
    expect(count(flat, 'Appoint a Haircut Today and Get 25% discount')).toBe(1)
    expect(count(flat, '>Make an Appointment<')).toBe(1)
    // Style section.
    expect(count(flat, '>Good Looking Style<')).toBe(1)
    expect(count(flat, 'Start with us today')).toBe(1)
    expect(count(html, 'aria-label="Play video"')).toBe(1)
    expect(count(flat, 'A great cut starts with a great conversation')).toBe(1)
    expect(count(flat, 'From classic scissor work to modern fades')).toBe(1)
  })

  it('ships no forms — the reference wires no form behaviour', () => {
    expect(count(html, '<form')).toBe(0)
    expect(count(html, '<input')).toBe(0)
    expect(count(html, '<select')).toBe(0)
    expect(count(html, '<textarea')).toBe(0)
  })

  it('ships the footer columns, contact rows, socials, copyright and the Component Dock credit', () => {
    expect(count(flat, 'Your neighborhood barbershop')).toBe(1)
    expect(count(html, '>34 Street Name, City Name Here, United States<')).toBe(1)
    expect(count(html, '>+1 242 4942 290<')).toBe(1)
    expect(count(html, '>webmaster@free-templates.cc<')).toBe(1)
    expect(count(html, '>Links<')).toBe(1)
    expect(count(html, '>Latest Blog<')).toBe(1)
    expect(count(html, '>Connect<')).toBe(1)
    expect(count(flat, '7 Best Haircuts for Summer')).toBe(1)
    expect(count(flat, '4 Grooming Habits Every Man Should Own')).toBe(1)
    expect(count(flat, 'Why You Should Visit the Barbershop Today')).toBe(1)
    expect(count(flat, 'March 20, 2018')).toBe(3)
    expect(count(html, 'aria-label="GitHub"')).toBe(1)
    expect(count(html, 'aria-label="X"')).toBe(1)
    expect(count(html, 'aria-label="LinkedIn"')).toBe(1)
    expect(flat).toContain(`Copyright © ${new Date().getFullYear()} All rights reserved | Clipper`)
    // The credit keeps the reference's single space before the anchor.
    expect(count(flat, 'More templates at <a href="https://www.componentdock.com/"')).toBe(1)
    expect(count(flat, 'Component Dock')).toBe(1)
  })

  it('ships the reference anchor map and no dead-end links', () => {
    const anchors: Record<string, number> = {}
    for (const m of html.matchAll(/href="(#[^"]+)"/g)) {
      const href = m[1]!
      anchors[href] = (anchors[href] ?? 0) + 1
    }
    expect(anchors).toEqual({
      '#home': 3, // navbar brand + Home + footer brand
      '#services': 2, // navbar Haircut + footer Hairstyle
      '#about': 5, // navbar About + footer About + 3 blog posts
      '#contact': 9, // navbar Contact + 3 Read More + CTA + footer Contact + 3 socials
    })
    expect(count(html, 'href="/"')).toBe(0) // the reference's brands → #home
    expect(count(html, 'href="#"')).toBe(0)
    expect(count(html, 'tel:')).toBe(0)
    expect(count(html, 'mailto:')).toBe(0)
    expect(count(html, 'target="_blank"')).toBe(0)
  })

  it('ships the reference photography (6 authored seeds, all <img>, no CSS backgrounds)', () => {
    expect(count(html, '<img')).toBe(6)
    expect(count(html, 'loading="lazy"')).toBe(0) // the reference authors none
    expect(count(html, 'picsum.photos')).toBe(6)
    expect(count(html, "url('")).toBe(0) // all photography is <img>, no CSS bands
    expect(count(html, 'rel="preload"')).toBe(0) // the island ships no images
    const seeds = [...new Set([...html.matchAll(/seed\/[a-z0-9-]+/g)].map((m) => m[0]))]
    expect(seeds).toEqual([
      'seed/clipper-hero',
      'seed/clipper-svc-1',
      'seed/clipper-svc-2',
      'seed/clipper-svc-3',
      'seed/clipper-cta',
      'seed/clipper-video',
    ])
    // Every <img> carries authored alt text.
    const alts = [...html.matchAll(/<img[^>]*alt="([^"]*)"/g)].map((m) => m[1])
    expect(alts).toEqual([
      "Barber at work trimming a client's hair",
      'Haircuting',
      'Beard Shaving',
      'Cream &amp; Shampoo',
      "Barber's hands at work",
      'Man with a styled haircut',
    ])
  })

  it('ships the reference SVG geometry and entity profile', () => {
    expect(count(html, '<svg')).toBe(23) // island Menu + quick-info 3 +
    // services 5 (2 arrows + 3 cards) + features 6 + play 1 + footer 7
    expect(count(html, '<path')).toBe(57)
    expect(count(html, '<circle')).toBe(10) // MapPin ×2, Clock, Scissors ×4,
    // Sparkles, MapPin (footer)
    expect(count(html, '<rect')).toBe(3) // SprayCan ×2 + Mail envelope
    expect(count(html, 'fill="none"')).toBe(29) // 19 lucide roots (4 roots
    // ship fill=currentColor: Play + 3 social marks) + 10 unfilled circles
    expect(count(html, 'fill="currentColor"')).toBe(4) // Play + 3 social marks
    expect(count(html, 'fill-current')).toBe(0)
    // Entities: the three ampersand headings + the one ampersand alt;
    // no authored apostrophe entity (static Astro ships raw ' in attributes).
    expect(count(html, '&amp;')).toBe(4)
    expect(count(html, '&#x27;')).toBe(0)
    expect(count(html, '&#39;')).toBe(0)
    expect(count(html, '&display=swap')).toBe(1)
    expect(count(html, '&amp;display=swap')).toBe(0)
  })

  it('ships the built stylesheet with this template’s tokens and no shared defaults', () => {
    expect(css.length).toBeGreaterThan(1000)
    // Orange brand + its hover shade
    expect(count(css, '#ff6d24')).toBe(3) // --color-brand + primary-600 + utilities
    expect(count(css, '#e65a14')).toBe(2) // --color-brand-dark + primary-700
    expect(count(css, '#343a40')).toBe(1) // ink
    expect(count(css, '#6c757d')).toBe(1) // mist
    expect(count(css, '#f9f9f9')).toBe(1) // paper
    // Roboto fills both font slots; Dancing Script fills --font-script;
    // the shared Inter default is gone
    expect(count(css, 'Roboto')).toBe(3)
    expect(count(css, 'Dancing Script')).toBe(1)
    expect(count(css, 'Inter')).toBe(0)
    // The shared indigo primary scale must not leak into this design
    expect(count(css, '#6366f1')).toBe(0)
    expect(count(css, '#4f46e5')).toBe(0)
    // Class-based dark variant compiled (the navbar toggle needs it)
    expect(count(css, ':where(.dark')).toBe(20)
  })

  it('ships the interactive chrome states the island owns', () => {
    expect(count(html, 'Toggle dark mode')).toBe(1)
    expect(count(html, 'Open menu')).toBe(1)
    expect(count(html, 'Close menu')).toBe(0) // client-only
    expect(count(html, 'aria-expanded="false"')).toBe(1) // LIGHT + closed default
    expect(count(html, 'aria-label="Mobile"')).toBe(0) // drawer is client-only
    expect(count(html, '>☾<')).toBe(1) // LIGHT default
    expect(count(html, '>☀<')).toBe(0)
  })
})
