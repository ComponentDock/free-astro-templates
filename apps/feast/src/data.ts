export const brandName = 'Feast'

export const homeLinkLabel = 'Feast home'
export const desktopNavLabel = 'Main navigation'
export const mobileNavLabel = 'Mobile navigation'
export const openMenuLabel = 'Open menu'
export const closeMenuLabel = 'Close menu'
export const ctaLabel = 'Custom Order'

export const navLinks = [
  { label: 'About', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
] as const

export const blogDropdown = [
  { label: 'Blog', href: '#menu' },
  { label: 'Single Post', href: '#menu' },
] as const

export const pagesDropdown = [{ label: 'Elements', href: '#gallery' }] as const

export const contactLink = { label: 'Contact', href: '#footer' } as const

export const imgUrl = (seed: string, w: number, h: number): string =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

export interface HeroSlide {
  heading: string
  description: string
  image: string
}

/** The reference renders the first slide statically — no slider behaviour. */
export const slides: HeroSlide[] = [
  {
    heading: 'Food Catering\nService.',
    description:
      'We provide exceptional catering services for all occasions. From intimate gatherings to grand celebrations, our team delivers unforgettable culinary experiences.',
    image: imgUrl('feast-hero-1', 1920, 800),
  },
  {
    heading: 'Professional\nEvent Catering.',
    description:
      'Let us handle the food while you enjoy the moment. Our expert chefs craft menus tailored to your taste and budget.',
    image: imgUrl('feast-hero-2', 1920, 800),
  },
  {
    heading: 'Delicious Menus\nCustomized.',
    description:
      'From birthday parties to corporate events, we offer a wide range of cuisines and presentation styles to match your vision.',
    image: imgUrl('feast-hero-3', 1920, 800),
  },
]

export const serviceDescription =
  'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'

export type ServiceIcon = 'gift' | 'cake' | 'party-popper' | 'calendar' | 'briefcase' | 'truck'

export const services: { icon: ServiceIcon; title: string; description: string }[] = [
  { icon: 'gift', title: 'Birthday Catering', description: serviceDescription },
  { icon: 'cake', title: 'Wedding Service', description: serviceDescription },
  { icon: 'party-popper', title: 'Party Catering', description: serviceDescription },
  { icon: 'calendar', title: 'Event Catering', description: serviceDescription },
  { icon: 'briefcase', title: 'Corporate Service', description: serviceDescription },
  { icon: 'truck', title: 'Catering On Demand', description: serviceDescription },
]

export interface MealOrder {
  name: string
  price: string
  image: string
  items: string[]
}

export const orders: MealOrder[] = [
  {
    name: 'Western Set Meal 01',
    price: '10.00',
    image: imgUrl('feast-meal-1', 400, 300),
    items: [
      'Chicken Fried Rice',
      'Crispy Chicken Fry',
      'Western Pickle',
      'Mixed Vegetable',
      'Soft Drinks',
    ],
  },
  {
    name: 'Western Set Meal 02',
    price: '12.00',
    image: imgUrl('feast-meal-2', 400, 300),
    items: ['Grilled Salmon', 'Caesar Salad', 'Garlic Bread', 'Mashed Potato', 'Sparkling Water'],
  },
  {
    name: 'Western Set Meal 03',
    price: '15.00',
    image: imgUrl('feast-meal-3', 400, 300),
    items: ['Beef Steak', 'French Fries', 'Garden Salad', 'Coleslaw', 'Iced Tea'],
  },
  {
    name: 'Eastern Set Meal 01',
    price: '11.00',
    image: imgUrl('feast-meal-4', 400, 300),
    items: ['Teriyaki Chicken', 'Steamed Rice', 'Miso Soup', 'Edamame', 'Green Tea'],
  },
  {
    name: 'Eastern Set Meal 02',
    price: '13.00',
    image: imgUrl('feast-meal-5', 400, 300),
    items: ['Kung Pao Shrimp', 'Fried Rice', 'Spring Rolls', 'Wonton Soup', 'Jasmine Tea'],
  },
  {
    name: 'Eastern Set Meal 03',
    price: '14.00',
    image: imgUrl('feast-meal-6', 400, 300),
    items: ['Sweet & Sour Pork', 'Noodles', 'Dim Sum', 'Hot & Sour Soup', 'Oolong Tea'],
  },
]

export interface Testimonial {
  name: string
  role: string
  avatar: string
  quote: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Adame Nesane',
    role: 'Chief Customer',
    avatar: imgUrl('feast-avatar-1', 100, 100),
    quote:
      "Outstanding catering service! They handled our company's annual gala flawlessly. The food was exquisite and the presentation was impeccable.",
  },
  {
    name: 'Adam Nahan',
    role: 'Event Director',
    avatar: imgUrl('feast-avatar-2', 100, 100),
    quote:
      "We've used Feast for three consecutive events and they never disappoint. Professional team, delicious food, and always on time.",
  },
  {
    name: 'Sarah Mitchell',
    role: 'Wedding Planner',
    avatar: imgUrl('feast-avatar-3', 100, 100),
    quote:
      "The best catering experience we've had. Our clients always rave about the food quality and variety. Highly recommended!",
  },
]

export const brands = [
  { alt: 'Brand 1', seed: 'feast-brand-1' },
  { alt: 'Brand 2', seed: 'feast-brand-2' },
  { alt: 'Brand 3', seed: 'feast-brand-3' },
  { alt: 'Brand 4', seed: 'feast-brand-4' },
  { alt: 'Brand 5', seed: 'feast-brand-5' },
  { alt: 'Brand 6', seed: 'feast-brand-6' },
  { alt: 'Brand 7', seed: 'feast-brand-7' },
  { alt: 'Brand 8', seed: 'feast-brand-8' },
] as const

export const footerLinks: { title: string; links: string[] }[] = [
  {
    title: 'Top Products',
    links: ['Managed Website', 'Manage Reputation', 'Power Tools', 'Marketing Service'],
  },
  {
    title: 'Quick Links',
    links: ['Jobs', 'Brand Assets', 'Investor Relations', 'Terms of Service'],
  },
  {
    title: 'Features',
    links: ['Jobs', 'Brand Assets', 'Investor Relations', 'Terms of Service'],
  },
  { title: 'Resources', links: ['Guides', 'Research', 'Experts', 'Agencies'] },
]

export const newsletterHeading = 'Newsletter'
export const newsletterBlurb = 'You can trust us. We only send promo offers.'
export const emailLabel = 'Email address'
export const emailInputId = 'feast-newsletter-email'
export const emailPlaceholder = 'Your email address'
export const subscribeLabel = 'Subscribe'
export const thanksMessage = 'Thanks for subscribing!'

export const socials: { label: string; path: string }[] = [
  {
    label: 'Facebook',
    path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
  },
  {
    label: 'Twitter',
    path: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z',
  },
  {
    label: 'Dribbble',
    path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.245.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z',
  },
  {
    label: 'Behance',
    path: 'M7.5 11c1.38 0 2.5-1.12 2.5-2.5S8.88 6 7.5 6H3v5h4.5zM3 18h5c1.38 0 2.5-1.12 2.5-2.5S9.38 13 8 13H3v5zm10-7h5v-1h-5v1zm3-4c-2.76 0-5 2.24-5 5s2.24 5 5 5c1.95 0 3.64-1.12 4.45-2.75h-2.2c-.51.62-1.27 1-2.25 1-1.52 0-2.75-1.23-2.75-2.75h8c.03-.25.05-.5.05-.75 0-2.76-2.24-5-5-5z',
  },
]

export const copyrightBrand = 'Feast. All rights reserved.'
export const creditLead = 'More templates at'
export const componentDockUrl = 'https://www.componentdock.com/'
export const componentDockName = 'Component Dock'
