import { defineConfig } from "oxlint";

export { coreConfigs } from "./core.ts";

export const vanilla = defineConfig({
  env: {
    browser: true,
  },
});

export { nodejsConfigs as nodejs, unbundledConfigs as unbundled } from "./nodejs.ts";
export { react, nextjs } from "./react.ts";
