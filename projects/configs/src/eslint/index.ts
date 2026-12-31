import { defineConfig, globalIgnores } from "eslint/config";
import { jsonConfigs } from "./json.ts";
import type { Linter } from "eslint";

export const core: Linter.Config[] = defineConfig([
  globalIgnores([
    "package-lock.json",
    "npm-shrinkwrap.json",
    ".svelte-kit/",
    "build/",
    "dist/",
    "tmp/",

    // ESLint lints them by default, but they are linted by Oxlint. Without ignoring them,
    // ESLint reports `eslint-disable` comments for Oxlint rules as errors.
    "**/*.js",
    "**/*.mjs",
    "**/*.cjs",
  ]),
  {
    files: ["**/*"],
    linterOptions: {
      noInlineConfig: false,
      reportUnusedDisableDirectives: "error",
    },
  },
  {
    extends: [jsonConfigs],
  },
]);

export { cssConfigs as css } from "./css.ts";
