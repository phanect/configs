// `svelte-check` accepts this import, but Oxlint reports it as a type error unless `typeCheck` is disabled.
import Child, { increment } from "./Child.svelte";

export const two: number = increment(1);
export { Child };
