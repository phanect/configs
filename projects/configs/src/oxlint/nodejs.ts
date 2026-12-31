import { defineConfig } from "oxlint";
import type { CodeExtensions } from "../utils.ts";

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

  plugins: ["node", "unicorn"],

  rules: {
    //
    // Errors
    //

    // Use `throw new Error()` instead of `process.exit(1)` as the official doc recommends
    // https://nodejs.org/docs/latest-v22.x/api/process.html#process_process_exit_code
    "unicorn/no-process-exit": "error",

    "no-restricted-imports": [
      "error",
      {
        paths: [
          // Use global one for standard JavaScript APIs.
          ...["console", "node:console"].map((name) => ({
            name,
            message: "Use the global variable `console` instead.",
          })),
          ...["url", "node:url"].map((name) => ({
            name,
            importNames: ["URL", "URLSearchParams"],
            message: "Use the global variable instead.",
          })),
          ...["util", "node:util"].map((name) => ({
            name,
            importNames: ["TextDecoder", "TextEncoder"],
            message: "Use the global variable instead.",
          })),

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
          ...["process", "node:process"].map((name) => ({
            name,
            message: "Use the global variable `process` instead.",
          })),
        ],
      },
    ],

    // Import or require Node.js-specific APIs.
    "no-restricted-globals": [
      "error",
      { name: "Buffer", message: "Import `Buffer` from `node:buffer` instead." },
    ],

    "unicorn/prefer-node-protocol": "error", // Prefer `import { ... } from "node:fs"` to `"fs"`

    //
    // Off
    //

    // This rule also forbids user-defined functions endswith `Sync`
    "node/no-sync": "off",
    // This rule is for CommonJS. I no longer use CommonJS.
    "node/no-top-level-await": "off",
    "import/no-nodejs-modules": "off",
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
    },
  ],
});
