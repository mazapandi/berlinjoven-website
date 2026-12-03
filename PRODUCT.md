# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

The brand also has to work in vertical video (Reels, TikTok, 9:16), not only on the website.

## Users

Spanish speakers visiting Berlin: about half from Spain and half from Latin America (top countries Argentina, Mexico, Colombia). They plan on a phone, shortly before or during the trip.

Two kinds of visitor, and the site has to serve both:
- **Planners who already found Carlos** (through TikTok/Instagram, or after a free tour) and want something more personal. They are the growth target.
- **Catalog shoppers** comparing a free tour or a Wall/Sachsenhausen/Potsdam tour against the big platforms.

Carlos prefers small groups.

## Product Purpose

berlines.es is where people book Carlos Maza **directly**, a Spanish-speaking guide who has lived in Berlin for 8+ years. Success is a WhatsApp message to Carlos, ideally about a custom experience.

Today most of his work comes through intermediaries: travellers book on Civitatis, Civitatis works with Explora Berlín, and Explora Berlín assigns Carlos the tours (free tour, the Wall, the concentration camp, Potsdam). The site's job is to slowly move bookings to Carlos himself, with no commission.

## Positioning

**The guide who meets you before the tour, then takes you to his Berlin.**

- **Custom experience (the lead offer):** before the tour the client fills in a questionnaire, they talk, and Carlos designs a route just for them. Small groups.
- **Many layers in one place:** at every stop he tells several layers of history (Prussia, Nazism, the Wall, squats, today's housing crisis), not one.
- **Nature in the city:** rivers and canals (he kayaks), the swans at Admiralbrücke, the frozen canal in January, trees, parks, lakes.
- **Personal stories, not a script:** he goes to these places as a resident, not as a guide, so he has his own stories: graffiti that appears and disappears, abandoned places, the bars where he actually drinks.
- **Kreuzberg as home ground:** the beer tour at night, Kotti, the astronaut mural, the Plattenbauten.

What sets him apart from competitors: unlike guides with a generic TikTok/Instagram and profiles that obviously look AI-made, he gets to know people before the tour. He uses AI heavily behind the scenes (for example to summarise questionnaires), but **nothing published may look or sound AI-generated.**

## Territory

Centre (Mitte), Kreuzberg, Neukölln, Tempelhof, Schöneberg, Prenzlauer Berg, Friedrichshain, Rummelsburg, Treptower Park, Schöneweide, Köpenick, Spandau, Tiergarten, Potsdam. With big groups he covers the main sights; with small groups he goes to the places where he feels at home.

## Operating Context

- Booking runs through WhatsApp deep links (`wa.me/4915567304172`) with a message pre-filled per tour. No booking engine, no payments on the site.
- Social: Instagram and TikTok, both `@berlines.es`. Video style: energetic, talking straight to camera, on fairly random Berlin topics (mostly nature: trees, swans; sometimes a beer; the housing crisis). He no longer does the song videos.
- Pricing types: free tours on a tip basis ("Propina"), paid tours with a discount-code price (for example 20€ · 18€ con código), and tours priced on request ("A consultar"). The custom experience is priced on request.
- Per the Impressum, Carlos is a Reiseführer who runs guided tours for other providers. Do not present him as selling package tours.
- **To resolve:** which catalog tours (free tour, the Wall, Sachsenhausen, Potsdam) Carlos can sell directly versus only guide through Explora Berlín. Until that is confirmed, keep the current catalog and WhatsApp links unchanged.

## Capabilities and Constraints

- Static HTML/CSS with no framework and no build step, on GitHub Pages. Keep it that way.
- Pages: `index.html` (landing and catalog) and `impressum.html` (German legal text with Spanish glosses, provisional while the Gewerberegister entry is being changed).
- Site copy in Spanish ("tú"). The Impressum stays in German.
- **Undecided:** what happens to `blog/` (old "Berlin Joven" branding).

## Brand Commitments

- Name: **berlines.es** (replaces "Berlin Joven").
- Voice: first person, warm, direct, energetic, a neighbour more than a tour company ("Escríbeme por WhatsApp", "¿Nos vemos en Berlín?").
- Carlos *likes* the Berlin clichés: both Ampelmänner, the bear, the flag, the TV tower, the Brandenburg Gate, the Reichstag, the cathedral, the palace. They may be used, with personality, never as clip-art.
- He likes green but is open to another palette. Nothing from the previous visual identity is mandatory.
- Visuals must look handmade and real: his own documentary photos and footage, never stock and never AI imagery.

## Evidence on Hand

- Photos: `img/` and `img/tours-abril-2025/` (kayak at sunset, kayak on the Spree, street art, beer tour group, Tiergarten in winter, groups at Gendarmenmarkt and the Humboldt Forum). Some filenames don't match their content (for example `alternativo.jpg` shows the Brezhnev–Honecker kiss mural).
- Real tour facts (names, durations, schedules, prices) are in `index.html`.
- Real reviews exist on external platforms (probably Civitatis, which cannot be reused as his own), but they are not in the repo. Do not invent reviews, ratings, counts, press mentions or visitor numbers.

## Product Principles

1. Every surface leads to a WhatsApp message, and the custom experience is the first thing offered.
2. One real person, not an agency: first person, his face, his places, his stories.
3. Be precise about logistics (duration, times, price, tip-based or not).
4. Take history seriously. Tours about Nazism, Sachsenhausen and the Holocaust get a respectful, factual treatment, never playful. Clichés and playful touches stay away from those tours.
5. It must look made by hand and by a person. If something looks like a template or AI output, it's wrong.
