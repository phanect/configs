#!/usr/bin/env -S pnpm exec jiti

import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { loadJSON } from "@phanect/utils/nodejs";
import { getExampleDirPaths, getProjectDirPaths } from "./libs/utils.ts";
import type { PackageJson } from "type-fest";

const packageJsonPaths = [
  // Project root
  join(import.meta.dirname, "../package.json"),
  // projects/*/package.json
  ...(await getProjectDirPaths()).map((projectDirPath) => join(projectDirPath, "package.json")),
  // examples/*/package.json
  ...(await getExampleDirPaths()).map((exampleDirPath) => join(exampleDirPath, "package.json")),
];
const pkgJsons = await Promise.all(
  packageJsonPaths.map(async (packageJsonPath) => ({
    path: packageJsonPath,
    content: await loadJSON<PackageJson>(packageJsonPath),
  })),
);

const today = new Date();
const newVersion = `${today.getFullYear()}.${today.getMonth() + 1}.${today.getDate()}`;

await Promise.all(
  pkgJsons.map(async (pkgJson) => {
    if (typeof pkgJson.content.version === "string") {
      pkgJson.content.version = newVersion;
    }

    await writeFile(pkgJson.path, `${JSON.stringify(pkgJson.content, undefined, 2)}\n`);
  }),
);
