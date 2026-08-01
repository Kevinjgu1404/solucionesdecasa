import { defineConfig } from "astro/config";

const site = process.env.SITE_URL || "https://solucionesdecasa.vercel.app";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "never",
});
