import { describe, expect, it } from 'vitest'
import {
  brandName,
  brandTagline,
  categoryMenu,
  footerCredit,
  footerCreditUrl,
  footerLinks,
  headerSocials,
  heroSlides,
  imgUrl,
  instagramSeeds,
  megamenu,
  pagesMenu,
  tickerHeadlines,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(brandName).toBe('Journal')
    expect(brandTagline).toBe('Lifestyle Blog')
    expect(tickerHeadlines).toEqual([
      'Hello World!',
      'Hello Universe!',
      'Hello Journal!',
      'Hello Earth!',
      'Hello Component Dock!',
    ])
    expect(headerSocials.map((social) => social.name)).toEqual([
      'pinterest',
      'facebook',
      'twitter',
      'dribbble',
      'behance',
      'linkedin',
    ])
  })

  it('describes the nav menus', () => {
    expect(pagesMenu).toEqual(['Home', 'About Us', 'Single Post', 'Contact', 'Coming Soon'])
    expect(categoryMenu).toEqual([
      { label: 'Lifestyle', items: ['Fashion', 'Travel'] },
      { label: 'Music', items: ['Rock', 'Jazz'] },
    ])
    expect(megamenu).toHaveLength(4)
    for (const column of megamenu) {
      expect(column.items).toHaveLength(5)
    }
  })

  it('ships three hero slides tagged lifestyle', () => {
    expect(heroSlides).toHaveLength(3)
    for (const slide of heroSlides) {
      expect(slide.tag).toBe('lifestyle')
      expect(slide.seed).toMatch(/^journal-hero-/)
    }
  })

  it('ships seven instagram seeds', () => {
    expect(instagramSeeds).toHaveLength(7)
    expect(new Set(instagramSeeds).size).toBe(7)
  })

  it('credits Component Dock in the footer', () => {
    expect(footerCredit).toBe('Component Dock')
    expect(footerCreditUrl).toBe('https://www.componentdock.com/')
    expect(footerLinks).toEqual(['Home', 'About Us', 'Lifestyle', 'Travel', 'Music', 'Contact'])
  })

  it('builds seeded picsum urls', () => {
    expect(imgUrl('journal-hero-1', 1600, 670)).toBe(
      'https://picsum.photos/seed/journal-hero-1/1600/670',
    )
  })
})
