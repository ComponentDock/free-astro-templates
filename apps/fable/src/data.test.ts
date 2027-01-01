import { describe, expect, it } from 'vitest'
import {
  aboutImageSeed,
  aboutName,
  aboutSectionLabel,
  address,
  authorName,
  blogEntries,
  blogHeading,
  blogSectionLabel,
  categories,
  categoriesTitle,
  copyright,
  counterSectionLabel,
  counterStats,
  darkToggleLabel,
  documentTitle,
  email,
  footerCategories,
  heroParagraph,
  heroReadMore,
  heroSectionLabel,
  heroSlides,
  heroSubheading,
  informationLinks,
  menuCloseLabel,
  menuOpenLabel,
  navItems,
  navLabel,
  nextSlideLabel,
  phone,
  previousSlideLabel,
  questionsTitle,
  recentLabel,
  recentStories,
  searchLabelText,
  searchPlaceholder,
  siteName,
  skipLabel,
  socialLabel,
  socialNames,
  subscribeButton,
  subscribeError,
  subscribeHeading,
  subscribeSectionLabel,
  subscribeSuccess,
} from './data'

describe('data', () => {
  it('exposes the site identity, skip link and document title', () => {
    expect(siteName).toBe('Fable')
    expect(skipLabel).toBe('Skip to main content')
    expect(documentTitle).toBe('Fable — Food & Lifestyle Blog Template')
  })

  it('defines the navbar labels, five links with Home active and toggle labels', () => {
    expect(navLabel).toBe('Primary navigation')
    expect(navItems.map((item) => item.label)).toEqual([
      'Home',
      'About',
      'Foods',
      'Lifestyle',
      'Contact',
    ])
    expect(navItems[0]!.active).toBe(true)
    expect(navItems.slice(1).every((item) => item.active === undefined)).toBe(true)
    expect(darkToggleLabel(false)).toBe('Switch to dark mode')
    expect(darkToggleLabel(true)).toBe('Switch to light mode')
    expect(menuOpenLabel).toBe('Open menu')
    expect(menuCloseLabel).toBe('Close menu')
  })

  it('defines the hero slider copy, two slides and control labels', () => {
    expect(heroSectionLabel).toBe('Featured posts slider')
    expect(heroSubheading).toBe('Featured Posts')
    expect(heroParagraph).toContain('A small river named Duden')
    expect(heroReadMore).toBe('Read More')
    expect(heroSlides.map((slide) => slide.heading)).toEqual([
      'Love the Delicious & Tasty Foods',
      'I Am A Blogger & I Love Foods',
    ])
    expect(heroSlides[0]!.seed).toBe('fable-hero-1')
    expect(heroSlides[1]!.seed).toBe('fable-hero-2')
    expect(previousSlideLabel).toBe('Previous slide')
    expect(nextSlideLabel).toBe('Next slide')
  })

  it('defines three recent stories with seeds', () => {
    expect(recentLabel).toBe('Recent Stories')
    expect(recentStories).toHaveLength(3)
    expect(recentStories[0]!.category).toBe('Food')
    expect(recentStories[1]!.category).toBe('Dessert')
    for (const [index, story] of recentStories.entries()) {
      expect(story.seed).toBe(`fable-recent-${index + 1}`)
    }
  })

  it('defines the blog entries, sidebar boxes and categories', () => {
    expect(blogSectionLabel).toBe('Blog')
    expect(blogHeading).toBe('Holiday Seasons Recipes')
    expect(blogEntries).toHaveLength(2)
    expect(blogEntries[0]!.date).toBe('March 01, 2018')
    expect(blogEntries[1]!.category).toBe('Lifestyle')
    for (const [index, entry] of blogEntries.entries()) {
      expect(entry.seed).toBe(`fable-blog-${index + 1}`)
    }
    expect(authorName).toBe('Cathy Deon')
    expect(searchPlaceholder).toBe('Search')
    expect(searchLabelText).toBe('Search the blog')
    expect(categoriesTitle).toBe('Categories')
    expect(categories.map((category) => category.label)).toEqual(['Foods', 'Lifestyle', 'Others'])
  })

  it('defines the about, counter and subscribe copy', () => {
    expect(aboutSectionLabel).toBe('About Stories')
    expect(aboutName).toBe('Roger Bosch')
    expect(aboutImageSeed).toBe('fable-about')
    expect(counterSectionLabel).toBe('Stats')
    expect(counterStats).toHaveLength(4)
    expect(counterStats.map((stat) => stat.icon)).toEqual([
      'award',
      'utensils',
      'sparkles',
      'smile',
    ])
    expect(counterStats[0]!.value).toBe(10)
    expect(counterStats[3]!.label).toBe('Happy Customers')
    expect(subscribeSectionLabel).toBe('Newsletter')
    expect(subscribeHeading).toBe('Subscribe to our Newsletter')
    expect(subscribeButton).toBe('Subscribe')
    expect(subscribeError).toBe('Please enter a valid email address.')
    expect(subscribeSuccess).toBe('Thank you for subscribing!')
  })

  it('defines the footer columns, contact details and social labels', () => {
    expect(informationLinks).toContain('Terms of Uses')
    expect(informationLinks).toHaveLength(5)
    expect(footerCategories).toEqual(['Food', 'Restaurant', 'Dessert', 'Lifestyle', 'Recipes'])
    expect(questionsTitle).toBe('Have a Questions?')
    expect(address).toContain('San Francisco')
    expect(phone).toBe('+2 392 3929 210')
    expect(email).toBe('info@yourdomain.com')
    expect(socialNames).toEqual(['Twitter', 'Facebook', 'Instagram'])
    expect(socialLabel('Twitter')).toBe('Visit our Twitter page')
  })

  it('builds the copyright line with the current year and the brand', () => {
    expect(copyright).toBe(
      `Copyright ©${new Date().getFullYear()} All rights reserved | This template is made with Fable`,
    )
  })
})
