import { deployApp } from "@templar/deploy";
import { Vite } from "alchemy/cloudflare";

const domainName = "family.ericventor.com";
const app = await deployApp("family");
export const website = await Vite("website", {
  cwd: "apps/web",
  domains: [domainName],
  url: false,
});
console.log({ url: `https://${domainName}` });
await app.finalize();
