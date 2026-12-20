# Portfolio UI / Design Context

Redesigned Dec 2026: bold, kinetic, B2B + generalist positioning. References: ugly.cash (boldness, stickers, pill nav), cred.club, atlascard.com and blackalgo.com (cinematic dark sections, HUD frames, scroll-lit text).

## 1) Tech stack

- Flask + Jinja. `templates/base.html` holds the head, pill nav, footer and scripts; `index.html`, `case.html` and `thoughts.html` extend it.
- One stylesheet: `public/style.css`. One script: `public/motion.js` (GSAP 3.13.0 + ScrollTrigger + Draggable from cdnjs).
- Fonts (Google Fonts): **Big Shoulders Display** 700/900 for display type (always uppercase), **Instrument Sans** 400/500/600 for everything else.
- Deploy: Vercel Python function (`vercel.json`).

## 2) Tokens (`:root` in style.css)

| Token | Value | Use |
|---|---|---|
| `--concrete` | `#E6E7E3` | Page ground |
| `--paper` | `#FFFFFF` | Cards, nav |
| `--ink` | `#000000` | Text, buttons, contact card |
| `--night` | `#000000` | Manifesto and Work bands |
| `--orange` | `#FF5A00` | Track: B2B & operations |
| `--blue` | `#2B59FF` | Track: AI products (use `#7E9BFF` for text on black) |
| `--magenta` | `#FF2D8E` | Track: Product strategy |
| `#FFE14D` | yellow | One sticker and "Open to APM roles" |

Colour encodes the work track everywhere: panel corner brackets, track names, metrics, case-study sticker, figure and insight block. Don't use track colours for decoration.

## 3) Layout

- **Nav:** floating white pill, fixed; hides on scroll down, returns on scroll up or focus.
- **Hero:** huge uppercase headline (left), the AP-1 handheld (moulded shell, shoulder buttons, analog stick, domed A/B, power LED, glass screen cover whose glare follows the mouse, lacquer gloss, brushed-metal trim ring, contact shadow) with the Ship It pixel game: a runner jumps blue "AI" chips and collects lightbulb ideas; game over reads "AI-assisted, not AI-dependent." (right, `public/game.js`, an original console shape and game; Press Start 2P font on the canvas), then draggable stickers with real numbers only.
- **Spotlight:** black band featuring the flagship (Fleet Desk): status, title, three numbers, orange button to the case study, and the WhatsApp → trip demo card, which plays once when scrolled into view.
- **Cinema:** three full-screen scenes, one per track colour, each a giant real number with a one-line label and a case-study link. With motion they pin and play on scroll: letterbox bars close in, each scene wipes up over the last, the number zooms out from depth and pillars rise. Without motion they are three plain full-colour sections.
- **Work:** black band with a faint horizontal grid. One `section.track` per entry in `TRACKS` (`case_files.py`): sticky track name and description on the left, `article.panel`s on the right (screenshot or key metric, status, title, deck, meta, links). Then "Now building".
- **Experience:** `EXPERIENCE` in `case_files.py`, newest first; the current role gets a green dot. Leave a date out rather than guess it.
- **About + contact:** text left, black contact card right.
- **Case study:** 880px column, huge title, track sticker + status, key figure on black, sections with display headings, insight on a track-coloured block, prev/next.

## 4) Motion (public/motion.js)

Signature moments: the hero game, the parse demo (~3 s, with a Replay button) and the cinema scenes. Also: hero parallax exit, headline line reveal, stickers drop in and can be dragged, panels frame in with corner brackets, plain-number metrics count up, Work title drifts on scroll.

Rules: transforms and opacity only; everything is wrapped in `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`; without JS or with reduced motion every element shows its final state (the HTML ships final state, JS hides it first). Don't add motion that isn't one of the above without a reason.

### Breathing intro

The first page of a visit opens with a 2-second breathing screen (soft orb grows for "Breathe in", shrinks for "Breathe out", CSS keyframes only), then lifts away and fires `intro:done`, which starts the hero animation. Once per visit (`sessionStorage` key `breathed`). Skip button, Esc or a click skips it. Not shown with reduced motion or without JavaScript. The inline script in `base.html` controls it.

### Cursor

On devices with a mouse only, the arrow is a chunky SVG arrow set with CSS `cursor` (no JavaScript): black with a white outline, blue over anything clickable (links, buttons, project panels, the parse card). Stickers use the grab hand. Touch devices are unaffected.

## 5) Data (`case_files.py`)

`flagship: True` marks the one case study to read first (hero button and a "Start here" sticker). Each project needs `track` (`b2b` | `ai` | `strategy`). Optional `status` (e.g. "In use, not yet at scale") shows above the title. `cover_metric` longer than 4 characters is set smaller. Everything else as before: `case_page: False` items have no `/work/<slug>` page; every item with a case page needs a branch in `case_sections()`.

## 6) Content rules

Never invent metrics, quotes, results or client names. Clients of freelance work stay anonymous ("an 11-truck cement fleet", "a plastics manufacturer"). Missing values are written as `_todo(...)` in `case_sections()`; visitors never see them. Run locally with `SHOW_TODOS=1` to show them. The hero WhatsApp message is labelled as a sample.

## 7) Known issues

1. Blinkit research engine link still points to `web-three-ashy-40.vercel.app` (rebuild has placeholder data).
2. First SIP figures are illustrative; don't quote them as results.
