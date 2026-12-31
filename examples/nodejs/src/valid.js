/** @type {string} */
const foo = "bar";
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

/* oxlint-disable promise/prefer-await-to-callbacks --
 *   aliasing `this` is allowed (consistent-this is disabled)
 */
/** @type {(callback: () => void) => void} */
function funcRequiresCallback(callback) {
  callback();
}
const self = this;
funcRequiresCallback(() => {
  console.log(self);
});
/* oxlint-enable promise/prefer-await-to-callbacks */

// require-await is disabled
async function asyncFunctionWithoutAwait() {
  console.log();
}
void asyncFunctionWithoutAwait();
