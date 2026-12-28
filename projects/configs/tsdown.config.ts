import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    oxlint: "src/oxlint/index.ts",
    oxfmt: "src/oxfmt.ts",
    tsconfigs: "tmp/tsconfigs.ts",
    eslint: "src/eslint/index.ts",
  },
  format: "esm",
  dts: true,
  sourcemap: true,
  minify: false,
  treeshake: true,
  clean: true,
});
