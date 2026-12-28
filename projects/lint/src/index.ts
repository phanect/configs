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
  plugins: ["import", "jsdoc", "promise"],

  rules: {
    //
    // Errors
    //

    // Workaround: Empty options are required as of @typescript-eslint v8.14.0 due to its bug
    "dot-notation": ["error", {}],
    "no-async-promise-executor": "error",
    // Workaround: Empty options are required as of @typescript-eslint v8.14.0 due to its bug
    "no-empty-function": ["error", { allow: [] }],
    "no-misleading-character-class": "error",
    "no-param-reassign": "error",
    "no-return-await": "error",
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
    "no-var": "error",
    "no-whitespace-before-property": "error",
    "prefer-const": [
      "error",
      {
        destructuring: "all",
        ignoreReadBeforeAssign: true,
      },
    ],
    "prefer-spread": "error",
    "unicode-bom": ["error", "never"],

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

    "import/no-deprecated": "warn",
    "import/no-duplicates": "error",
    "promise/prefer-await-to-callbacks": "error",
    "promise/prefer-await-to-then": "error",

    //
    // Warnings
    //
    "typescript/adjacent-overload-signatures": "warn",
    "typescript/prefer-for-of": "warn",
    "typescript/prefer-nullish-coalescing": "warn",
    "typescript/prefer-optional-chain": "warn",

    // JSDoc rules should not be reported as errors but warnings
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

    "typescript/consistent-type-definitions": ["warn", "type"],
    "typescript/consistent-type-imports": [
      "error",
      {
        prefer: "type-imports",
        fixStyle: "separate-type-imports",
        disallowTypeAnnotations: true,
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
    "arrow-body-style": "off",
    "no-console": "off",
    // Unnecessary stylistic issue
    "no-use-before-define": "off",
    // Sometimes API requires async function as callback, and you don't use await
    // in the function. In such case, it is difficult to follow require-await.
    "require-await": "off",

    // Too strict. Return types are not written in the library and framework documents
    // and I often spend too much time to investigate which return type should be added.
    "typescript/explicit-function-return-type": "off",
    // Sometimes I want to declare variables with types to emphasize the type.
    "typescript/no-inferrable-types": "off",
    "typescript/no-this-alias": "off",

    // Replaced rules by oxfmt
    "jsdoc/check-alignment": "off",
    "jsdoc/multiline-blocks": "off",
    "jsdoc/no-multi-asterisks": "off",
    "jsdoc/tag-lines": "off",

    // Avoid too much efforts for typing in JavaScript
    "jsdoc/reject-function-type": "off",
    "jsdoc/require-jsdoc": "off",
    "jsdoc/require-description-complete-sentence": "off",
  },
  settings: {
    "import/ignore": [
      "node_modules",
      "vitest", // not working with import/named
    ],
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
