import { defineConfig } from "oxlint";
import type { CodeExtensions } from "../utils.ts";

const latestNodejsLtsVersion = 24;

const devConfigPatterns: string[] = [
  ".config/*.{js,mjs,ts,mts,jsx,tsx}", // ./config/ directory proposal by @pi0 https://github.com/pi0/config-dir
  "**/*.config.{js,mjs,ts,mts,jsx,tsx}",
  // build scripts
  "**/script/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/scripts/**/*.{js,mjs,ts,mts,jsx,tsx}",
  // testcases
  "**/test/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/tests/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/spec/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/specs/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/*.test.{js,mjs,ts,mts,jsx,tsx}",
  "**/*.spec.{js,mjs,ts,mts,jsx,tsx}",
  "**/.config/mise/tasks/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/.mise/tasks/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/.mise-tasks/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/mise/tasks/**/*.{js,mjs,ts,mts,jsx,tsx}",
  "**/mise-tasks/**/*.{js,mjs,ts,mts,jsx,tsx}",
];

const nodejsBaseConfigs = defineConfig({
  env: {
    node: true,
  },

  plugins: ["node"],

  rules: {
    //
    // Errors
    //

    // Use `throw new Error()` instead of `process.exit(1)` as the official doc recommends
    // https://nodejs.org/docs/latest-v22.x/api/process.html#process_process_exit_code
    "node/no-process-exit": "error",

    "node/no-unsupported-features/node-builtins": [
      "error",
      {
        allowExperimental: true,
      },
    ],

    // Use global one for standard JavaScript APIs.
    "node/prefer-global/console": "error",
    "node/prefer-global/text-decoder": "error",
    "node/prefer-global/text-encoder": "error",
    "node/prefer-global/url": "error",
    "node/prefer-global/url-search-params": "error",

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
    "node/prefer-global/process": ["error", "always"],

    // Import or require Node.js-specific APIs.
    "node/prefer-global/buffer": ["error", "never"],

    "node/prefer-node-protocol": "error", // Prefer `import { ... } from "node:fs"` to `"fs"`
    "node/prefer-promises/dns": "error",
    "node/prefer-promises/fs": "error",

    //
    // Off
    //

    // Duplicate of import/no-unresolved
    "node/no-missing-import": "off",

    // This rule also forbids user-defined functions endswith `Sync`
    "node/no-sync": "off",

    // Only enable these rules on `phanective/with-deps` ruleset
    "node/no-extraneous-import": "off",
    "node/no-unpublished-import": "off",
    "node/no-unpublished-require": "off",
  },
});

export const nodejsConfigs = defineConfig({
  // `env` is inherited by `extends` only when it is in `overrides`.
  overrides: [
    {
      ...nodejsBaseConfigs,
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
      ] as const satisfies CodeExtensions,
    },
  ],
});

export const devConfigs = defineConfig({
  // `env` is inherited by `extends` only when it is in `overrides`.
  overrides: [
    {
      ...nodejsBaseConfigs,
      files: devConfigPatterns,
      rules: {
        ...nodejsBaseConfigs.rules,
        // Mise file tasks needs shebangs
        "node/hashbang": "off",
        "node/no-unsupported-features/node-builtins": [
          "error",
          {
            version: `>=${latestNodejsLtsVersion}`,
            allowExperimental: true,
          },
        ],
        "node/no-extraneous-import": "off",
      },
    },
  ],
});

export const unbundledConfigs = defineConfig({
    // `env` is inherited by `extends` only when it is in `overrides`.
  overrides: [
    {
      ...nodejsBaseConfigs,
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
      ] as const satisfies CodeExtensions,
      rules: {
        ...nodejsBaseConfigs.rules,
        "node/no-extraneous-import": "error",
        "node/no-unpublished-import": "error",
        "node/no-unpublished-require": "error",
      },
    },
  ],
});
