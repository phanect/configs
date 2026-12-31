import { defineConfig } from "oxlint";

export const react = defineConfig({
  plugins: ["react"],
  rules: {
    "react/display-name": "error",
    "react/jsx-filename-extension": ["error", { extensions: [".jsx", ".tsx"] }],
    "react/jsx-no-target-blank": "error",
    "react/no-unescaped-entities": "error",
    "react/no-unknown-property": "error",
  },
  overrides: [
    {
      files: ["**/*.{jsx,tsx}"],

      env: {
        browser: true,
      },

      plugins: ["react", "jsx-a11y"],
      rules: {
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
    },
  ],
});

export const nextjs = defineConfig({
  extends: [react],
  plugins: ["nextjs"],
  rules: {
    "import/no-unassigned-import": [
      "error",
      {
        allow: [
          "**/*.{css,scss,sass,less}",
          // Next.js-specific
          "server-only",
          "client-only",
        ],
      },
    ],
  },
});
