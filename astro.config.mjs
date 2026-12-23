import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";

const [site] = JSON.parse(
  readFileSync(new URL("./src/content/site/site.json", import.meta.url), "utf8"),
);
const homePages = { invite: "Invite", thanks: "Thanks" };
if (!Object.hasOwn(homePages, site.home_page)) {
  throw new Error('site.json: "home_page" must be "invite" or "thanks"');
}

export default defineConfig({
  output: "static",
  // Cloudflare Pages publishes this folder.
  outDir: "dist/client",
  vite: {
    resolve: {
      alias: {
        "@home": fileURLToPath(
          new URL(`./src/home/${homePages[site.home_page]}.astro`, import.meta.url),
        ),
      },
    },
  },
});
