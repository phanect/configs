import { defineConfig, globalIgnores } from "eslint/config";
import { jsonConfigs } from "./json.ts";
import type { CodeExtensions } from "../utils.ts";
import type { Linter } from "eslint";

export const core: Linter.Config[] = defineConfig([
  globalIgnores([
    "package-lock.json",
    "npm-shrinkwrap.json",
    ".svelte-kit/",
    "build/",
    "dist/",
    "tmp/",
  ]),
  {
    files: ["**/*"],
    linterOptions: {
      noInlineConfig: false,
      reportUnusedDisableDirectives: "error",
    },
  },
  {
    extends: [jsonConfigs],
  },
]);

export { cssConfigs as css } from "./css.ts";

// Used in other @phanect/lint-* packages
export type { CodeExtensions };
