import { defineConfig } from "oxlint";

export const react = defineConfig({
  overrides: [
    {
      files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],

      env: {
        browser: true,
      },

      plugins: ["react", "jsx-a11y"],
      rules: {
        // TODO This rule does not work with ESLint v10 as of 2026/04/21
        // "react/jsx-filename-extension": [ "error", { extensions: [ ".jsx", ".tsx" ]}],
        "react/react-in-jsx-scope": "off",
        "jsx-a11y/anchor-ambiguous-text": [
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
      },
      settings: {
        react: {
          version: "19", // TODO "detect" does not work with ESLint v10 as of 2026/04/21: https://github.com/jsx-eslint/eslint-plugin-react/issues/3970
        },
      },
    },
  ],
});

export const nextjs = defineConfig({
  ignorePatterns: ["**/.next/**", "**/out/**", "**/build/**", "**/next-env.d.ts"],
  extends: [react],
  plugins: ["nextjs"],
});
