import { deployApp } from "@templar/deploy";
import { Vite } from "alchemy/cloudflare";

const domainName = "ericandemma2027.com";
// The site first lived at weddingv2.ericventor.com; keep it so links already sent still work.
const legacyDomainName = "weddingv2.ericventor.com";
const app = await deployApp("weddingv2");

export const website = await Vite("website", {
  cwd: "apps/web",
  domains: [domainName, `www.${domainName}`, legacyDomainName],
  url: false,
  // Every page has its own URL, so a deep link must fall back to the app shell.
  assets: { not_found_handling: "single-page-application" },
});

console.log({ url: `https://${domainName}` });
await app.finalize();
