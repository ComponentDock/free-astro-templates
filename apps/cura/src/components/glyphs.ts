/**
 * glyphs — lucide geometry shared by the React islands (via Glyph) and the
 * static bands (via Icon.astro). Values are extracted from the reference
 * repo's lucide-react icon modules (v1.48.0) and are strings exactly as
 * lucide writes them (the credit-card icon's two line elements are
 * folded into equivalent "M … L …" path data).
 *
 * This app needs: Phone / Clock / TriangleAlert (top bar), Cross / Menu /
 * X / Sun / Moon (navbar island), ArrowRight / Check / Star (hero),
 * ShieldCheck / HeartPulse / Calendar / Siren / Stethoscope (slider +
 * services), Banknote / CreditCard (insurance), Award / Users (about),
 * MapPin / Mail / Send (contact + footer), CircleCheck (CheckCircle2 in
 * the booking + contact forms), Quote (testimonials) and ArrowUp (back to
 * top).
 */

export const phonePaths = [
  'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384',
] as const

export const clockPaths = ['M12 6v6l4 2'] as const
export const clockCircles = [
  {
    cx: '12',
    cy: '12',
    r: '10',
  },
] as const

export const triangleAlertPaths = [
  'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3',
  'M12 9v4',
  'M12 17h.01',
] as const

export const crossPaths = [
  'M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z',
] as const

export const menuPaths = ['M4 5h16', 'M4 12h16', 'M4 19h16'] as const

export const xPaths = ['M18 6 6 18', 'm6 6 12 12'] as const

export const sunPaths = [
  'M12 2v2',
  'M12 20v2',
  'm4.93 4.93 1.41 1.41',
  'm17.66 17.66 1.41 1.41',
  'M2 12h2',
  'M20 12h2',
  'm6.34 17.66-1.41 1.41',
  'm19.07 4.93-1.41 1.41',
] as const
export const sunCircles = [
  {
    cx: '12',
    cy: '12',
    r: '4',
  },
] as const

export const moonPaths = [
  'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
] as const

export const arrowRightPaths = ['M5 12h14', 'm12 5 7 7-7 7'] as const

export const checkPaths = ['M20 6 9 17l-5-5'] as const

export const starPaths = [
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
] as const

export const shieldCheckPaths = [
  'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
  'm9 12 2 2 4-4',
] as const

export const heartPulsePaths = [
  'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5',
  'M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27',
] as const

export const calendarPaths = ['M8 2v3', 'M16 2v3', 'M3 9h18'] as const
export const calendarRects = [
  {
    x: '3',
    y: '3',
    width: '18',
    height: '18',
    rx: '2',
  },
] as const

export const sirenPaths = [
  'M7 18v-6a5 5 0 1 1 10 0v6',
  'M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z',
  'M21 12h1',
  'M18.5 4.5 18 5',
  'M2 12h1',
  'M12 2v1',
  'm4.929 4.929.707.707',
  'M12 12v6',
] as const

export const stethoscopePaths = [
  'M11 2v2',
  'M5 2v2',
  'M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1',
  'M8 15a6 6 0 0 0 12 0v-3',
] as const
export const stethoscopeCircles = [
  {
    cx: '20',
    cy: '10',
    r: '2',
  },
] as const

export const banknotePaths = ['M6 12h.01M18 12h.01'] as const
export const banknoteCircles = [
  {
    cx: '12',
    cy: '12',
    r: '2',
  },
] as const
export const banknoteRects = [
  {
    x: '2',
    y: '6',
    width: '20',
    height: '12',
    rx: '2',
  },
] as const

export const creditCardPaths = ['M2 10L22 10', 'M6 14h2'] as const
export const creditCardRects = [
  {
    x: '2',
    y: '5',
    width: '20',
    height: '14',
    rx: '2',
  },
] as const

export const awardPaths = [
  'm15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526',
] as const
export const awardCircles = [
  {
    cx: '12',
    cy: '8',
    r: '6',
  },
] as const

export const usersPaths = [
  'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2',
  'M16 3.128a4 4 0 0 1 0 7.744',
  'M22 21v-2a4 4 0 0 0-3-3.87',
] as const
export const usersCircles = [
  {
    cx: '9',
    cy: '7',
    r: '4',
  },
] as const

export const mapPinPaths = [
  'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
] as const
export const mapPinCircles = [
  {
    cx: '12',
    cy: '10',
    r: '3',
  },
] as const

export const mailPaths = ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'] as const
export const mailRects = [
  {
    x: '2',
    y: '4',
    width: '20',
    height: '16',
    rx: '2',
  },
] as const

export const sendPaths = [
  'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
  'm21.854 2.147-10.94 10.939',
] as const

export const circleCheckPaths = ['m16 9-5.5 5.5L8 12'] as const
export const circleCheckCircles = [
  {
    cx: '12',
    cy: '12',
    r: '10',
  },
] as const

export const quotePaths = [
  'M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
  'M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z',
] as const

export const arrowUpPaths = ['m5 12 7-7 7 7', 'M12 19V5'] as const
