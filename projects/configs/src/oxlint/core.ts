import { defineConfig } from "oxlint";
import { devConfigs } from "./nodejs.ts";
import { vitestConfigs } from "./vitest.ts";
import type { JsExtensions, TsExtensions } from "../utils.ts";

/**
 * Config to be applied to both JS and TS. This config have to be declared after the recommended
 * rulesets to avoid to be overwritten.
 */
export const coreConfigs = defineConfig({
  extends: [devConfigs, vitestConfigs],

  ignorePatterns: [
    "package-lock.json",
    "npm-shrinkwrap.json",
    ".svelte-kit/",
    "build/",
    "dist/",
    "tmp/",
  ],

  categories: {
    correctness: "error",
    nursery: "error",
    pedantic: "error",
    perf: "error",
    restriction: "error",
    style: "warn",
    suspicious: "error",
  },
  env: {
    builtin: true,
  },
  options: {
    typeAware: true,
    typeCheck: true,
  },

  plugins: ["import", "jsdoc", "promise"],

  rules: {
    //
    // Errors
    //
    "no-async-promise-executor": "error",
    "no-empty-function": "error",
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

    // Also required in JavaScript
    "typescript/dot-notation": "error",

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
    // Unnecessary stylistic issue
    "no-use-before-define": "off",
    // Sometimes API requires async function as callback, and you don't use await
    // in the function. In such case, it is difficult to follow require-await.
    "require-await": "off",
    "typescript/require-await": "off",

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
  overrides: [
    {
      files: ["**/*.js", "**/*.mjs", "**/*.jsx"] as JsExtensions,
      rules: {
        "no-duplicate-imports": "error",

        "import/no-unresolved": ["error", { ignore: ["vitest/config"] }],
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
      languageOptions: {
        parserOptions: {
          projectService: true,
        },
      },
      rules: {
        //
        // Errors
        //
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

        // Too strict. Return types are not written in the library and framework documents
        // and I often spend too much time to investigate which return type should be added.
        "typescript/explicit-function-return-type": "off",
        // Sometimes I want to declare variables with types to emphasize the type.
        "typescript/no-inferrable-types": "off",

        "typescript/no-this-alias": "off",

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
  ],
});
