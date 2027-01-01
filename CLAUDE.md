# CLAUDE.md — Us Moment Website

> This file gives Claude Code the full context for this project. Claude Code reads
> `CLAUDE.md` in the project root automatically at the start of every session, so keep
> it here at the top level. (You can also paste its contents into your first message.)
> When something meaningful changes, update the "What's been done" / "Open items"
> sections below so this stays the single source of truth.

## 1. What this project is
- **Client:** Us Moment — a Mumbai-based, social-first creative agency (branding, content,
  video production, Meta ads, creator collaborations, YouTube growth).
- **Co-founders:** Fardeen & Melvin (fardeen@usmoment.in / melvin@usmoment.in).
- This is the agency's **marketing website**, built as freelance work by **Anas** (the user,
  a QA engineer who also freelances web dev).
- It is a **multi-page static site** — plain HTML/CSS/JS, **no framework, no build step.**

## 2. How to run / preview
- Open the project folder in **VS Code** and use the **Live Server** extension ("Go Live").
  Edit a file, save, and **reload the browser** to see changes.
- **GSAP is local** (`js/vendor/`, 3.12.5, since Dec 2026), so the site no longer needs cdnjs. Fonts still come from
  Google. If scripts fail anyway, the "Intro failsafe" rules in base.css clear the preloader.
- **Test at phone widths (320–440px).** Most visitors are on mobile — this is a hard requirement.

## 3. Tech stack & file structure
Each page loads shared `css/base.css` + `js/base.js`, plus its own CSS/JS:

| Page            | Own JS         | Own CSS          |
|-----------------|----------------|------------------|
| `index.html`    | `js/home.js`   | (uses base.css)  |
| `about.html`    | `js/about.js`  | `css/about.css`  |
| `work.html`     | `js/work.js`   | `css/work.css`   |
| `services.html` | `js/services.js`| `css/services.css`|
| `portfolio.html`| `js/portfolio.js`| `css/portfolio.css`|
| `case.html`     | `js/case.js`   | `css/work.css` + `css/case.css` |

- **Shared data files (edit these, not the HTML):** `js/brands.js` = client logo wall
  (index `#clients` + work page), `js/work-data.js` = every case study (Work page grid,
  hero carousel and `case.html?b=<slug>`). Array order = display order; `featured:true`
  puts a case in the Work hero carousel (keep it to 5).

- **Libraries:** GSAP 3.12.5 + ScrollTrigger (cdnjs). Google Fonts: Fraunces, Inter,
  JetBrains Mono, Poppins, Black Han Sans.
- **Effects:** custom cursor, noise overlay, preloader with % counter, magnetic buttons,
  marquee strips, a horizontal "switchboard" services-tab UI, animated stats/testimonials,
  team grid, contact form.
- **Contact form** (`#contactForm`) posts to **Formspree** using a placeholder id
  `YOUR_FORM_ID` — it will NOT send email until a real Formspree id is swapped in.

## 4. Design system — MATCH THIS, don't invent styles
Tokens live in `css/base.css` `:root`. Always reuse these instead of hard-coding new values.
- **Colors:** `--ink:#131a5e` (deep blue base) · `--ink-soft:#1c256f` · `--paper:#f3f1e8`
  (off-white text) · `--paper-dim:#e6e0cd` · `--flash:#d7ff3d` (**lime accent**) ·
  `--signal:#3245f5` (bright blue) · `--gold:#ff59c4` (**pink accent**).
- **Fonts:** `--f-display:"Fraunces"` (serif — headlines) · `--f-body:"Inter"` (body) ·
  `--f-mono:"JetBrains Mono"` (labels/eyebrows).
- **Fluid type scale:** `--step--1 … --step-5` (all `clamp()`-based). Plus radius, `--gutter`,
  and easing tokens.
- **Rule of thumb:** size type with `clamp()`, lay out with flex/grid that **wraps/stacks**,
  and reference the tokens above so everything stays on-brand and responsive.

## 5. Codebase notes / gotchas
- **All HTML/CSS/JS is minified onto single lines.** Edit with precise, unique-anchor string
  replacements — do **not** reformat/prettify whole files (it creates huge, noisy diffs).
- **`js/main.js` is dead code** — not referenced by any page (index uses `home.js`). ~790 KB.
  Safe candidate to delete.
- **`js/work.js` and `js/portfolio.js` are byte-identical**; `portfolio.html` is not in the
  sitemap — it's effectively a duplicate of `work.html`.
- **Work-reel thumbnails are base64-inlined inside the JS** (they also exist as real files in
  `assets/work-reels/`). That's why `home.js`/`main.js` are so large — externalizing them is a
  real performance win for later.
- **Home-page stats numbers live in `home.js`** as this array (the count-up section above the
  testimonials) — use these REAL numbers, never placeholders:
  ```js
  stats=[
    {v:75,  suf:"M+", l:"People reached (IG & FB)"},
    {v:2e3, suf:"+",  l:"Pieces of content created"},   // 2000+
    {v:21,  suf:"K+", l:"Organic followers, one campaign"},
    {v:1400,suf:"%",  l:"Monthly IG growth, one client"}
  ]
  ```
- **`--step-5` is single-use** — only `.hero h1` references it, so it's safe to add a scoped
  `@media` override for that selector without any collateral risk elsewhere.

## 6. Home page (`index.html`) — section order
1. **Hero** (`#top`) — "We make brands unforgettable."
2. **Client wall / logo band** (`#clients`)
3. **Viral / work-speaks** — "Our work speaks louder."
4. **What we do** (`#services`), moved below Viral (Nov 2026); aligned to the page gutter
5. **Campaigns** (`#campaigns`)
6. **Stats** (`#statsGrid`, JS-populated — the 4 numbers above)
7. **Testimonials**
8. **People / about brief** (`#peopleBrief`)
9. **Contact** (`#contact`) — "READY TO GO VIRAL?"

> The old **Content wall** ("Content that performs / Built for the scroll.") section was
> removed at Anas's request — markup, its `#cwTrack` render call, and all `.cw-*` /
> `.contentwall` CSS are gone. The `contentWall` data array and `cwCardHTML` template in
> `home.js` were deliberately left in place (dead but harmless — they sit inside a minified
> comma-chained declaration beside base64 blobs, so surgically removing them risks more than
> the ~1 KB it saves).

## 7. Working agreement (how Anas wants changes made)
- **Go section by section, page by page.** One area at a time; confirm before moving on.
- **Edit the site files IN PLACE — never create new/parallel copies of the site.**
  (Standalone *preview* pages are fine only when explicitly asked to compare options.)
- **Keep everything else exactly as-is** — change only what's requested.
- **Mobile-first; never break small viewports.** Verify 320–440px: content must wrap/stack,
  no horizontal overflow, longest words must fit.
- **Match the existing design system** (tokens in §4); no off-brand styles.
- **Use real content/data**, not placeholders, wherever it already exists.
- For creative/visual decisions, **give suggestions first — Anas decides.**

## 8. What's been done so far
- ✅ **Hero numbers row added** to `index.html`. The four real figures (75M+, 2000+, 21K+,
  1400%) now sit directly below the hero title/sub, styled with the site tokens (lime Fraunces
  numbers, mono uppercase labels). Responsive: **4-across on desktop, 2×2 on mobile.**
  Implemented via a scoped `<style id="heroStatsStyle">` block in `<head>` and a `.hero-stats`
  element inside the hero — namespaced so it can't collide with existing styles. Nothing else
  was changed.
- ✅ **Mobile services accordion** built for `services.html` (numbered rows with a +/expand
  affordance, matching the design system) — desktop switchboard left unchanged.
- ✅ **Mobile headline overflow fixed.** `.hero h1` used a single `--step-5` clamp
  (`4.4rem`→`8.6rem`) that was far too large below ~650–700px, forcing "unforgettable." to
  overflow and get broken mid-word ("unforgettabl / e."). Since `--step-5` is only ever
  consumed by `.hero h1` (confirmed via grep — no other selector references it), added a
  scoped `@media (max-width:800px){.hero h1{font-size:clamp(2.3rem,-0.27rem + 0.8vw,6.2rem)}}`
  override in `css/base.css`, placed directly after the base `.hero h1` rule. The replacement
  clamp was sized against the actual longest unbreakable word ("unforgettable.") measured with
  a metrically-similar serif italic font, with a ~30% combined safety margin (20% for
  Fraunces likely being wider than the proxy font, plus a 10% layout buffer) baked in at every
  width from 320–800px, so the word should never overflow or force a mid-word break again.
  Desktop (>800px) is completely untouched — original `--step-5` rule still applies there.
  **Not yet visually re-verified in a real browser** (no live-server access in this
  environment) — please confirm on a real phone / responsive devtools before considering this
  fully closed, particularly around 320–420px.
- ✅ **Headline descender clipping fixed.** Each `.hero h1 .line` is an `overflow:hidden` mask
  exactly `line-height` tall, so Fraunces' descender on the "g" in *unforgettable.* was sheared
  off at every viewport. The mask is only needed while the intro tween slides the lines up, so
  `introAnim()`'s line tween now sets `overflow:visible` on completion. Both `introAnim()` call
  paths (preloader shown / skipped via sessionStorage) reach it.
- ✅ **Campaigns rebuilt as a carousel + expanded to 10 cards.** The pinned
  `initHorizontalScroll` scrub (desktop-only, `pin:true`) is replaced by `initCampCarousel`: a
  native `overflow-x:auto` + `scroll-snap` track with prev/next arrows (`#campPrev`/`#campNext`),
  a progress rail (`#campBar`), and description + "View case" revealed on hover (`.camp-reveal`,
  hover-capable pointers only). Touch swipe and keyboard now work; the section no longer pins.
  Card count went 2 → 10, all sourced from the client deck with copy taken verbatim-ish from the
  deck's own slide text (Uber, Nykaa, Croffle Guys, Wamiqa Gabbi, Mood Banana, Edit, Terractive,
  Walters, ELRA, Siciliana). **Images are now real files in `assets/campaigns/` rather than
  base64** — this alone took `home.js` from ~396 KB to ~248 KB.
- ✅ **Staggered + clip-path reveals rolled out** beyond the Our Clients pilot. One generic
  `reveal(selector, opts)` helper at the end of `home.js` now drives `.client-card`,
  `.camp-card`, `.testi-card` and `#peopleBrief .team-card`, each with an optional `media`
  selector that wipes open via clip-path. Deliberately skipped: the switchboard (already has a
  container-level `.reveal`), the viral marquee (continuous track), the hero stats (own count-up
  animation), and the contact form.

- ✅ **Our Clients → scrolling logo wall (SoCheers-style), 42 brands.** Three bordered rows that
  scroll in alternating directions with ✦ separators, pause on hover, static under reduced motion.
  Logos are ink (#131a5e) transparent silhouettes in `assets/clients/logos/` (made from the
  client's files); on dark sections CSS flips them to paper. Brands without a usable logo file
  are set in Fraunces italic until one is supplied. Same wall replaces the pill rows on work.html.
- ✅ **Work page rebuilt.** Hero = featured carousel of 5 (autoplay 7s, thumbnails, arrows,
  keyboard), then "Selected work" = Instagram-post-style cards with filter chips; cards without a
  cover image show a branded poster (logo + big number). "Client Work — The full roster" removed.
  Campaign archive images moved out of base64 into `assets/work/archive/` (work.js 644 KB → ~10 KB).
- ✅ **Case study pages** (`case.html?b=<slug>`), Atomik-style up to "Results by platform":
  header, media band, facts row, The challenge / The solution / What happened, results boxes
  (boxes with a link open the reel), reel links, next case. Copy from the client's
  "UM Web Archive Page" doc, lightly copy-edited; Ritika and Rhythm Labs left out.

- ✅ **About page crew updated to the client's team list** (23 people, doc order). New photos from
  the client cropped to 480×480 squares in `assets/team/`; Jyoti, Mansi Pandey and Aditi keep their
  existing photos; Ananya Ahuja and Zaheen show initials until photos arrive. Removed (not on the
  new list): Mansi R, Aniket, Mariya, Joanna, Mahima, Atharva. Existing quips kept; new people have
  none. Crew grid is 2-up on phones instead of 1-up.

- ✅ **Work page v2.** Reel wall of all 78 reels from the archive doc (`js/reels-data.js`):
  3 rows (5 across on desktop, 2 on phones), "More work" (+3 rows), "View all", "Show less",
  filter chips, hover-to-play previews; each card opens its brand's case page. "Every campaign,
  in detail" removed; "How engagements work" replaced by "How a moment gets made" (4 stages).
  Web media in `assets/reels/` (540px poster + 8s muted 360px preview per reel; index in
  `assets/reels/REELS.md`). Full-quality originals in `_media/reels/<brand>/` (git-ignored).

- ✅ **Work page v3 (client feedback, Nov 2026).** Hero = compact "Pinned work" coverflow of the 5
  featured cases (styled after the Kaif site reference: centre card + stacked side cards, arrows, dots,
  pause, swipe; front card plays its preview). Headline "Work that stops the scroll." is a placeholder;
  the client will send the line. Reel wall replaced by **one IG-style card per brand**: the Top 18
  (`WORK_TOP` in work-data.js) lead, then the other cases; no numbers on cards; bigger logo/name.
  Seven Top 18 brands without content (Netflix, Uber, Prime, MUBI, So+, Bhuvan Bam, Wamiqa) show as
  non-clickable "Case study coming soon" cards (`WORK_SOON`). "How a moment gets made" and "Two ways
  to run it" removed (move to Services later). **Case page** = header, then details left / work right
  (sticky), smaller type, max 3 reels per brand. **Update:** the separate headline-number box is
  removed — every number lives in Results (a headline number missing from Results is folded in; near-
  duplicates like 7.9K/7,903 are treated as the same). On desktop the reels column is lifted into the
  dark header beside the headline (`--cs-lift`, sized from the header height in case.js). The reels are
  an **overlapping stack** (Kaif-site style): middle reel 1.5× and in front on load; hovering (tap on
  phones) another reel smoothly grows it to 1.5× and plays it; leaving the stack returns to the middle.
  Fixed-ratio stage so scaling never spills; no arrows/scroller. The middle reel **autoplays on load**;
  the hovered reel autoplays; no play buttons. Max 3
  reels per brand (`CASE_REELS`, first = card cover). **All reel posters regenerated** from the
  originals (best sharp, well-lit frame; landscape sources fitted on a blurred 9:16 backdrop).

- ✅ **Work page v4 (Nov 2026).** Pinned work is now a **full-screen cinematic hero** like
  socheers.in/work: the active featured case's 8s widescreen clip fills the screen
  (`assets/work/hero/<slug>.mp4` + `.jpg`, 1280×720 crops cut from the 720×1280 originals in
  `_media/`), dark gradient, story + "View case" bottom-left, "More pinned work" thumbnail strip with
  arrows and autoplay progress bottom-right (stacks on phones). The coverflow is gone. **Whole Work page
  is dark** (`#07092b`): brand grid, chips and buttons restyled for dark. Pinned order = `WORK_FEATURED`
  in work-data.js (now Croffle Guys, Bar Bank, Siciliana, Walters, Edit; Bar Bank replaced CEAT). New
  pinned case → add its slug there and cut a clip into assets/work/hero/ with the same slug.

- ✅ **Home page v3 (Nov 2026).** Hero font change **reverted** (Fraunces italic is back).
  Featured campaigns = **brand cards** like the Work page grid (`#fcGrid`, `.fc-*`, renderer at the end
  of home.js): same 10 campaigns from the `campaigns` array, 5×2 on desktop, swipe row on phones,
  colour logo avatar, 2-line blurb, "View case" for brands with a case page. Heading on one line.
  **No " — " anywhere on the site** (client request): titles use " | ", text uses commas.
  **What we do** = 4 cards (Strategy / Creative / Production / Growth) on SoCheers' "How the work
  comes together" pattern: centred title, divided list of 4 services per card; **each service line
  has its own HD Unsplash photo** (free licence, hotlinked from images.unsplash.com — Unsplash's
  recommended usage) that crossfades in when the line is hovered/tapped; the hovered card is active
  (lime border, full-colour photo), others greyed (`#wwdFlow`, `.wwd-*`). **Logo wall**: real colours, bigger logos (tall logos get extra
  height), playful tilt on hover; only logos that contain the brand name are used — Gurume and the
  ISL crest and brands with no findable logo (Bar Bank, Vinyl Pop, Paper Boat Zero,
  POP UPI, Edit, Sarkar, Qreativs, Olly Fest, Yara, Not Rocket Science, Scalpe Pro, Paulie Gee's)
  are **removed from the rows** (client request; still defined in BRANDS for when files arrive) —
  26 logos in 3 rows of 9/9/8. Hover tilt is 2.5°. Testimonials heading → "The receipts."

- ✅ **Services page v2 (Nov 2026).** Intro, then **"WHAT WE do."** switchboard (list + preview panel)
  with the doc's order/copy/tags ([01] Social Media … [08] Branding): hover a row → arrow slides in,
  panel crossfades to that service's HD Unsplash photo, small tilt, spinning lime "8 services, 1 team"
  sticker, "Start a project" link. Phones: tap-to-open accordion with photo. Then **"How a moment gets
  made"** (4 stages) + **"Two ways to run it"** (moved here from the Work page). Data/logic in
  js/services.js, styles in css/services.css. Old svc-grid removed.

- 🧪 **Palette preview (CLIENT DEMO ONLY, home page).** Floating "Palette" pill bottom-left
  (`js/palette-preview.js` + `css/palette-preview.css`, linked only from index.html) switches between
  Original, Midnight (black / electric blue / cantaloupe), Bubblegum (deep blue / white / bubblegum
  pink) and Onyx (black / electric indigo / tropical mint) by overriding the `:root` tokens via
  `html[data-palette]`; the liquid background photos are re-tinted with background-blend-mode. Choice is
  remembered per browser. **Remove both files + the 2 tags once the client picks a palette** (then bake
  the chosen values into `:root`).

- ✅ **Let's talk / footer cleanup (Nov 2026).** Contact eyebrow asterisk removed, sub copy ends in
  "stop for!", headline is one line ("READY TO GO VIRAL?", no `<br>`): `.contact-h2` clamp is sized so
  it fits the column at every width down to 430px and wraps to two balanced lines below that (no
  nowrap, so a font fallback can never overflow). Section padding tightened. **Footer** (all pages):
  newsletter/subscribe strip removed, YouTube social **commented out** (no channel link yet, markup
  kept to uncomment), LinkedIn now https://www.linkedin.com/company/us-moment/about/.

- ✅ **About page "The people" cleanup (Nov 2026).** "The people responsible." line (struck out by
  client, heading area closed up) removed from `.about-top`, leaving just the eyebrow. Intro copy
  swapped for the client's grammar-pass version (Andheri West → Mumbai in the first line, "hyperlocal
  community" → "hyperlocal page that somehow has", "2000" → "2,000", third paragraph's last two
  sentences replaced). **All 23 crew photos + both founder photos refreshed** from the client's new
  batch (`assets/team/`, same filenames, overwritten): originals were already-square 3000px+ PNGs,
  resized/cropped to the site's 480×480 JPG convention. Ananya Ahuja and Zaheen — previously
  initials-only placeholders — now have real photos. Fardeen's and Melvin's founder photos were
  base64-inlined in `js/about.js`; switched to file paths (`assets/team/fardeen.jpg` /
  `melvin.jpg`), which also shrank `about.js` from ~133 KB to ~4.5 KB.

- ✅ **About/Home/Services pass (Nov 4 2026, evening).** **About:** crew quips removed; hero row =
  heading + "Our story" (left, 1.45fr) and founders side by side (right); "How we work / Five stages"
  section removed (about.js guards `processList`); section paddings cut. **Home:** "What clients say"
  testimonials commented out in index.html (home.js null-guards `testiTrack`); "The people" = left
  heading "Two freelancers who had their us moment.", founders left, story right, "Meet the rest of
  us"; founders photos are files, not base64 (home.js ~259 KB → ~128 KB). **What we do** cards: no
  numbers/arrows, Inter titles that roll to a lime copy on hover, hover lift + scale + cursor tilt
  (only while hovered, entrance tween uses clearProps), each card links to services.html, "See all
  services" top right, no shadow on phones. **Our work speaks louder:** 12 reels (client's 10 + 2
  kept) cut from `_media/reels` to 6s 480×854 in `assets/work-reels/`, real brand labels, each card
  links to its Instagram reel. DaVKgn6uMlQ / DL494kaJ1NF / DZCJdNiogkB must stay (work-data.js uses
  them). **Services:** "How a moment gets made" = animated pipeline (spark travels a track, active
  stage lights up, autoplay in view; vertical on phones); hero is 2-column; sticker removed;
  switchboard rows use line icons instead of [01] numbers and arrows.

- 🧪 **Hero previews (CLIENT DEMO ONLY, Nov 4 2026).** Four standalone pages to pick a new interactive
  home hero: `preview-hero-shards.html` (1, floating reel cards, CSS 3D + JS), `preview-hero-pile.html`
  (2, three.js physics pile of ✱/hearts/play buttons, three@0.160.0 from jsdelivr),
  `preview-hero-signal.html` (3, 2D canvas tick field that pops reactions), `preview-hero-liquid.html`
  (4, WebGL brush that reveals 3 reels). Reached from a **"Home ▾" dropdown in the navbar** on index/about/
  work/services/case (`.nav-dd` / `.nav-dd-menu` in base.css; phones get a `.menu-sub` list in the menu
  overlay); each preview has a "← Site / 1 2 3 4" pill bar. **Once the client picks one: build it into the
  real hero, then delete the 4 preview files, the dropdown markup on the 5 pages and the .nav-dd/.menu-sub CSS.**

- ✅ **About page v3 redesign (Nov 7 2026), "editorial + kinetic".** Replaces the hero/founders/crew layout
  (previous version is in git history). Sections: **hero** = huge Fraunces headline in 4 offset lines
  that rise in on load and drift sideways on scroll, with a pill of rotating crew faces inside the line, spinning
  "US MOMENT ✦ SOCIAL-FIRST ✦ MUMBAI" badge; **story** = 5 colour cards (Netflix 13M→22M, Prime 2,000+, 75M,
  AWSP 181K, Us Moment) with count-ups, **pinned horizontal scroll on desktop** (GSAP containerAnimation),
  stacked on ≤900px; **founders** = big flip cards (tap to flip, cursor tilt + glare on desktop); **crew** = two
  CSS-marquee rows of faces in opposite directions, hover/tap shows the name huge in lime outline behind, "View as
  grid" toggle (grid is the default under reduced motion); CTA band kept. All copy is existing site copy except
  "How we got here." and the chapter labels. Data stays in `js/about.js` (`team`, `crew`); styles fully
  rewritten in `css/about.css`. **4 easter eggs** (toast counts "Secret n/4", hint line under the CTA):
  double-click a founder = dad-joke mode as question then answer (~2.6s later): Fardeen "Mr Masti mode", next agency dad joke each time (DAD.Fardeen.qa); Melvin "Red Devils mode", 1st double-click = Man United form joke Q/A, 2nd = 5 club fun facts, then alternates (no league position or results in it, they go out of date); click Jyoti =
  coffee steam + crown + sarcastic lines; click Zaheen = thinking dots → HR thought bubble; Konami code
  (↑↑↓↓←→←→BA) or 7 taps on the spinning badge = ✱ confetti "You found us." card. Jokes/lines live in the
  `DAD` and `EGG` objects in about.js. The old process data array was dropped.
  **v3.1 (Nov 9 2026):** headline centred and sized to span the page width (one screen tall at any size);
  rotating crew-face pill removed; "Our story" timeline section removed; founder cards use new full-length
  portraits (`assets/team/fardeen-portrait.jpg` / `melvin-portrait.jpg`, 1200x1500 from the client HEICs;
  the square `fardeen.jpg`/`melvin.jpg` stay for the home page), no "Co-Founder" label, bio without the
  leading "Co-founder."; crew is wall-only (grid toggle removed).
  **v3.2 (Nov 9 2026):** every headline word lights up on hover in its own colour (lime / pink / outline,
  springy lift + tilt; `.ab-wd` spans built in about.js, colour map `C`), "feed." stays pink; double-click
  either founder for dad mode; Melvin's is "Red Devils mode" (see above); stamp moved to chest height; crew header "22 people" replaced by "Some of us talk back.
  Click around." (hints at the Jyoti / Zaheen eggs).

- ✅ **Mobile pass (Nov 10 2026).** Phone swipe rows (home What we do `.wwd-flow` + Featured campaigns
  `.fc-grid`, work `.wk-thumbs` + `.wk-chips`) now bleed edge to edge on both sides (`margin-inline:-gutter`,
  gutter padding + `scroll-padding-inline`), so cards start on the gutter and flow to the screen edge. Phone menu:
  `.menu-sub` preview links were rendered at full menu-link size (`#menu-overlay a` out-ranked them), the active
  page link was lime on lime (invisible) and is now ink italic + ✱, overlay scrolls instead of clipping on short
  screens, Palette demo pill hides while the menu is open. All pages checked at 320/375/414: no horizontal overflow.

- ✅ **Stretchy ring cursor (Nov 10 2026, after unseen.co).** A 1px paper ring (`.cur-ring`, difference blend)
  trails the lime `#cursor` dot, stretches up to 1.55×0.45 along its direction of travel, grows 1.8× over
  links/buttons/cards, tightens on press. Code at the end of base.js, styles at the end of base.css; fine pointers
  only, no lag/stretch under reduced motion. The old sparkle trail is switched off (`!1&&r(...)` in base.js).

- 🧪 **Hero previews trimmed (Nov 10 2026).** Only **3 (Social signal field)** and **5 (Fluid + signal)** stay
  linked (navbar dropdown, phone menu, preview pill bars); 1/2/4 links removed, their files still on disk. Fluid
  sound redone: warm low-passed water swirl (wobbling filter, reverb) that follows cursor speed, and reaction pops
  are soft pentatonic droplet plinks (always in key, panned, max ~14/s) instead of hiss + chirps.

- 🧪 **Hero preview 6, particle dust (Nov 10 2026, after allerstudio.com).** `preview-hero-particles.html`:
  three.js (three@0.160.0, jsdelivr importmap) point cloud of 16k particles (9k on phones) inside an Aller-style
  technical frame (rails, grid lines, crosshairs, live Mumbai clock + real stats strip, client-logo marquee).
  Toggle between a **phone** whose screen particles take their colours from a playing reel (assets/work-reels,
  sampled to a 58x106 canvas) and the **✱ mark**; morph has a staggered burst. Right side keeps shedding dust,
  more as you scroll; cursor repels particles and the shape turns toward it. Linked as "6" in the dropdown/menu.
- ✅ **Mo, the Let's talk helper cat (Nov 10 2026).** `js/cat.js` (index.html only, self-contained, CSS injected).
  **v2:** original vector cat (inline SVG, ink fur, lime eyes, pink collar + lime ✱ tag) rigged into parts and
  driven every frame: spring-physics movement with hop/lean/squash, breathing, tail sway, eyes track the cursor,
  random blinks + ear twitches, purr-wiggle on hover, laptop + paw taps per keystroke. (Client asked for a
  Toothless look; declined, protected character, Mo stays original.) Walks in when #contact is 35% visible, perches on the
  top edge of the focused field, quips per field (copy in the `Q` object), jokingly validates email after a 900ms
  pause, a quip per "What do you need?" option, types on a laptop while the message is typed, naps after 12s
  idle (zzz), chases the cursor inside #contact on fine pointers, click = heart + mrrp + joke. **Form now submits
  via fetch (Accept: application/json)**: success = backflip + confetti + reset; failure = "the internet ate it";
  while the action still has `YOUR_FORM_ID` it does NOT submit and the cat says the mailbox isn't plugged in.
  Native validation's `invalid` event drives "missing something 👀". Reduced motion: no walking/chasing/naps.

- ✅ **Themed contact dropdown (Nov 10 2026).** `js/select.js` + `.usel*` CSS at the end of base.css: button +
  ink listbox (lime active row, ✱ on the chosen one, keyboard + typeahead), synced to the hidden real select (still
  required/submitted; fires change so Mo reacts).

- ✅ **Nov 18 2026, quick wins from the Nov 11 founders meeting.** **Official logo:** `assets/brand/usmoment-logo.png`
  (cut from the client's file, transparent) used as a CSS mask on `.logo-img`, so it takes currentColor; replaces the
  text badge (nav, all 6 pages) and the preloader "US MOMENT" mark. **Brand ticker:** one row of all 26 logos
  (`BRAND_ROWS` in brands.js), monochrome by default on light and dark; click/tap (or Enter) toggles `.lit` = official
  colours with a pop; hint "Tap a logo for its true colours" in the home head. **About crew ("Meet the rest of us"):**
  white background, ink text, blue (`--signal`) accents, egg bubbles ink. **Hero numbers** verified 2x2 at 320-414px.

- ✅ **Loading screen v2 (Nov 18 2026, client pick: liquid fill + reel window, NO percentage).** `usmLoader()` at the end
  of base.js (first visit per session, same sessionStorage key): canvas-drawn logo, reel posters (assets/work-reels)
  rise inside the letters as liquid with a lime wave crest (~1.9s), wash to cream, then the logo flies into the nav
  `.logo-badge` spot while the overlay fades, then `introAnim()`. Bar + % markup removed from all 6 pages. Reduced
  motion: plain fade. `preview-loader.html` (options A-D) is now obsolete. **Palette demo removed** from index.html
  (the 2 tags); `js/palette-preview.js` + `css/palette-preview.css` are unused and can be deleted.

- ✅ **Intro no longer waits for images (Dec 31 2026, launch blocker 1).** The loader used to start on window `load`, so
  phones sat on the logo until every image arrived. The "Intro start" block at the end of base.js now starts it at once:
  liquid fill 1.9s → 1.05s (`LOAD` in `usmLoader`), about 2s in total, 3.5s at most. On the home page it also waits for
  home.js, because that splits the headline into letters (starting earlier would leave the letters hidden). Later pages
  in a session skip straight in once the fonts are ready. Failsafe: no `.js-on` on `<html>` within 5s, or no JavaScript,
  and CSS clears the overlay. Measured first visit on a simulated phone: 10 Mbps 13.7s → 4.2s, slow 4G 40s+ → 6.9s.

- ✅ **Contact form sends once (Dec 31 2026, launch blocker 2).** home.js and cat.js both had a submit handler, so each
  enquiry would have been sent twice. Only the one in `js/cat.js` is left; do not add another. The button shows "Sent,
  we'll reply within 48h ✓" or "Something went wrong, email us directly", because Mo is hidden from screen readers.
  Still waiting for the real Formspree id in `index.html`.

- ✅ **Share images (Dec 31 2026, launch blocker 3, Anas picked option B "Profile grid").** 1200x630 cards in
  `assets/share/` for home, work, services, about and case, with og:image / twitter:image on each page. `og:url` is now
  each page's own address (it was the homepage everywhere, which can make every page show the homepage card);
  `case.html` has none because its address depends on `?b=`. All case studies share one card until each has its own page.
  Image links use https://usmoment.in, so previews only work once that domain serves this site. If a card changes, give
  the file a new name, because apps and `_headers` keep old images.

- ✅ **Team changes (Dec 31 2026, from the client's "UM website" doc: Copy changes + Team tabs, HOG/ISL PDF, WhatsApp).**
  Where the doc gave options, one was picked; the others are still in the doc, swap on request. **Home:** hero "Your brand's
  *main character* moment starts here." (3 lines, 6vw from 1200px so it clears the phone; letters land in ~2.3s via
  `stagger:{amount:1.2}`), "We could tell you we're good, but where's the fun in that?", "Ready to make some heads turn?",
  What we do = real logo + exact handle @usmoment.in on page and story. **Services:** new headline with the line under it
  ("One team..." removed), "Our many superpowers.", 4 service cards, new process copy. **About:** new intro line,
  "Mumbai, IN / Social-first" text removed and the spinning badge moved to the top-right corner, one-liners (`say` in
  about.js; Suraj's was removed and the founders' Andheri West page is no longer named on Home, Anas wants no swearing on the site; missing for Zainab, Jyoti, Edwin, Rushabh and anyone else not in the doc), Jyoti = Account Lead.
  **Work:** `house-of-govinda` + `isl` added (posters from the PDF, no clips yet; ISL uses `kind:"youtube"` and a 16:9
  layout `.cs-vids`, two thumbnails load from i.ytimg.com), order in `WORK_TOP` = new work (HOG, ISL, Bhuvan Bam = the
  client's "bb", coming soon until Zainab sends the write-up + reels), complete brands, no-reel
  cases, coming soon. `CASE_IG` in work-data.js = each brand's Instagram page, the only link under "More on the feed"; case
  pages no longer link to single reels (ISL still opens YouTube).
- ✅ **Visible glitches (Dec 31 2026, launch blocker 4).** Empty lime toast on About hidden until used; hero numbers stop
  before the phone from 1200px; on phones the cat has its own lane above Send (`.has-mo`) and talks sideways, and
  `.contact` is `overflow:clip` (with `hidden`, focusing a field scrolled the section and pushed the cat onto the form).
- ⚠️ **After any css/js change, bump `?v=`** on the css/js links in all six HTML pages (find and replace the old value,
  now `20270101b`). Browsers and `_headers` keep those files for days, so without it people see the old version.
- ✅ **What we do profile picture (Dec 31 2026):** same as instagram.com/usmoment.in, drawn in CSS (`.ws-av`, `.ws-ava`);
  the handle links to that page.
- ✅ **Hero phone = Reels only (Dec 31 2026; replaced by the Reel wall on Jan 1 2027, see the end of this file).** Dust, Tiles and Dissolve are off the site (`js/hero-phone.js` is kept but not
  loaded; Anas wants something better there later), so Home no longer loads three.js. `js/hero-reels.js` mounts itself.
- ✅ **Home headline is final (Dec 31 2026): "Your brand's main character moment starts here."** The team liked it, so the
  headline switcher is gone (`js/hero-headline.js`, the pill and `?headline=`). The three dropped options, for the record:
  "Every great story starts somewhere. Here's your somewhere." / "We heard you needed content help (you're in the right
  place)" / "We make brands unforgettable." `window.usmHeroLetters` in home.js stays: it runs once for the letter effect.
- 🧪 **Home hero: particle phone (Nov 18 2026, founders picked preview 6, reversed).** `js/hero-phone.js` (index only,
  three@0.160.0 module via importmap). Phone sits in the right of the original hero (left 62%,
  right 2%, top 16%, bottom 10%; below 1200px it stacks above the headline). Phone is FORMED while the cursor is near
  it / the hero is in view and DISPERSES into reel-coloured dust when the cursor moves away or on scroll; when formed a
  real VideoTexture plays the reel crisply on the screen (cycles assets/work-reels). Original hero background, icons
  and orbit kept; the Aller frame/rails/texts dropped. **Three renders on a demo pill bottom-left** (v2, after the first
  version was rejected): 1 Dust (~50k GPU points, reel as dense dot grid via vertex texture fetch), 2 Tiles (instanced
  3D tiles carrying the reel), 3 Dissolve (glossy RoundedBox phone + video screen burning away with lime/pink edge and
  dust). ES module with importmap (three + three/addons). `?phone=1|2|3`, localStorage `usm_phone_r`. Dispersal amount
  is a critically damped spring on cursor distance + scroll. **Remove the pill + the two unpicked builders once chosen.**
  **Render 4 "Reels" (Nov 18 2026, evening):** not three.js. `js/hero-reels.js` (classic script loaded before the module) puts a
  DOM phone in the same `.hero-phone` box when the pill is on 4 (`?phone=4`): our top 15 reels as a looping Instagram Reels
  feed. Drag/swipe up or down, up/down arrows beside the phone on desktop (like Instagram web), arrow keys when focused;
  autoplays and moves on when a clip ends (9s watchdog if a clip can't play); tap = sound on/off (starts muted, "Tap for
  sound" pill), double-tap = like with heart burst + emoji floaters, hold = pause (UI hides). Only 3 slides rotate, so
  only 3 videos load. UI: Reels header, dynamic island, like/comment/share/more + spinning logo disc, usmoment.in + Follow
  (links to the real Instagram profile), caption = brand · category, audio marquee, progress bar, "Swipe up" hint + nudge.
  Desktop: phone at the right edge of the hero (clears the headline), subtle cursor tilt; <1200px it stacks above the
  headline at min(120vw,540px). The screen uses `touch-action:none`, so on phones a swipe on the phone moves the reels, not
  the page. **Clips:** `assets/hero-reels/<id>.mp4` + `.jpg` (576x1024, first 8s, with sound, CRF 25) cut from
  `_media/reels` for 10 reels; Croffle Guys DL494kaJ1NF, Bar Bank DZCJdNiogkB, Siciliana DaVKgn6uMlQ, Launch film,
  Studio session have no original on disk and fall back to `assets/work-reels/` (480px, 6s, silent). Order/labels in
  the `REELS` array at the top of hero-reels.js. **Previews cleaned up:** only `preview-hero-fluid.html` remains (kept for later
  use, unlinked); the Home dropdown + phone-menu preview list are gone from all pages; shards/pile/signal/liquid/
  particles/loader previews and palette-preview files deleted.

- ✅ **Home tweaks (Nov 18 2026, afternoon).** **Logo ticker moved into the hero bottom** (`.hero-ticker#clients`,
  on-dark monochrome, logos ~26px like preview 6, stars hidden, tap = colour); the separate "Our Clients" section and
  its heading/hint are gone (section 2 in §6 no longer exists as its own block). Hero phone box now ends 130px above
  the hero bottom. **On Instagram:** cards are plain video tiles (`div`, no brand/category labels, no Instagram links).
  **Featured campaigns:** logo-only chip top-left (colour logo on a paper pill; brands without a logo file show the
  name in Fraunces italic, e.g. Wamiqa Gabbi), summary text removed; every card is a link: case page if one exists,
  else work.html; hover CTA "View case study ↗" / "See the work ↗".

- ✅ **Nov 18 2026, late afternoon (autonomous batch).** **What we do v2 = Instagram Stories format** (`#wwdStories`,
  "What we do (Nov 2026" block in home.js, `.ws-*` CSS at the end of base.css): 4 story bubbles (Strategy, Creative,
  Production, Growth) + 9:16 viewer with segment bars, one frame per service (same 16 lines + Unsplash photos), Ken
  Burns, auto-advance 3.6s while in view, tap left/right, arrow keys, swipe, press-and-hold or the button to pause,
  bubble = jump; desktop lists the pillar's services beside it. Old 4-card wwd + hover sounds removed. Order kept;
  Jyoti's client journey went to Services instead. **About: "Work with us" section** (`#work-with-us`, before the CTA
  band): For brands (index#contact), For creators & freelancers (melvin@), Careers (`#careers`, fardeen@, "roles posted
  as they open", no invented roles), scroll-in reveals added in about.js. **Services: pipeline now = client onboarding
  journey** (Discovery call, Proposal, Kickoff, Create, Launch & grow; 5-column grid), heading "From first call to
  first moment." **Step copy is DRAFT for the founders to confirm.**
  **Services v3 (Nov 18 2026, evening): pipeline replaced by a scroll story** (client didn't like the cards). Heading "How
  your page grows with us." Left = the same 5 steps as big text + chips; right = a sticky phone showing the visitor's own
  IG page (`.gj-*`, "How your page grows" block in services.js/services.css): call comes in → plan sheet with pillars +
  APPROVED stamp → month-one calendar fills, highlights get colour → grid fills with reels (assets/work-reels), REC badge,
  posts 3→12 → followers count 1,482→22,482 (+21K = the real campaign stat, labelled), story ring, verified tick,
  notifications, graph draws. ScrollTrigger per step; dots jump to a step. ≤900px: phone sticks under the nav, steps
  scroll beneath. Pillar names on the plan sheet are example copy.
  **v3.1 compact (same day):** no scroll story any more (too much empty space). One screen: left = the 5 steps as a
  list (active one opens with line + chips, lime progress bar), phone right beside it; autoplays while 45% in view
  (4.2s per step, 6.5s on the last), pauses on hover/focus, click a step or dot to jump. ≤900px: phone only + step name +
  dots (list and subline hidden); swipe or tap the left/right of the phone.

- ✅ **About crew + home founders (Nov 18 2026, evening).** About "Meet the rest of us": the big outlined background name on
  hover/tap is **removed** (markup + JS); instead the hovered/tapped card scales to 1.1 and the name gets a lime highlighter
  bar (crew hover v2 block at the end of about.css). Founders hint now "Tap a card to flip it. Double-tap for a surprise."
  **Home "The people"**: the round founder avatars are replaced by the About page's flip cards (portraits, tap to flip,
  cursor tilt + glare, no dad mode): IIFE at the end of home.js renders into `#teamGrid`, `.hf-*` CSS at the end of
  base.css; cards get taller on phones so the bio fits down to 320px. Rest of the section unchanged.

- ✅ **Nav streak fix (Nov 18 2026).** The scrolled nav's `backdrop-filter:blur(14px)` over a 70% ink background drew
  vertical streaks in Chrome (GPU) when moving/masked content passed under it (About crew marquee). Scrolled nav is now
  solid `var(--ink)` with no backdrop-filter (override at the end of base.css); `.nav.nav-top` at the page top stays
  transparent.

- ✅ **What we do v3 (Nov 18 2026, evening): Instagram profile feel, tighter.** Same `#wwdStories` mount; "What we do
  v3" block in home.js, CSS block "What we do v3" at the end of base.css. Left = profile (spinning-ring logo avatar,
  "WHAT WE do." as the h2, @usmoment ✱ badge, stats 4 pillars / 16 services / 75M+ reached, bio, Start a project + See
  all services buttons, pillar highlights, grid/reels tab bar, 4-up post grid of the pillar's services); right = 9:16
  story viewer (height min(78vh,700px)) with reply bar ("Send message…" → #contact, like heart, 🔥😍👏 floating
  reactions), double-tap heart burst, poll sticker on each pillar's first frame (vote → "Same. Let's talk ↗").
  Photos: `IMG`/`THUMB` arrays (still Unsplash) **→ to be replaced with 1080x1920 frames from the client's BTS Drive
  folder once Anas drops it into `_media/bts/`.** Section heading block removed from index.html (h2 now in the JS).
  **v3.1:** stat reads 10M+ reached (client pick, not 75M+). Double-click/tap the story = like: heart burst, reply-bar heart
  fills, and that service's grid tile gets a pink heart badge (`.ws-post-lk`); likes are remembered per frame while on the
  page, the heart button toggles.
  **v3.2:** photos are now the client's BTS stills: `assets/wwd/s<pillar>-<service>.jpg` (1080x1920) + `-t.jpg`
  (480x600 thumbs), sharpest frame picked from `_media/bts/` with ffmpeg; Unsplash no longer used here. Swap a still by
  overwriting its file.

## 9. Open items / decisions pending
- ✅ ~~Duplicate stats~~ — resolved. The standalone stats section is gone; `#statsGrid` now lives
  in the hero only (verified: `class="section stats"` no longer exists in `index.html`).
- ⏳ **Mascot ("founder-led creative element"):** Anas wants a recurring character (e.g. cat or a
  sparkle/asterisk "Spark") with different reactions to fill empty space and add personality.
  Two code-drawn geometric SVG previews were made (`preview-hero-spark.html`,
  `preview-hero-cat.html`) but were **rejected as too basic.** Takeaway: a character needs real
  illustration (SVG / PNG / Lottie) from a designer — Claude should **integrate and animate
  supplied artwork**, not draw the character itself.
- ⏳ **Other hero empty-space fill ideas (not yet built):** a scrolling client-logo strip (13
  logos in `assets/clients/`), an autoplaying muted reel card (`assets/work-reels/`), kinetic
  rotating service words, and a richer cursor-reactive background.
- ⏳ **Formspree id** is still the `YOUR_FORM_ID` placeholder — contact form won't send until
  replaced with a real id.

## 10. Suggested next step
Mobile headline is fixed — next, get it eyeballed on a real device/devtools at 320–420px to
confirm. Then decide on the duplicate stats question, and finish the hero empty-space fill,
before moving to Section 2 (Services / switchboard) and onward.

- ✅ **Dec 31 2026, evening (Anas):** Home "What we do": the photos now fit the height beside the story, so the next section no longer
  cuts them off (side-by-side layout only, end of `base.css`). Case studies: links to single reels are gone; each brand has one link to
  its Instagram page (`CASE_IG`). ISL still opens its three YouTube videos because we have no files for them. Work page: a coming-soon
  card can carry a photo (`photo:"..."` in `WORK_SOON`, 4:5). Wamiqa Gabbi uses our own campaign photo from the client deck. Bhuvan Bam
  uses Sarkar's own photo from sarkar.store: **get the brand's OK or an original from the team before the site goes live.**
- ✅ **Hamburger menu animation (Dec 31 2026, Anas).** CSS "Hamburger menu animation" at the end of base.css + the "Menu" block at the
  end of base.js. Clicking an option makes the ✱ hop beside it, then the page opens (`HOP`, 440ms). Word size follows the window height so
  the menu never needs scrolling. **No page-to-page transitions:** three were tried and Anas turned them down, animation belongs on the menu screen
  only. The full loader plays once per session; later pages no longer flash the logo, it only shows if a page takes over a second.
- ✅ **About easter eggs checked (Dec 31 2026).** All four work. Bubbles moved to the bottom of the card (faces and the crown stay visible),
  the secrets toast sits above the party and wraps on phones, Melvin's joke no longer quotes the league table (it had gone out of date).
- ✅ **Blue flash on tap removed (Dec 31 2026, seen in Anas's Android recording).** Chrome on Android marks every tapped link or button in light
  blue. Turned off once on `html` at the end of base.css (it inherits). Simulated phones never show it, only a real one does.
- 🔗 **Preview link:** https://anasimamshaikh.github.io/us-moment-site/ is served from the `gh-pages` branch: a copy of the site files only (no
  `_media`, no notes), hidden from search engines, without the Bhuvan Bam photo until it is cleared. Pushing to `main` does not update it.
- ✅ **Six more crew easter eggs (Dec 31 2026, Anas picked all six), 10 secrets in total.** Yashashvi (tap, then tap again for "Surya!"), Aryan
  (photo sliced in two, "Smooth cut."), Avilika (3x3 puzzle that solves itself), Aesha (wheel rolls past, "Wheel-y busy."), Namra (dumbbell,
  "One more rep. One more client call."), Deepakshi (clock, "Clocked it."). Data in `EGG`, effects in `crewFx()` in about.js, styles at the end of
  about.css. Adding another one: add it to `EGG` with an `id` and `label`, raise `TOTAL`, and update the "10 secrets" line in about.html.
- ✅ **Crew rows can be swiped (Dec 31 2026, Anas).** Touch screens only: a swipe moves the row's CSS animation in time (about.js, after
  `eggs(rows)`), glides to a stop, waits 2.5s, then the slow drift carries on. Taps still open the easter eggs, up and down still scrolls the page.
- ✅ **Phone heroes (Dec 31 2026, Anas; the empty box on Home is now `.hero-wall`, see the Reel wall note).** Home: the empty `.hero-phone` box sits in index.html and its size rules in base.css, so the headline no
  longer jumps when `js/hero-reels.js` adds the phone; keep it there. About (760px and below): no "Scroll" label, no full-screen height, the
  founders peek in on the first screen. The round badge text is spaced to fit its circle (it used to run "MUMBAIUS MOMENT" together).
- ✅ **Home hero below 1200px: no phone graphic (Dec 31 2026, Anas; first tried with the phone under the button, then removed; since Jan 1 2027
  a band of reels sits under the button, see the Reel wall note).** Big title, text,
  button, then numbers and logos at the bottom of the first screen (rules at the end of base.css). `js/hero-reels.js` only starts from 1200px up,
  so phones don't load its videos. Phones (760px and below) have no floating icons or circles. Desktop unchanged, except that the title and text
  rows no longer cover the phone, so dragging and clicking work on all of it. On touch screens that wide, reels change with a sideways swipe so
  up/down still scrolls the page.
- ✅ **Crew change (Dec 31 2026, team via Anas).** Aryan has a new photo on the blue background; Faika Dalvi and Ananya Ahuja are off the
  About page and their photos are deleted. 20 crew members now, 10 in each row.
- ✅ **Title font before the page shows (Dec 31 2026).** Home keeps the loading screen until Fraunces has arrived, 3.5s at most (intro block in
  base.js), because the big phone title re-wrapped from five rows to four in view on slow connections.
- ✅ **Services top = option B (Dec 31 2026, Anas picked it from four).** One title only: "Our many superpowers." is the h1 on a dark strip
  (`.sv-top`), with "Hover over a service..." on its right (under it on phones). Gone: "What we do", "Everything your brand needs. Nothing lost in
  translation." and "From the first brainstorm to the final upload...". From 1001px up the eight rows share the screen height (end of
  services.css), so the whole list shows without scrolling.
- 🧪 **Hero previews v2 (CLIENT DEMO ONLY, Dec 31 2026, Anas asked for more options beside the Reels phone).** `preview-hero.html?h=1|2|3|4`,
  not linked from the site but on the preview link: a copy of index.html (made by a script) that loads `css/hero-lab.css` + `js/hero-lab.js`
  instead of `js/hero-reels.js`. 1 Reels phone (what Home has), 2 Reel wall (tilted columns of reels drifting; hover or wait and one plays),
  3 Reel ring (the 15 reels on a wheel: drag, swipe, arrows, moves on by itself), 4 Reels in the title (small playing reels set into the headline,
  covers that trail the cursor on desktop, a swipe row on phones). 2 to 4 share a full-screen player (tap a reel). Learnt while building: play ONE
  video at a time (two halve the frame rate), posters first, light clips from `assets/work-reels`. The copy goes stale when index.html changes.
  **Jan 1 2027: Anas picked 2, the Reel wall, and it is on Home now (next note). The separate preview page is gone:** Anas asked for the
  choice on the Home page itself, see "Hero switcher" below. `preview-hero.html` is only a redirect to `index.html?hero=n`, so old links still work.
- ✅ **Home hero = Reel wall (Jan 1 2027, Anas picked it from the four previews; it replaced the Reels phone).** `js/hero-wall.js` fills the empty
  `.hero-wall` box in index.html (the box has its size in base.css from the first paint, keep it there); styles are "Home hero: Reel wall" at the end
  of base.css. Our top 15 reels (`REELS` at the top of the script) as columns of covers that drift: from 1200px up three tilted columns on the right
  of the headline, button beside the text, no floating icons or circles (hidden in CSS, markup still there because base.js and home.js animate the
  circles); below 1200px a band of reels under the button (3 columns on phones, 5 on tablets, up to 7 when the band is wide and low, worked out in
  `plan()` so a whole reel always fits), and the numbers and logos come after it, below the first screen. One reel plays at a time: the one under
  the mouse, otherwise one picked every 3s (none under reduced motion, data saver or a 2g/3g connection). Click or tap = full-screen player (sound
  button for the 10 reels with sound, previous / next, arrow keys, swipe, Esc). Keyboard: the wall is one tab stop, left / right pick a reel, Enter
  plays it. Covers load at low priority and no clip loads before the intro starts, so the loading screen is as fast as before (measured on slow 4G:
  about 6.6s, same as the old Home). **The Reels phone is parked, not deleted:** `js/hero-reels.js` is on disk but not loaded, and its `.hero-phone`
  box rules are still in base.css; to bring it back, swap the script tag in index.html and hide `.hero-wall`.
- 🧪 **Hero switcher on Home (CLIENT DEMO ONLY, Jan 1 2027, Anas asked for it so the team can compare the renders on the real page).** A "Hero 1 2 3 4"
  control: under the menu on the right from 1200px up; below that a small "Hero 2" chip beside the logo that opens on a tap and closes after 6s; it
  disappears once the hero has scrolled away. Each option is a plain link to `?hero=n`; a snippet in the `<head>` of index.html puts the choice on
  `<html data-hero>` and remembers it for the tab (sessionStorage `usm_hero`), so a new visit always starts on 2, the Reel wall. 1 Reels phone
  (`js/hero-reels.js`, loaded on demand), 2 Reel wall (`js/hero-wall.js`, the real hero), 3 Reel ring and 4 Reels in the title (`js/hero-lab.js` +
  `css/hero-lab.css`, which also hold the control; for 3 and 4 the script takes over the empty `.hero-wall` box). **When the team has chosen: build the
  winner in properly (if it is not the wall), then delete `js/hero-lab.js`, `css/hero-lab.css`, `preview-hero.html`, the comment + stylesheet link +
  snippet in the `<head>` of index.html, the `hero-lab.js` script tag, the first line of `js/hero-wall.js`, and `preview-hero.html` from the keep-list
  of the gh-pages build. Remove it before the site goes live on usmoment.in in any case.**
