# weddingv2

Eric and Emma's wedding website (September 25, 2027, Wichita, Kansas): the homepage and the information guide. It has no RSVP yet.

Live at <https://ericandemma2027.com>. `www.ericandemma2027.com` and the original <https://weddingv2.ericventor.com> serve the same site. The pages ask search engines not to index them.

Emma designed the site in Canva. It follows her design and her wording, so check with her before you change either. It went through 37 numbered versions. Eric picked version 37 on December 30, 2026, and it is now the only one, with a photo of them added to the homepage. The others are in git history, up to commit `16c5f30`. Links to them (`/v35/travel`) open the same page of this site.

## Run it

```sh
pnpm --filter weddingv2 run photos:pull   # once, for the photo on the homepage
pnpm --filter weddingv2-web dev
```

Open <http://127.0.0.1:5191>.

| Path | Page |
| --- | --- |
| `/` | Names, date, photo, letter and schedule |
| `/schedule` | The schedule by itself |
| `/travel` | Flight, getting around, and the hotels. `/stay` opens it at the hotels |
| `/faq` | Click a question to see its answer |
| `/things-to-do` | Activities and food |
| `/registry` | "Coming soon!" |

## Deploy it

A push to `main` deploys it through the repo's Deploy workflow. To release only this site, run `gh workflow run deploy.yml --ref main -f project=weddingv2 -f refresh_sources=false`. That runs the wedding checks and the browser tests, then deploys this static site and nothing else.

`alchemy.run.ts` publishes the built site to Cloudflare as static assets, with a fallback to the app shell so deep links work. To take it down, run `pnpm --filter weddingv2 run destroy` with the `templar-labs` Alchemy profile.

## Change the content

| File in `apps/web/src/content/` | What it holds |
| --- | --- |
| `site.ts` | Every word on the site |
| `pages.ts` | Page addresses, tab titles and the menu |
| `photos.ts` | The photo on the homepage, and its description for screen readers |

The letter, "Meet us in Kansas?" and the two day lines are Emma's handwriting font, Biro Script Plus. It is a commercial font, so the site shows pictures of the words instead of loading it. New wording needs a new picture: `tools/round14.py letter` sets the letter, and `tools/round5.py` the tagline. Both read her PDF, which is private and not in the repository.

### Photos

This repository is public, so photos of Eric and Emma are not in it. They are in a private Cloudflare R2 bucket, `weddingv2-photos`, and `photos.json` has the checksum of each. The deploy fetches them first, and stops if it cannot, so the site never goes out without them. The published site is public, and so are the photos on it.

To replace the photo:

1. Save it as `apps/web/src/assets/photos/home.webp`. It is shown 4 wide by 5 tall, up to about 590 pixels wide, so 1160 by 1450 is sharp on high-density screens too. If the size is different, change it in `photos.ts`.
2. Update its `alt` text in `photos.ts`.
3. Run `pnpm --filter weddingv2 run photos:push`, and commit `photos.json`.

Without the file, the homepage shows the letter alone.

## Things to know

- **The time of the wedding.** Leaving it out is intentional.
- **Booking links.** The Ambassador's block is open until August 23, 2027, Home2 Suites' until August 24 and Hotel At Old Town's until August 27, all for September 23 to 26. Every Book button says "Must book by 8/23/27", the earliest of the three, as Emma asked.
- **Motion.** Emma wants each line drawn once and then still, and flowers that do not move. Nothing moves for people who ask their device for reduced motion.
- **Contrast.** All text is Emma's coral (`#F16E50`). On the cream background it is 2.6:1, below the 4.5:1 guideline for small text, so it is harder to read for people with low vision or on a phone in sunlight. It is one line to change (`--ink` in `site.css`) if she agrees to a deeper coral.

### Still to do

- **The RSVP.** The FAQ says guests will be able to RSVP on the site once the invitations are mailed. The site is static pages, so it has to be built before then.
- **Welcome party venue.** The venue (Elderslie) is stored but hidden, because the text says the details come later. Set `venueAnnounced: true` to show it. Confirm the name and address first. They came from a web search.
- **Rehearsal dinner.** It is stored with `guestFacing: false`, so guests do not see it.
- **Registry.** The page says it is coming soon.

## Check it

```sh
pnpm --filter weddingv2 check   # typecheck, lint and content tests
pnpm --filter weddingv2-web build && pnpm --filter weddingv2-web test:e2e
# The same browser tests against the live site:
WEDDING_BASE_URL=https://ericandemma2027.com pnpm --filter weddingv2-web test:e2e
```

These run from `apps/web` and need the dev server. `node tools/with-server.mjs` followed by a command starts one for the length of that command.

```sh
node tools/shots.mjs          # screenshots of every page, in scratch/shots
node tools/audit.mjs          # text contrast and tap-target sizes
node tools/link-preview.mjs   # public/og.png (the iMessage and Slack preview) and the touch icon
```

## Layout

```txt
projects/weddingv2/
  alchemy.run.ts   deployment (static assets on Cloudflare)
  photos.json      the photos in the private bucket, and their checksums
  reference/       Emma's Canva screenshots
  tools/           photos.mjs, and the scripts that made the illustrations and handwriting
  HANDOFF.md, PLAN.md   the original brief and the plan for the first nine versions
  apps/web/
    src/pages.tsx       every page
    src/Layout.tsx      the menu
    src/FaqAccordion.tsx
    src/motion.tsx      the squiggles and the tagline
    src/site.css        all the styles
    src/content/        the words, page addresses and photo
    test/               content tests, and browser tests in test/browser
    tools/              screenshots, audit and font identification
```

The first wedding website is its own project (`projects/emma-eric-wedding`), live at <https://emmaand.ericventor.com>.
