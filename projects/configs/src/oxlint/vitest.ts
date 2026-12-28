import { defineConfig } from "oxlint";

export const vitestConfigs = defineConfig({
  overrides: [
    {
      files: ["**/*.test.js", "**/*.test.jsx", "**/*.test.mjs", "**/*.test.ts", "**/*.test.tsx"],
      env: {
        vitest: true,
      },
      plugins: ["vitest"],
      rules: {
        //
        // Errors
        //
        "vitest/no-disabled-tests": "error",
        "vitest/no-focused-tests": "error",
        "vitest/expect-expect": [
          "error",
          {
            assertFunctionNames: ["expect", "ok"],
          },
        ],

        //
        // Warnings - styles
        //
        "vitest/prefer-lowercase-title": ["warn", { ignore: ["describe", "test"] }],
        "vitest/prefer-to-have-length": "warn",

        //
        // Off
        //
        "vitest/no-conditional-expect": "off",
        "vitest/require-top-level-describe": "off",
      },
    },
    {
      files: ["**/*.test.ts", "**/*.test.tsx"],
      settings: {
        vitest: {
          typecheck: true,
        },
      },
    },
  ],
});
