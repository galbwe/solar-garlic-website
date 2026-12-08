# Solar Garlic Website: Design Audit

**Audited:** 2026-12-08 · **Site:** https://solargarlicband.com (production, matches `main` @ `58aa9b9`)
**Viewports tested:** Desktop 1440×900, Tablet 820×1180, Mobile 390×844. Also checked with JavaScript disabled, with keyboard navigation, and on the 404 page.
**Screenshots:** [`docs/design-audit/`](./design-audit/)

## Goals and constraints for this audit

| | |
|---|---|
| **Primary goals** | 1) Get the band **booked** (venues, promoters, press: the site works as an EPK). 2) Get people to **shows**. |
| **Brand scope** | **Refine, don't rebrand.** Keep the logo, the purple/yellow palette, Teko headings and the psychedelic feel. Polish layout, spacing, type, consistency and craft. |
| **Also covered** | Accessibility, perceived performance, copy and content. |

## Summary

The identity is strong. The deep purple, warm yellow and Teko display type read as "funky jam band" right away, and the concentric-circle background is a memorable signature. What makes the site feel amateur is **execution, not direction**:

1. **The layout is decided in JavaScript, not CSS.** The server always renders the *mobile* layout, so desktop visitors briefly see a hamburger menu and a missing hero, and then everything jumps into place. The home hero photo is also visibly **stretched** on tablet and mobile.
2. **There is no path for a booker.** No booking call-to-action, no press kit, no list of past venues, no share preview. The Events page says "No upcoming shows" and stops there. On mobile, the social links it points to are **invisible**.
3. **There is no design system.** Every page invents its own heading size, container width, card style and button. The buttons are an off-brand stock blue, and there is no footer.

Fix those three and the site will look like a working band's professional home. Everything else here is polish.

Each finding is tagged:

- **P0** – broken, or directly hurts the booking and shows goals. Do first.
- **P1** – visible polish and consistency issues that make the site look unprofessional.
- **P2** – refinements, accessibility hardening and nice-to-haves.

---

## Part 1: Cross-cutting issues

### 1.1 [P0] Responsive layout is done in JS, which causes a flash of the wrong layout and layout shift

**What happens:** `useWindowSize` (`src/hooks/useWindowSize.ts:4-5`) starts at `width = -1`, so `useBreakpoint` reports `"sm"` during server rendering and the first client render. Every component that branches on `isBreakpointOrAbove(...)` renders its **mobile** version first:

- `Nav.tsx:28` renders the mobile nav with a hamburger on desktop first, then swaps to the desktop nav.
- `Hero.tsx:33,69-109` renders no desktop nav links, then picks a different hero image after hydration.
- `about/page.tsx:40` keeps the band photo out of the HTML entirely until JS runs.
- `events/page.tsx:42`, `music/page.tsx:59,89`, `videos/page.tsx:41,71` and `YoutubePlayer.tsx:17` have the same pattern.

With JS disabled, or on slow devices, desktop users get the mobile site (see `design-audit/desktop-about-nojs.jpg`). This is the biggest "feels janky" issue on the site.

**Fix:** Make layout decisions in CSS with Tailwind's responsive prefixes and keep `useBreakpoint` for real behaviour only (ideally nowhere). Render both variants and hide one:

```tsx
// Nav.tsx
<nav>
  <NavDesktop className="hidden xl:flex" items={items} />
  <NavMobile  className="xl:hidden"      items={items} />
</nav>
```

```tsx
// about/page.tsx: always render the photo and let CSS place it
<div className="hidden xl:block xl:w-2/3"> … </div>   // or show it on mobile too (see 3.4)
```

For the Music and Videos accordion, which moves from a sidebar to below the player, render it once and use flex `order` or CSS grid areas to move it, rather than rendering it twice conditionally.

### 1.2 [P0] The home hero image is distorted (stretched)

`Hero.tsx:75-80` and `Hero.tsx:102-108` use `<Image fill>` with **no `object-cover`**, so the photo stretches to the viewport's aspect ratio. On tablet and mobile the band members are visibly squashed or stretched (`design-audit/tablet-home.jpg`). At `2xl` (`Hero.tsx:84-98`) the image is positioned with fixed pixel sizes and `left-48` / `left-1/4`, so it does not fill the screen.

**Fix:** Use one `<Image fill priority sizes="100vw" className="object-cover object-center -z-50">` for every breakpoint. Use the `-sm` source through `sizes` and srcset instead of JS swapping, or use `<picture>` with art direction if a different crop is really needed on mobile. Add `priority` because this is the LCP element.

### 1.3 [P1] No shared design system: build a small one

Today each page sets its own values:

| Thing | Values in use |
|---|---|
| H1 size | `text-5xl md:text-7xl` (About), `text-7xl` (Contact), `text-8xl` (Events), `xl:text-7xl` and hidden on mobile (Music, Videos), `text-8xl xl:text-9xl` (Home) |
| Container width | `xl:max-w-4/5`, `max-w-5xl xl:w-2/3`, `xl:w-5/12`, `w-11/12 xl:w-4/5 max-w-xl`, `w-screen` |
| Card | `bg-purple border-2 border-purple-light rounded-sm`, with padding from `p-4` to `p-12` |
| Primary button | `bg-blue-500` (stock Tailwind blue, off-brand) in 3 places |

**Fix: add tokens to `@theme` in `src/app/globals.css` and a few primitives.**

```css
@theme {
  /* existing colors … */
  --color-surface: var(--color-purple);         /* card background */
  --color-surface-raised: var(--color-purple-light);
  --color-border: color-mix(in oklab, var(--color-purple-light) 80%, white 8%);
  --color-text-muted: #cbbbd9;                  /* secondary text on purple, ≥ 7:1 */

  --font-display: var(--font-teko);             /* wire up via next/font `variable` */
  --font-sans: var(--font-noto-sans);

  --radius-card: 0.75rem;
  --shadow-card: 0 10px 30px -10px rgb(0 0 0 / 0.6);
}
```

Then create (in `src/components/ui/`):

- **`<PageHeader title subtitle? />`**: one H1 style for every page. Suggested: `font-display text-6xl lg:text-8xl text-yellow leading-none tracking-wide` with a `mt-10 lg:mt-16 mb-6 lg:mb-10` rhythm. Use it on Music and Videos on mobile too; they currently have no visible H1 below `xl`.
- **`<Container>`**: `mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8`. Replace all the `w-screen`, `w-11/12`, `xl:w-2/3` and `max-w-4/5` combinations.
- **`<Card>`**: `bg-surface border border-border rounded-card shadow-card p-6 lg:p-10`. Today's `rounded-sm` (2px) is too small to read as intentional, and without a shadow the cards look pasted onto the background.
- **`<Button variant="primary|secondary" href?>`**: Primary is `bg-yellow text-purple-dark font-bold uppercase tracking-wide rounded-full px-6 h-12 hover:bg-yellow-light focus-visible:ring-4 ring-yellow/40`. Secondary is the same shape with `border-2 border-yellow text-yellow bg-transparent`. It renders an `<a>` when given `href`, so we never nest `<button>` inside `<a>` again (see 2.3).

Also **delete `tailwind.config.ts`**. With Tailwind v4 the palette and breakpoints live in `globals.css` `@theme`, and the duplicate config will drift. Fold `SCREENS` in `constants.ts:548` into the CSS breakpoints if the JS hook survives 1.1.

### 1.4 [P1] Typography

- **Too many families:** Noto Sans, Noto Sans Display and Teko. Noto Sans Display is only used for accordion item titles and event dates, where it is almost indistinguishable from Noto Sans. **Drop it** (`fonts.ts:23`, `Accordion.tsx:99`, `EventCard.tsx:52`).
- **Dead CSS:** `globals.css:41` sets `font-family: Arial` and is overridden by `notoSans.className`. Remove it.
- **Body text is too big on mobile, and line lengths are uneven on desktop.** The About bio is `text-2xl` (24px) at every size: on mobile that is about 5 words per line, and on desktop it is squeezed into a 1/3 column. Use `text-lg lg:text-xl leading-relaxed max-w-prose`.
- **Teko needs room.** It is a condensed face. Nav links at `gap-3` (`NavLinks.tsx:35`) run together ("HomeMusicVideos…" at a glance). Use `gap-6` to `gap-8`, add `tracking-wide`, and consider `uppercase text-2xl` for nav, which reads more "gig poster".
- Use one heading hierarchy: H1 for the page (PageHeader), H2 for sections, H3 for cards. The Accordion uses `<h2>` for **every** item, including each song (`Accordion.tsx:55,98`). Change those to styled `<span>`s.

### 1.5 [P1] The background pattern competes with content

The concentric-circle pattern (`globals.css:43-79`) is the brand's signature, so keep it. But it is high-contrast and busy, and the cards on top have no depth, so every page looks noisy. On mobile the pattern is drawn at half size (`--s: 55px`), which makes it even busier.

**Fix (pick one or combine):**
- Lower the ring contrast by bringing `--c1` closer to `--c2`, e.g. `--c1: color-mix(in oklab, var(--color-purple-light) 55%, var(--color-purple))`.
- Add a soft vignette over it: `body::before { position: fixed; inset: 0; background: radial-gradient(ellipse at center, transparent 0%, rgb(13 2 22 / 0.55) 100%); pointer-events: none; z-index: -1; }`.
- Keep the mobile tile at `80px` rather than `55px`.
- Give cards `shadow-card` (1.3) so content sits *above* the pattern.

Also, the media query duplicates the whole gradient definition. Only `--s` needs to change inside it.

### 1.6 [P1] Header and navigation

Screenshots: `desktop-home.jpg`, `mobile-menu-open.jpg`.

- **Logo tile:** The logo JPG has its own lighter-purple square background, which shows as a mismatched box in the top-left corner. It sits flush against the top and left edges (`self-start`, no padding, `Nav.tsx:41-43`), and `width={100} height={50}` doesn't match its square aspect. **Export a transparent PNG or SVG**, render it at `h-16 w-auto`, vertically centred with `pl-4 lg:pl-6`. The source JPG is 636 KB, so a proper asset helps performance too.
- **No active-page indicator.** Add `aria-current="page"` and a style, e.g. a yellow underline bar `after:h-0.5 after:bg-yellow`, using `usePathname()` in `NavLinks.tsx`.
- **Header height:** `h-24` (96px) is heavy on mobile. Use `h-16 lg:h-20`. Consider `sticky top-0 z-50 backdrop-blur bg-purple/90` so navigation stays reachable on long pages (About, Music list).
- **Social icons:** The Spotify icon is a filled, heavier circle while the others are thin outlines, so the row looks mismatched. Use one icon set at one stroke weight (e.g. Simple Icons, all filled, or all outlined) at `24px` with `gap-4`. Right now they are 40px, nearly as tall as the nav text.
- **Mobile menu:** It pushes content down instead of overlaying it, links are left-aligned in a centred column, and **social links aren't available anywhere on mobile** (see 2.1). Make it a full-screen overlay: `fixed inset-0 bg-purple-dark/95`, centred large links, social row at the bottom, close on route change and on `Esc`, and lock body scroll.
- **Hamburger/close are `<Image onClick>`** (`Nav.tsx:69-83`). They are not focusable or announced. Wrap them in `<button aria-label="Open menu" aria-expanded={isMenuOpen} aria-controls="mobile-menu">`.

### 1.7 [P1] Add a site footer

There is no footer on any page. A footer is where bookers look for contact details, and where fans who scrolled to the bottom can be captured. Contents:

- Booking email (prominent): "Booking & press: booking@…"
- Social icons (see 1.6)
- Compact mailing-list signup (reuse the Contact form component)
- `© 2026 Solar Garlic · Denver, CO`

### 1.8 [P1] Remove `w-screen` / `h-screen` misuse

`layout.tsx:22` puts `w-screen h-screen` on `<body>`, and `about/page.tsx:18`, `music/page.tsx:57-58` and `videos/page.tsx:39-40` use `w-screen` / `h-screen`. `100vw` includes the scrollbar width, which causes horizontal scroll on Windows and Linux desktops. On Music and Videos, `h-screen` *below* a 96px nav makes the page 96px taller than the viewport, so there is an unnecessary page scroll in addition to the sidebar scroll. Use `min-h-dvh` on body with a flex column layout, and `flex-1 min-h-0` for the Music/Videos workspace.

---

## Part 2: Booking and shows (highest business impact)

### 2.1 [P0] Social links are invisible on mobile, including the Events empty state

`SocialLinks.tsx:23` has `sr-only xl:not-sr-only`. Below 1024px every social icon is visually hidden. The Events empty state says "Check us out on social to find out about our next show" and then shows nothing (`design-audit/mobile-events.jpg`). Remove `sr-only xl:not-sr-only` from the component and let callers decide where to show it. The desktop nav can hide it with `hidden xl:flex` on a wrapper.

### 2.2 [P0] Add a booking / EPK path

A promoter landing on the site today has to piece the pitch together from five pages, and there is nothing to "book" with except a Gmail address on the Contact page. Recommended:

1. **"Book Us" in the primary nav** (it can replace or sit beside "Contact"), linking to a `/booking` page or a `#booking` section on About:
   - One-sentence pitch (see 4.1)
   - **"For fans of":** Grateful Dead, Phish, Vulfpeck, Men I Trust, Billy Strings (all from the covers list)
   - **Past venues**, as a credibility row: Cervantes', The Roxy on Broadway, The Lion's Lair, Armadillo Ranch, RIVER, Goosetown Tavern, Fracos. All of this is already in `PAST_EVENTS`.
   - A featured live video (best full set) and the best audio track, embedded
   - **Downloadable press kit:** 2–3 high-res press photos, a short and long bio, logo files, stage plot and input list (PDF)
   - Big primary button: **"Booking inquiry"** (a `mailto:` with a prefilled subject, or a short form: venue, date, city, message)
2. **A professional email address.** `solar.garlic.denver@gmail.com` works but reads as hobbyist. `booking@solargarlicband.com` (forwarding to the Gmail) costs little and looks much more professional.
3. **Share previews (Open Graph).** Promoters paste links into email, Slack and Instagram DMs. Today every page shares as a bare "Solar Garlic" with no image (no `og:` tags found). See 5.1.

### 2.3 [P0] Events page: make the empty state work, and fix the event card

**Empty state** (`events/page.tsx:30-38`, current production state):
- The 700px rehearsal photo dominates and the message is a small box beside it. The photo is also a cropped phone still, not the band's strongest image.
- Rewrite and restructure:
  - Headline: **"No shows on the calendar right now"**
  - Body: "We're booking dates for 2027. Want Solar Garlic at your venue or festival?"
  - Primary button **"Booking inquiry"** and secondary button **"Get show alerts"** (scrolls to or opens the mailing-list signup)
  - Social row (fixed by 2.1)
- **Add a "Past shows" list below it**, built from `PAST_EVENTS` (venue, date, link to that set on /videos). It turns an empty page into proof of activity, which is exactly what a booker checks.

**Event card** (`EventCard.tsx`) for when shows exist:
- **Invalid markup:** `<a><button>Get Tickets</button></a>` (`EventCard.tsx:92-101`). Use the `<Button href>` primitive.
- Two different "Get Tickets" implementations (lines 91-103 and 106-116) with different widths. Unify them.
- Blue buttons are off-brand. Use the yellow primary button.
- Make the date a strong visual anchor: a "date block" on the left (`DEC` / `12` stacked in Teko, yellow), with title, venue and time on the right. This is the convention fans and bookers scan for on gig listings.
- `p-x-4` (`EventCard.tsx:56`) is not a valid Tailwind class. It should be `px-4`.
- `text-xl xl:text-3xl` for body details is too large. Use `text-base lg:text-lg` and keep the size for the title.
- `TicketInfoPanel` hardcodes `style={{ color: "#FFCB2E" }}` (`EventCard.tsx:137`). Use `text-yellow`.
- Add "Add to calendar" (an `.ics` download) as a small secondary link; there is already a TODO for this at `EventCard.tsx:13`.

### 2.4 [P1] Home page: give it a job beyond the name

The hero is a big name plus a repeat of the nav (the same links as the header directly above it). For the two goals, the hero should answer "who are you?" and "what should I do next?":

```
            SOLAR GARLIC
   Funk-fueled jam band from Denver, CO
   [ Listen ]  [ Book the band ]          ← primary/secondary buttons
   Next show: Sat Jan 17 · Cervantes'  →  ← only when EVENTS is non-empty
```

- Remove the duplicated nav links from the hero (`Hero.tsx:33-41`). The header already has them.
- The translucent box (`lg:bg-purple-dark/70`) touches the nav with no gap, and its width is set by its content. Either drop the box and rely on a gradient overlay over the photo (`bg-gradient-to-t from-purple-dark via-purple-dark/40 to-transparent`), which looks more modern, or give it consistent padding and offset.
- The hero ends abruptly at the viewport bottom with the pattern below and nothing else (`desktop-home.jpg`). Add 2–3 short sections under the hero: **Latest video** (embed), **Listen** (featured track and Spotify), **Upcoming shows / Book us**, **Mailing list**. That turns the home page into a one-scroll EPK.

---

## Part 3: Page-by-page

### 3.1 Music (`/music`)

Screenshots: `desktop-music.jpg`, `mobile-music.jpg`.

- **[P0] The player never says what's playing.** There is no track title, album or artwork. Add a "Now playing" header in the player card: artwork (a show poster or the logo), the title in Teko, "Live at Cervantes' · Sep 13, 2026" as the subtitle.
- **[P1] Unicode glyph controls** (`⏮ ↺ ▶ ⏸ ⏭`, `AudioPlayer.tsx:59-75`) render differently on every OS. On iOS some become emoji. Replace them with SVG icons (e.g. Lucide `SkipBack`, `RotateCcw`, `Play`, `Pause`, `SkipForward`). Make Play/Pause a 56px yellow circle with a purple icon as the obvious primary control, and give every control at least a 44×44px hit area.
- **[P1] Repeated metadata:** "September 13th, 2026" appears under every track (`music/page.tsx:110`). Put the date in the group header and show **track duration** or "Cover" / "Original" under each title.
- **[P1] Desktop composition:** The player floats at the top of a large empty area. Either centre the player card vertically in the workspace or use the space for a set description, a Spotify embed for the single, or "Stream on Spotify / Download full set" buttons.
- **[P1] Selected-row styling:** Zebra striping plus a yellow top and bottom border for the selected row reads as a stray line. Use a yellow left bar (`border-l-4 border-yellow`) plus a small playing/equaliser icon, and a light `bg-purple-light/40` hover.
- **[P2]** Download and Spotify links are `text-xs` with 30px icons, which is too small. Use secondary buttons: "⬇ Download" and "Spotify".
- **[P2]** The "Volume" label and slider take a full row. On mobile, hardware volume makes it redundant, so hide it below `lg`. The default volume is 100%.

### 3.2 Videos (`/videos`)

Screenshots: `desktop-videos.jpg`, `mobile-videos.jpg`.

- **[P1] Player sizing:** width and height come from JS percentages (`YoutubePlayer.tsx:83-98`), so on desktop the video runs edge-to-edge in its column and touches the sidebar and the viewport edge. Use `className="w-full aspect-video"` inside a `max-w-5xl px-6` wrapper and delete `getVideoSize`.
- **[P1] No context for the current video.** Under the player add: song title, "Grateful Dead cover" or "Original", and venue and date. Add a secondary link "Watch the full set on YouTube".
- **[P1] Nothing is expanded on load** (`videos/page.tsx:28`, `selectedGroupId = null`), so the sidebar gives no hint that songs live inside the venues. Open the first group by default, as Music does.
- **[P2] Content consistency:** The venue "RIVER" is all caps while the others are title case (`constants.ts:109`). Check the venue's preferred styling. The constant `orginal` typo (`constants.ts:117`) means Franklin's Tower has no `original` field. It still renders correctly, but fix it.
- **[P2]** Consider a "Featured" or "Best of" group at the top with the 4–6 strongest originals. That is what a booker will click.

### 3.3 Events (`/events`)

Covered in **2.3**.

### 3.4 About (`/about`)

Screenshots: `desktop-about.jpg`, `mobile-about.jpg`.

- **[P1] The best photo is hidden on mobile.** The group band photo only renders at `xl` and up (`about/page.tsx:40`). Show it on every viewport, above the bio on mobile.
- **[P1] Band member grid:** At desktop the members are a single column of 600px images (`flex-wrap` with fixed-width images, so they never sit side by side at 1440px) and the page is about 3,800px tall. Use `grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6`, each card with a uniform crop (`aspect-[4/5] object-cover`), name in Teko `text-3xl text-yellow`, instrument in `text-muted` below. Mel's photo is portrait while the others are landscape, which makes the column jagged; uniform cropping fixes it.
- **[P1] No image placeholders:** When lazy images haven't loaded, members show as empty boxes (visible in the screenshots). Static imports support `placeholder="blur"` for free. Add it to every `next/image` with a static source.
- **[P2]** The mobile H1 sits tight under the nav (`pb-0`, no top margin). Use `PageHeader` (1.3).
- **[P2]** Alt text: `alt="Mel"` while the visible name is "Melody Weigel". Use full names and describe the photo, e.g. "Melody Weigel playing keys".
- **[P2]** Text inside `<li>` with an image after it: put the photo **first** and the caption below, as a `<figure>` / `<figcaption>`.
- Copy: see 4.1.

### 3.5 Contact (`/contact`)

Screenshots: `desktop-contact.jpg`, `mobile-contact.jpg`.

- **[P1] Label/value layout:** On desktop `justify-between` puts "Email:" at the far left and the address far right with ~300px of nothing between them, and the values don't look clickable. Replace with **link rows or tiles**: icon, label, value, `→`, with the whole row clickable and a hover background. Add Spotify and YouTube; they're missing here but present in the header.
- **[P1] Heading alignment:** "Contact" is centred but "Join Our Mailing List" is left-aligned on desktop (`contact/page.tsx:86`). Pick one, preferably left-aligned in a centred container.
- **[P1] Form:**
  - No visible `<label>`; only a placeholder. Add `<label for="email">Email address</label>` (it can be visually styled small above the input).
  - The input is a raw white box with a square corner next to a rounded blue button. Style it: `bg-purple-dark border border-border rounded-lg text-white placeholder:text-muted focus:border-yellow focus:ring-2 ring-yellow/40`.
  - On desktop, put the input and button **inline** (`flex-row`) to save vertical space.
  - Add a submitting state ("Signing up…", disabled button) and wrap the status in `role="status" aria-live="polite"`.
  - Error text `text-red-500` on purple has weak contrast. Use a lighter red such as `#ff8a8a`, or the yellow with an icon. `text-white-500` (`contact/page.tsx:120`) is not a real class.
  - Typo: "verifcation" → "verification" (`contact/page.tsx:34`).
  - Placeholder `jammer@funkytimes.com` is fun, so keep it.
- **[P2]** Add a "Booking & press" block at the top of this page (or link to `/booking`) so bookers find the right channel.

### 3.6 Success (`/success`) and 404

- **[P1] 404 is the unstyled Next.js default:** black text on a white page under the purple nav (`desktop-404.jpg`). Add `src/app/not-found.tsx` using `PageHeader` ("Lost in the jam"), a short line, and buttons back to Home, Music and Shows.
- **[P2] Success page:** `align-center` is not a Tailwind class (`success/page.tsx:8,9`); use `items-center`. `h-1/4` on the card clips on short screens. There is a stray `{" "}` on line 18. Suggest next actions: "While you're here: [Listen] [Follow on Instagram]".

---

## Part 4: Copy and content

### 4.1 Positioning line

Add one sentence used in the hero, the meta description, the OG description and the top of About and Booking:

> **Solar Garlic is a Denver jam band blending funk grooves, indie songwriting and long-form improvisation. For fans of the Grateful Dead, Phish and Vulfpeck.**

### 4.2 About copy

- "The band is excited to introduce new music and return to the stage in 2026" is **out of date**: it's December 2026 and the site lists 2026 shows. Replace it with something evergreen, or update it each season: "In 2026 the band played Cervantes', RIVER and Armadillo Ranch and released its first single, *Shining Lights*."
- Lead with the pitch (4.1), then the origin story. Keep "melting faces at local jam sessions". It's charming and on-brand.
- Mention what the band offers a venue: set length ("2–3 hour sets"), originals vs covers mix, and that they draw dancers.

### 4.3 Microcopy

| Where | Current | Suggested |
|---|---|---|
| Events empty | "No upcoming shows. Check us out on social…" | "No shows on the calendar right now. We're booking 2027." + buttons |
| Contact form intro | "Enter your email to get the latest updates on Solar Garlic shows and releases!" | "Show announcements and new music, a couple of times a month. No spam." |
| Success | "Nice! You are on the list." | "You're on the list! See you at the next show." |
| Meta description | "…funky jam band playing around Denver Colorado" | Use 4.1 (also fixes the missing comma in "Denver, Colorado") |

---

## Part 5: Metadata, accessibility and perceived performance

### 5.1 [P0] Metadata and share previews

- Every page has the title **"Solar Garlic"** (`layout.tsx:8-12`). Use a template: `title: { default: "Solar Garlic: Denver Jam Band", template: "%s · Solar Garlic" }`, and export `metadata` per page ("Music", "Videos", "Shows", "About", "Book Us"). Pages currently marked `"use client"` need a small server wrapper, or move the client parts into child components; this also helps 1.1.
- Add `openGraph` and `twitter` metadata with a **1200×630 share image** (band photo plus logo plus "Denver jam band"). `src/app/opengraph-image.jpg` is picked up by Next automatically.
- Add `metadataBase: new URL("https://solargarlicband.com")`.
- Optional: `MusicGroup` and `Event` JSON-LD so shows can appear in Google's event results.

### 5.2 Accessibility

| Issue | Location | Fix |
|---|---|---|
| Accordion headers and items are `<div>`/`<li onClick>`: not focusable, not keyboard operable | `Accordion.tsx:50-53, 85-97` | Use `<button aria-expanded aria-controls>` for groups and `<button aria-current>` for items |
| Hamburger/close are clickable images | `Nav.tsx:69-83` | `<button>` with `aria-label`, `aria-expanded` (see 1.6) |
| Decorative icons have literal alt text ("Chevron down icon", "Location icon") | `Accordion.tsx:63,70`, `EventCard.tsx:80` | `alt=""` |
| Icon-only social links are named "Spotify icon", etc. | `SocialLinks.tsx` | Name the destination: `aria-label="Solar Garlic on Spotify"`, image `alt=""` |
| No active-page indication for screen readers | `NavLinks.tsx` | `aria-current="page"` |
| Form input has no label; status not announced | `contact/page.tsx:94-125` | See 3.5 |
| No skip link | `layout.tsx` | `<a href="#main" class="sr-only focus:not-sr-only …">Skip to content</a>` and wrap page content in `<main id="main">` (there is currently **no `<main>` landmark**) |
| Focus ring is the browser default blue, off-brand | global | `:focus-visible { outline: 3px solid var(--color-yellow); outline-offset: 3px; }` |
| White on `bg-blue-500` button ≈ 3.7:1 | Contact, EventCard | Passes only as large text; the yellow-on-purple primary button (≈ 11:1) fixes it |
| Tap targets under 44px | Player download/Spotify links, social icons in some contexts | Minimum 44×44 hit area |
| Dynamic class `bg-${bgColor}` cannot be detected by Tailwind | `Accordion.tsx:94` | Use full literal class names (`j % 2 ? "bg-purple-dark" : "bg-purple"`). It only works today because those classes appear elsewhere |

Colour contrast of the core palette is good: yellow `#FFCB2E` on purple `#200932` is ≈ 11:1 and white on purple is ≈ 17:1. Keep them.

### 5.3 Perceived performance

- **Hero:** add `priority` and `sizes="100vw"`, and remove the JS image swapping (1.2). It's the LCP image and currently waits for hydration.
- **`placeholder="blur"`** on all statically imported photos (About members and band photo, Events photo), so there are no empty boxes while scrolling.
- **Logo:** replace the 636 KB JPG with SVG or an optimised transparent PNG.
- **YouTube embeds:** the iframe loads about 1 MB of YouTube JS on page load. Use a lite-embed pattern (a thumbnail `https://i.ytimg.com/vi/<id>/hqdefault.jpg` with a play button that swaps in the iframe on click). This also lets you style the "poster" in brand colours.
- **No layout flash:** fixed by 1.1.

---

## Part 6: Suggested implementation order

| Phase | Items | Outcome |
|---|---|---|
| **1. Foundations** | 1.1 CSS-driven responsive layout, 1.2 hero `object-cover` and `priority`, 1.8 `w-screen`/`h-screen`, 2.1 social links on mobile, add `<main>` | No flashing or stretched layouts; mobile is fixed |
| **2. Design system** | 1.3 tokens, `PageHeader`, `Container`, `Card`, `Button`; 1.4 typography; 1.5 background tuning; 1.6 header; 1.7 footer; delete `tailwind.config.ts` | Every page looks like one site |
| **3. Booking and shows** | 2.2 Book Us page and EPK, 2.3 Events empty state, past shows and event card, 2.4 home page sections, 5.1 metadata and OG image | The site does its job for bookers |
| **4. Pages** | 3.1 Music, 3.2 Videos, 3.4 About grid, 3.5 Contact, 3.6 404 and Success | Page-level polish |
| **5. Hardening** | 5.2 accessibility table, 5.3 lite YouTube, blur placeholders, copy (Part 4) | Professional finish |

### Assets the band needs to provide

These can't be fixed in code:

1. A transparent-background logo (SVG preferred).
2. 2–3 high-quality, well-lit press photos (landscape and portrait), ideally from one shoot. Use one for the hero and OG image.
3. Uniform individual portraits (same setting and crop), or permission to crop the existing ones to 4:5.
4. Stage plot and input list (PDF), and short and long bios.
5. A decision on a booking email address on the band's domain.
