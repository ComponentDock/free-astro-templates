export const siteName = 'Saffron'
export const tagline = 'Personal Blog'
export const skipLabel = 'Skip to main content'
export const welcomeText = 'Hello nice people, welcome to my blog'
export const contactEmail = 'hello@saffron.blog'
export const searchPlaceholder = 'Search'

export const navLinks = ['Home', 'Featured', 'About', 'Categories', 'Contact'] as const

export interface NavLink {
  label: string
  href: string
}

export const homeMenu: NavLink[] = [
  { label: 'Featured', href: '#blog' },
  { label: 'About', href: '#about' },
  { label: 'Categories', href: '#categories' },
]

export const categoriesSubmenu: NavLink[] = [
  { label: 'Travel', href: '#categories' },
  { label: 'Fashion', href: '#categories' },
  { label: 'Lifestyle', href: '#categories' },
]

export type SocialBrand = 'facebook' | 'twitter' | 'instagram' | 'vimeo' | 'pinterest'

export interface SocialLink {
  brand: SocialBrand
  label: string
  href: string
}

export const socialLinks: SocialLink[] = [
  { brand: 'facebook', label: 'Facebook', href: '#' },
  { brand: 'twitter', label: 'Twitter', href: '#' },
  { brand: 'instagram', label: 'Instagram', href: '#' },
  { brand: 'vimeo', label: 'Vimeo', href: '#' },
  { brand: 'pinterest', label: 'Pinterest', href: '#' },
]

/* Brand glyphs as a single filled path each — icon libraries no longer
   ship brand marks, so both SocialLinks renderers (React island +
   static .astro) draw these inline SVG paths. */
export const brandIcons: Record<SocialBrand, string> = {
  facebook:
    'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  twitter:
    'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  instagram:
    'M12 2.163c3.204 0 3.584.012 4.85.07 1.17.055 1.805.249 2.227.415.56.217.96.476 1.381.897.421.421.68.821.897 1.381.166.422.36 1.057.415 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.055 1.17-.249 1.805-.415 2.227-.217.56-.476.96-.897 1.381-.421.421-.821.68-1.381.897-.422.166-1.057.36-2.227.415-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.055-1.805-.249-2.227-.415-.56-.217-.96-.476-1.381-.897-.421-.421-.68-.821-.897-1.381-.166-.422-.36-1.057-.415-2.227-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.055-1.17.249-1.805.415-2.227.217-.56.476-.96.897-1.381.421-.421.821-.68 1.381-.897.422-.166 1.057-.36 2.227-.415 1.266-.058 1.646-.07 4.85-.07zm0 1.802c-3.15 0-3.523.012-4.767.069-.99.045-1.528.21-1.886.35-.474.184-.812.404-1.168.76-.356.356-.576.694-.76 1.168-.14.358-.305.896-.35 1.886-.057 1.244-.069 1.617-.069 4.767s.012 3.523.069 4.767c.045.99.21 1.528.35 1.886.184.474.404.812.76 1.168.356.356.694.576 1.168.76.358.14.896.305 1.886.35 1.244.057 1.617.069 4.767.069s3.523-.012 4.767-.069c.99-.045 1.528-.21 1.886-.35.474-.184.812-.404 1.168-.76.356-.356.576-.694.76-1.168.14-.358.305-.896.35-1.886.057-1.244.069-1.617.069-4.767s-.012-3.523-.069-4.767c-.045-.99-.21-1.528-.35-1.886-.184-.474-.404-.812-.76-1.168a3.131 3.131 0 0 0-1.168-.76c-.358-.14-.896-.305-1.886-.35-1.244-.057-1.617-.069-4.767-.069zm0 3.064a4.971 4.971 0 1 1 0 9.942 4.971 4.971 0 0 1 0-9.942zm0 1.802a3.169 3.169 0 1 0 0 6.338 3.169 3.169 0 0 0 0-6.338zm5.075-3.204a1.163 1.163 0 1 1 0 2.325 1.163 1.163 0 0 1 0-2.325z',
  vimeo:
    'M23.977 6.417c-.105 2.338-1.739 5.543-4.894 9.609-3.268 4.247-6.026 6.37-8.29 6.37-1.409 0-2.578-1.294-3.553-3.881l-1.918-7.114c-.719-2.584-1.488-3.878-2.312-3.878-.179 0-.806.378-1.881 1.132L0 9.057a315.062 315.062 0 0 0 3.501-3.128c1.579-1.368 2.765-2.085 3.554-2.159 1.867-.18 3.016 1.1 3.447 3.838.465 2.953.789 4.789.971 5.507.539 2.45 1.131 3.674 1.776 3.674.502 0 1.256-.796 2.265-2.385 1.004-1.589 1.54-2.797 1.612-3.628.144-1.371-.395-2.061-1.614-2.061-.574 0-1.167.121-1.777.391 1.186-3.868 3.434-5.757 6.762-5.637 2.473.06 3.628 1.664 3.493 4.797Z',
  pinterest:
    'M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0Z',
}

/** Seeded placeholder image url (no assets are copied). */
export const imgUrl = (seed: string, width: number, height: number): string =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`

export interface HeroSlide {
  seed: string
  category: string
  headline: string
  date: string
}

export const heroSlides: HeroSlide[] = [
  {
    seed: 'saffron-slide-1',
    category: 'Travel',
    headline: 'Travel, Love, Live',
    date: '29 October, 2026',
  },
  {
    seed: 'saffron-slide-2',
    category: 'Travel',
    headline: 'Wander Far, Remember More',
    date: '2 November, 2026',
  },
]

export interface BlogPost {
  seed: string
  category: string
  title: string
  date: string
  excerpt: string
  likes: string
  comments: string
}

const post = (
  seed: string,
  title: string,
  date: string,
  excerpt: string,
  likes: string,
  comments: string,
): BlogPost => ({ seed, category: 'Travel', title, date, excerpt, likes, comments })

export const featuredPosts: BlogPost[] = [
  post(
    'saffron-post-1',
    'This is post about travel, adventure and fun',
    'Monday, 13 October 2026',
    'Some mornings begin with a map spread across the kitchen table and a train ticket that goes one stop too far. This is the story of a week spent following the river instead of the itinerary.',
    '03',
    '06',
  ),
  post(
    'saffron-post-2',
    'This is post for the ones that love to travel',
    'Monday, 13 October 2026',
    'For everyone who keeps a packed bag by the door: a short field guide to the small rituals of leaving — the playlist, the notebook, and the window seat you always ask for.',
    '12',
    '04',
  ),
]

export const gridPosts: BlogPost[] = [
  post(
    'saffron-post-3',
    'How to paint the wall and street',
    'Monday, 13 October 2026',
    'A morning with the muralists of the old quarter, where colour arrives one roller at a time.',
    '08',
    '02',
  ),
  post(
    'saffron-post-4',
    'One more night in the local clubs',
    'Monday, 13 October 2026',
    'The basement venues that still book the bands nobody has heard of yet — and why they matter.',
    '21',
    '09',
  ),
  post(
    'saffron-post-5',
    'A new festival in your town',
    'Monday, 13 October 2026',
    'Three days of street food, slow music and paper lanterns, all within walking distance of home.',
    '15',
    '07',
  ),
  post(
    'saffron-post-6',
    'How to make your home modern',
    'Monday, 13 October 2026',
    'Warm minimalism without the showroom feel: linen, clay, one good lamp and a lot of daylight.',
    '33',
    '11',
  ),
]

export const splitPost: BlogPost = post(
  'saffron-post-7',
  'How to throw the best engagement party',
  'Monday, 13 October 2026',
  'A long table under the lemon trees, handwritten place cards, and a guest list that fits on one page — the small party we keep coming back to.',
  '27',
  '08',
)

export const posts: BlogPost[] = [...featuredPosts, ...gridPosts, splitPost]

export const authorName = 'Cristine Smith'
export const authorBio =
  'Travel writer and slow-morning enthusiast. I collect train timetables, corner bakeries and the stories that happen between two cities.'
export const authorSeed = 'saffron-author'
export const authorSignature = 'Cristine'
export const authorReadMore = 'READ MORE'

export interface CategoryCard {
  name: string
  seed: string
}

export const categoryCards: CategoryCard[] = [
  { name: 'Travel', seed: 'saffron-cat-1' },
  { name: 'Fashion', seed: 'saffron-cat-2' },
  { name: 'Lifestyle', seed: 'saffron-cat-3' },
  { name: 'Design', seed: 'saffron-cat-4' },
]

export interface LatestPost {
  seed: string
  category: string
  title: string
  date: string
}

export const latestPosts: LatestPost[] = [
  {
    seed: 'saffron-latest-1',
    category: 'Travel',
    title: 'One more night in the clubs',
    date: 'Monday, 13 October 2026',
  },
  {
    seed: 'saffron-latest-2',
    category: 'Travel',
    title: 'Travel lights in winter',
    date: 'Monday, 13 October 2026',
  },
  {
    seed: 'saffron-latest-3',
    category: 'Travel',
    title: 'How to travel with no money',
    date: 'Monday, 13 October 2026',
  },
  {
    seed: 'saffron-latest-4',
    category: 'Travel',
    title: 'Smile 10 times a day',
    date: 'Monday, 13 October 2026',
  },
]

export const tags = [
  'design',
  'fashion',
  'travel',
  'music',
  'video',
  'photography',
  'adventure',
] as const

export const instagramSideSeeds = [
  'saffron-side-1',
  'saffron-side-2',
  'saffron-side-3',
  'saffron-side-4',
  'saffron-side-5',
  'saffron-side-6',
]

export const instagramStripSeeds = [
  'saffron-strip-1',
  'saffron-strip-2',
  'saffron-strip-3',
  'saffron-strip-4',
  'saffron-strip-5',
  'saffron-strip-6',
  'saffron-strip-7',
]

export const newsletterHeading = 'Subscribe to our newsletter'
export const newsletterPlaceholder = 'Your email here'
export const newsletterConfirmation = 'Thanks for subscribing — check your inbox to confirm.'

export const sideTitles = {
  categories: 'Categories',
  latest: 'Latest Posts',
  advertisement: 'Advertisement',
  instagram: 'Instagram',
  tags: 'Tags',
} as const

export const advertisementSeed = 'saffron-ad'
export const advertisementLabel = 'DISCOVER'

export const instagramStripTitle = 'Follow me © instagram'
export const footerNote = 'All rights reserved.'
export const creditLabel = 'Component Dock'
export const creditUrl = 'https://www.componentdock.com/'
export const copyrightYear = new Date().getFullYear()
