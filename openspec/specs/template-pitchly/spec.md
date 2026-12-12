# Template: Pitchly (Business Promotion Landing)

## Purpose

Pitchly is a single-page business/promotion landing template in the
**free-astro-templates** monorepo. It is the Astro recreation of the same
design the React pipeline already shipped (`free-react-templates/apps/pitchly`),
under the same assigned name `apps/pitchly` so all three repos map to one
template. The React app is the primary reference: it is ported
section-for-section into static `.astro` components plus React islands only
where the design genuinely has behaviour.

The page argues one thing — promote a business: open on a dark photo hero
with a "Watch video" pill and a rotating phone-screen preview, pitch three
highlight tiles, run a sky-gradient showcase carousel, list three special
features, price three plans over a parallax photo, show four team members,
let clients praise it, answer three FAQ questions, strip five client names,
publish three blog cards, and close with a gradient contact footer carrying
the form, socials and the marketplace credit.

- **Source slug:** `colid` — provenance lives only in this spec,
  `TEMPLATES.md` and the commit text (binding rule: no source-site string
  anywhere under `apps/pitchly/`).
- **New name:** `pitchly` (apps/pitchly, `@free-astro-templates/pitchly`) —
  one lowercase word; never the source name.
- **Category:** App Landing Page — the TEMPLATES.md row is `[~]`/`[x]`
  under the same entry the React repo uses.
- **Stack:** Astro (current major, `output: 'static'`, no server adapter) +
  Tailwind CSS 4 via `@tailwindcss/vite` + TypeScript strict + React islands
  (`@astrojs/react`, all `client:load`).

## Design reference (replication findings)

- **Primary reference:** `/root/free-react-templates/apps/pitchly` — source
  and tests, ported component-for-component.
- **Secondary reference:** the live preview linked from TEMPLATES.md and
  the preview screenshot in TEMPLATES.md.
- **Structure (1:1, reference order):**
  1. Navbar (sticky, `z-50`, white/`dark:bg-gray-950`) — brand "Pitchly"
     (`font-display text-2xl font-bold text-primary-600`), anchors Home
     `#home` / Service `#service` / Features `#features` / Pricing
     `#pricing` / Team `#team` / FAQ `#faq` / Blog `#blog` / Contact
     `#contact` (hidden below `lg`), and the dark-mode toggle disc.
  2. Hero (`#home`, `bg-night`) — seeded full-bleed photo (`opacity-40`)
     under a `from-primary-300 to-primary-500 opacity-20` gradient wash, one
     `h1` "It's all about Promoting your Business", blurb, white pill
     "Watch video" → vimeo `317571768` (with lucide Play geometry), and a
     right-side phone frame (`border-8 border-gray-800`) whose 5 seeded
     screens rotate via prev/next chevrons + 5 dots.
  3. Highlights (`#service`, `bg-paper`) — three icon tiles: Easy to Use
     (Zap), Awesome Design (Palette), Easy to Customize (Sliders).
  4. Showcase — sky-gradient band (`from-primary-300 to-primary-500`) with
     a 2-slide carousel ("Easy to Build", "Easy to Use" — photo + title +
     description + white `Read more` pill → `#features`), prev/next
     chevrons + 2 dots.
  5. Special Features (`#features`, `bg-paper`) — heading + three tiles:
     Creative Design (Lightbulb), Unlimited Features (Infinity),
     Full Free Chat (MessageCircle).
  6. Pricing (`#pricing`) — parallax seeded photo under a
     `from-primary-300 to-primary-500 opacity-80` wash, "Affordable Price",
     three white cards — Basic $20 / Standard $39 / Unlimited $59 per
     month — each listing 100 MB Disk Space, 2 Subdomains, 5 Email
     Accounts, Webmail Support, Customer Support 24/7 + `Purchase` button.
  7. Team (`#team`, `bg-paper`) — "Special Team", four seeded avatars:
     Jemy Sedonce (Co. Founder), Deborah Brown (UX Designer), Harry Banks
     (Founder), Victoria Clark (Creative Director).
  8. Testimonials (`#testimonials`, `bg-paper`) — "Client Says" carousel of
     three "AR Rahman" quotes with prev/next chevrons + dots.
  9. FAQ (`#faq`, `bg-paper`) — "Frequently Asked Questions" + single-open
     accordion of three questions with ChevronDown rotation.
  10. Clients (`#clients`, `bg-night`) — five uppercase client names
      (Acme Corp, Globex, Initech, Umbrella, Wayne Enterprises).
  11. Blog (`#blog`, `bg-paper`) — "Beautiful Place for your Great Journey"
      - three cards (seeded image, same title, `Admin | Feb 01, 2017`,
        excerpt, `Read more`).
  12. Contact footer (`#contact`, `from-primary-300 to-primary-500`) —
      "Contact with us" + blurb, MapPin/Phone/Mail rows (Address: Box 564,
      Disneyland USA; Telephone: +880\*\*\*\*6495 · +880\*\*\*\*0471;
      E-mail: youremail@example.com · example@mail.com), the contact form
      island (name/email/subject/message + white `Submit` pill), then the
      bottom bar: `Copyright © <year> Pitchly. All rights reserved.`, the
      marketplace credit linking `https://www.componentdock.com/` labelled
      `Component Dock`, and four social circles (Facebook, X, Instagram,
      LinkedIn).
- **Design tokens (from the React port's `src/index.css`, ported 1:1 into
  the app's `@theme` after the shared `tokens.css` import — later `@theme`
  wins, so the build test asserts the shared indigo `#4f46e5` is absent):**
  - Brand `primary` sky-blue ramp keyed on **`500 #138fc2`** (reference
    sky gradient `#75cbe7 → #138fc2`), `600 #2f60c3` (royal-blue buttons),
    `300 #75cbe7`, plus 50/100/200/400/700/800/900.
  - Section backgrounds: `paper #f2fefe` (light cyan bands), `night
#000000` (hero base, client strip), `muted #515656` (price cards).
  - Class-based dark mode (`@custom-variant dark`) — the toggle island
    owns the `.dark` flip; bands carry `dark:` variants exactly as the
    React reference does.
  - Font: **Poppins** (300–700), Google Fonts `<link>` in `index.astro`,
    used for both `--font-sans` and `--font-display`.
- **Imagery:** seeded placeholders only —
  `https://picsum.photos/seed/pitchly-<slot>/<w>/<h>` (hero, 5 phone
  screens, 2 showcase photos, pricing parallax, 4 avatars, 3 blog images).
  Icons are lucide geometries (extracted from the reference repo's
  `lucide-react`) rendered inline through `Icon.astro` (static) or as
  inlined SVG paths inside the islands; brand social SVG paths copied 1:1
  from the React `SocialLinks`. No asset is copied.

## React islands budget (the interactivity policy)

The page SHALL ship static `.astro` markup for every band that is pure
content, and **exactly six React islands**, all hydrated with
`client="load"`:

| #   | island         | why behaviour is required                                    |
| --- | -------------- | ------------------------------------------------------------ |
| 1   | `Navbar`       | sticky header with the dark-mode flip (`.dark` on `<html>`)  |
| 2   | `HeroScreens`  | 5-screen phone preview: prev/next chevrons + dots need state |
| 3   | `Showcase`     | 2-slide carousel (prev/next + dots, wraps)                   |
| 4   | `Testimonials` | 3-quote carousel (prev/next + dots, wraps)                   |
| 5   | `Faq`          | single-open accordion (`aria-expanded` per question)         |
| 6   | `ContactForm`  | prevents the footer form from reloading the page             |

Static-only (zero JS): hero photo/gradient/headline/blurb/watch-video link,
highlight tiles, special-feature tiles, pricing cards, team cards, client
strip, blog cards, contact footer shell (heading, details, bottom bar,
social circles).

## Requirements

### Requirement: Navigation bar

The system SHALL render a sticky navigation bar with the site name
"Pitchly", anchor links to the page's sections, and a dark-mode toggle
button.

#### Scenario: Navbar content

- **GIVEN** the page is rendered
- **WHEN** the page loads
- **THEN** the navbar SHALL show the site name "Pitchly" and links to Home, Service, Features, Pricing, Team, FAQ, Blog, and Contact
- **AND** the navbar SHALL show a dark-mode toggle button

#### Scenario: Dark mode toggle

- **GIVEN** the page is rendered
- **WHEN** the user presses the dark-mode toggle
- **THEN** the `.dark` class SHALL be toggled on the document root element
- **AND** the toggle SHALL reflect the current mode

### Requirement: Hero section

The system SHALL render a full-width hero with a photo background and
gradient wash, a level-1 headline, a blurb, a "Watch video" button, and a
rotating phone-screen preview.

#### Scenario: Hero content

- **GIVEN** the page is rendered
- **WHEN** the hero is displayed
- **THEN** it SHALL contain one level-1 heading "It's all about Promoting your Business"
- **AND** it SHALL show a "Watch video" button linking to vimeo `317571768`
- **AND** it SHALL show an app screenshot preview

#### Scenario: Screen preview navigation

- **GIVEN** the hero screen preview is displayed
- **WHEN** the user presses the next arrow or a dot
- **THEN** the visible screenshot SHALL change accordingly
- **AND** the previous arrow SHALL wrap back to the last screen

### Requirement: Highlight tiles

The system SHALL render three highlight tiles with icons and blurbs.

#### Scenario: Highlights content

- **GIVEN** the page is rendered
- **WHEN** the highlights section is displayed
- **THEN** it SHALL show tiles titled "Easy to Use", "Awesome Design", and "Easy to Customize", each with a blurb

### Requirement: Showcase carousel

The system SHALL render a sky-gradient showcase band with a carousel of
feature slides, each with a photo, title, description, and "Read more"
link.

#### Scenario: Showcase content

- **GIVEN** the page is rendered
- **WHEN** the showcase band is displayed
- **THEN** it SHALL show slides titled "Easy to Build" and "Easy to Use" with "Read more" links

#### Scenario: Showcase navigation

- **GIVEN** the showcase carousel is displayed
- **WHEN** the user presses the next/previous arrows or a dot
- **THEN** the visible slide SHALL change accordingly

### Requirement: Special features section

The system SHALL render a special features section with a heading and three
feature tiles.

#### Scenario: Special features content

- **GIVEN** the page is rendered
- **WHEN** the special features section is displayed
- **THEN** it SHALL contain a heading "Special Features"
- **AND** it SHALL show tiles titled "Creative Design", "Unlimited Features", and "Full Free Chat"

### Requirement: Pricing section

The system SHALL render a pricing section with a heading and three plans,
each with features and a purchase button.

#### Scenario: Pricing content

- **GIVEN** the page is rendered
- **WHEN** the pricing section is displayed
- **THEN** it SHALL contain a heading "Affordable Price"
- **AND** it SHALL show "Basic" at $20/month, "Standard" at $39/month, and "Unlimited" at $59/month
- **AND** each plan SHALL list disk space, subdomains, email accounts, webmail support, and 24/7 support, with a "Purchase" button

### Requirement: Team section

The system SHALL render a team section with a heading and four members.

#### Scenario: Team content

- **GIVEN** the page is rendered
- **WHEN** the team section is displayed
- **THEN** it SHALL show members "Jemy Sedonce", "Deborah Brown", "Harry Banks", and "Victoria Clark" with roles

### Requirement: Testimonials section

The system SHALL render a testimonials carousel with quotes and controls.

#### Scenario: Testimonial content

- **GIVEN** the page is rendered
- **WHEN** the testimonials section is displayed
- **THEN** it SHALL show quotes attributed to "AR Rahman"

#### Scenario: Carousel navigation

- **GIVEN** the testimonials carousel is displayed
- **WHEN** the user presses the next/previous arrows or a dot
- **THEN** the visible quote SHALL change accordingly

### Requirement: FAQ section

The system SHALL render an FAQ section with a heading and an accordion of
questions.

#### Scenario: FAQ content

- **GIVEN** the page is rendered
- **WHEN** the FAQ section is displayed
- **THEN** it SHALL contain a heading "Frequently Asked Questions"
- **AND** it SHALL show at least three questions with expandable answers

#### Scenario: Single-open accordion

- **GIVEN** the FAQ accordion is rendered
- **WHEN** the user opens a question
- **THEN** its answer SHALL appear and `aria-expanded` SHALL be `true`
- **AND** opening another question SHALL close the previously open one

### Requirement: Client strip

The system SHALL render a client strip listing five client names.

#### Scenario: Client strip content

- **GIVEN** the page is rendered
- **WHEN** the client strip is displayed
- **THEN** it SHALL list Acme Corp, Globex, Initech, Umbrella, and Wayne Enterprises

### Requirement: Blog section

The system SHALL render a blog section with three article cards.

#### Scenario: Blog content

- **GIVEN** the page is rendered
- **WHEN** the blog section is displayed
- **THEN** it SHALL show three cards titled "Beautiful Place for your Great Journey"
- **AND** each card SHALL show an author and a date

### Requirement: Contact footer

The system SHALL render a contact footer with contact details, a contact
form, and a copyright line.

#### Scenario: Contact footer content

- **GIVEN** the page is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL show "Contact with us", an address, telephone, and email details
- **AND** it SHALL show a contact form with a "Submit" button
- **AND** it SHALL show social links and a copyright line for "Pitchly"

#### Scenario: Contact submit does not navigate

- **GIVEN** the contact form is rendered
- **WHEN** the visitor submits the form
- **THEN** the page SHALL NOT reload or navigate

### Requirement: Page composition

The system SHALL compose all sections in a single page with a main landmark
and a document title.

#### Scenario: Full page render

- **GIVEN** the Pitchly page is rendered
- **WHEN** the page loads
- **THEN** the page SHALL compose the navbar in the banner landmark, all sections in the main landmark, and the contact footer in the contentinfo landmark
- **AND** the document title SHALL be "Pitchly — Business Landing Template"

### Requirement: Component Dock attribution

The system SHALL credit Component Dock — the marketplace that publishes
this template — with a visible link to `https://www.componentdock.com/` in
the site footer (AGENTS.md rule). The credit is chrome, not source content:
it SHALL NOT change the footer's own layout or copy beyond the credit
line.

#### Scenario: Footer attribution

- **GIVEN** any page of the template is rendered
- **WHEN** the footer is displayed
- **THEN** it SHALL contain an anchor whose `href` is `https://www.componentdock.com/`
- **AND** the anchor's text SHALL name Component Dock

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/pitchly/` may contain the source site's name, a source-site
URL, or the source template's name — code, comments, CSS, markup, metadata
and filenames included. Provenance lives only in this spec, `TEMPLATES.md`
and the commit text; where the source paints its own credit line, the
recreation SHALL credit Component Dock (`https://www.componentdock.com/`)
instead.

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/pitchly/` is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL pointing at it
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

### Requirement: React islands budget

The built page SHALL contain exactly six `<astro-island>` elements, all
with `client="load"` — `Navbar`, `HeroScreens`, `Showcase`,
`Testimonials`, `Faq`, and `ContactForm`. Every other section SHALL be
static `.astro` markup emitting no client JavaScript.

#### Scenario: Island count

- **GIVEN** the built `dist/index.html`
- **WHEN** `<astro-island>` elements are counted
- **THEN** there are exactly six and each carries `client="load"`

### Requirement: Verification strategy

`.astro` files cannot be instrumented by the coverage provider, so the
static page SHALL be verified by `npx astro check` clean plus a
build-output test asserting the exported `dist/index.html` contains the
required sections and the Component Dock footer link. The React islands
and shared TypeScript SHALL hold 100 % lines/functions/branches/statements
coverage.

#### Scenario: Gates

- **GIVEN** the gates run
- **WHEN** `npm run check`, `npx eslint .`, `npx vitest run`, `npm run build`
  complete
- **THEN** all four pass with 100 % coverage thresholds met

## Verification checklist

- [x] Spec validates: `npx openspec validate --specs` passes
- [x] Tokens: sky `primary` (brand `500 #138fc2`, `600 #2f60c3`,
      `300 #75cbe7`), `paper #f2fefe`, `night #000000`, `muted #515656`,
      Poppins, class-based dark variant — indigo `#4f46e5` absent from the
      built CSS
- [x] Navbar (sticky island): brand "Pitchly" + eight anchors (Home,
      Service, Features, Pricing, Team, FAQ, Blog, Contact) + toggle; dark
      mode flips `.dark` on `<html>`
- [x] Hero (`#home`): one `h1` "It's all about Promoting your Business",
      blurb, "Watch video" → vimeo 317571768, seeded photo + gradient
      wash, phone-frame screen island (5 screens, chevrons + dots)
- [x] Highlights (`#service`, `bg-paper`): three tiles Easy to Use /
      Awesome Design / Easy to Customize with lucide Zap/Palette/Sliders
      geometry
- [x] Showcase: sky-gradient band, 2 slides (Easy to Build / Easy to Use)
      with photo, blurb, `Read more` → `#features`, chevrons + dots
- [x] Special Features (`#features`): heading + three tiles Creative
      Design / Unlimited Features / Full Free Chat (Lightbulb, Infinity,
      MessageCircle geometry)
- [x] Pricing (`#pricing`): "Affordable Price" + Basic $20 / Standard $39
      / Unlimited $59 cards with five features + `Purchase`, parallax photo + gradient wash
- [x] Team (`#team`): four members with seeded avatars and roles
- [x] Testimonials (`#testimonials`): "Client Says" + 3 AR Rahman quotes,
      chevrons + dots
- [x] FAQ (`#faq`): heading + three single-open accordion questions with
      ChevronDown rotation
- [x] Clients (`#clients`, `bg-night`): five uppercase client names
- [x] Blog (`#blog`): three cards (title, `Admin | Feb 01, 2017`, excerpt,
      `Read more`)
- [x] Contact footer (`#contact`): "Contact with us" + MapPin/Phone/Mail
      rows + form island (4 fields + `Submit`) + copyright with current
      year + Component Dock credit + four social circles
- [x] Title "Pitchly — Business Landing Template"; banner/main/contentinfo
      landmarks; one `h1`
- [x] Exactly six `<astro-island>` elements, all `client="load"`
- [x] No source-site string in any file under `apps/pitchly/`; no copied
      SVG/font/stylesheet; images from `picsum.photos/seed/pitchly-…`
- [x] Gates green: `astro check`, `eslint .`, `vitest run` (100 % coverage
      on islands), `astro build`
