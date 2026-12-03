---
name: berlines.es
description: Primero te conozco. Luego te enseño mi Berlín.
colors:
  night: "#1B2340"
  night-2: "#2B3560"
  dusk: "#F2A257"
  dusk-soft: "#F8D2AC"
  reed: "#6B9A4B"
  reed-dark: "#3F6B2C"
  swan: "#F3F5F4"
  white: "#FFFFFF"
  mist: "#C9D3D8"
  ink: "#141829"
  ink-2: "#454C68"
  line: "#DCE2E4"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(40px, 4.6vw, 64px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  display-mobile:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(34px, 9.4vw, 52px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  closing:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(44px, 5.6vw, 80px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(36px, 4.2vw, 56px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.4vw, 46px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title-sm:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.4
  button:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 800
  hand:
    fontFamily: "Kalam, cursive"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.25
rounded:
  focus: "4px"
  sm: "10px"
  md: "12px"
  lg: "22px"
  pill: "999px"
  round: "50%"
spacing:
  gutter-mobile: "16px"
  gutter: "32px"
  section-mobile: "72px"
  section: "112px"
  container: "1180px"
  container-read: "820px"
components:
  button-primary:
    backgroundColor: "{colors.dusk}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.dusk-soft}"
  button-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.swan}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "14px 20px"
  button-night-hover:
    backgroundColor: "{colors.night-2}"
  button-line:
    textColor: "{colors.dusk}"
    rounded: "{rounded.md}"
    padding: "9px 16px"
  chip:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.swan}"
  fact:
    backgroundColor: "{colors.swan}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  quiz-card:
    backgroundColor: "{colors.swan}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "22px"
  nav:
    backgroundColor: "{colors.night}"
    textColor: "{colors.swan}"
    height: "64px"
---

# Design System: berlines.es

## Overview

**Creative North Star: "Atardecer en el canal"**

The light of a Berlin canal at dusk, seen from a kayak: deep blue water and sky, a band of warm orange where the sun goes down, the white of the swans and the green of the reeds along the bank. The page opens on that hour and keeps its palette throughout. Night blue is the frame (nav, hero, the "Soy Carlos" block, footer), swan white is the daytime ground where tours and logistics are read, and dusk orange marks the path and the actions.

The system's own move is **the hand-drawn route**: a dotted line in dusk orange with numbered stops and the stop names in Carlos's handwriting. It appears in the hero, in the three steps of the custom route and in the favicon. It is how the brand says "I've drawn this for you". Handwriting (Kalam) is only ever Carlos's voice: stop names and short notes beside a tour. Everything else is set in Hanken Grotesk, warm and clear, heavy for headlines.

Density is medium: generous sections (112px), but the catalog is a tight list you can scan on a phone. Carlos's real photography supplies most of the colour; the interface stays in three tones plus orange.

**Key Characteristics:**
- Night blue as the frame, swan white for reading, dusk orange for the path and actions
- A dotted hand-drawn route with numbered stops as the signature
- Hanken Grotesk 800 for headlines, Kalam only for Carlos's notes
- Soft rounded corners (10–22px), pill-shaped chips, no hard edges
- Real documentary photos, never stock or AI imagery

## Colors

Three tones from the canal at dusk, one warm accent, and a reed green held in reserve.

### Primary
- **Dusk** (`dusk`): The orange band of the sunset. The hand-drawn route, the numbered stops, the main button (with Ink text), the closing booking block and the `.es` in the wordmark. Never used as text on swan or white: it doesn't have the contrast.
- **Dusk, Soft** (`dusk-soft`): Hover for dusk buttons, and the background of notices (the Impressum's provisional notice).

### Secondary
- **Reed** / **Reed, Dark** (`reed`, `reed-dark`): The green of the reeds. Reed Dark is the colour of handwritten notes on light ground. Reed is held in reserve for illustration and video.

### Neutral
- **Night** (`night`): The frame. Nav, hero, "Soy Carlos", footer, and secondary buttons on light ground. The browser's `theme-color`.
- **Night, Lighter** (`night-2`): Hover for night buttons, borders on Night, the scrollbar.
- **Swan** (`swan`): The page ground and the ground of the questionnaire card. Text on Night.
- **White** (`white`): Raised surfaces on Swan: the featured tours section and the Impressum data tables.
- **Mist** (`mist`): Secondary text on Night (leads, the neighbourhood list, the footer).
- **Ink** (`ink`): Headlines and body text on light ground, and text on Dusk.
- **Ink, Soft** (`ink-2`): Secondary text on light ground (descriptions, schedules, notes under prices). 8:1 on Swan.
- **Line** (`line`): Dividers between tours and between catalog rows.

### Named Rules
**The One Dusk Rule.** Dusk orange means "this is the path" or "act here". It fills a whole section only once per page (the closing booking block). Anywhere else it is a line, a dot or a button.

**The Text Never in Dusk Rule.** On light ground, Dusk is never used as text. On Night it may be (the wordmark, the steps' numbers).

## Typography

**Display Font:** Hanken Grotesk (fallback system-ui, sans-serif), 400 / 600 / 800
**Handwriting:** Kalam 700

**Character:** Hanken Grotesk is warm and clear, a sans with a human touch that works heavy and tight for headlines and holds up at 16px on a phone. Kalam is Carlos's marker: it only appears where he is "writing by hand".

### Hierarchy
- **Display** (800, clamp(40px, 4.6vw, 64px), line-height 1, -0.035em): The hero headline only, kept to three lines so the questionnaire fits beside it. On mobile, clamp(34px, 9.4vw, 52px) at full width.
- **Headline** (800, clamp(36px, 4.2vw, 56px), 1.02, -0.03em): Section headings ("Mis tours", "Más tours"). The closing "¿Nos vemos en Berlín?" uses the larger Closing scale, clamp(44px, 5.6vw, 80px).
- **Title** (800, clamp(32px, 3.4vw, 46px), 1.02): The names of the featured tours.
- **Title, Small** (800, 24px, 1.15): Catalog rows, the custom route steps, Impressum headings.
- **Lead** (400, 21px → 18px on mobile, 1.55, max ~34ch): The paragraph under the hero.
- **Body** (400, 18px, 1.55, max ~46ch in narrow columns, 68ch in the Impressum): Descriptions.
- **Label** (600, 16px, sentence case): Facts, chips, schedules. Never uppercase or letter-spaced.
- **Hand** (Kalam 700, 22px, rotated -1.2°): Route stops and notes. At most one short sentence.

### Named Rules
**The Visitor Speaks in Hanken Rule.** The WhatsApp message preview is the visitor's voice, so it's set in Hanken, never in Kalam.

**The Handwriting Is Carlos Rule.** Kalam only for words Carlos would write by hand on a map. Never for headings, buttons, prices or anything you have to read to book.

**The No-Eyebrow Rule.** No small uppercase labels above headings. What used to be an eyebrow ("Free tour · Todos los días") goes in the facts row, as information.

## Layout

- **Container:** 1180px centred, with 32px gutters (16px under 900px). Reading pages (the Impressum) use 820px.
- **Hero:** Night blue over the dusk canoe photo, with a gradient from Night (left) to translucent Night (right). Two columns: on the left the headline, lead, the route strip and a small avatar of Carlos with his name; on the right the questionnaire card, so the WhatsApp button is visible on a 1366×768 laptop without scrolling. Height `100svh - 64px`. Under 900px, a `<picture>` swaps in a portrait photo of Carlos in his canoe (38svh, fading into Night), then the headline, route strip, avatar and questionnaire stack in one column.
- **Mobile WhatsApp bar:** under 900px, a Dusk button fixed 12px from the bottom edge slides in once the questionnaire has scrolled out of view, and hides again over the closing block. It carries the same pre-filled message as the questionnaire.
- **Custom route steps:** Three columns joined by a horizontal dotted line, with numbered circles. On mobile the line runs vertically down the left with the numbers on top of it.
- **Featured tours:** Two columns (photo 4:3, text), alternating sides, separated by 2px Line rules, on a White ground. On mobile, one column with the photo first.
- **Catalog:** A list, not a grid of cards. The Sachsenhausen and Nazism tours sit in their own group at the end ("Historia del nazismo y el Holocausto"), with one line of context. Each row has a 96px thumbnail, the name with its schedule, and the price with "Reservar" aligned right. On mobile the thumbnail is 72px and the price drops under the text.
- **Rhythm:** Sections 112px (72px on mobile). More space above a heading than below it.
- **Breakpoints:** 900px (layouts stack), 700px (the Impressum tables stack).

## Elevation & Depth

Flat. There are no shadows. Depth comes from the shift between Night, Swan and White, and from the photo under the hero's gradient. A White surface on Swan is the only "raise".

### Named Rules
**The Canal Is Flat Rule.** Nothing floats. Hover changes the tone (Dusk to Dusk Soft, Night to Night Lighter, a catalog row to White) or nudges the arrow 4px, never elevation.

## Shapes

Soft corners, like a printed and trimmed map: 10px on facts, 12px on buttons and thumbnails, 22px on large photos, the questionnaire card and notices. Chips are pills (999px). Stops and step numbers are circles. The route is a dotted line with round caps (`stroke-dasharray: 1 14`, round linecap) or a 4px `dotted` border when it's CSS. Dividers are 2px solid Line.

## Components

### Buttons
Clear and warm, with a drawn arrow that moves forward on hover.
- **Shape:** 12px corners, 14px 20px padding, Hanken 800 17px, a trailing SVG arrow (18px, stroke 2.5).
- **Primary (Dusk):** Dusk background, Ink text. Only for the most important action in a view (the hero questionnaire). Hover: Dusk Soft.
- **Night:** Night background, Swan text. "Reservar por WhatsApp" on tours and in the closing block. Hover: Night Lighter.
- **Line:** A 2px Dusk border with Dusk text, on Night (WhatsApp in the nav). Hover: fills with Dusk.
- **Focus:** A 3px outline, 3px offset. Night by default (on Swan, White and Dusk); Dusk inside the nav, the hero copy, "Soy Carlos", the footer and the mobile bar.

### Chips (questionnaire)
- **Style:** A pill with a 2px Ink border, 16px semibold text, 9px 14px padding (about 44px tall). They're native checkboxes (interests) and radios (group size, month) under the label.
- **Selected:** Ink background, Swan text. Hover: Line background. Clicking a selected radio clears it.
- **Months:** the six coming months, generated by script; the fieldset stays hidden without JavaScript.

### Facts
Swan pills with 10px corners and 16px semibold text, tabular numerals. One per fact: type, days, duration, times, price. A code price goes in a `small` in Ink Soft.

### Catalog row
A whole row is a WhatsApp link. Thumbnail, name (Title Small), schedule (Ink Soft 16px), price (800, 24px) with the code price underneath, and "Reservar →" in Night. Hover: White background and the arrow moves forward. **Sober variant** for the memorial tours: their own group, factual titles ("Memorial y Museo de Sachsenhausen", "Berlín durante el nazismo"), no "Premium" label, thumbnail in greyscale or a plain Line tile, no handwritten notes and no Dusk.

### Navigation
A sticky 64px bar in Night. The `berlines.es` wordmark (Hanken 800 24px, `.es` in Dusk), links to "Tours" and "Quién soy" (hidden on mobile), and the WhatsApp Line button.

### Hand-drawn route (signature)
A wavy SVG path with a 5px Dusk stroke, `dasharray 1 13` and round caps, with four stops: a 28px Dusk circle with the number in Ink (Hanken 800 14px) and the place name in Kalam 22px Swan, set on Night (never over a busy part of a photo). In the hero it's a strip under the lead, max 520px wide, on both desktop and mobile. It draws itself from left to right with `clip-path` (2.2s, ease-out `cubic-bezier(.16,1,.3,1)`), and the stops fade in one after another. With `prefers-reduced-motion` it shows up already drawn. In 9:16 video, the same line draws itself over the footage from stop to stop.

### Questionnaire card
A Swan card with 22px corners: a Title Small heading ("Cuéntame qué buscas"), three fieldsets of chips (interests, group size, month), a live **message preview** (White bubble, 2px Line border, corners 22px with a 4px bottom-left tail, Hanken 16px) that shows exactly what will be sent, a full-width Dusk button "Enviar por WhatsApp" and a note in Ink Soft saying the message can be edited and Carlos replies within 24 hours. Language works for Spain and Latin America ("¿Qué te gustaría ver?", "¿Cuántas personas vienen?").

### Avatar
A 52px circle of Carlos's face with a 2px Dusk ring, next to his name and "Guía en Berlín desde hace 8 años". It puts a real face in the first screen.

## Do's and Don'ts

### Do:
- **Do** open every page in Night and keep Swan for reading the tours and the logistics.
- **Do** use the dotted route with numbered stops whenever there's a sequence (route stops, the steps of the custom route).
- **Do** write Kalam notes only with real facts or Carlos's own words, one short line.
- **Do** theme the browser's own surfaces: `::selection` in Dusk, the caret in Dusk, the scrollbar in Night Lighter, focus outlines.
- **Do** use only Carlos's documentary photos, with honest `alt` text.
- **Do** show Carlos's face in the first screen.

### Don't:
- **Don't** use Dusk as text on Swan or White.
- **Don't** put eyebrows (small uppercase labels) above headings.
- **Don't** use orange, handwriting or Berlin clichés on the Sachsenhausen and Nazismo tours or anything related to the Holocaust.
- **Don't** use the photo of Carlos at the Memorial to the Murdered Jews of Europe (`welcome.jpg`, `foto6.jpg`) as brand imagery.
- **Don't** add shadows, glassmorphism or gradient text.
- **Don't** turn the catalog into a grid of identical cards; it's a list.
