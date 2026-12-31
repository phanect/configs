<script module lang="ts">
  export const increment = (value: number): number => value + 1;
</script>

<script lang="ts">
  let { count = $bindable(0) }: { count?: number } = $props();
</script>

<button onclick={() => (count = increment(count))}>{count}</button>
