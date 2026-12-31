import { configs as astroConfigs } from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import type { Linter } from "eslint";

export const astro: Linter.Config[] = defineConfig([
  globalIgnores(["**/.astro/**"]),
  {
    files: ["**/*.astro"],
    extends: [astroConfigs.recommended, astroConfigs["jsx-a11y-recommended"]],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        // `projectService: true` does not work properly with Astro ruleset.
        // Using `project: true` instead.
        projectService: false,
        project: true,
      },
    },
    rules: {
      // For performance
      "astro/no-unused-css-selector": "error",

      //
      // jsx-a11y
      //
      "astro/jsx-a11y/anchor-ambiguous-text": [
        "error",
        {
          words: [
            // Defaults
            "click here",
            "here",
            "link",
            "a link",
            "learn more",

            // Japanese
            "ここをクリック",
            "ここをタップ",
            "ここ",
            "こちらをクリック",
            "こちらをタップ",
            "こちら",
            "リンク",
            "詳細",
          ],
        },
      ],

      // Disallow `set:html`.
      // I'm not sure if I have chance to use `set:html`, so disallow it for now.
      "astro/no-set-html-directive": "warn",

      //
      // Stylistic
      //
      "astro/prefer-class-list-directive": "warn",
      "astro/prefer-split-class-list": "warn",
    },
  },
  {
    files: ["**/env.d.ts"],
    rules: {
      "@typescript-eslint/triple-slash-reference": "off",
    },
  },
]);
