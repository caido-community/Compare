import { mapPanels, type Panel } from "shared";

import { type DiffMode, type DiffOptions, type RowKind } from "@/utils/diff";

export type Unit = { one: string; other: string };

type PanelAction = "paste" | "load" | "remove" | "clear" | "move";

type ModeDetails = {
  title: string;
  buttonLabel: string;
  icon: string;
  unit: Unit;
};

type ChangeDetails = { label: string; chipClass: string; rowClass: string };

export const PLUGIN_NAME = __PLUGIN_NAME__;

export const PLUGIN_ICON = "fas fa-columns";

export const INFO_ICON = "fas fa-circle-info";

export const ITEM_UNIT: Unit = { one: "item", other: "items" };

export const PANEL_TITLES: Record<Panel, string> = {
  original: "Original",
  modified: "Modified",
};

export const SEND_LABELS = mapPanels(
  (panel) => `Send to ${PANEL_TITLES[panel]}`,
);

export const PANEL_ACTIONS: Record<
  PanelAction,
  { label: string; icon: string }
> = {
  paste: { label: "Paste", icon: "fas fa-paste" },
  load: { label: "Load", icon: "fas fa-folder-open" },
  remove: { label: "Remove", icon: "fas fa-trash" },
  clear: { label: "Clear", icon: "fas fa-times" },
  move: { label: "Move", icon: "fas fa-exchange-alt" },
};

export const PRIMARY_DIFF_MODE: DiffMode = "words";

export const DIFF_MODE_DETAILS: Record<DiffMode, ModeDetails> = {
  words: {
    title: "Words",
    buttonLabel: "Compare Words",
    icon: "fas fa-spell-check",
    unit: { one: "word", other: "words" },
  },
  bytes: {
    title: "Bytes",
    buttonLabel: "Compare Bytes",
    icon: "fas fa-code",
    unit: { one: "byte", other: "bytes" },
  },
  lines: {
    title: "Lines",
    buttonLabel: "Compare Lines",
    icon: "fas fa-align-left",
    unit: { one: "line", other: "lines" },
  },
};

export const CHANGE_DETAILS: Record<RowKind, ChangeDetails> = {
  added: {
    label: "Added",
    chipClass: "bg-fill-success text-fg-on-success",
    rowClass: "bg-surface-success",
  },
  deleted: {
    label: "Deleted",
    chipClass: "bg-fill-danger text-fg-on-danger",
    rowClass: "bg-surface-danger",
  },
  modified: {
    label: "Modified",
    chipClass: "bg-fill-warn text-fg-on-warn",
    rowClass: "bg-surface-warn",
  },
  unchanged: {
    label: "Unchanged",
    chipClass: "bg-fill-neutral text-fg-on-neutral",
    rowClass: "",
  },
};

export const FILLER_ROW_CLASS = "bg-surface-raised";

export const DIFF_OPTION_LABELS: Record<keyof DiffOptions, string> = {
  ignoreWhitespace: "Ignore whitespace",
  ignoreCase: "Ignore case",
};

export const VIEW_OPTION_LABELS = {
  isWrapped: "Wrap lines",
  isSynced: "Sync Views",
};
