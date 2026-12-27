# Template: Inkwell (Two-Column Contact Form)

## Purpose

Inkwell is a minimalist two-column contact form template in the
free-astro-templates monorepo. It is an Astro recreation of a free contact
page design (see TEMPLATES.md: "Axole", lines 245/552/2462, which this app
also backs under its second source entry "Contact Form V11", line 1503 — one
react demo URL, two source entries, grouped by demo URL per the pipeline
duplicate rule), built under a different name with the monorepo stack: Astro
(static output) + ONE React island + Tailwind CSS 4 + TypeScript. The React
pipeline's finished `apps/inkwell` port is the primary reference — it
already implemented this design faithfully (spec
`openspec/specs/template-inkwell/spec.md` in the React repo records the
analyzed source and tokens); this spec records the Astro-specific
translation decisions on top of it.

The design is a clean, professional contact page for marketing agencies and
web service providers: an intro text column ("Get in Touch") on the left and
a white form card with separate first/last name fields, email and message on
the right, stacked on mobile, closed by a one-line Component Dock credit.

## Design reference (replication findings)

- **Original:** free contact-page design recorded in TEMPLATES.md as
  "Axole" — https://colorlib.com/wp/template/axole/ (preview screenshot
  `axole-website-template.jpg`); the same app also backs "Contact Form V11"
  — https://colorlib.com/wp/template/contact-form-v11/ (preview screenshot
  `ContactFrom_v11.jpg`). Both entries share the react demo URL
  `componentdock-demo-inkwell.surge.sh`, so both flip with this app.
- **Primary reference:** the React repo's `apps/inkwell` source
  (`App.tsx`, `ContactForm.tsx`, `Footer.tsx`, `index.css`, `index.html`) —
  fetched and read 2026-12-27. Its deployed shell
  (`https://componentdock-demo-inkwell.surge.sh`, HTTP 200) was fetched the
  same day and matches the source.
- **Structure (1:1, section order):**
  1. Page background `bg-bg-page`, content column `max-w-5xl` with
     `px-4 py-16`.
  2. Two-column flex row (`gap-12`, `items-start`, `md:flex-row
md:items-center`): left = intro text (`w-full md:w-1/2`), right = form
     card (`w-full md:w-1/2`).
  3. Intro column: `<h2>` "Get in Touch" (32px bold, `text-text-heading`),
     paragraph "We'd love to hear from you. … ready to help." (base,
     `text-text-body`), note "Fill out the form and we'll get back to you
     within 24 hours." (sm, `text-text-body`).
  4. Form card: `rounded-xl bg-card p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)]`
     wrapping the form.
  5. Form (`aria-label="Contact form"`, `space-y-4`): four controlled fields
     — First Name / Last Name (text), Email Address (email), Your Message
     (textarea, rows 5) — each with an `sr-only` label, a visible
     placeholder, and identical input classes (white bg, `border-input-border`,
     `text-text-primary`, `placeholder-text-placeholder`, focus
     `border-brand` + `ring-brand`); full-width submit button "Send Message"
     (`bg-brand` → hover `bg-brand-dark`, `text-white`).
  6. Footer: `py-8 text-center text-sm` — "More templates at" + "Component
     Dock" link (`text-brand`, hover underline, `target="_blank"
rel="noopener noreferrer"` → `https://www.componentdock.com/`).
  7. Responsive: below `md` the columns stack (intro first, form second).
- **Design tokens (measured from the React reference `src/index.css`, whose
  `@theme` block is this app's token source):**

| Token                      | Value     | Role                                  |
| -------------------------- | --------- | ------------------------------------- |
| `--color-brand`            | `#4a90d9` | submit button, footer link            |
| `--color-brand-dark`       | `#3a7bc8` | button hover                          |
| `--color-bg-page`          | `#f5f7fa` | page background                       |
| `--color-text-heading`     | `#2d3748` | "Get in Touch" heading                |
| `--color-text-body`        | `#4a5568` | intro copy                            |
| `--color-text-placeholder` | `#a0aec0` | input placeholders                    |
| `--color-input-border`     | `#e2e8f0` | input borders                         |
| `--color-card`             | `#ffffff` | form card                             |
| `--font-sans`              | `Inter`   | body font (shared `tokens.css` value) |

- **Provenance:** re-recorded for this spec by the Astro run of 2026-12-27;
  the source URL and screenshots above live only here, in `TEMPLATES.md`
  and in the commit text — never under `apps/inkwell/`.

## Recreation decisions (Astro-specific)

- **Static shell + ONE island.** The page is `src/pages/index.astro` (zero
  JS by default); the only React island is `ContactForm`
  (`client:load`) because controlled field state is behaviour. The intro
  column, card wrapper and footer (`Footer.astro`) are static markup —
  never islanded.
- **Head metadata describes the shipped page.** The React reference's
  `<title>`/description predate its own redesign (they still describe a
  blog), so this page ships `Inkwell — Contact Form Template` and a
  description of the contact design. Deliberate, recorded deviation.
- **Inter actually loads.** The reference head preconnects and links
  Poppins while its stylesheet sets `font-family: 'Inter'` — Inter is the
  spec token, so this page loads Inter via Google Fonts and the token
  resolves.
- **Two inert classes are kept verbatim.** The reference styles inputs with
  `text-text-primary` and the footer with `text-text-muted` but declares no
  `--color-text-primary`/`--color-text-muted` tokens, so those classes
  generate no CSS there; they are carried over unchanged (commented) so the
  class strings match the reference 1:1 — text inherits the body colour
  exactly as it does in the React demo.
- **No dark mode, no images.** The reference declares no dark styling and
  uses no imagery — this app ships neither (no `@custom-variant`, no
  placeholder images to seed).
- **Landmarks added:** the content column sits inside `<main>` for a
  keyboard/SR landmark; visual layout is unchanged.
- Shared tokens come from `packages/ui/tokens.css` (`--font-sans` Inter);
  no shared React components are used, so no `@source` registration is
  needed.

## Requirements

### Requirement: Two-column layout

The template SHALL display a two-column layout on desktop (≥768px) with an
introductory text column on the left and a contact form card on the right.
On mobile (<768px), the columns SHALL stack vertically (intro first).

#### Scenario: Desktop layout shows two columns

- **GIVEN** the viewport width is ≥768px
- **WHEN** the page renders
- **THEN** the intro text and the form card are displayed side by side

#### Scenario: Mobile layout stacks columns

- **GIVEN** the viewport width is <768px
- **WHEN** the page renders
- **THEN** the intro text and the form card are stacked vertically with the
  intro text first

### Requirement: Intro text column

The left column SHALL contain a heading "Get in Touch", descriptive text
about hearing from the user, and a note about 24-hour response time.

#### Scenario: Heading and text are visible

- **WHEN** the exported page loads
- **THEN** a heading "Get in Touch" is visible
- **AND** descriptive text starting "We'd love to hear from you" is visible
- **AND** the note about a 24-hour response time is visible

### Requirement: Contact form with four fields

The form SHALL contain four controlled fields: First Name (text), Last Name
(text), Email (email), and Message (textarea with 5 rows). Each field SHALL
have a visible placeholder and an `sr-only` label for accessibility.

#### Scenario: User fills first name

- **WHEN** the user types "Jane" in the First Name field
- **THEN** the First Name field value is "Jane"

#### Scenario: User fills last name

- **WHEN** the user types "Doe" in the Last Name field
- **THEN** the Last Name field value is "Doe"

#### Scenario: User fills email

- **WHEN** the user types "jane@example.com" in the Email field
- **THEN** the Email field value is "jane@example.com"

#### Scenario: User fills message

- **WHEN** the user types "Hello there!" in the Message field
- **THEN** the Message field value is "Hello there!"

### Requirement: Form submission

The form SHALL prevent default submission (no page reload) when the submit
button "Send Message" is clicked, and SHALL keep the entered values.

#### Scenario: Submit does not reload page

- **GIVEN** all four fields are filled
- **WHEN** the user clicks "Send Message"
- **THEN** the submit event's default is prevented
- **AND** the entered field values remain in the form

### Requirement: Accessible form

The form SHALL have `aria-label="Contact form"` and each field SHALL have an
`sr-only` label associated by `htmlFor`/`id`.

#### Scenario: Form has accessible landmark

- **WHEN** the page loads
- **THEN** a form with the accessible name "Contact form" is present

#### Scenario: Sr-only labels resolve to their fields

- **WHEN** the form is queried by label text
- **THEN** "First Name", "Last Name", "Email Address" and "Message" each
  resolve to their input/textarea

### Requirement: Footer with Component Dock link

The template SHALL display a footer with a link to
https://www.componentdock.com/ branded "Component Dock" that opens in a new
tab with `rel="noopener noreferrer"`.

#### Scenario: Footer link opens in new tab

- **WHEN** the exported page is inspected
- **THEN** a link named "Component Dock" pointing to
  `https://www.componentdock.com/` is present
- **AND** it has `target="_blank"` and `rel="noopener noreferrer"`

### Requirement: Design tokens

The template SHALL use the blue brand colour `#4a90d9`, the light gray page
background `#f5f7fa`, a white card background `#ffffff`, and the Inter font
family, declared as Tailwind 4 `@theme` tokens.

#### Scenario: Brand colour is applied

- **WHEN** the built stylesheet is inspected
- **THEN** the brand token `#4a90d9` is declared
- **AND** the submit button renders with the brand background

#### Scenario: Page has light background and Inter

- **WHEN** the built page and stylesheet are inspected
- **THEN** the page background token `#f5f7fa` is declared
- **AND** the Inter font is loaded from Google Fonts

### Requirement: Static Astro page verified from the build output

Because `.astro` files cannot be instrumented by the coverage tool, the
page SHALL be verified by `npx astro check` (clean) and by a build-output
test that asserts the exported `dist/index.html` contains the required
sections and the Component Dock footer link.

#### Scenario: astro check is clean

- **WHEN** `npx astro check` runs for this app
- **THEN** it reports 0 errors, 0 warnings and 0 hints

#### Scenario: Exported HTML contains the page

- **WHEN** `npm run build` completes and the build-output test runs
- **THEN** `apps/inkwell/dist/index.html` contains the title, the "Get in
  Touch" heading, the four field placeholders, the submit button, the
  `astro-island` for the form with `client="load"`, and the Component Dock
  footer link

### Requirement: One React island for behaviour only

The template SHALL ship exactly one React island (the contact form,
`client:load`); all static content (intro column, card, footer) SHALL be
`.astro` markup shipping no JavaScript.

#### Scenario: Island boundary

- **WHEN** the exported HTML is inspected
- **THEN** exactly one `client="load"` island is present and it renders the
  form
- **AND** the intro text and footer are server-rendered static markup

### Requirement: No source-site references in the app

The application SHALL NOT carry the source design's provenance: no file
under `apps/inkwell/` may contain "ColorLib"/"Colorlib", a colorlib.com URL,
or the source template's name — code, comments, CSS, markup, metadata and
filenames included. Provenance lives only in this spec, `TEMPLATES.md` and
the commit; the footer SHALL credit Component Dock
(`https://www.componentdock.com/`).

#### Scenario: Clean provenance

- **GIVEN** the template is implemented from this spec
- **WHEN** every file under `apps/inkwell/` (excluding `node_modules`,
  `dist`, `.astro`) is inspected
- **THEN** none SHALL contain the source site's name, domain or a URL
  pointing at it
- **AND** the filename sweep SHALL find no source-derived name
- **AND** the footer credit SHALL link to `https://www.componentdock.com/`

## Verification checklist

- [x] Spec validated — `npx openspec validate --specs` passes (0 failed)
- [x] Two-column layout — side by side ≥768px, stacked (intro first) below
- [x] Intro text column — "Get in Touch", intro copy, 24-hour note visible
- [x] Contact form with four controlled fields + `sr-only` labels and
      visible placeholders
- [x] Form submission — default prevented, values kept, no page reload
- [x] Accessible form — `aria-label="Contact form"` resolves
- [x] Footer — "Component Dock" → `https://www.componentdock.com/`,
      `target="_blank" rel="noopener noreferrer"`
- [x] Design tokens — `#4a90d9` / `#3a7bc8` / `#f5f7fa` / `#2d3748` /
      `#4a5568` / `#a0aec0` / `#e2e8f0` / `#ffffff` in `@theme`, Inter
      loaded
- [x] Static-first — exactly ONE island (`ContactForm`, `client:load`);
      intro, card and footer are `.astro`
- [x] `npx astro check` clean for this app (0 errors / 0 warnings / 0
      hints)
- [x] `npx eslint .` exit 0
- [x] `npx vitest run` all green with 100% statements/branches/functions/
      lines (`.astro` files excluded from coverage — verified by
      `astro check` + the build-output test instead)
- [x] `npm run build` succeeds and emits `apps/inkwell/dist/index.html`
- [x] No assets copied (this design uses no imagery); Inter via Google
      Fonts only
- [x] No references to ColorLib (name, domain or URL) in any app file or
      filename — provenance stays in this spec, TEMPLATES.md and the commit
