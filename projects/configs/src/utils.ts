/** File extensions considered as a code, not dataset or config i.e. all extensions except for JSONs */
export type CodeExtensions = [
  "**/*.js",
  "**/*.mjs",
  "**/*.jsx",
  "**/*.ts",
  "**/*.mts",
  "**/*.tsx",
  "**/*.vue",
  "**/*.svelte",
  "**/*.astro",
];

/** File extensions to apply JavaScript rules */
export type JsExtensions = ["**/*.js", "**/*.mjs", "**/*.jsx"];

/** File extensions to apply TypeScript rules */
export type TsExtensions = [
  "**/*.ts",
  "**/*.mts",
  "**/*.tsx",

  "**/*.vue",
  "**/*.svelte",
  "**/*.astro",
];
