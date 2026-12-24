# Ventor family archive

[The public archive](https://family.ericventor.com/) lets relatives move between a family tree, a directory and the original evidence. The [reading edition](https://family.ericventor.com/?edition=print) also works without JavaScript.

## Evidence and privacy

- Keep the public dataset in `apps/web/src/archive.ts`. Add the source, date, location and page or line when known
- Keep an uncertain relationship visible as a research question. The California index pairs two names. It does not establish the link to Eric
- Keep private family files, personal identifiers, financial records and original identity documents outside this repository
- Use only the approved portrait detail for Bengt. The public image test checks its file digest and the complete image inventory
- Distinguish a view of a place from a photograph of a person. Link to the original institution and retain its credit
- Use `apps/web/src/edition.ts` to generate the reading edition from the same profiles as the interactive tree

Profile sections follow [FamilySearch’s person page](https://articles.familysearch.org/hc/en-us/articles/41582020437275-What-is-included-on-the-Person-page-in-Family-Tree). The [Library of Congress guide to photographic evidence](https://guides.loc.gov/local-history-and-family-photos/photographic-evidence) informs the captions. Keyboard navigation follows [W3C dialog guidance](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

## Verification

From the repository root, run the following commands.

```sh
pnpm --filter family-web dev
```

```sh
pnpm --filter family check
pnpm --filter family-web exec playwright install chromium
pnpm --filter family-web build
pnpm --filter family-web test:e2e
```

The desktop and mobile tests open a person, move to a relative, read a census excerpt, zoom an image, search, copy a link, reopen it and load the reading edition. Each browser context starts clean.

## Release

Select the family project in the Deploy workflow. The site uses static assets on a Cloudflare custom domain and has no database. After deployment, run the same browser checks against production.

```sh
gh workflow run deploy.yml --ref main -f project=family -f refresh_sources=false
FAMILY_BASE_URL=https://family.ericventor.com pnpm --filter family-web test:e2e
```
