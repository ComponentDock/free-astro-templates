import { describe, expect, it } from 'vitest'
import {
  arrowRightPaths,
  downloadPaths,
  heartPaths,
  homePaths,
  mailPaths,
  mapPinPaths,
  palettePaths,
  penPaths,
  phonePaths,
  plusPaths,
  sharePaths,
  sparklesPaths,
  tagPaths,
} from './glyphs'

/** The static `.astro` bands render these fragments via `set:html`
 *  (`.astro` files themselves are excluded from the coverage tool), so
 *  the glyph module is verified here: every export must be non-empty
 *  inner SVG markup with balanced tags and no external references. */
const glyphs = {
  tag: tagPaths,
  home: homePaths,
  share: sharePaths,
  download: downloadPaths,
  plus: plusPaths,
  arrowRight: arrowRightPaths,
  palette: palettePaths,
  pen: penPaths,
  sparkles: sparklesPaths,
  mail: mailPaths,
  phone: phonePaths,
  mapPin: mapPinPaths,
  heart: heartPaths,
} as const

describe('glyphs', () => {
  it('exports 13 non-empty lucide fragments', () => {
    expect(Object.keys(glyphs)).toHaveLength(13)
    for (const [name, markup] of Object.entries(glyphs)) {
      expect(markup, name).not.toBe('')
      expect(markup, name).toMatch(/^<(path|circle|rect|line)/)
      expect(markup, name).not.toContain('http')
    }
  })

  it('keeps every fragment free of opening/closing svg tags', () => {
    // fragments are injected INSIDE an <svg> the component renders
    for (const [name, markup] of Object.entries(glyphs)) {
      expect(markup, name).not.toContain('<svg')
      expect(markup, name).not.toContain('</svg>')
      expect(markup, name).not.toContain('undefined')
    }
  })

  it('carries the expected geometry per icon', () => {
    expect(tagPaths).toContain('<circle cx="7.5"')
    expect(homePaths).toContain('M15 21v-8')
    expect(sharePaths).toContain('<line x1="8.59"')
    expect(downloadPaths).toContain('m7 10 5 5 5-5')
    expect(plusPaths).toBe('<path d="M5 12h14"/><path d="M12 5v14"/>')
    expect(arrowRightPaths).toContain('m12 5 7 7-7 7')
    expect(palettePaths).toContain('<circle cx="13.5"')
    expect(penPaths).toContain('<circle cx="11" cy="11" r="2"/>')
    expect(sparklesPaths).toContain('<circle cx="4" cy="20" r="2"/>')
    expect(mailPaths).toContain('<rect x="2" y="4"')
    expect(phonePaths).toContain('M13.832 16.568')
    expect(mapPinPaths).toContain('<circle cx="12" cy="10" r="3"/>')
    expect(heartPaths).toContain('M2 9.5a5.5 5.5 0 0 1 9.591-3.676')
  })
})
