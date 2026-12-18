import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    tsconfigs: "tmp/tsconfigs.ts",
  },
  format: "esm",
  dts: true,
  sourcemap: true,
  minify: false,
  treeshake: true,
  clean: true,
});
