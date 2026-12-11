---
name: Mycleth
description: Software, web e instalación para tu negocio. Directo con quien lo hace.
colors:
  paper: "#f6f8f8"
  paper-deep: "#edf2f2"
  surface: "#ffffff"
  line: "#dfe6e7"
  ink: "#263033"
  ink-soft: "#3f4a4e"
  muted: "#5a6669"
  teal-50: "#e6f4f6"
  teal-100: "#c9e9ee"
  teal-500: "#1597a8"
  teal-600: "#0f7f8f"
  teal-700: "#0b6774"
  cyan-300: "#6fd3e6"
  cyan-400: "#3ec3d8"
  night: "#1c2427"
  night-raised: "#252f33"
  night-line: "#36444a"
  night-muted: "#a9bcc1"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1
  title:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
  lead:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.375
  caption:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
rounded:
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
  device: "28px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-sm: "32px"
  container: "1280px"
  nav-height: "72px"
  section: "96px"
  section-lg: "128px"
components:
  button-whatsapp:
    backgroundColor: "{colors.teal-600}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "56px"
  button-whatsapp-hover:
    backgroundColor: "{colors.teal-700}"
  button-whatsapp-small:
    backgroundColor: "{colors.teal-600}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  button-inverse:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.teal-700}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "56px"
  button-inverse-hover:
    backgroundColor: "{colors.teal-50}"
  link-action:
    textColor: "{colors.teal-700}"
    typography: "{typography.label}"
  icon-tile:
    backgroundColor: "{colors.teal-50}"
    textColor: "{colors.teal-700}"
    rounded: "{rounded.xl}"
    size: "48px"
  icon-tile-hover:
    backgroundColor: "{colors.teal-600}"
    textColor: "{colors.surface}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "20px"
  node-badge:
    backgroundColor: "{colors.night}"
    textColor: "{colors.cyan-300}"
    rounded: "{rounded.full}"
    size: "56px"
  node-terminal:
    backgroundColor: "{colors.cyan-400}"
    textColor: "{colors.night}"
    rounded: "{rounded.full}"
    size: "56px"
  step-numeral:
    textColor: "{colors.teal-600}"
    typography: "{typography.numeral}"
  night-panel:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.surface}"
    rounded: "{rounded.3xl}"
    padding: "56px 48px"
  closing-band:
    backgroundColor: "{colors.teal-700}"
    textColor: "{colors.surface}"
    rounded: "{rounded.3xl}"
    padding: "80px 56px"
---

# Design System: Mycleth

## Overview

**Creative North Star: "The Direct Line"**

Mycleth's world is a clean, cool-white product page that behaves like the first message in a conversation. Everything leads to one action, writing to the team on WhatsApp, and the page proves that promise by showing the conversation itself instead of an illustration. The register is the category standard for a technology company (nav, split hero, client logos, services, process, closing call) held to the craft of the best product sites: precise hairlines, soft lift, one confident action color.

The palette comes straight from the logo. Charcoal ink carries the words, logo teal carries every action, and logo cyan is held back for light on the dark infrastructure band. Headings set in Barlow Semi Condensed echo the condensed wordmark; Barlow keeps the body plain and readable. Surfaces are white cards on a faintly cool paper ground, separated by 1px lines and lifted by soft, ink-tinted shadows.

The world refuses the generic dark-gradient "tech agency" hero, stock-photo handshakes, and anything that reads as corporate distance or overly technical jargon.

**Key Characteristics:**
- Cool near-white paper ground with white surfaces and hairline borders.
- One action color: teal, always on the WhatsApp path.
- Condensed semibold display headings over a plain Barlow body.
- Soft, ink-tinted lift; no hard shadows.
- One charcoal band, with cyan as its only light.
- Line icons drawn on a single 1.75 stroke.

## Colors

A cool, logo-derived palette: charcoal ink on tinted paper, with teal doing all the asking and cyan glowing only in the dark.

### Primary
- **Action Teal** (#0f7f8f, `teal-600`): Fill of every WhatsApp button and the hover fill of service icon tiles. The one color that means "write to us". As text it also sets the large process numerals.
- **Deep Teal** (#0b6774, `teal-700`): Hover state of teal buttons, text links ("Ver servicios", "Cotizar"), the chat header, and the closing band ground.
- **Logo Teal** (#1597a8, `teal-500`): Small marks only: trust-line dots, read ticks, focus outline, POS status dot.
- **Teal Wash** (#e6f4f6, `teal-50`) and **Teal Mist** (#c9e9ee, `teal-100`): Icon tile grounds, text on the teal band, selection highlight.

### Secondary
- **Node Cyan** (#3ec3d8, `cyan-400`) and **Signal Cyan** (#6fd3e6, `cyan-300`): Reserved for the night band (connector lines at 45%, node rings at 60%, node icons, the filled "Tu negocio" terminal node and its title) and the faint circuit motif on the closing band.

### Neutral
- **Paper** (#f6f8f8): Page ground.
- **Paper Deep** (#edf2f2): Recessed strip inside a card (the POS total row).
- **Surface** (#ffffff): Cards, the logo strip, the footer, chat panels.
- **Line** (#dfe6e7): Every hairline border and divider on light ground.
- **Ink** (#263033): Headings and primary text, from the logo wordmark; also the 2px top rule of each process step.
- **Ink Soft** (#3f4a4e): Nav links, trust line, secondary text inside cards.
- **Muted** (#5a6669): Descriptions, captions, labels.
- **Night** (#1c2427), **Night Raised** (#252f33), **Night Line** (#36444a), **Night Muted** (#a9bcc1): The infrastructure band's ground, panel, borders, and body text.

### Named Rules
**The One Action Color Rule.** Solid teal fills belong to the WhatsApp path: the WhatsApp buttons, the closing band, and the hover state of a service row whose action opens WhatsApp (the hero mock may depict teal UI). A teal fill anywhere else is wrong.

**The Cyan After Dark Rule.** Cyan appears only on night or teal grounds, never on paper.

## Typography

**Display Font:** Barlow Semi Condensed (500, 600, 700 loaded; 600 in use), falling back to Barlow and the system sans. It echoes the condensed logo wordmark and gives headlines density without shouting.
**Body Font:** Barlow (400, 500, 600), falling back to the system sans. Plain, warm, and legible at reading sizes.

### Hierarchy
- **Display** (600, 2.75rem mobile, 3.75rem at lg, 4rem at xl, line-height 1.02, -0.02em): The hero headline only, revealed word by word with a blur-in.
- **Headline** (600, 2.25rem mobile, 3rem at sm, line-height 1.05, -0.01em): Section headings; the closing band steps up to 3.75rem.
- **Numeral** (600, 3.75rem, line-height 1, tabular figures, Action Teal): The process step numbers.
- **Title** (600, 1.5rem, 1.75rem at sm for services): Service and step names.
- **Lead** (400, 1.125rem mobile, 1.25rem at sm, line-height 1.625, max 34rem): Hero subhead and section descriptions.
- **Body** (400, 1rem, line-height 1.625, max 60ch): Service and step descriptions.
- **Label** (500 to 600, 15px): Nav links, trust line, inline links, the logo-strip heading, small buttons. Large buttons set 17px semibold.
- **Caption** (500, 12px): Mock metadata and the hero figcaption.

### Named Rules
**The Condensed Heads Rule.** Every heading (h1 to h3) uses the display family at weight 600; body and labels never do. Headings balance their lines, paragraphs wrap pretty.

## Layout

A centered container (max 1280px) with 20px gutters on mobile and 32px from sm. A sticky 72px nav with a translucent paper ground and backdrop blur. Sections breathe on a 96px vertical rhythm, 128px at lg (the night band uses 112px at lg). The hero is a 1.35fr / 1fr split at lg, stacking text above the showcase on mobile. Services use a 5/7 split with a sticky heading column at lg. The infrastructure nodes run four across from md (three services, then the terminal node) and stack vertically on mobile; the process four across at lg and two at sm. The client strip runs eight logos across at sm, four on mobile. Breakpoints are Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). Anchor scrolling is smooth with a 5.5rem scroll padding to clear the nav.

## Elevation & Depth

Depth is soft and ink-tinted, never hard. Most structure is drawn by hairlines; shadows lift only the things a visitor should touch or look at.

**Shadow Vocabulary:**
- **card** (`0 1px 2px rgb(38 48 51 / 0.06), 0 8px 24px -6px rgb(38 48 51 / 0.12)`): Resting cards, such as the POS panel.
- **float** (`0 2px 4px rgb(38 48 51 / 0.08), 0 24px 48px -12px rgb(38 48 51 / 0.28)`): The chat phone card and the mobile floating WhatsApp button.
- **teal glow** (`0 1px 2px rgb(11 103 116 / 0.3), 0 8px 20px -8px rgb(11 103 116 / 0.6)`, deepening on hover to `0 12px 28px -8px` at 0.7): Teal WhatsApp buttons.

### Named Rules
**The Tinted Shadow Rule.** Shadows are tinted with ink (38 48 51) or deep teal, always diffuse with negative spread; never neutral black offsets.

## Shapes

Generous, friendly curvature scaled by size: pill buttons and circular badges (full), 8px for small in-mock chips, 12px icon tiles, 16px cards and chat bubbles, 24px for full-width panels (night panel, closing band), and 28px for the phone-style chat card. Borders are 1px in Line on light ground and Night Line on dark; process steps hang from a 2px Ink top rule. Icons are 24px-grid line drawings with a 1.75 stroke, round caps and joins, inheriting `currentColor`.

## Components

### WhatsApp Button
The one button. A teal pill with the chat line icon, white semibold text, and a teal glow. Large: 56px tall, 28px side padding, 17px text, 20px icon. Small (nav): 44px, 20px padding, 15px text. Hover deepens to Deep Teal and widens the glow; active nudges down 1px. Transitions run 300ms on the expo-out curve.

### Inverse Button
On the teal closing band: a white pill with Deep Teal text and icon, black-tinted soft shadow, hover to Teal Wash.

### Action Link
Deep Teal semibold text with an arrow icon, underline on hover at a 4px offset; the arrow slides 2px on hover. Used for "Ver servicios" and per-service "Cotizar".

### Service Row
A divided list, not cards: 32px vertical padding between hairlines, a 48px Teal Wash icon tile (12px radius) that fills Action Teal with a white icon on row hover, a display title, a muted description, and a "Cotizar" action link.

### Card
White, 1px Line border, 16px radius, 20px padding; used for the marketing note and, with the card shadow, the POS panel.

### Night Panel and Nodes
On the night band: a 24px-radius Night Raised panel with a Night Line border holding a sequence of 56px circular nodes (Night ground, Node Cyan ring at 60%, Signal Cyan icon). Each node draws its own 1px Node Cyan connector at 45% to the next, horizontal from md and vertical below it. The sequence ends at a terminal node filled Node Cyan with a Night store icon and a Signal Cyan "Tu negocio" title, so the services read as converging on the client's business.

### Process Step
No badge or connector: a 2px Ink top rule, 24px of space, a large Action Teal display numeral (Numeral role), then the display title and a muted description.

### Signature Component: Conversation Card
The hero's phone-style WhatsApp chat: a 28px-radius white card with the float shadow, a Deep Teal header with the logo and "en línea", and bubbles (16px radius with a 6px tail corner) that rise in sequence (450ms, expo-out, 180ms stagger) after the headline. Its chat ground (#eef3f1) and outgoing bubble (#d7f5df) are WhatsApp-referential values scoped to this mock only; they are not palette colors. It is always labeled as an example.

## Do's and Don'ts

### Do:
- **Do** put a WhatsApp action in reach of every section, using the teal pill (#0f7f8f, hover #0b6774).
- **Do** set headings in Barlow Semi Condensed 600 with negative tracking (-0.02em display, -0.01em headlines).
- **Do** separate content with 1px Line (#dfe6e7) hairlines before reaching for a shadow.
- **Do** draw icons on the 24px grid with a 1.75 stroke and round caps.
- **Do** honor reduced motion: the bubble rise and smooth scroll both switch off.
- **Do** label synthetic product mocks as examples.

### Don't:
- **Don't** use a dark gradient "tech agency" hero or stock-photo imagery.
- **Don't** use solid teal fills outside the WhatsApp path.
- **Don't** put cyan on the paper ground.
- **Don't** use hard offset or neutral-black shadows.
- **Don't** add a second charcoal band; night is reserved for infrastructure.
- **Don't** promote the chat mock's WhatsApp greens (#eef3f1, #d7f5df) into the palette.
- **Don't** invent testimonials, metrics, or prices to fill a layout.
