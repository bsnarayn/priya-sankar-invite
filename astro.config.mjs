import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  // Cloudflare Pages publishes this folder.
  outDir: "dist/client",
});
