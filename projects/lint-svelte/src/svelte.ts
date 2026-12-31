import * as tsParser from "@typescript-eslint/parser";
import sveltePlugin from "eslint-plugin-svelte";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import type { Linter } from "eslint";

export const svelte: Linter.Config[] = defineConfig([
  globalIgnores(["**/.svelte-kit/**"]),
  {
    files: ["**/*.svelte"],
    extends: [sveltePlugin.configs["flat/recommended"]],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        parser: tsParser,
        extraFileExtensions: [".svelte"],
      },
    },
    rules: {
      "svelte/indent": [
        "error",
        {
          indent: 2,
          alignAttributesVertically: false,
        },
      ],
      "svelte/no-target-blank": ["error", { allowReferrer: true }],

      "no-duplicate-imports": "error",
    },
  },
  {
    settings: {
      svelte: {
        kit: {
          files: {
            routes: "src/routes",
          },
        },
      },
    },
  } satisfies Linter.Config,
]);
