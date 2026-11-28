# Bloomsbury Consultancy — Workspace Instructions

## Directory Layout & Safety
- **Active working directory:** `workspace/` (all edits, local previews, builds, and Wix releases happen here).
- **Untouched backup:** `backup/original-code/` and `backup/original-release-b17642bf.zip` (never edit these).
- **Backup/Restore scripts:** `create-backup.cmd` and `restore-from-backup.cmd` in the root folder.

## Brand Identity, Colors & Typography (Always Follow)
For all future website edits, styling updates, or new pages/sections in `workspace/`, read and strictly follow `workspace/BRAND_GUIDELINES.md` and `workspace/public/assets/site.css`:
- **Colors:** Primary dark `--night` (`#11191e`), light background `--paper` (`#f6f4f0`), secondary stone `--stone` (`#edeae4`), brand gold `--gold` (`#b59b6e`), accessible dark-gold labels `--label-ink` (`#806438`), ink `--ink` (`#202526`), muted copy `--muted` (`#4f5a62`), hairlines `--line` (`#dcd7ce`), dark-band copy `--copy-on-dark` (`#d8d9d4`).
- **Typography:** Headings in `"Playfair Display", Georgia, serif` (weight `400`, `text-wrap: balance`); body, eyebrows, and nav in `Inter, Arial, sans-serif` (weights `400/500/600/700`, base `15px`, editorial leading `1.65`–`1.8`).
- **Design Language:** Quiet British editorial luxury — sharp `0` border-radius buttons/cards, `1px` hairline dividers, numbered uppercase eyebrows (`01 / ...`), alternating `--paper` and `--night` bands, `en-GB` spelling, founder-led discreet tone.
- **Design Inspiration Benchmarks (User Selected):** Follow Section 5 of `workspace/BRAND_GUIDELINES.md` modeled on Elysian Retreat, Velora Sanctuaries, Noble Haven Resorts, and Aurelia Retreats:
  - Exact left grid alignment with navbar logo (`max(36px, calc((100% - 1320px) / 2))`).
  - Tight vertical rhythm (no dead space between heading and copy; zero bottom space under full-bleed images).
  - Subtle, silky entrance animations (`opacity` + `translateY(24px)` reveals).
  - Minimalist 1px hairline bordered cards and elegant tracked uppercase tags.

## Wix Instructions
Follow `workspace/AGENTS.md` for all Wix CLI, Wix MCP, and Wix Headless rules.
