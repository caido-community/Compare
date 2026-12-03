<script setup lang="ts">
import { type SectionId, SECTIONS } from "./content";

defineOptions({ name: "DocsSection" });

const { id } = defineProps<{ id: SectionId }>();

const title = SECTIONS.find((section) => section.id === id)?.title;
</script>

<template>
  <section :data-section="id" class="text-fg-default">
    <h2 class="mb-4 text-title font-bold text-fg-strong">{{ title }}</h2>
    <slot />
  </section>
</template>
