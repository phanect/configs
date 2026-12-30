// No "use strict"

const foo: string = "bar";
const hoge = "fuga";

console.log(foo, hoge);

// SwitchCase
switch (foo) {
  case "bar": {
    console.log("bar");
    break;
  }
  default: {
    console.log("default");
  }
}

// comma-dangle for functions
console.log("Very very very very very very very long argument which requires line break");

/* oxlint-disable promise/prefer-await-to-callbacks */
// aliasing `this` is allowed (@typescript-eslint/no-this-alias is disabled)
function funcRequiresCallback(callback: () => void): void {
  callback();
}
const self = this;
funcRequiresCallback(() => {
  console.log(self);
});
/* oxlint-enable promise/prefer-await-to-callbacks */

// require-await is disabled
// and allow floating async function with `void` prefix
async function asyncFunctionWithoutAwait(): Promise<void> {
  console.log();
}
void asyncFunctionWithoutAwait();

//
// TypeScript-specific
//

// @template tag is allowed in JSDoc
/**
 * Sample function.
 *
 * @template T
 * @param arr - The argument.
 * @returns The return value.
 */
function tetete<T>(arr: T[]): T[] {
  return arr;
}
tetete(["a", "b", "c"]);
