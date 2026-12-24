import { devPort } from "@templar/dev-ports";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { edition } from "./src/edition.ts";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "family-reading-edition",
      transformIndexHtml: {
        order: "pre",
        handler: (html) => html.replace("<!--edition-->", () => edition()),
      },
    },
  ],
  server: { port: devPort("family-web"), strictPort: true },
});
