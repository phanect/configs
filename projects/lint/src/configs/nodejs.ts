import n from "eslint-plugin-n";
import { defineConfig } from "eslint/config";
import globals from "globals";
import type { CodeExtensions } from "../utils.ts";
import type { Linter } from "eslint";

const latestNodejsLtsVersion = 24;

const devConfigPatterns: string[] = [
  ".config/*.@(js|mjs|ts|mts|jsx|tsx)", // ./config/ directory proposal by @pi0 https://github.com/pi0/config-dir
  "**/*.config.@(js|mjs|ts|mts|jsx|tsx)",
  // build scripts
  "**/script/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/scripts/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  // testcases
  "**/test/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/tests/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/spec/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/specs/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/*.test.@(js|mjs|ts|mts|jsx|tsx)",
  "**/*.spec.@(js|mjs|ts|mts|jsx|tsx)",
  "**/.config/mise/tasks/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/.mise/tasks/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/.mise-tasks/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/mise/tasks/**/*.@(js|mjs|ts|mts|jsx|tsx)",
  "**/mise-tasks/**/*.@(js|mjs|ts|mts|jsx|tsx)",
];

const nodejsBaseConfigs: Linter.Config[] = defineConfig([
  {
    extends: [n.configs["flat/recommended-module"]],

    languageOptions: {
      globals: globals.node,
    },

    rules: {
      //
      // Errors
      //

      // Use `throw new Error()` instead of `process.exit(1)` as the official doc recommends
      // https://nodejs.org/docs/latest-v22.x/api/process.html#process_process_exit_code
      "n/no-process-exit": "error",

      "n/no-unsupported-features/node-builtins": [
        "error",
        {
          allowExperimental: true,
        },
      ],

      // Use global one for standard JavaScript APIs.
      "n/prefer-global/console": "error",
      "n/prefer-global/text-decoder": "error",
      "n/prefer-global/text-encoder": "error",
      "n/prefer-global/url": "error",
      "n/prefer-global/url-search-params": "error",

      // Use global `process` because `process.env.*` is required for
      // frontend code in some frameworks such as Next.js.
      //
      // e.g. In the following frontend code of Next.js, `NEXT_PUBLIC_ENV_VAR`
      // is not accessible
      //
      // ```js
      // import { env } from "node:process";
      // console.log(env.NEXT_PUBLIC_ENV_VAR); // ERROR
      // ```
      "n/prefer-global/process": ["error", "always"],

      // Import or require Node.js-specific APIs.
      "n/prefer-global/buffer": ["error", "never"],

      "n/prefer-node-protocol": "error", // Prefer `import { ... } from "node:fs"` to `"fs"`
      "n/prefer-promises/dns": "error",
      "n/prefer-promises/fs": "error",

      //
      // Off
      //

      // Duplicate of import/no-unresolved
      "n/no-missing-import": "off",

      // This rule also forbids user-defined functions endswith `Sync`
      "n/no-sync": "off",

      // Only enable these rules on `phanective/with-deps` ruleset
      "n/no-extraneous-import": "off",
      "n/no-unpublished-import": "off",
      "n/no-unpublished-require": "off",
    },
  },
]);

export const nodejsConfigs = defineConfig([
  {
    // Since Node.js library might be used for server side rendering,
    // the extensions for frontend frameworks (e.g. *.svelte) is listed here.
    files: [
      "**/*.js",
      "**/*.mjs",
      "**/*.jsx",
      "**/*.ts",
      "**/*.mts",
      "**/*.tsx",
      "**/*.vue",
      "**/*.svelte",
      "**/*.astro",
    ] as CodeExtensions,
    ignores: devConfigPatterns,

    extends: [nodejsBaseConfigs],
  },
]);

export const devConfigs: Linter.Config[] = defineConfig([
  {
    files: devConfigPatterns,
    extends: [nodejsBaseConfigs],
    plugins: {
      n,
    },
    rules: {
      // Mise file tasks needs shebangs
      "n/hashbang": "off",
      "n/no-unsupported-features/node-builtins": [
        "error",
        {
          version: `>=${latestNodejsLtsVersion}`,
          allowExperimental: true,
        },
      ],
      "n/no-extraneous-import": "off",
    },
  },
]);

export const unbundledConfigs: Linter.Config[] = defineConfig([
  {
    files: [
      "**/*.js",
      "**/*.mjs",
      "**/*.jsx",
      "**/*.ts",
      "**/*.mts",
      "**/*.tsx",
      "**/*.vue",
      "**/*.svelte",
      "**/*.astro",
    ] as CodeExtensions,
    ignores: devConfigPatterns,

    plugins: {
      n,
    },

    rules: {
      "n/no-extraneous-import": "error",
      "n/no-unpublished-import": "error",
      "n/no-unpublished-require": "error",
    },
  },
]);
