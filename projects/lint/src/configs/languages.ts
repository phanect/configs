import js from "@eslint/js";
import imports from "eslint-plugin-import";
import jsdoc from "eslint-plugin-jsdoc";
import { defineConfig } from "eslint/config";
import ts from "typescript-eslint";
import { type CodeExtensions, type JsExtensions, type TsExtensions } from "../utils.ts";
import type { Linter } from "eslint";

/**
 * Config to be applied to both JS and TS. This config have to be declared after the recommended
 * rulesets to avoid to be overwritten.
 */
export const commonConfigs: Linter.Config[] = defineConfig([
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
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },

    rules: {},
  },
]);

export const jsConfigs: Linter.Config[] = defineConfig([
  {
    files: ["**/*.js", "**/*.mjs", "**/*.jsx"] as JsExtensions,
    extends: [js.configs.recommended, jsdoc.configs?.["flat/recommended"]],
    rules: {},
  },
]);

export const tsConfigs: Linter.Config[] = defineConfig([
  {
    extends: [
      js.configs.recommended,
      ts.configs.recommendedTypeChecked,
      ts.configs.stylisticTypeChecked,
      imports.flatConfigs.typescript,
      jsdoc.configs?.["flat/recommended-typescript"],
    ],
    files: [
      "**/*.ts",
      "**/*.mts",
      "**/*.tsx",
      "**/*.vue",
      "**/*.svelte",
      "**/*.astro",
    ] as TsExtensions,
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
    rules: {},
    settings: {
      jsdoc: {
        mode: "typescript", // TODO Check if this setting is required.
      },
      "import/resolver": {
        typescript: {
          extensions: [
            ".js",
            ".mjs",
            ".cjs",
            ".ts",
            ".mts",
            ".cts",
            ".d.ts",
            ".json",
            ".jsx",
            ".tsx",
            ".vue",
            ".svelte",
            ".astro",
          ],
          alwaysTryTypes: true,
        },
      },
    },
  },
]);
