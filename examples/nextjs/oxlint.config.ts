import { core, nodejs, nextjs, ignorePatterns, settings } from "@phanect/configs/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [core, nodejs, nextjs],
  ignorePatterns,
  settings,
});
