# weddingv2

A design exploration for Emma and Eric's wedding website (September 25, 2027, Wichita, Kansas). It covers the landing page and the information guide. It has no RSVP.

Emma designed the site in Canva. The first round (versions 1 to 3) reinterpreted her design, and she did not want that. Versions 4 and 5 reproduce her Canva exactly and add only what she asked for. She liked version 4, then updated her Canva design. Versions 6 and 7 are that update: 6 is exactly what she laid out, and 7 is the same design with sizes and spacing tuned for computers and phones. Versions 8 and 9 add animation to version 7. Versions 10 to 37 are her PDF and each round of her notes on it, plus the booking links as they arrived.

**Each round of Emma's notes is a new version.** A version she has seen does not change. `test/frozen.test.ts` locks the files of versions 6 to 9 and what versions 10 to 34 have.

Live at <https://ericandemma2027.com>. `www.ericandemma2027.com` and the original <https://weddingv2.ericventor.com> serve the same site. The pages ask search engines not to index them.

## Run it

```sh
pnpm --filter weddingv2-web dev
```

Open <http://127.0.0.1:5191>. The root page links to all thirty-seven versions and to the first website.

| Path | Version |
| --- | --- |
| `/v35` | **Newest.** Version 32 with "Coming soon!" on the Registry page |
| `/v36` | **Newest, bigger line.** Version 33 with the same line |
| `/v37` | **Newest, first line as before.** Version 34 with the same line |
| `/v32` | **Dress code pictures.** Version 29 with Emma's notes on it: her pictures of outfits under the dress code, the FAQ in her order and closed until clicked, a Registry page, and her new wording on the homepage, the schedule and Travel |
| `/v33` | **Dress code pictures, bigger line.** Version 30 with the same notes |
| `/v34` | **Dress code pictures, first line as before.** Version 31 with the same notes |
| `/v29` | **All booking links.** Version 26 with the booking link for Home2 Suites |
| `/v30` | **All booking links, bigger line.** Version 27 with the same link |
| `/v31` | **All booking links, first line as before.** Version 28 with the same link |
| `/v26` | **Date to book by.** Version 23 with "Must book by 8/23/27" under each Book button |
| `/v27` | **Date to book by, bigger line.** Version 24 with the same line |
| `/v28` | **Date to book by, first line as before.** Version 25 with the same line |
| `/v23` | **Dress code and parking.** Version 22 with Emma's notes on it: the new dress code answer, the parking question, the shorter plus-one answer, and the line about the group rate in bold, a size bigger |
| `/v24` | **Bigger line.** Version 23 with the line about the group rate as big as the hotel names |
| `/v25` | **First line as before.** Version 23 with "Here are three hotel options…" above the hotels |
| `/v22` | **Names in the tab.** Version 21 with Eric & Emma in the browser tab too |
| `/v21` | **Eric & Emma.** Version 20, which Emma picked, with Eric's name first on the homepage, a line under Botanica's address, the group rate sentence on its own line, a question about the RSVP, and round petals on the FAQ flower |
| `/v20` | **Links, centered bullets.** Version 18 with a small bullet point in front of each centered line under a hotel |
| `/v19` | **Links, bullets in a line.** Version 18 with small bullet points under each hotel, one under the other |
| `/v18` | **Booking links.** Version 17 with booking links for two hotels, the new hotel details, faster handwriting, and a period after the note about grass |
| `/v17` | **Still flowers.** Version 14 with no flowers moving, and the note about grass in the dress code answer |
| `/v16` | **Centered bullets.** Version 14 with a small bullet point in front of each centered line under a hotel |
| `/v15` | **Bullets in a line.** Version 14 with small bullet points under each hotel, one under the other |
| `/v14` | **Still bouquet.** Version 13 with a still bouquet, quicker handwriting, lime leaves, a squiggle in the schedule and a new line above Home2 Suites |
| `/v13` | **Thin squiggle.** Version 12 with the squiggle from the first website |
| `/v12` | **Handwritten.** Version 11 with a handwritten tagline, flowers at the bottom, and no photos on Things to Do |
| `/v11` | **Brush strokes.** Version 10 with her brush squiggle, her new hotel descriptions, and more space above them |
| `/v10` | **Emma's PDF.** Version 8 with everything in her PDF, and looping squiggles that draw once and stay still |
| `/v8` | **Animated, no photos of you.** Version 7 with squiggly lines, swaying flowers, a tagline that writes itself, and photos of places |
| `/v9` | **Animated, with your photos.** The same, with the homepage photo and the one at Cowtown |
| `/v6` | **Exactly Emma's update.** Her third Canva export, panel for panel: new wording, her photo, the serif names |
| `/v7` | **Recommended.** The same design with one type scale and a responsive layout. See below |
| `/v4` | **As Emma made it.** Her Canva, panel for panel, with her scroll. One spot for a photo on the homepage |
| `/v5` | **The same, no photo.** Exactly v4 with nothing added to her homepage |
| `/v1` | **As is.** Emma's Canva design, split into pages |
| `/v2` | **Riffed.** The same palette and type, with swaying florals, petals between pages and paper textures |
| `/v3` | **Super riffed.** The invitation suite, opened on a garden-party table |

Every page has its own URL in every version: `schedule`, `travel`, `stay`, `things-to-do` and `faq`, and from version 32 on `registry`. In v4 and v5 the homepage scrolls down into the schedule, and Travel is one page with the hotels below (`stay` opens it at the hotels). The small pill in the bottom-right corner opens the same page in another version. It is reviewer chrome, not part of the designs.

## Deploy it

A push to `main` deploys it through the repo's Deploy workflow. A scoped release is also available with `gh workflow run deploy.yml --ref main -f project=weddingv2 -f refresh_sources=false`: it runs wedding-specific checks and desktop/mobile browser acceptance, deploys only this static site, and does not run database migrations or upload another app's assets. `alchemy.run.ts` publishes the built site to Cloudflare as static assets, with a fallback to the app shell so deep links work. To take it down, run `pnpm --filter weddingv2 run destroy` with the `templar-labs` Alchemy profile. (The Destroy project workflow in GitHub only lists some projects, and this is not one of them.)

The first wedding website is its own project (`projects/emma-eric-wedding`), live at <https://emmaand.ericventor.com>.

## Versions 10 to 37: Emma's PDF and her notes

`src/v10/editions.ts` says what each version has. They share `src/v10`, which builds on version 8.

| Her note | Since | What it does |
| --- | --- | --- |
| Update the website with the information in this PDF | 10 | All four pages of **Wedding Website Save the Dates (1).pdf**: wording, the stacked hotels with their introductions, the solid "Book" buttons, and the new FAQ order. Her PDF has no time for the wedding, so none is shown |
| I don't want the squiggles to keep moving once they are drawn | 10 | They draw once. After that nothing in them can move: no animation and no mask is left |
| I would like the squiggles to look like these (loops) | 10 | The thin looping line, drawn as one pen stroke. The thick blue one in the same picture is a watermarked Canva Pro element, so it is not used |
| Maybe a squiggly like this? (brush) | 11 | Traced from her picture. It is never stretched |
| More space between the hotel addresses and the bullets | 11 | 32 to 46 pixels |
| Update the hotel descriptions | 11 | Her wording exactly. Version 10 keeps the PDF's (`site-pdf.ts`) |
| Make the hotel introductions one line | 10 | One line at every width, down to 320 pixels |
| Reveal "Meet us in Kansas?" more like it is being written | 12 | A pen writes it, letter by letter, in the order a hand would. The letters are the outlines of her font, from the PDF |
| These flowers at the bottom of the respective pages | 12 | They grow out of the bottom left corner of the FAQ and Things to Do |
| Take the photos away from Things to Do | 12 | Done |
| I like this squiggle (from the first website) | 13 | That site's own line, at its weight and in its pink |
| Don't want animation on the flowers on the home page | 14 | The bouquet neither opens nor sways. The flowers on the FAQ and Things to Do still sway |
| Speed up the writing animation | 14 | Twice as fast: 2.7 seconds in place of 5.5 |
| Change the text above Home2 Suites | 14 | Her wording, with the colon the other two lines end in |
| A squiggly line between the Friday and Saturday blocks | 14 | On the homepage and the Schedule page |
| Change the leaves back to lime | 14 | The teal lines of the FAQ drawing, in the lime of her PDF (`tools/round6.py`). Nothing else in the drawing changes |
| A version with small bullet points under each hotel | 15, 16 | Two readings. In 15 the lines are left-aligned, so the bullets line up. In 16 they stay centered, with a bullet in front |
| The flowers on the FAQ and Things to Do should stop moving too | 17 | They neither grow in nor sway |
| Put "The ceremony will be on grass…" at the end of the dress code answer, in place of indoor or outdoors | 17 | Moved. Versions 10 to 16 keep their FAQ in `site-round-6.ts` |
| A period in place of the exclamation point after "plan your shoes accordingly" | 18 | Version 17 keeps its FAQ in `site-round-7.ts` |
| Booking links for the Ambassador and Hotel At Old Town | 18 | Their Book buttons open the room blocks in a new tab. Versions 10 to 17 keep their hotels in `site-round-7.ts` |
| Change the Ambassador's name, and take away "Marriott Bonvoy Autograph Collection" | 18 | Her wording exactly |
| Add "Each suite has an in-room kitchen" to Home2 Suites | 18 | The last line of its description |
| Make the writing animation faster | 18 | Twice as fast again: 1.4 seconds in place of 2.7 |
| Bullet points under each hotel | 19, 20 | Version 18 with the bullets of 15 and of 16. She picked 20 |
| "To book a room with the group rate…" on its own line | 21 | It already was on a wide window. Now it is at every width |
| A Google Maps link for Botanica's address that looks like one | 21 | It was a link already. It now has the line the hotel addresses have, on the homepage and the Schedule page |
| Eric & Emma on the homepage | 21 | The large names |
| Eric & Emma in the browser tab | 22 | On every page. `index.html` has one title for all versions and still says "Emma & Eric": it shows until the page has loaded, and in link previews |
| Make the petals of the FAQ flower round | 21 | `src/assets/round-9/cosmos.svg`. Only the tips of the petals change |
| Add "How do I RSVP?" to the FAQ, after the weather | 21 | Her wording. Versions 18 to 20 keep their FAQ in `site-round-8.ts`. It promises guests an RSVP on this site, which is not built yet |
| Make "Elevated Cocktail Attire" the dress code answer, its name in bold on its own line | 23 | Her wording, as the three lines she typed. Instrument Serif has no bold, so the browser thickens it. Versions 21 and 22 keep their FAQ in `site-round-9.ts` |
| Make "To book a room with the group rate…" bold and one size bigger than the line above | 23, 24 | Two readings of one size: 15% bigger in 23, as a step in Canva's list of sizes is, and as big as the hotel names in 24, the next size of the site's own |
| "We’ve reserved room blocks at these hotels." | 23 | Her note has this line in place of "Here are three hotel options we have reserved room blocks at." 25 is 23 with the old line, in case that was not meant as a change. Versions 10 to 22 keep it in `site-round-9.ts` |
| Add "Is there parking at the wedding venue?" | 23 | Her wording. Her note does not say where, so it is last, after rental cars |
| Change the answer about plus ones | 23 | Her wording |
| "Must book by 8/23/27" in small writing under the Book button of each hotel | 26 to 28 | 23, 24 and 25 with the line, since she has not picked one of them. It is the size of "Booking link coming soon", which Home2 Suites still has above it |
| The booking link for Home2 Suites (from Eric, not a note of hers) | 29 to 31 | 26, 27 and 28 with the link, since she has not picked one of them. Versions 18 to 28 keep the hotels without it in `site-round-12.ts` |
| Add her two pictures of outfits under the dress code, saying "wear whatever you feel most comfortable in but if you need some examples of ideas here are some below!" | 32 to 34 | Her sentence ends the answer, with a capital W, and the pictures follow it: side by side, one under the other on a phone. 32, 33 and 34 are 29, 30 and 31 with all of this round's notes, since she has not picked one of them. The white rims around the people, the grass at one couple's feet and the white lines where one cutout lies on another were taken out of the pictures (`tools/round14.py`) |
| The dress code question should not be open automatically | 32 to 34 | Every question is closed until it is clicked |
| Put the FAQ in her order, add "Are there hotel room blocks?", reword the kids and indoors questions, and the new kids answer | 32 to 34 | Her order and wording. Versions 23 to 31 keep their FAQ in `site-round-13.ts` |
| A Registry tab that says coming soon | 32 to 34 | Last in the menu. It opens a page that says "Coming soon". Older versions have no Registry, so the version pill takes them to their homepage from it |
| "Here you can find travel and accommodation information. Please reach out to us if you have any questions!" on the homepage | 32 to 34 | The letter is her handwriting font, so it is set again in Biro Script Plus from her PDF, at her size, line spacing and centering (`tools/round14.py`), and smoothed to look like the letter before it. The first paragraph is unchanged |
| Under Saturday: Wedding Day, Ceremony & Reception | 32 to 34 | In place of "The Wedding", both as large as the lines below them |
| "Wichita is easiest to get around by car", and take "plenty" out of Getting around | 32 to 34 | "with a car" is now "by car", and the last line reads "there are food, coffee shops & bars within walking distance". The rest of the paragraph stays. Flight still says "plenty of options daily" |
| An exclamation point after "Coming soon" on the Registry page | 35 to 37 | 32, 33 and 34 with "Coming soon!", since she has not picked one of them. Versions 32 to 34 keep "Coming soon" in `site-round-14.ts` |

Things to know:

- **The homepage photo.** It is in her PDF, but Eric and Emma decided against it, so the letter stands alone. Versions 14 and up leave it out even if the file is there.
- **The time of the wedding.** Leaving it out is intentional.
- **Flower colors.** Her PDF shows the FAQ drawing with lime leaves. The picture she sent with "want these flower photos" has teal leaves, so versions 10 to 13 use teal. Versions 14 and up are back to lime.
- **Booking links.** The Ambassador's block is open until August 23, 2027, Home2 Suites' until August 24, 2027 and Hotel At Old Town's until August 27, 2027, all for September 23 to 26. Versions 18 to 28 have no link for Home2 Suites, so its button says one is coming; versions 29 and up have it (Hilton's group page, checked December 6, 2026). Versions 26 and up say "Must book by 8/23/27" under every Book button, as Emma asked: the earliest of the three dates.
- `tools/round5.py` makes the lettering and the squiggles. The PDF and pictures it reads are private and not in the repository.

## Versions 8 and 9: animation

Emma's notes after versions 6 and 7, and her fourth export (`reference/round-4`), are in both:

| Her note | What versions 8 and 9 do |
| --- | --- |
| Make any of the straight lines an animated squiggly line | Every rule uses `Squiggle` in `src/v8/motion.tsx`. It draws itself when it scrolls into view, then drifts slowly |
| Animate the flowers | The bouquet opens when the page loads. All three drawings then sway a few pixels, as if in a breeze. A planter box or log at the bottom of a drawing stays still |
| Or animate and write "Meet us in Kansas?" | It writes itself, word by word, when the homepage opens |
| A line after Getting around, before the hotels | Added, as a squiggle |
| Her new FAQ illustration | In place |
| A photo for each thing to do | Each one has its photo under its text. The lily stays in view beside the list while it scrolls |

They are built on version 7, because her note about the line before the hotels describes that layout. `src/v8` holds only what is new. The layout is still `src/v7/v7.css`.

**The difference between the two** is the photos that show Emma and Eric: the one on the homepage and the one at Cowtown. Version 8 leaves both out, so its letter stands alone and Cowtown has no photo. Version 9 has both. Photos of places are in both.

Things to know:

- All motion stops for people whose device asks for reduced motion
- Her page for the Cowtown photo repeats the Watermark Books title and text. The site uses the photo with the Cowtown entry
- The food list is kept under the last thing to do. Her pages with photos do not show it
- The photos are cut out of her 1366-pixel export, so they are about 430 pixels wide and look soft on a sharp screen. Replace the files in `src/assets/round-4/places` and `src/assets/photos` with the originals, keeping the names
- `tools/round4.py` cuts the new illustration and the photos out of the export

## Versions 6 and 7: Emma's updated design

Her third export is in `reference/round-3`. What changed from round two, and is now in both versions:

- The names are in her serif (Instrument Serif), and "Meet us in Kansas?" sits above the date
- Her photo is on the homepage beside a longer letter
- The schedule is in date order: the welcome party, then the wedding. The welcome party text has a new sentence
- Flight and Getting around are two columns with new wording. The hotels follow
- The FAQ has a new illustration, drops the question about gifts, and adds two questions
- The FAQ comes before Things to Do in the menu
- On a phone, the Menu button stays pinned to the top-right corner while the page scrolls (`pinnedMenu` in `src/App.tsx`)
- The flower beside the open FAQ question is a cosmos (`src/assets/round-3/cosmos.svg`)

Their words, and those of versions 8 and 9, are frozen in `src/content/site-round-3.ts`. Versions 1 to 5 keep the text they were designed around, in `site-round-2.ts`. Versions 10 and up use the latest `site.ts`.

**What version 7 changes from version 6**

| | Version 6 (exact) | Version 7 (recommended) |
| --- | --- | --- |
| Sizing | Everything scales with the window, like a Canva site. Small on a small laptop, large on a big monitor | One type scale. Each size has a floor and a ceiling |
| Small text | Answers, descriptions and hotel notes are about 16px at 1366 wide | 18px to 21px |
| Flight and Getting around | Two columns at different sizes (28px and 25px) that start at different heights | Two matching columns, same size, aligned at the top, with a hairline between |
| Hotels | Names, addresses and notes start at different heights | Rows line up across the three hotels, and the buttons sit on one line |
| Hotel intro | Libre Caslon Text, the only text in that font | Instrument Serif, like the rest of the page |
| Spacing | Each Canva page is a full screen, so there are large gaps | Sections sit closer together, so there is less scrolling |
| Headings | Slightly different letter-spacing on each page | The same on every page |
| Page headings | "Travel" appears twice on the Travel page | Once |

Two things differ from her file in both versions, on purpose:

- **The hotels come after the flight text.** In her file the hotels page is first, but her new wording says "the hotels below". To swap them, reorder the two panels in `Travel` in `src/v6/pages.tsx` and `src/v7/pages.tsx`.
- **"accomadation" is spelled "accommodation"** in the letter. It is respelled from her own handwritten letters by `tools/round3.py`.

`tools/round3.py` cuts her art, handwriting and photo out of the export. `node tools/fit-canva.mjs --round 3` fits version 6 to her screenshots.

## Versions 4 and 5: what follows Emma's notes

| Her note | What v4 and v5 do |
| --- | --- |
| Keep it how I had it, with the scrolling | Each of her Canva pages is a panel at her exact positions. The homepage scrolls from the names to the schedule, as she designed it |
| Keep the exact fonts | The fonts were identified by overlaying candidates on her lettering (see Fonts below). Her handwritten phrases are shown as her own lettering |
| The flowers look low resolution | Her two illustrations are cut from her screenshots again and sharpened four times over |
| No photo placeholders. Maybe one photo | v4 has one photo under "Meet us in Kansas?". v5 has none |
| Travel on one page | Travel and the hotels are one page you scroll |
| The FAQ: click a question to see the answer, with the little flower | The FAQ is her layout as an accordion, and the flower from v2 blooms beside the open question |

Text is also back in her coral everywhere. See Colors below.

### Fonts

| Use | Font | How sure |
| --- | --- | --- |
| Names (round two) | Fahkwang 400 | Sure. It overlaps her lettering 94%. The next best of 1,700 candidates overlaps 70% |
| Names (round three) | Instrument Serif | Sure. 91% overlap. The next best overlaps 52% |
| Flight and Getting around (round three) | Instrument Serif | Sure |
| Date, headings, schedule, lists | Instrument Serif | Sure |
| Travel paragraphs | Libre Caslon Text | Fairly sure. All four of her paragraphs fit it at one size, to within a quarter of a pixel |
| Handwriting ("Meet us in Kansas?", the letter, the day lines, "If you're in town...") | Biro Script Plus | Sure. Her PDF embeds it. It is a commercial font, so the site does not load it. These five phrases are images of her own lettering, so they are exact, but changing their words means a new export from Canva |

The first round used Montserrat, Lustria and Nothing You Could Do for three of these. That is the font change Emma noticed.

**To make the handwriting editable:** buy a web license for Biro Script Plus, or ask Emma for a PNG of each phrase with a transparent background.

## Change the content

Content lives in `apps/web/src/content/`. Historical versions keep their own snapshots.

| File | What it holds |
| --- | --- |
| `site.ts` | Current (v10 and up) names, date, letter, events, travel, hotels, things to do and FAQ |
| `site-round-9.ts` | The FAQ of v21 and v22, and the line above the hotels of v10 to v22 and v25 |
| `site-round-8.ts` | The FAQ of v18 to v20 |
| `site-round-7.ts` | The hotels of v10 to v17, and the FAQ of v17 |
| `site-round-6.ts` | The FAQ of v10 to v16 |
| `site-pdf.ts` | The PDF's hotel descriptions, for v10, and its line above Home2 Suites, for v10 to v13 |
| `site-round-3.ts` | Frozen text for v6 to v9 |
| `site-round-2.ts` | Frozen text for v1–v5 |
| `photos.ts` | The photo slots. This is the one file to edit when the engagement photos arrive |
| `pages.ts` | Page slugs, nav labels and the version list |

### Add the photos

1. Put the images in `apps/web/src/assets/photos/`.
2. In `photos.ts`, set each slot's `src` to the file name (for example `"hero.jpg"`) and write real `alt` text.
3. If a crop is off, change `focal`. It is a CSS `object-position`.

A slot with `src: null`, or whose file is missing, shows a designed placeholder.

v4, v6 and v7 use only the first slot (`heroPhoto`). v5 uses none.

The photo there now (`src/assets/photos/emma-eric.jpg`) is cut out of Emma's Canva export, so it is only 645 by 468 pixels and looks soft on a sharp screen. Replace the file with the original photo, keeping the name.

**Photos of Emma and Eric are not in git yet.** This repository is public, so `.gitignore` keeps these on this machine only:

- `src/assets/photos/`: the homepage photo and the one at Cowtown
- `reference/round-3/home.png` and `reference/round-4/things.png`: her exports that contain them

Until they are committed, the deployed site shows a placeholder where each of those photos goes, and `tools/round3.py`, `tools/round4.py` and `fit-canva.mjs --round 3` need local copies of the exports. To publish the photos, delete those three lines from `.gitignore` and commit the files. Photos of places have no people in them and are committed.

### Things still to decide

- **Home2 Suites' booking link.** Set its `bookingUrl` in `site.ts`, in a new version. Until then the button says the link is coming soon.
- **The RSVP.** The FAQ of version 21 says guests will be able to RSVP on the site once the invitations are mailed. The site is static pages and has no RSVP, so it has to be built before then.
- **Welcome party venue.** The venue (Elderslie) is stored but hidden, because the Canva copy says the details come later. Set `venueAnnounced: true` to show it. Confirm the venue name and address first. They came from a web search.
- **Rehearsal dinner.** It is stored with `guestFacing: false`, so guests do not see it.

## Colors and contrast

Emma's coral on the cream background is 2.7:1, which is too faint for reading text. Text therefore has three steps, set in `apps/web/src/shared/base.css`:

| Token | Used for | Contrast on cream |
| --- | --- | --- |
| `--coral-display` | Type of 40px and up. Emma's coral, unchanged | 2.7:1 |
| `--coral-title` | Type from 24px to 40px | 3.5:1 |
| `--coral-text` | Everything smaller | 4.6:1 |

The display step is the one place that does not meet WCAG AA (large text needs 3:1). To meet it, set `--coral-display` to `var(--coral-title)`. To match the Canva palette exactly, set all three to `var(--coral)`.

Those three steps apply to versions 1 to 3. **Versions 4 and 5 use Emma's coral (`#F16E50`) for every word, as she designed it.** That means small text there is 2.6:1 against the cream, below the 4.5:1 guideline, so it is harder to read for people with low vision or on a phone in sunlight. It is one line to change (`--ink` in `src/v4/v4.css`) if she agrees to a deeper coral for small text.

## Illustrations

- The cosmos bouquet and the lily arrangement are Emma's own Canva art. They are cut out of the reference images, upscaled four times with Real-ESRGAN and cleaned up with `tools/enhance.py`. Her screenshots are only 1366 pixels wide, so this is as sharp as they can get. For a perfect result, ask Emma to export the two illustrations from Canva as PNGs.
- Her handwritten phrases are cut out the same way with `tools/lettering.py`.
- The other pieces (single stems, spot illustrations, the garland) were generated in her style with `tools/gen-sheets.mjs` and sliced with `tools/slice-sheets.py`. The prompts are in `gen-sheets.mjs`.
- The finished files are in `apps/web/src/assets/art/`. `scratch/` holds working files and is not committed.

## Check it

```sh
pnpm --filter weddingv2-web check   # typecheck, lint and content tests
pnpm --filter weddingv2-web build && pnpm --filter weddingv2-web test:e2e
# Repeat the same read-only browser acceptance against production:
WEDDING_BASE_URL=https://ericandemma2027.com pnpm --filter weddingv2-web test:e2e
pnpm --filter weddingv2-web shots   # screenshots of every page at 1440x900, 1366x768 and 390x844
node apps/web/tools/link-preview.mjs  # public/og.png (the iMessage/Slack preview) from v28's home, and the apple-touch-icon
node apps/web/tools/audit.mjs       # text contrast and tap-target audit (run from this folder)
node apps/web/tools/frames.mjs      # the v3 envelope and card animations as stills
node apps/web/tools/fit-canva.mjs --check   # how far each piece of v6 text is from Emma's Canva, in pixels
node apps/web/tools/compare-canva.mjs       # v6 and her Canva, panel by panel, as images
```

The last two take `--round 2` to check versions 4 and 5 against her earlier export.

The screenshot and audit tools need the dev server running. From `apps/web`, `node tools/with-server.mjs` followed by a command starts one for the length of that command. Screenshots go to `scratch/shots/`.

## Layout

```txt
projects/weddingv2/
  alchemy.run.ts   deployment (static assets on Cloudflare)
  PLAN.md          design plan for the three versions
  reference/       Emma's Canva screenshots (the source of truth for v1 and for all text)
  tools/           illustration pipeline
  apps/web/
    src/content/   shared content
    src/shared/    tokens, photo slot, illustration list
    src/v1/ v2/ v3/   the first round
    src/canva/        shared parts for the versions that follow her Canva
    src/v4/           v4 and v5: her second export, with positions in spec.json
    src/v6/           v6: her third export, exactly
    src/v7/           v7: her third export, recommended layout
    src/v8/           v8 and v9: v7 with animation and her fourth export
    src/v10/          v10 to v31: her PDF and each round of notes on it
    test/          content tests
    tools/         screenshot, audit and animation-frame tools
```
