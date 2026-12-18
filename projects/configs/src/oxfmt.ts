import { defineConfig } from "oxfmt";

export default defineConfig({
  arrowParens: "always",
  bracketSameLine: false,
  bracketSpacing: true,
  endOfLine: "lf",
  insertFinalNewline: true,
  jsdoc: true,
  quoteProps: "as-needed",
  semi: true,
  singleQuote: false,
  sortImports: {
    groups: ["builtin", "external", "internal", ["parent", "sibling", "index"], "unknown", "type"],
    ignoreCase: true,
    internalPattern: ["~/", "~~/", "@/", "@@/"],
    newlinesBetween: false,
    order: "asc",
  },
  sortTailwindcss: true,
  sortPackageJson: true,
  tabWidth: 2,
  trailingComma: "all",
  useTabs: false,
});
