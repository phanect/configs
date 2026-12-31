import { configs as jsoncConfigs } from "eslint-plugin-jsonc";
import { defineConfig } from "eslint/config";
import type { Linter } from "eslint";

export const jsonConfigs: Linter.Config[] = defineConfig([
  {
    files: ["**/*.json"],
    ignores: ["**/tsconfig.json", ".vscode/**/*.json", ".theia/**/*.json"],
    extends: [jsoncConfigs["flat/recommended-with-json"]],
  },
  {
    files: ["**/*.jsonc", "**/tsconfig.json", ".vscode/**/*.json", ".theia/**/*.json"],
    extends: [jsoncConfigs["flat/recommended-with-jsonc"]],
  },
  {
    files: ["**/*.json5"],
    extends: [jsoncConfigs["flat/recommended-with-json5"]],
  },
]);
