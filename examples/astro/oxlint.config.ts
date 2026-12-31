import { core, nodejs, ignorePatterns, settings } from "@phanect/configs/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [core, nodejs],
  ignorePatterns,
  settings,
});
