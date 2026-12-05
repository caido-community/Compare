<script setup lang="ts">
import Tag from "primevue/tag";
import { type ItemKind } from "shared";

defineOptions({ name: "ItemKindTag" });

const { kind } = defineProps<{ kind: ItemKind }>();

const KIND_CLASSES: Record<ItemKind, string> = {
  request: "bg-surface-info text-fg-info border-line-info",
  response: "bg-surface-secondary text-fg-secondary border-line-secondary",
  file: "bg-surface-success text-fg-success border-line-success",
  clipboard: "bg-surface-warn text-fg-warn border-line-warn",
};
</script>

<template>
  <Tag
    :value="kind"
    class="inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-caption"
    :class="KIND_CLASSES[kind]"
  />
</template>
