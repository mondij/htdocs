<script lang="ts">
  export let forId: string | undefined;
</script>
<label for={forId} class="block text-sm font-medium text-slate-700 mb-1"><slot /></label>
