import { describe, expect, it } from 'vitest'
import {
  adLabel,
  articles,
  categoryColors,
  continueReadingLabel,
  copyright,
  credit,
  footerBlurb,
  heroPost,
  hotNews,
  hotNewsTitle,
  imgUrl,
  loadMoreLabel,
  navLinks,
  newestVideoTitle,
  newestVideos,
  newsletterError,
  newsletterLabel,
  newsletterPlaceholder,
  newsletterSubmitLabel,
  newsletterSuccess,
  playLabel,
  searchLabel,
  searchPlaceholder,
  siteName,
  skipLabel,
  sportDropdown,
  sportLabel,
  topStories,
  topStoriesTitle,
  trendingFeatured,
  trendingSmall,
  trendingTitle,
  videoList,
  videosFeatured,
  videosTitle,
} from './data'

describe('data', () => {
  it('names the site and the chrome labels', () => {
    expect(siteName).toBe('Lantern')
    expect(skipLabel).toBe('Skip to main content')
    expect(searchLabel).toBe('Search')
    expect(searchPlaceholder).toBe('Search here')
    expect(imgUrl('lantern-hero', 1600, 900)).toBe(
      'https://picsum.photos/seed/lantern-hero/1600/900',
    )
    expect(copyright).toBe('Copyright © 2026 All rights reserved')
    expect(credit).toContain('Component Dock')
    expect(footerBlurb).toContain('Lantern brings you sharp reporting')
  })

  it('lists the nav links and the Sport dropdown', () => {
    expect(navLinks).toEqual([
      'Home',
      'Sport',
      'Travel',
      'Beauty',
      'Music',
      'Art',
      'Fashion',
      'Contact',
    ])
    expect(sportLabel).toBe('Sport')
    expect(sportDropdown).toEqual(['PAGE 1', 'PAGE 2'])
  })

  it('maps every category to a decorative tag color', () => {
    expect(categoryColors.ART).toBe('text-tag-red')
    expect(categoryColors.FASHION).toBe('text-tag-blue')
    expect(categoryColors.MUSIC).toBe('text-tag-green')
    expect(categoryColors.TRAVEL).toBe('text-tag-indigo')
    expect(categoryColors.FOOD).toBe('text-tag-indigo')
    expect(Object.keys(categoryColors)).toHaveLength(8)
  })

  it('carries the hero and the HOT NEWS rail', () => {
    expect(heroPost).toEqual({
      seed: 'lantern-hero',
      category: 'ART',
      title: 'The Shoddy Science Behind Most Pregnancy Advice',
    })
    expect(continueReadingLabel).toBe('Continue Reading')
    expect(hotNewsTitle).toBe('HOT NEWS')
    expect(hotNews).toHaveLength(6)
    expect(new Set(hotNews.map((item) => item.seed)).size).toBe(6)
    for (const item of hotNews) {
      expect(item.likes).toBeGreaterThan(0)
      expect(item.comments).toBeGreaterThan(0)
    }
  })

  it('carries the article grid, trending and video collections', () => {
    expect(articles).toHaveLength(6)
    expect(trendingTitle).toBe('Whats trending')
    expect(trendingFeatured.title).toBe('As an Alcoholic, Your Company “Parks” Are Killing Me')
    expect(trendingSmall).toHaveLength(3)
    expect(videosTitle).toBe('Most Popular Videos')
    expect(videosFeatured.title).toBe('Inside the Atelier of a Couture House')
    expect(videoList).toHaveLength(4)
    expect(loadMoreLabel).toBe('LOAD MORE')
    const seeds = [
      ...articles.map((a) => a.seed),
      ...trendingSmall.map((a) => a.seed),
      ...videoList.map((a) => a.seed),
      trendingFeatured.seed,
      videosFeatured.seed,
    ]
    expect(new Set(seeds).size).toBe(seeds.length)
  })

  it('builds accessible play labels', () => {
    expect(playLabel('Drummers of the City — A Documentary')).toBe(
      'Play video: Drummers of the City — A Documentary',
    )
  })

  it('carries the sidebar lists and the ad label', () => {
    expect(topStoriesTitle).toBe('TOP STORIES')
    expect(topStories).toHaveLength(4)
    expect(newestVideoTitle).toBe('NEWEST VIDEO')
    expect(newestVideos).toHaveLength(4)
    expect(adLabel).toBe('Ad')
  })

  it('carries the newsletter copy', () => {
    expect(newsletterLabel).toBe('Email address')
    expect(newsletterPlaceholder).toBe('Your Email')
    expect(newsletterSubmitLabel).toBe('SUBSCRIBE')
    expect(newsletterError).toBe('Please enter a valid email address.')
    expect(newsletterSuccess).toBe('Thank you for subscribing!')
  })
})
