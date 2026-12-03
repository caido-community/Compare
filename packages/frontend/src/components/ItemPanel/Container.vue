<script setup lang="ts">
import Button from "primevue/button";
import Column from "primevue/column";
import ContextMenu from "primevue/contextmenu";
import DataTable from "primevue/datatable";
import { type Panel } from "shared";

import { useForm } from "./useForm";

import { ItemKindTag } from "@/components/ItemKindTag";
import { useItemsStore } from "@/stores/items";
import { formatLength, formatTime, getPreview } from "@/utils/format";

defineOptions({ name: "ItemPanel" });

const { panel } = defineProps<{ panel: Panel }>();

const itemsStore = useItemsStore();

const form = useForm(panel);
</script>

<template>
  <div
    class="h-full flex flex-col bg-surface-raised rounded border border-line-subtle overflow-hidden"
  >
    <div
      class="flex items-center justify-between gap-2 px-3 py-2 border-b border-line-subtle"
    >
      <span class="font-bold text-fg-strong">{{ form.title }}</span>
      <div class="flex gap-2">
        <Button
          v-for="action in form.toolbar.value"
          :key="action.label"
          :label="action.label"
          :icon="action.icon"
          :severity="action.severity"
          size="small"
          :disabled="action.isDisabled"
          @click="action.run"
        />
      </div>
      <input
        ref="fileInput"
        type="file"
        class="hidden"
        @change="form.addChosenFile"
      />
    </div>

    <div class="flex-1 min-h-0">
      <DataTable
        v-model:selection="itemsStore.selections[panel]"
        :value="itemsStore.items[panel]"
        selection-mode="multiple"
        :meta-key-selection="false"
        data-key="id"
        striped-rows
        scrollable
        scroll-height="flex"
        class="h-full text-caption [&_th]:border-t-0!"
        :loading="form.isBusy.value"
        @row-contextmenu="form.openMenu"
      >
        <Column selection-mode="multiple" header-class="w-12" />
        <Column field="id" header="ID" sortable header-class="w-16" />
        <Column header="Length" header-class="w-24">
          <template #body="{ data }">
            <span class="font-mono text-caption">{{ formatLength(data) }}</span>
          </template>
        </Column>
        <Column header="Data">
          <template #body="{ data }">
            <div
              class="font-mono text-caption text-fg-default truncate max-w-48"
            >
              {{ getPreview(data) }}
            </div>
          </template>
        </Column>
        <Column field="kind" header="Type" sortable header-class="w-28">
          <template #body="{ data }">
            <ItemKindTag :kind="data.kind" />
          </template>
        </Column>
        <Column header="Time" header-class="w-32">
          <template #body="{ data }">
            <span class="text-caption text-fg-subtle">
              {{ formatTime(data) }}
            </span>
          </template>
        </Column>
      </DataTable>
    </div>

    <ContextMenu
      ref="menu"
      :model="form.menuItems.value"
      class="text-caption"
    />
  </div>
</template>
