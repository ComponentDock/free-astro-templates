export const brandName = 'Trailhead'

export const navLinks = ['Homepage', 'Lifestyle', 'Inspiration', 'Technology', 'Latest'] as const

/** Real section ids for every nav entry (no dead anchors in the export). */
export const navTargets: Record<(typeof navLinks)[number], string> = {
  Homepage: '#home',
  Lifestyle: '#popular',
  Inspiration: '#highlights',
  Technology: '#featured',
  Latest: '#categories',
}

export const inspirationLinks = ['Architect', 'Minimal', 'Interior', 'Furniture'] as const

export const socialLinks = ['facebook', 'twitter', 'instagram', 'rss', 'envelope'] as const
export type SocialName = (typeof socialLinks)[number]

export const socialLabels: Record<SocialName, string> = {
  facebook: 'Facebook',
  twitter: 'Twitter',
  instagram: 'Instagram',
  rss: 'RSS',
  envelope: 'Email',
}

export const menuToggleLabel = 'Toggle menu'
export const menuCloseLabel = 'Close menu'
export const mobileMenuLabel = 'Mobile menu'
export const mobileNavLabel = 'Mobile'
export const primaryNavLabel = 'Primary'

/** Inline SVG brand glyphs (fill=currentColor, viewBox 0 0 24 24). */
export const brandPaths: Record<SocialName, string> = {
  facebook:
    'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  twitter:
    'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  instagram:
    'M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1zm0-2.2c-3.2 0-3.6 0-4.9.1-1.3.1-2.1.2-2.9.5-.8.2-1.5.6-2.1 1.1-.6.6-1.1 1.3-1.5 2.1-.3.7-.5 1.6-.6 2.9-.1 1.2-.1 1.6-.1 4.9s0 3.6.1 4.9c.1 1.3.2 2.1.5 2.9.3.8.6 1.5 1.1 2.1.6.6 1.3 1.1 2.1 1.5.7.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.6 0 4.9-.1c1.3-.1 2.1-.2 2.9-.5.8-.3 1.5-.6 2.1-1.1.6-.6 1.1-1.3 1.5-2.1.3-.7.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9.1s0-3.6-.1-4.9c-.1-1.3-.2-2.1-.5-2.9-.3-.8-.6-1.5-1.1-2.1-.6-.6-1.3-1.1-2.1-1.5-.7-.3-1.6-.5-2.9-.6-1.3-.1-1.7-.1-4.9-.1zm0 5.8c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm0 9.9c-2.2 0-3.9-1.8-3.9-3.9s1.8-3.9 3.9-3.9 3.9 1.8 3.9 3.9-1.8 3.9-3.9 3.9zm6.2-10.1c0-.8-.6-1.4-1.4-1.4s-1.4.6-1.4 1.4.6 1.4 1.4 1.4 1.4-.6 1.4-1.4z',
  rss: 'M6.2 17.8a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6zM.5 2.5v3.7c9.5 0 17.3 7.8 17.3 17.3h3.7C21.5 11.7 12.3 2.5.5 2.5zm0 7.4v3.7c5.4 0 9.9 4.5 9.9 9.9h3.7c0-7.5-6.1-13.6-13.6-13.6z',
  envelope:
    'M12 2.2c6.6 0 12 5.4 12 12s-5.4 12-12 12S0 20.8 0 14.2s5.4-12 12-12zm6.9 7.7c-.4-.2-.8-.2-1.1.1L12 13.6l-5.8-3.6c-.3-.2-.7-.2-1.1-.1-.4.3-.6.8-.4 1.2l.1.1 6.1 3.8c.4.2.9.2 1.3 0l6.1-3.8c.3-.2.5-.6.4-1.1 0-.3-.1-.6-.4-.8z',
}

export const imgUrl = (seed: string, w: number, h: number): string =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

/* ── Category chips ──────────────────────────────────────────────────── */

export const chipColors = {
  nature: 'bg-nature',
  travel: 'bg-travel',
  lifestyle: 'bg-lifestyle',
  sports: 'bg-sports',
} as const
export type ChipCategory = keyof typeof chipColors

/* ── Hero slider ─────────────────────────────────────────────────────── */

export interface HeroSlide {
  title: string
  category: ChipCategory
  chipLabel: string
  author: string
  date: string
  seed: string
}

export const heroLabel = 'Featured stories'
export const previousSlideLabel = 'Previous slide'
export const nextSlideLabel = 'Next slide'

export const heroSlides: HeroSlide[] = [
  {
    title: 'The 20 Biggest Hiking Trails You Can Walk In 2019',
    category: 'nature',
    chipLabel: 'Nature',
    author: 'By Carrol Atkinson',
    date: 'February 10, 2019',
    seed: 'trailhead-hero-1',
  },
  {
    title: 'How To Pack A Lighter Backpack For The Long Haul',
    category: 'travel',
    chipLabel: 'Travel',
    author: 'By Erin Vance',
    date: 'February 12, 2019',
    seed: 'trailhead-hero-2',
  },
]

/* ── Featured strip ──────────────────────────────────────────────────── */

export interface FeaturedEntry {
  title: string
  category: ChipCategory
  chipLabel: string
  seed: string
}

export const featuredLabel = 'Featured posts'

export const featuredEntries: FeaturedEntry[] = [
  {
    title: 'Summit Season: Five Peaks Worth The Early Start',
    category: 'travel',
    chipLabel: 'Travel',
    seed: 'trailhead-feat-1',
  },
  {
    title: 'Slow Sundays And Long Forest Walks',
    category: 'lifestyle',
    chipLabel: 'Lifestyle',
    seed: 'trailhead-feat-2',
  },
  {
    title: 'Spring Wildflower Routes To Hike This Month',
    category: 'nature',
    chipLabel: 'Nature',
    seed: 'trailhead-feat-3',
  },
]

/* ── Retro layout ────────────────────────────────────────────────────── */

export interface RetroCard {
  title: string
  category: ChipCategory
  chipLabel: string
  date: string
  seed: string
  tall?: boolean
}

export const retroLabel = 'Photo highlights'

export const retroCards: RetroCard[] = [
  {
    title: 'The Quiet Trails Of The High Sierra',
    category: 'travel',
    chipLabel: 'Travel',
    date: 'February 12, 2019',
    seed: 'trailhead-retro-1',
    tall: true,
  },
  {
    title: 'Morning Light Above The Timberline',
    category: 'nature',
    chipLabel: 'Nature',
    date: 'February 10, 2019',
    seed: 'trailhead-retro-2',
  },
  {
    title: 'Trail Running In The Rain',
    category: 'sports',
    chipLabel: 'Sports',
    date: 'February 8, 2019',
    seed: 'trailhead-retro-3',
  },
  {
    title: 'Camp Coffee And Slow Mornings',
    category: 'lifestyle',
    chipLabel: 'Lifestyle',
    date: 'February 6, 2019',
    seed: 'trailhead-retro-4',
  },
]

/* ── Popular posts ───────────────────────────────────────────────────── */

export interface PopularPost {
  title: string
  category: ChipCategory
  chipLabel: string
  author: string
  date: string
  excerpt: string
  seed: string
}

export const popularHeading = 'Popular Posts'

export const popularFeatured: PopularPost = {
  title: 'Ten Ridgelines Every Backpacker Should Know',
  category: 'nature',
  chipLabel: 'Nature',
  author: 'By Carrol Atkinson',
  date: 'February 10, 2019',
  excerpt:
    'From granite domes to knife-edge ridges, these ten routes stitch together the best of the backcountry — and none of them require a rope.',
  seed: 'trailhead-popular-1',
}

export const popularRows: PopularPost[] = [
  {
    title: 'A Field Guide To Desert Oases',
    category: 'travel',
    chipLabel: 'Travel',
    author: 'By Erin Vance',
    date: 'February 8, 2019',
    excerpt: 'Hidden springs, cottonwood groves and the birds that find them first.',
    seed: 'trailhead-popular-2',
  },
  {
    title: 'Why We Walk: Notes From The Trail',
    category: 'lifestyle',
    chipLabel: 'Lifestyle',
    author: 'By Jordan Lee',
    date: 'February 6, 2019',
    excerpt: 'A slow essay on miles, silence and the friends you make at camp.',
    seed: 'trailhead-popular-3',
  },
  {
    title: 'Ultralight Gear That Actually Survives',
    category: 'sports',
    chipLabel: 'Sports',
    author: 'By Sam Carter',
    date: 'February 4, 2019',
    excerpt: 'We thrashed the lightest packs and shelters for a season so you do not have to.',
    seed: 'trailhead-popular-4',
  },
]

/* ── Category columns ────────────────────────────────────────────────── */

export interface CategoryColumn {
  heading: string
  category: ChipCategory
  chipLabel: string
  featured: PopularPost
  small: Omit<PopularPost, 'excerpt' | 'author'>[]
}

export const viewAllLabel = 'View All'

export const categoryColumns: CategoryColumn[] = [
  {
    heading: 'Sports',
    category: 'sports',
    chipLabel: 'Sports',
    featured: {
      title: 'Trail Running In The Rain',
      category: 'sports',
      chipLabel: 'Sports',
      author: 'By Sam Carter',
      date: 'February 12, 2019',
      excerpt: 'Slippery roots, warm rain and the fastest miles of the year.',
      seed: 'trailhead-sports-1',
    },
    small: [
      {
        title: 'Rock Climbing Basics For Newbies',
        category: 'sports',
        chipLabel: 'Sports',
        date: 'February 10, 2019',
        seed: 'trailhead-sports-2',
      },
      {
        title: 'Kayaking The Inland Lakes',
        category: 'sports',
        chipLabel: 'Sports',
        date: 'February 8, 2019',
        seed: 'trailhead-sports-3',
      },
      {
        title: 'Cycling The Valley Loop',
        category: 'sports',
        chipLabel: 'Sports',
        date: 'February 6, 2019',
        seed: 'trailhead-sports-4',
      },
    ],
  },
  {
    heading: 'Travel',
    category: 'travel',
    chipLabel: 'Travel',
    featured: {
      title: 'The Quiet Trails Of The High Sierra',
      category: 'travel',
      chipLabel: 'Travel',
      author: 'By Erin Vance',
      date: 'February 12, 2019',
      excerpt: 'Fewer crowds, bigger views — the classic Sierra loops without the queue.',
      seed: 'trailhead-travel-1',
    },
    small: [
      {
        title: 'Weekend Getaways From The City',
        category: 'travel',
        chipLabel: 'Travel',
        date: 'February 10, 2019',
        seed: 'trailhead-travel-2',
      },
      {
        title: 'Road Tripping The Coastal Route',
        category: 'travel',
        chipLabel: 'Travel',
        date: 'February 8, 2019',
        seed: 'trailhead-travel-3',
      },
      {
        title: 'Hidden Canyons Worth The Detour',
        category: 'travel',
        chipLabel: 'Travel',
        date: 'February 6, 2019',
        seed: 'trailhead-travel-4',
      },
    ],
  },
  {
    heading: 'Lifestyle',
    category: 'lifestyle',
    chipLabel: 'Lifestyle',
    featured: {
      title: 'Why We Walk: Notes From The Trail',
      category: 'lifestyle',
      chipLabel: 'Lifestyle',
      author: 'By Jordan Lee',
      date: 'February 12, 2019',
      excerpt: 'A slow essay on miles, silence and the friends you make at camp.',
      seed: 'trailhead-lifestyle-1',
    },
    small: [
      {
        title: 'Camp Coffee And Slow Mornings',
        category: 'lifestyle',
        chipLabel: 'Lifestyle',
        date: 'February 10, 2019',
        seed: 'trailhead-lifestyle-2',
      },
      {
        title: 'A Cozy Cabin Reading List',
        category: 'lifestyle',
        chipLabel: 'Lifestyle',
        date: 'February 8, 2019',
        seed: 'trailhead-lifestyle-3',
      },
      {
        title: 'Meal Prep For The Trail',
        category: 'lifestyle',
        chipLabel: 'Lifestyle',
        date: 'February 6, 2019',
        seed: 'trailhead-lifestyle-4',
      },
    ],
  },
  {
    heading: 'Nature',
    category: 'nature',
    chipLabel: 'Nature',
    featured: {
      title: 'Ten Ridgelines Every Backpacker Should Know',
      category: 'nature',
      chipLabel: 'Nature',
      author: 'By Carrol Atkinson',
      date: 'February 12, 2019',
      excerpt:
        'From granite domes to knife-edge ridges, these ten routes stitch together the best of the backcountry.',
      seed: 'trailhead-nature-1',
    },
    small: [
      {
        title: 'Spring Wildflower Routes',
        category: 'nature',
        chipLabel: 'Nature',
        date: 'February 10, 2019',
        seed: 'trailhead-nature-2',
      },
      {
        title: 'Birdwatching At Dawn',
        category: 'nature',
        chipLabel: 'Nature',
        date: 'February 8, 2019',
        seed: 'trailhead-nature-3',
      },
      {
        title: 'Ancient Forests To Wander',
        category: 'nature',
        chipLabel: 'Nature',
        date: 'February 6, 2019',
        seed: 'trailhead-nature-4',
      },
    ],
  },
]

/* ── Footer ──────────────────────────────────────────────────────────── */

export const aboutHeading = 'About Us'
export const aboutText =
  'Trailhead is a hiking and outdoor-living magazine — trail guides, gear notes and slow stories from the mountains, written by people who actually walk them.'
export const quickMenuHeading = 'Quick Menu'
export const quickMenuLeft = ['About Us', 'Advertise', 'Careers', 'Subscribes'] as const
export const quickMenuRight = ['Travel', 'Lifestyle', 'Sports', 'Nature'] as const
export const subscribeHeading = 'Subscribe'
export const subscribeText = 'Get new trail guides and gear notes straight to your inbox.'
export const subscribePlaceholder = 'Email address'
export const subscribeLabel = 'Subscribe'
export const subscribeConfirmation = 'Thanks for subscribing!'
export const connectHeading = 'Connect With Us'
export const footerCredit = 'This template is made with ♥ by Component Dock'
export const footerCreditUrl = 'https://www.componentdock.com/'
export const componentDockName = 'Component Dock'
export const componentDockUrl = 'https://www.componentdock.com/'
export const footerCopyright = (year: number): string => `Copyright © ${year} All rights reserved`
