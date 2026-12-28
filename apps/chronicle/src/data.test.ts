import { describe, expect, it } from 'vitest'
import {
  footerLegalLinks,
  footerSocials,
  foodDrinkPosts,
  heroSlides,
  highlightHorizontal,
  highlightVertical,
  imgUrl,
  lifestylePosts,
  navItems,
  searchPlaceholder,
  shareNames,
  siteName,
  socialLabels,
  subMenuLinks,
  travelPosts,
} from './data'

describe('data', () => {
  it('builds deterministic seeded placeholder URLs', () => {
    expect(imgUrl('chronicle-hero-1', 1600, 900)).toBe(
      'https://picsum.photos/seed/chronicle-hero-1/1600/900',
    )
    expect(imgUrl('chronicle-newsletter', 400, 300)).toBe(
      'https://picsum.photos/seed/chronicle-newsletter/400/300',
    )
  })

  it('ships the expected content shape', () => {
    expect(siteName).toBe('Chronicle.')
    expect(searchPlaceholder).toBe('Enter keyword and hit enter...')
    expect(navItems.map((item) => item.label)).toEqual([
      'Food and Drinks',
      'Categories',
      'Travel',
      'Elements',
      'Inner Page',
      'Contact us',
    ])
    expect(navItems[0]?.active).toBe(true)
    expect(navItems[1]?.dropdown).toEqual(['Menu One', 'Menu Two', 'Menu Three'])
    expect(subMenuLinks).toEqual(['Sub Menu One', 'Sub Menu Two', 'Sub Menu Three'])
    expect(shareNames).toEqual(['facebook', 'twitter', 'pinterest'])
    expect(footerSocials).toEqual(['facebook', 'twitter', 'linkedin', 'youtube'])
    expect(socialLabels.youtube).toBe('YouTube')
  })

  it('ships the post collections', () => {
    expect(heroSlides).toHaveLength(3)
    expect(heroSlides[0]?.seed).toBe('chronicle-hero-1')
    expect(heroSlides[0]?.meta).toBe('May 10, 2020 • 5 mins read')
    expect(highlightVertical).toHaveLength(2)
    expect(highlightHorizontal).toHaveLength(3)
    expect(lifestylePosts).toHaveLength(3)
    expect(travelPosts).toHaveLength(3)
    expect(foodDrinkPosts).toHaveLength(4)
    expect(foodDrinkPosts[3]?.meta).toBe('May 3, 2020 • 7 mins read')
    expect(footerLegalLinks).toEqual(['Terms & Conditions', 'Privacy Policy'])
  })
})
