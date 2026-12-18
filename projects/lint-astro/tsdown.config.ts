import { defineConfig } from "tsdown";

export default defineConfig({
  entry: [ "src/astro.ts" ],
  format: "esm",
  dts: true,
  sourcemap: true,
  minify: false,
  treeshake: true,
  clean: true,
});
