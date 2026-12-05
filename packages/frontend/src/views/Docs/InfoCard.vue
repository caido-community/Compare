<script setup lang="ts">
defineOptions({ name: "DocsInfoCard" });

const { title, titleClass = "text-fg-strong" } = defineProps<{
  title: string;
  titleClass?: string;
}>();
</script>

<template>
  <div class="rounded border border-line-subtle p-4">
    <h3 class="mb-3 text-heading font-bold" :class="titleClass">{{ title }}</h3>
    <slot />
  </div>
</template>
