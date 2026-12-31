// Sample code which violates the rules. Oxlint is expected to report errors in this file.

import { readFileSync } from "fs";
import { env } from "node:process";
import { URL as NodeUrl } from "node:url";
import { TextEncoder as NodeTextEncoder } from "node:util";

export { readFileSync, env, NodeUrl, NodeTextEncoder };

//
// Rules for both of JavaScript & TypeScript
//

export const emptyBlock = (value: number): void => {
  if (value > 0) {
  }
};

export const caseDeclaration = (value: number): void => {
  switch (value) {
    case 1:
      const one = "one";
      console.log(one);
      break;
    default:
  }
};

export const fallthrough = (value: number): void => {
  switch (value) {
    // @ts-expect-error -- `noFallthroughCasesInSwitch` of tsc also reports it.
    case 1:
      console.log("one");
    case 2:
      console.log("two");
      break;
    default:
  }
};

export const prototypeBuiltins = (value: object): boolean => value.hasOwnProperty("key");

export const regexSpaces = /a   b/u;

export const uselessAssignment = (): number => {
  let value = 1;
  console.log(value);
  value = 2;
  value = 3;
  return value;
};

export const buffer = Buffer.from("a");

export const nullValue = null;

export const exitProcess = (): void => {
  process.exit(1);
};

const asyncFunction = async (): Promise<number> => {
  await Promise.resolve();
  return 1;
};

export const promises = (): void => {
  asyncFunction();
  asyncFunction().then((value) => value);
  [1].forEach(async () => {
    await asyncFunction();
  });
};

//
// TypeScript-specific
//
export const arrayConstructor = new Array(1, 2);

export type EmptyObject = {};

export type UnsafeFunction = Function;

export namespace SampleNamespace {
  export const value = 1;
}

export const required: unknown = require("node:fs");

export const unsafeAny = (value: any): string => {
  const property = value.property;
  property();
  console.log(prototypeBuiltins(property));
  return property;
};

export const throwLiteral = (): never => {
  throw "error";
};

export const rejectLiteral = async (): Promise<void> => Promise.reject("error");

export const plusOperands = (value: symbol): string =>
  // @ts-expect-error -- tsc also reports it.
  value + "a";
