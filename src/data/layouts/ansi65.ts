import type { KeyboardLayout } from "@/types/keyboard";
import {
  BACKSLASH_ANSI,
  BACKSPACE,
  BOTTOM_LETTERS,
  CAPS,
  ENTER_ANSI,
  ESC,
  HOME_LETTERS,
  NUMBER_KEYS,
  SHIFT_LEFT_ANSI,
  TAB,
  TOP_LETTERS,
  key,
} from "@/data/layouts/shared";

/*
 * 60% block plus one column of Del, PgUp, PgDn, End and the arrow keys.
 * Esc takes the ` position.
 */
export const ANSI_65: KeyboardLayout = [
  [ESC, ...NUMBER_KEYS, BACKSPACE, key("Delete", "Del", 1, "nav")],
  [TAB, ...TOP_LETTERS, BACKSLASH_ANSI, key("PageUp", "PgUp", 1, "nav")],
  [CAPS, ...HOME_LETTERS, ENTER_ANSI, key("PageDown", "PgDn", 1, "nav")],
  [
    SHIFT_LEFT_ANSI,
    ...BOTTOM_LETTERS,
    key("ShiftRight", "Shift", 1.75, "mod"),
    key("ArrowUp", "↑", 1, "arrow"),
    key("End", "End", 1, "nav"),
  ],
  [
    key("ControlLeft", "Ctrl", 1.25, "mod"),
    key("MetaLeft", "⌘", 1.25, "mod", { subLabel: "Win" }),
    key("AltLeft", "Alt", 1.25, "mod"),
    key("Space", "Space", 6.25, "space"),
    key("AltRight", "Alt", 1, "mod"),
    key("ContextMenu", "Menu", 1, "mod"),
    key("ControlRight", "Ctrl", 1, "mod"),
    key("ArrowLeft", "←", 1, "arrow"),
    key("ArrowDown", "↓", 1, "arrow"),
    key("ArrowRight", "→", 1, "arrow"),
  ],
];