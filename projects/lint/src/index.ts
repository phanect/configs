import { defineConfig } from "oxlint";
import { jsonConfigs } from "./configs/json.ts";
import { commonConfigs, jsConfigs, tsConfigs } from "./configs/languages.ts";
import { devConfigs } from "./configs/nodejs.ts";
import { vitestConfigs } from "./configs/vitest.ts";
import type { CodeExtensions } from "./utils.ts";

export const core = defineConfig({
  ignorePatterns: [
    "package-lock.json",
    "npm-shrinkwrap.json",
    ".svelte-kit/",
    "build/",
    "dist/",
    "tmp/",
  ],

  extends: [jsConfigs, tsConfigs, commonConfigs, devConfigs, vitestConfigs, jsonConfigs],

  categories: {
    correctness: "error",
    nursery: "error",
    pedantic: "error",
    perf: "error",
    restriction: "error",
    style: "warn",
    suspicious: "error",
  },
});

export const vanilla = defineConfig({
  env: {
    browser: true,
  },
});

export { nodejsConfigs as nodejs, unbundledConfigs as unbundled } from "./configs/nodejs.ts";

export { cssConfigs as css } from "./configs/css.ts";

// Used in other @phanect/lint-* packages
export type { CodeExtensions };
