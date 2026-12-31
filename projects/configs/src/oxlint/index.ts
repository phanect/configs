import { defineConfig } from "oxlint";

// `ignorePatterns` and `settings` cannot be inherited by `extends`

export const ignorePatterns = [
  "dist/",
  "tmp/",
  "package-lock.json",
  "npm-shrinkwrap.json",
  // Astro
  "**/.astro/**",
  // Next.js
  "**/.next/**",
  "**/out/**",
  "**/next-env.d.ts",
  // SvelteKit
  "**/.svelte-kit/**",
];

export const settings = {
  react: {
    version: "19", // "detect" is not supported by Oxlint
  },
  vitest: {
    typecheck: true,
  },
};

export { core } from "./core.ts";

export const vanilla = defineConfig({
  overrides: [
    {
      // `env` is inherited by `extends` only when it is in `overrides`.
      files: ["**/*"],
      env: {
        browser: true,
      },
    },
  ],
});

export { nodejsConfigs as nodejs, unbundledConfigs as unbundled } from "./nodejs.ts";
export { react, nextjs } from "./react.ts";
