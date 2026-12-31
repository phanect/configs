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
        "vitest/no-identical-title": "error",
        "vitest/no-import-node-test": "error",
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
        "vitest/no-hooks": "off",
        "vitest/no-importing-vitest-globals": "off",
        "vitest/require-top-level-describe": "off",
      },
    },
  ],
});
