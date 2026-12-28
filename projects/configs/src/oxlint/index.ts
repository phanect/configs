import { defineConfig } from "oxlint";

export { core } from "./core.ts";

export const vanilla = defineConfig({
  overrides: [
    {
      // `env` is inherited by `extends` only when it is in `overrides`.
      files: ["**/*"],
      env: {
        browser: true,
      },
    },
  ],
});

export { nodejsConfigs as nodejs, unbundledConfigs as unbundled } from "./nodejs.ts";
export { react, nextjs } from "./react.ts";
