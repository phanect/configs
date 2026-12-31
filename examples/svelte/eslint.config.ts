import { core } from "@phanect/configs/eslint";
import { svelte } from "@phanect/lint-svelte";
import { defineConfig } from "eslint/config";

const configs = defineConfig([
  {
    extends: [core, svelte],
  },
]);

export default configs;
