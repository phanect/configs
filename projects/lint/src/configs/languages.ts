import js from "@eslint/js";
import imports from "eslint-plugin-import";
import jsdoc from "eslint-plugin-jsdoc";
import promise from "eslint-plugin-promise";
import { defineConfig } from "eslint/config";
import ts from "typescript-eslint";
import { toTSRules, type CodeExtensions, type JsExtensions, type TsExtensions } from "../utils.ts";
import type { Linter } from "eslint";

/** Rules to be prefixed with "@typescript-eslint/" when they are applied to TS */
const prefixRequiredRules: Linter.RulesRecord = {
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

  // Use ESLint's `no-unused-vars` rather than
  // tsc's `noUnusedLocals` & `noUnusedParameters` to
  // flexibly ignore the files. With `noUnusedLocals`,
  // `tsc` checks all the files imported, even if it is
  // gitignore'd.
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
};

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
    extends: [imports.flatConfigs.recommended, promise.configs["flat/recommended"]],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
    },
    plugins: {
      jsdoc,
      promise,
    },

    rules: {
      //
      // Errors
      //
      "no-async-promise-executor": "error",
      "no-misleading-character-class": "error",
      "no-param-reassign": "error",
      "no-return-await": "error",
      "no-script-url": "error",
      "no-template-curly-in-string": "error",
      "no-unused-labels": "error",
      "no-whitespace-before-property": "error",
      "no-var": "error",
      "prefer-const": [
        "error",
        {
          destructuring: "all",
          ignoreReadBeforeAssign: true,
        },
      ],
      "prefer-spread": "error",
      "unicode-bom": ["error", "never"],

      "import/no-deprecated": "warn",
      "promise/prefer-await-to-callbacks": "error",
      "promise/prefer-await-to-then": "error",

      //
      // Warnings: JSDoc
      // JSDoc rules should not be reported as errors but warnings
      //
      "jsdoc/check-syntax": "warn",
      "jsdoc/require-hyphen-before-param-description": "warn",

      //
      // Warnings - styles
      // These are just a preference in coding style.
      // Following rules doesn't reduce quality or readability
      //
      curly: "warn",
      "one-var": ["warn", "never"],
      "prefer-arrow-callback": "warn",

      // Require file extensions in `import`s
      "import/extensions": [
        "warn",
        "always",
        {
          checkTypeImports: true,
          ignorePackages: true,
        },
      ],

      //
      // Off
      //
      "no-console": "off",

      // Only enable in TypeScript. Use no-duplicate-imports for JS.
      "import/no-duplicates": "off",
      // Only enable in JavaScript. In TypeScript, tsc checks it
      "import/no-unresolved": "off",

      // Replaced rules by oxfmt
      "jsdoc/check-alignment": "off",
      "jsdoc/multiline-blocks": "off",
      "jsdoc/no-multi-asterisks": "off",
      "jsdoc/tag-lines": "off",

      // Avoid too much efforts for typing in JavaScript
      "jsdoc/reject-function-type": "off",
      "jsdoc/require-jsdoc": "off",
      "jsdoc/require-description-complete-sentence": "off",

      "arrow-body-style": "off",
    },
    settings: {
      "import/ignore": [
        "node_modules",
        "vitest", // not working with import/named
      ],
    },
  },
]);

export const jsConfigs: Linter.Config[] = defineConfig([
  {
    files: ["**/*.js", "**/*.mjs", "**/*.jsx"] as JsExtensions,
    extends: [js.configs.recommended, jsdoc.configs?.["flat/recommended"]],
    rules: {
      ...prefixRequiredRules,

      // This rule also disallows "use strict"; in module-based code including TypeScript.
      // You can still add "use strict"; in each source TypeScript code,
      // so I enable this rule only for JavaScript
      strict: ["error", "safe"],

      "no-duplicate-imports": "error",

      "import/no-unresolved": ["error", { ignore: ["vitest/config"] }],
    },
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
    rules: {
      ...toTSRules(prefixRequiredRules),

      //
      // Errors
      //
      "import/no-duplicates": "error",
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-check": false,
          "ts-ignore": true,
          "ts-expect-error": "allow-with-description",
          "ts-nocheck": "allow-with-description",
        },
      ],

      //
      // Warnings
      //
      "@typescript-eslint/adjacent-overload-signatures": "warn",
      "@typescript-eslint/prefer-for-of": "warn",
      "@typescript-eslint/prefer-nullish-coalescing": "warn",
      "@typescript-eslint/prefer-optional-chain": "warn",

      //
      // Warnings - style
      //
      "@typescript-eslint/consistent-type-definitions": ["warn", "type"],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "separate-type-imports",
          disallowTypeAnnotations: true,
        },
      ],

      //
      // Off
      //

      // Too strict. Return types are not written in the library and framework documents
      // and I often spend too much time to investigate which return type should be added.
      "@typescript-eslint/explicit-function-return-type": "off",
      // Sometimes I want to declare variables with types to emphasize the type.
      "@typescript-eslint/no-inferrable-types": "off",

      "@typescript-eslint/no-this-alias": "off",

      // These rules may warn new ES syntax which is supported by TypeScript (e.g. import)
      "n/no-unsupported-features/es-builtins": "off",
      "n/no-unsupported-features/es-syntax": "off",
    },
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
