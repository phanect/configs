// `interface` and `export {}` are allowed in `app.d.ts` of SvelteKit.
declare global {
  namespace App {
    interface Error {
      code: string;
    }
    interface Locals {
      user: string;
    }
  }
}

export {};
