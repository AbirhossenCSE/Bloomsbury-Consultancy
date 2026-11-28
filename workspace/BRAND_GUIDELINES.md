# Bloomsbury Consultancy — Brand Identity, Colors & Typography

Canonical design tokens and brand rules extracted from `public/assets/site.css` and `src/content/index.html`.
Use these exact tokens and patterns for all future edits and new pages/sections.

## 1. Brand Identity & Voice
- **Brand Name:** Bloomsbury Consultancy (`enquiries@bloomsburyconsultancy.com`)
- **Location:** London, United Kingdom (`lang="en-GB"`, currency `GBP` / `£`)
- **Founder & Principal Adviser:** Rawaid Khan (former barrister)
- **Positioning:** Founder-led private advisory practice offering independent strategic advice for athletes, online creators, and high-profile individuals facing serious allegations, investigations, or disciplinary matters (plus private advisory support for Muslim clients).
- **Tone of Voice:** Understated, authoritative, discreet, calm, plain-English British editorial prose (`en-GB` spelling: *adviser*, *organisation*, *minimise*, *honour*). Never hyperbolic, salesy, or cluttered.
- **Social Links:**
  - LinkedIn: `https://www.linkedin.com/company/bloomsbury-consultancy-london/`
  - Instagram: `https://www.instagram.com/bloomsburyconsultancy/`
- **Primary Brand Assets:**
  - Logo / Monogram & Wordmark: `https://static.wixstatic.com/media/a09fd9_c91412a8f1634ee785e86013f671f6b7~mv2.png/v1/fit/w_1200,h_1200,q_90,enc_auto/bloomsbury-logo.png` (rendered via `.brand-art` > `.logo-mono` + `.logo-word`)
  - Favicon (96×96): `https://static.wixstatic.com/media/a09fd9_c91412a8f1634ee785e86013f671f6b7~mv2.png/v1/fit/w_96,h_96,q_95,enc_auto/bloomsbury-icon.png`
  - Local photography folder: `/assets/photos/` (`approach-monogram.webp`, `faith-consultation.webp`, `faith-decisions.webp`, `faith-finance.webp`, `team-at-work.webp`, `team-lily.webp`, `team-yasmin.webp`)

## 2. Color System (`:root` CSS Custom Properties)

### Core Brand Palette
| Token | Hex | Role |
|---|---|---|
| `--night` / `--navy` | `#11191e` | Primary dark section background, header overlay base, footer, dark CTA surfaces |
| `--paper` | `#f6f4f0` | Primary light background (warm ivory/parchment paper) |
| `--stone` | `#edeae4` | Secondary warm stone surface (hover on light submit button, subtle surface contrast) |
| `--gold` | `#b59b6e` | Primary brand gold accent (eyebrow dividers, dark-band eyebrows, borders, dotted paths, hover highlights) |
| `--ink` | `#202526` | Primary dark text on light surfaces |
| `--line` | `#dcd7ce` | Hairline borders & dividers on light surfaces |
| `--muted` | `#4f5a62` | Secondary/muted body copy on light surfaces (`--copy-muted`) |

### Extended Semantic & Surface Tokens
| Token | Hex | Role |
|---|---|---|
| `--label-ink` | `#806438` | Eyebrow labels, numbers, and `.textlink` on light (`--paper`) surfaces (WCAG-accessible dark gold) |
| `--focus-ink` | `#705937` | Deep bronze-gold focus accent |
| `--copy-ink` | `#293236` | High-contrast body copy on light surfaces |
| `--copy-ink-soft` | `#384147` | Softer dark body copy |
| `--copy-on-dark` | `#d8d9d4` | Body copy on `--night` dark sections |
| `--copy-on-photo` | `#f8f5ef` | Text overlaid on dark photography |
| `--form-surface` | `#fffdf9` | Warm off-white input/form surface |
| `--white` | `#fff` | Pure white (nav links, hero titles, card highlights) |
| `--black` | `#000` | Pure black |

### Faith Advisory Sub-Palette (Services `#faith-advisory`)
| Token | Hex | Role |
|---|---|---|
| `--faith-stone` | `#eee8dd` | Soft warm stone accent |
| `--faith-card` | `#faf7ef` | Card background (`border-top: 2px solid var(--gold)`) |
| `--faith-border` | `#d9cdbb` | Card border |
| `--faith-ink` | `#222920` | Card heading ink |
| `--faith-copy` | `#42473e` | Card body copy |
| `--faith-question` | `#65512e` | Question/accent ink |

### Supporting UI Accents Used in `site.css`
- **Button Fill (warm parchment):** `#eee4d1` (light button) / `#f1dfbc` (`hover: #fff0d2`), text `#101721`, `border-radius: 0` (sharp architectural corners)
- **Dark Card Hover:** background `#34484e`, border `#c9b17e`
- **Portrait Frame:** background `#e9e4db`, border `1px solid #dad2c3`
- **Footer Background:** `#0c1720` (non-index) / `var(--night)` (`#11191e` on index), text `#cbd0d2`
- **Closing CTA Background:** `#1c2b35` / `#172530` (with dark `#0a141c` gradient photo overlay)
- **Focus Ring:** `outline: 2px solid #a17635; outline-offset: 4px` (or `var(--gold)` inside dark form cards)
- **Error Text:** `#8b2929` (on light) / `#ffb9b3` (on dark `.form-card`)

## 3. Typography
- **Google Fonts Import:**
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400&display=swap`
- **Font Families:**
  - `--font-heading`: `"Playfair Display", Georgia, serif` (weight `400`, `text-wrap: balance`)
  - `--font-body`: `Inter, Arial, sans-serif` (weights `400`, `500`, `600`, `700`)
- **Scale & Rhythm:**
  - Base body: `15px` (`--copy-size: 15px`), `line-height: 1.65` (long editorial copy `--copy-leading: 1.8`)
  - Hero `h1` (index): `clamp(2.8rem, 4.2vw, 4.2rem)`, `line-height: 1.14`, `letter-spacing: -0.025em`
  - Inner page `h1`: `clamp(2.5rem, 4vw, 3.6rem)`, `line-height: 1.15`
  - `--section-title` (`h2`): `clamp(2.2rem, 3.6vw, 3.4rem)` (index `clamp(2rem, 3.3vw, 3rem)`, `line-height: 1.15`, `letter-spacing: -0.02em`)
  - `--detail-title`: `clamp(2rem, 3.1vw, 2.8rem)`
  - `h3`: `clamp(1.4rem, 2.2vw, 1.9rem)`, `line-height: 1.2`
  - `.eyebrow`: `Inter`, `font-weight: 700`, `font-size: 0.75rem` (`12px`), `text-transform: uppercase`, `letter-spacing: 0.16em`, numbered sections like `01 / Our approach`
  - Navigation links: `Inter`, `font-weight: 700`, `font-size: 0.75rem`, `text-transform: uppercase`, `letter-spacing: 0.1em`

## 4. Layout & Architectural Conventions
- **Alternating Section Bands:** Content sections after the hero alternate automatically between light (`--paper` `#f6f4f0`, dark ink `#202526`, `--label-ink` `#806438` eyebrows) and dark (`--night` `#11191e`, light paper `#f6f4f0`, `--gold` `#b59b6e` eyebrows).
- **Container Widths:** `.wrap` is `min(1100px, calc(100% - 80px))` on desktop (`calc(100% - 40px)` on mobile `<= 760px`), header `.header-inner` up to `1500px`.
- **Section Spacing:** `--section-space: 96px` desktop (`46px`–`64px` mobile).
- **Editorial Aesthetics:** Sharp rectangular corners (`border-radius: 0` on buttons and cards), hairline `1px` borders (`--line` / `rgb(255 255 255 / 25%)`), architectural arches on portrait/monogram photography (`border-start-start-radius` / `border-start-end-radius`), underlined `.quiet-link` CTAs with `1px solid var(--gold)` and trailing `→` arrow.
- **Navigation Structure:** `Home` (`/`), `About` (`/about-us`), `Services & Fees` (`/services`), `FAQs` (`/faqs`), CTA `Make an enquiry` (`/contact`); Legal pages: `/privacy-notice`, `/website-terms`.

## 5. Luxury Inspiration References & Aesthetic Guidelines (User Curated)
The user has provided 4 top-tier luxury retreat/sanctuary web design benchmarks (Elysian Retreat, Velora Sanctuaries, Noble Haven Resorts, Aurelia Retreats) to serve as aesthetic benchmarks for all current and future section designs.

### Benchmarks & Core Motifs
1. **Elysian Retreat (Deep Nocturnal Luxury):**
   - High-contrast warm photography with atmospheric indoor and architectural lighting.
   - Elegant dark background (`#0c141a` / `--night`) with gold-tinted serifs and clean hairline grids.
   - Asymmetrical editorial bento grid: pairing full-height photos with text cards.
   - Clean category cards with delicate outline icons and tracked uppercase tags (`CURATED EXPERIENCES`).

2. **Velora Sanctuaries (Airy Warm Editorial Paper):**
   - Warm paper/stone background (`#f6f4f0` / `#edeae4`) with deep ink text (`#11191e`).
   - Horizontal destination/service cards with compact image framing, serene typography, and quiet `Discover more →` links.
   - Sophisticated newsletter/enquiry horizontal bar with integrated inputs and warm pill/outline buttons.

3. **Noble Haven Resorts (Warm Heritage & Earth Tones):**
   - Rich olive/dark slate and ivory bands creating calm visual rhythm.
   - Horizontal 4-column feature ribbon with delicate line badges (`Mindful Luxury`, `Exceptional Places`, `Authentic Experiences`).
   - Clean card thumbnails with rounded or sharp corners and right-aligned discreet arrows.

4. **Aurelia Retreats (Quiet European Elegance):**
   - High-end serif title with periods (`Stay where silence feels luxurious.`).
   - Multi-column card strips (`Curated Destinations`, `Experiences at a Glance`) with high-contrast text and crisp 1px borders.
   - Deep wine/slate accent bars for high-intent forms and contact outreach.

### Practical Rules Derived from Inspiration
- **Grid Alignment:** All text, headings, and card boundaries MUST lock to the navbar logo's left baseline (`max(36px, calc((100% - 1320px) / 2))`).
- **Vertical Spacing:** No awkward dead space between headers and copy (target `20px`–`28px` margin). Zero bottom gap on full-bleed or arch imagery touching section ends.
- **Card Styling:** 1px hairline borders (`var(--line)` on light, `rgba(181, 155, 110, 0.25)` on dark), sharp `0` or micro `2px` corners, subtle hover lift (`translateY(-3px)`).
- **CTA Aesthetic:** Uppercase tracked ghost buttons or underline text links with `→` arrow, transitioning smoothly on hover (`translateX(4px)`).
- **Entrance Animation:** Subtle, silky entrance reveals (`opacity: 0; transform: translateY(24px)` to `opacity: 1; transform: translateY(0)` with staggered delays `0.1s`–`0.25s`).
