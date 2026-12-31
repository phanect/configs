import { defineConfig } from "oxlint";
import { devConfigs } from "./nodejs.ts";
import { vitestConfigs } from "./vitest.ts";
import type { JsExtensions, TsExtensions } from "../utils.ts";

/**
 * Config to be applied to both JS and TS. This config have to be declared after the recommended
 * rulesets to avoid to be overwritten.
 */
export const core = defineConfig({
  extends: [devConfigs, vitestConfigs],

  categories: {
    correctness: "error",
    perf: "error",
    suspicious: "error",
  },
  env: {
    builtin: true,
  },
  options: {
    typeAware: true,
    typeCheck: true,
    reportUnusedDisableDirectives: "error",
  },

  plugins: ["import", "jsdoc", "promise"],

  rules: {
    //
    // Errors
    //
    "no-async-promise-executor": "error",
    "no-case-declarations": "error",
    "no-empty": "error",
    "no-empty-function": "error",
    "no-fallthrough": "error",
    "no-misleading-character-class": "error",
    "no-param-reassign": "error",
    "no-prototype-builtins": "error",
    "no-regex-spaces": "error",
    "no-script-url": "error",
    "no-template-curly-in-string": "error",
    "no-unused-expressions": [
      "error",
      {
        allowShortCircuit: true,
        allowTernary: true,
        allowTaggedTemplates: true,
      },
    ],
    "no-unused-labels": "error",
    "no-useless-assignment": "error",
    // Use Oxlint's `no-unused-vars` rather than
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
    // Stylesheets are imported only for side effects.
    "import/no-unassigned-import": ["error", { allow: ["**/*.{css,scss,sass,less}"] }],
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

    // Also required in JavaScript
    "typescript/dot-notation": "error",
    "typescript/return-await": "error",
    "typescript/no-deprecated": "warn",

    "unicorn/numeric-separators-style": ["warn", { number: { minimumDigits: 7 } }],
    "unicorn/no-null": "error",
    "promise/catch-or-return": "error",
    "promise/prefer-await-to-callbacks": "error",
    "promise/prefer-await-to-then": "error",

    //
    // Warnings: JSDoc
    // JSDoc rules should not be reported as errors but warnings
    //
    "jsdoc/require-hyphen-before-param-description": "warn",

    //
    // Warnings - styles
    // These are just a preference in coding style.
    // Following rules doesn't reduce quality or readability
    //
    curly: "warn",
    "one-var": ["warn", "never"],
    "prefer-arrow-callback": "warn",
    "unicorn/import-style": [
      "warn",
      {
        extendDefaultStyles: true,
        styles: {
          "node:path": { named: true, default: false },
        },
      },
    ],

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

    // Some words (e.g. programming symbols) should not be capitalized even if they are in the beginning of the sentence.
    "capitalized-comments": "off",
    // Node.js CLI tools requires `console.*()`).
    "no-console": "off",
    // I think inline comments are sometimes more readable than block comments.
    "no-inline-comments": "off",
    // Conflicts to `unicorn/no-null`.
    "no-undefined": "off",
    // Unnecessary stylistic issue
    "no-use-before-define": "off",
    // Sometimes API requires async function as callback, and you don't use await
    // in the function. In such case, it is difficult to follow require-await.
    // `typescript/no-floating-promises` is better alternative because it also
    // forbids async functions usage, while it can allow exceptions by
    // explicitly adding `void` before the async functions.
    "require-await": "off",
    "typescript/require-await": "off",
    // I sometimes want to sort keys manually.
    "sort-keys": "off",
    // I sometimes prefer non-grouped exports
    "import/group-exports": "off",
    // Only enable in TypeScript. Use no-duplicate-imports for JS.
    "import/no-duplicates": "off",
    // I prefer named export
    "import/no-named-export": "off",
    "import/prefer-default-export": "off",
    "arrow-body-style": "off",
    // `export {}` is required to use `declare global`, but this rule reports it and removes it by `--fix`.
    "unicorn/require-module-specifiers": "off",
  },
  overrides: [
    {
      files: ["**/*.js", "**/*.mjs", "**/*.jsx"] as JsExtensions,
      rules: {
        "no-duplicate-imports": "error",
      },
    },
    {
      files: [
        "**/*.ts",
        "**/*.mts",
        "**/*.tsx",
        "**/*.vue",
        "**/*.svelte",
        "**/*.astro",
      ] as TsExtensions,
      rules: {
        //
        // Errors
        //
        "no-array-constructor": "error",
        "import/no-duplicates": "error",
        "typescript/await-thenable": "error",
        "typescript/ban-ts-comment": [
          "error",
          {
            "ts-check": false,
            "ts-ignore": true,
            "ts-expect-error": "allow-with-description",
            "ts-nocheck": "allow-with-description",
          },
        ],
        "typescript/no-empty-object-type": "error",
        "typescript/no-explicit-any": "error",
        "typescript/no-misused-promises": "error",
        "typescript/no-namespace": "error",
        "typescript/no-require-imports": "error",
        "typescript/no-unsafe-argument": "error",
        "typescript/no-unsafe-assignment": "error",
        "typescript/no-unsafe-call": "error",
        "typescript/no-unsafe-function-type": "error",
        "typescript/no-unsafe-member-access": "error",
        "typescript/no-unsafe-return": "error",
        "typescript/only-throw-error": "error",
        "typescript/prefer-promise-reject-errors": "error",
        "typescript/restrict-plus-operands": "error",

        //
        // Warnings
        //
        "typescript/adjacent-overload-signatures": "warn",
        "typescript/prefer-for-of": "warn",
        "typescript/prefer-nullish-coalescing": "warn",
        "typescript/prefer-optional-chain": "warn",

        //
        // Warnings - style
        //
        "typescript/consistent-type-definitions": ["warn", "type"],
        "typescript/consistent-type-imports": [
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

        // Sometimes I want to declare variables with types to emphasize the type.
        "typescript/no-inferrable-types": "off",

        "typescript/no-this-alias": "off",
      },
    },
    {
      // You have to use `interface` in app.d.ts of SvelteKit.
      files: ["**/app.d.ts"],
      rules: {
        "typescript/consistent-type-definitions": "off",
      },
    },
  ],
});
