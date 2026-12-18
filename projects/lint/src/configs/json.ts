import jsonc from "eslint-plugin-jsonc";
import { defineConfig } from "eslint/config";
import type { JsonExtensions } from "../utils.ts";
import type { Linter } from "eslint";

export const jsonConfigs: Linter.Config[] = defineConfig([
  {
    files: ["**/*.json"],
    ignores: ["**/tsconfig.json", ".vscode/**/*.json", ".theia/**/*.json"],
    extends: [jsonc.configs["flat/recommended-with-json"]],
  },
  {
    files: ["**/*.jsonc", "**/tsconfig.json", ".vscode/**/*.json", ".theia/**/*.json"],
    extends: [jsonc.configs["flat/recommended-with-jsonc"]],
  },
  {
    files: ["**/*.json5"],
    extends: [jsonc.configs["flat/recommended-with-json5"]],
  },
]);
