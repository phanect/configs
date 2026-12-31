# `@phanect/configs` & `@phanect/lint-*`

Collection of personal configuration files for [@phanect](https://github.com/phanect)

## Install packages

```sh
npm install -D @phanect/configs typescript @types/node oxlint oxfmt eslint @phanect/lint-astro @phanect/lint-svelte
```

`@phanect/lint-*` packages are the ESLint configs for the specific frameworks. Install them if you use them.

## tsconfig

### Usage

tsconfig.json

```json
{
  "extends": [
    "@phanect/configs/ts",
    // add for npm packages (both for frontend and Node.js)
    "@phanect/configs/ts/addons/npm"
  ],
  "compilerOptions": {
    // add `dom` for frontend projects
    "lib": ["esnext", "dom"],
    "types": [
      // add for Cloudflare Workers projects
      "@cloudflare/workers-types",
      // add for projects using Vite
      "vite/client"
    ],
    // add for Hono projects
    "jsxImportSource": "hono/jsx"
  }
}
```

### List of tsconfigs

- `@phanect/configs/ts`: For projects other than Node.js (Frontend & Cloudflare Workers)
- `@phanect/configs/ts/nodejs`: For Node.js projects
- `@phanect/configs/ts/addons/npm`: Supplemental tsconfig for npm package (Generates .d.ts files)

## Oxlint

### Usage

Create oxlint.config.ts like following on the project root.

```typescript
import {
  core,
  nodejs,
  // react,
  // nextjs,
  // vanilla,
  ignorePatterns,
  settings,
} from "@phanect/configs/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [
    core,
    nodejs,
    // react,
    // nextjs,
    // vanilla,
  ],
  ignorePatterns,
  settings,
});
```

Override `options` in the projects with `.astro` or `.svelte` files. On monorepos, set it in the root config because Oxlint does not allow `options` in nested configs.

```typescript
export default defineConfig({
  extends: [core, nodejs],
  ignorePatterns,
  settings,
  options: {
    // Oxlint cannot read the types of `.astro` and `.svelte` files. Use `astro check` or `svelte-check` instead.
    typeCheck: false,
  },
});
```

In `.astro` and `.svelte` files, use `oxlint-disable` comments to disable the rules of Oxlint. ESLint reports `eslint-disable` comments for them as errors.

Supported configs:

- `core`
- `nodejs`
- `react`
- `nextjs`
- `vanilla`

## ESLint

Some plugins are not supported by Oxlint yet, so we still use ESLint for them.

### Usage

Create an eslint.config.ts like following on the project root.

```typescript
import { core } from "@phanect/configs/eslint";
import { astro } from "@phanect/lint-astro";
import { defineConfig, globalIgnores } from "eslint/config";

const configs = defineConfig([
  globalIgnores(["path/to/ignore/**"]),

  // If the project includes TypeScript files...
  {
    // Do not add `files: [ "*" ],` here.

    extends: [core, astro],

    languageOptions: {
      parserOptions: {
        // `projectService` does not work with Astro
        projectService: false,
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);

export default configs;
```

Supported configs:

- `@phanect/configs/eslint`
  - `core`
- `@phanect/lint-svelte`
  - `svelte`
- `@phanect/lint-astro`
  - `astro`

## Oxfmt

### Usage

oxfmt.config.ts

```ts
import oxfmtConfig from "@phanect/configs/oxfmt";
export default oxfmtConfig;
```

## Test with realworld projects

### 1. Generate npm package

```shell
$ cd /path/to/configs
$ pnpm pack
```

### 2. Install new package on a realworld project

```shell
$ cd /path/to/target/project
$ pnpm add -D ../configs/phanect-configs-2026.12.31.tgz
```

### 3. Test

```shell
# $ cd /path/to/target/project
$ pnpm lint
```

## License

[CC0 1.0](./LICENSE.txt) (≒ Public Domain)
