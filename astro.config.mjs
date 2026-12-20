import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://jethair.github.io",
  base: "/anjila-portfolio",
  output: "static",
  build: {
    format: "directory",
  },
});
