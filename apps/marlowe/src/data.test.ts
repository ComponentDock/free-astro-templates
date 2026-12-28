import { describe, expect, it } from 'vitest'
import {
  categories,
  footerLinks,
  footerTags,
  hotStacked,
  imgUrl,
  instagramTiles,
  navLinks,
  postSections,
  popularPosts,
  socialLabels,
  socialLinks,
  socialTiles,
} from './data'

describe('data', () => {
  it('builds deterministic seeded placeholder URLs', () => {
    expect(imgUrl('marlowe-hot-feature', 800, 500)).toBe(
      'https://picsum.photos/seed/marlowe-hot-feature/800/500',
    )
    expect(imgUrl('marlowe-insta-6', 300, 300)).toBe(
      'https://picsum.photos/seed/marlowe-insta-6/300/300',
    )
  })

  it('ships the expected content shape', () => {
    expect(socialLinks).toEqual(['facebook', 'twitter', 'googleplus', 'instagram'])
    expect(socialLinks.map((name) => socialLabels[name])).toEqual([
      'Facebook',
      'Twitter',
      'Google+',
      'Instagram',
    ])
    expect(navLinks).toHaveLength(6)
    expect(hotStacked).toHaveLength(2)
    expect(postSections.map((section) => section.posts.length)).toEqual([5, 3, 3, 3])
    expect(socialTiles.map((tile) => tile.followers)).toEqual([
      '21.2K Followers',
      '10.2K Followers',
      '5K Followers',
    ])
    expect(categories.map((category) => category.count)).toEqual([451, 230, 40, 38, 24])
    expect(popularPosts).toHaveLength(4)
    expect(instagramTiles.map((tile) => tile.seed)).toEqual([
      'marlowe-insta-1',
      'marlowe-insta-2',
      'marlowe-insta-3',
      'marlowe-insta-4',
      'marlowe-insta-5',
      'marlowe-insta-6',
    ])
    expect(footerTags).toHaveLength(11)
    expect(footerLinks).toEqual(['Home', 'About Us', 'Contacts', 'Advertise', 'Privacy'])
  })
})
