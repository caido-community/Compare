<script setup lang="ts">
import Dialog from "primevue/dialog";
import { PANELS } from "shared";

import { useForm } from "./useForm";

import { LabeledCheckbox } from "@/components/LabeledCheckbox";
import {
  CHANGE_DETAILS,
  DIFF_MODE_DETAILS,
  INFO_ICON,
  PANEL_TITLES,
  PLUGIN_ICON,
  VIEW_OPTION_LABELS,
} from "@/constants";
import { type DiffView } from "@/types";
import { ROW_KINDS } from "@/utils/diff";
import { formatLength } from "@/utils/format";

defineOptions({ name: "DiffDialog" });

const { view } = defineProps<{ view: DiffView | undefined }>();

const emit = defineEmits<{ close: [] }>();

const form = useForm(() => view);
</script>

<template>
  <Dialog
    :visible="view !== undefined"
    modal
    :draggable="false"
    class="w-9/10 min-w-200 max-w-350"
    @update:visible="emit('close')"
  >
    <template #header>
      <div class="flex items-center gap-3 text-heading font-bold">
        <i :class="[PLUGIN_ICON, 'text-fg-primary']" />
        <span v-if="view">
          Comparison Results: {{ DIFF_MODE_DETAILS[view.result.mode].title }}
        </span>
      </div>
    </template>

    <div v-if="view" class="flex flex-col gap-3">
      <div
        v-for="notice in form.notices.value"
        :key="notice"
        class="flex items-center gap-2 rounded border border-line-warn bg-surface-warn px-3 py-2 text-caption text-fg-warn"
      >
        <i :class="INFO_ICON" />
        {{ notice }}
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div
          v-for="panel in PANELS"
          :key="panel"
          class="border border-line-subtle rounded overflow-hidden"
        >
          <div
            class="flex items-center gap-2 bg-surface-raised px-3 py-2 border-b border-line-subtle text-caption"
          >
            <span class="shrink-0 font-bold">
              {{ PANEL_TITLES[panel] }}
            </span>
            <span class="shrink-0 text-fg-subtle">#{{ view[panel].id }}</span>
            <span
              class="shrink-0 rounded bg-surface-selected px-2 py-0.5 font-mono text-caption"
            >
              {{ formatLength(view[panel]) }}
            </span>
            <span
              class="min-w-0 truncate text-caption text-fg-subtle"
              :title="view[panel].source"
            >
              {{ view[panel].source }}
            </span>
          </div>
          <div
            :ref="form.scrollAreaRefs[panel]"
            class="h-150 overflow-auto [scrollbar-color:auto] [scrollbar-gutter:stable] [scrollbar-width:auto] bg-surface-page font-mono text-caption"
            :style="form.paneStyle"
            @scroll="form.syncScroll(panel)"
          >
            <div class="relative" :style="form.contentStyle(panel)">
              <div
                class="absolute left-0 top-0 min-w-full"
                :class="form.wrapClasses.value.window"
                :style="form.windowStyle(panel)"
              >
                <div
                  v-for="entry in form.windows.value[panel].entries"
                  :key="entry.index"
                  data-row
                  class="flex overflow-hidden"
                  :class="form.rowClass(entry.row, panel)"
                  :style="form.rowStyle(entry)"
                >
                  <span
                    class="box-border shrink-0 select-none pr-3 text-right text-fg-muted"
                    :style="form.gutterStyle"
                    >{{ entry.row[panel]?.lineNumber }}</span
                  >
                  <span
                    class="min-w-0 flex-1 select-text"
                    :class="form.wrapClasses.value.text"
                    ><span
                      v-for="(segment, index) in entry.row[panel]?.segments ??
                      []"
                      :key="index"
                      :class="form.segmentClass(segment, entry.row)"
                      >{{ segment.text }}</span
                    ></span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex w-full items-center justify-between gap-4 pt-3">
        <div v-if="view" class="flex gap-4 text-caption">
          <span
            v-for="kind in ROW_KINDS"
            :key="kind"
            class="flex items-center gap-1"
          >
            <span
              class="w-3 h-3 rounded"
              :class="CHANGE_DETAILS[kind].chipClass"
            />
            {{ form.formatCount(kind) }}
          </span>
        </div>
        <div class="flex items-center gap-4 font-medium">
          <LabeledCheckbox
            v-model="form.isWrapped.value"
            :label="VIEW_OPTION_LABELS.isWrapped"
          />
          <LabeledCheckbox
            v-model="form.isSynced.value"
            :label="VIEW_OPTION_LABELS.isSynced"
          />
        </div>
      </div>
    </template>
  </Dialog>
</template>
