// Sample code which violates the rules. Oxlint is expected to report errors in this file.

import { test as nodeTest } from "node:test";
import { expect, test } from "vitest";

export { nodeTest };

test("title", () => {
  expect.assertions(1);
  expect(1).toBe(1);
});

test("title", () => {
  expect.assertions(1);
  expect(2).toBe(2);
});

test.skip("skipped", () => {
  expect.assertions(1);
  expect(3).toBe(3);
});

test("no assertions", () => {
  console.log("no assertions");
});
