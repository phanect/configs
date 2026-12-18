import { defineConfig } from "tsdown";

export default defineConfig({
  entry: [ "src/svelte.ts" ],
  format: "esm",
  dts: true,
  sourcemap: true,
  minify: false,
  treeshake: true,
  clean: true,
});
