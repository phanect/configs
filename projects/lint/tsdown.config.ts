import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    eslint: "src/eslint.ts",
  },
  format: "esm",
  dts: true,
  sourcemap: true,
  minify: false,
  treeshake: true,
  clean: true,
});
