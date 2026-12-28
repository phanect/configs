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

  rules: {
    // Workaround: Empty options are required as of @typescript-eslint v8.14.0 due to its bug
    "dot-notation": ["error", {}],
    "no-empty-function": ["error", { allow: [] }],

    "no-unused-expressions": [
      "error",
      {
        allowShortCircuit: true,
        allowTernary: true,
        allowTaggedTemplates: true,
      },
    ],

    // Use ESLint's `no-unused-vars` rather than tsc's `noUnusedLocals` & `noUnusedParameters`
    // to flexibly ignore the files.
    // With `noUnusedLocals`, `tsc` checks all the files imported, even if it is gitignore'd.
    "no-unused-vars": [
      "error",
      {
        ignoreRestSiblings: true,
        varsIgnorePattern: "^_+$",
      },
    ],

    // Unnecessary stylistic issue
    "no-use-before-define": "off",
    // Sometimes API requires async function as callback, and you don't use await
    // in the function. In such case, it is difficult to follow require-await.
    "require-await": "off",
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
