<script lang="ts">
  import Child from "./Child.svelte";

  let { name, value = $bindable("") }: { name: string; value?: string } = $props();
  let count = $state(0);
  let text = $state("");
  let element: HTMLDivElement;
  const double = $derived(count * 2);

  $effect(() => {
    console.log(element);
  });
</script>

<div bind:this={element}>{name}{double}{value}</div>
<input bind:value={text} />
<Child bind:count />
