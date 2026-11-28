// @ts-check
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { defineConfig } from 'astro/config';
import wix from "@wix/astro";
import wixPages from "@wix/astro-pages";

import react from "@astrojs/react";
import wixHostingAdapter from "@wix/astro-wix-hosting-adapter";

const require = createRequire(import.meta.url);
let adapterOptions;
if (process.platform === "win32" && process.argv.includes("build")) {
  const serverEntry = join(
    dirname(require.resolve("@wix/astro-wix-hosting-adapter/package.json")),
    "build",
    "backend-runtime",
    "server.mjs",
  );
  mkdirSync(".wix", { recursive: true });
  writeFileSync(".wix/wrangler.json", JSON.stringify({ main: serverEntry }, null, 2) + "\n");
  adapterOptions = { configPath: "./.wix/wrangler.json" };
}

// https://astro.build/config
export default defineConfig({
  integrations: [{
    name: 'bloomsbury-page-metadata',
    hooks: {
      'astro:config:setup': ({ addMiddleware }) => {
        addMiddleware({
          entrypoint: new URL('./src/middleware/seo-head.ts', import.meta.url),
          order: 'pre',
        });
      },
    },
  }, wix(), wixPages(), react()],
  security: { checkOrigin: false },
  adapter: wixHostingAdapter(adapterOptions),

  image: {
    domains: ["static.wixstatic.com"],
  },

  output: "server",
});
