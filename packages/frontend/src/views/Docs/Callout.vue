<script setup lang="ts">
defineOptions({ name: "DocsCallout" });
</script>

<template>
  <div
    class="mt-6 space-y-3 rounded border border-line-subtle bg-surface-raised p-4 text-caption"
  >
    <slot />
  </div>
</template>
