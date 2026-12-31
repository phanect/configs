// Sample code which violates the rules. Oxlint is expected to report errors in this file.

import { readFile } from "node:fs/promises";
import { writeFile } from "node:fs/promises";

export { readFile, writeFile };

export var variable = 1;

/**
 * Sample function.
 *
 * @param {string} value - The argument.
 * @returns {string} The return value.
 * @undefinedTag
 */
export const undefinedTag = (value) => value;

/**
 * Sample function.
 *
 * @param {(value: string) => void} callback - The callback function.
 */
export const callCallback = (callback) => {
  callback("value");
};
