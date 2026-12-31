<script lang="ts">
  // Sample code which violates the rules. Oxlint & ESLint are expected to report errors in this file.
  let { html }: { html: string } = $props();

  // These violations are not reported because Oxlint does not support them in `.svelte` files.
  const unused: number = 1;
  const asyncFunction = async (): Promise<number> => 1;
  asyncFunction();

  const anyValue: any = html;
  var variable = 1;
</script>

<p>{@html anyValue}{variable}</p>
