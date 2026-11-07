import type { KeyboardLayout } from "@/types/keyboard";
import {
  ARROW_UP_TKL,
  ARROWS_TKL,
  BACKQUOTE,
  BACKSLASH_ANSI,
  BACKSPACE,
  BOTTOM_LETTERS,
  BOTTOM_MODS,
  CAPS,
  ENTER_ANSI,
  ESC,
  F_KEYS,
  HOME_LETTERS,
  NAV_DELETE,
  NAV_INSERT,
  NAV_PRINT,
  NUMBER_KEYS,
  SHIFT_LEFT_ANSI,
  SHIFT_RIGHT_ANSI,
  TAB,
  TOP_LETTERS,
  key,
} from "@/data/layouts/shared";

/*
 * Full size: TKL plus the numpad. Numpad keys have their own codes
 * (Numpad7, NumpadAdd, NumpadEnter) apart from the number row.
 * NumpadAdd and NumpadEnter are tall keys. They are listed in the upper row
 * and hang over the next row.
 * gapBefore values keep the numpad aligned where a row has no nav keys.
 */
export const ANSI_100: KeyboardLayout = [
  [ESC, ...F_KEYS, ...NAV_PRINT],
  [
    BACKQUOTE,
    ...NUMBER_KEYS,
    BACKSPACE,
    ...NAV_INSERT,
    key("NumLock", "Num", 1, "numpad", { gapBefore: 0.25 }),
    key("NumpadDivide", "/", 1, "numpad"),
    key("NumpadMultiply", "*", 1, "numpad"),
    key("NumpadSubtract", "-", 1, "numpad"),
  ],
  [
    TAB,
    ...TOP_LETTERS,
    BACKSLASH_ANSI,
    ...NAV_DELETE,
    key("Numpad7", "7", 1, "numpad", { gapBefore: 0.25 }),
    key("Numpad8", "8", 1, "numpad"),
    key("Numpad9", "9", 1, "numpad"),
    key("NumpadAdd", "+", 1, "numpad", { h: 2 }),
  ],
  [
    CAPS,
    ...HOME_LETTERS,
    ENTER_ANSI,
    key("Numpad4", "4", 1, "numpad", { gapBefore: 3.5 }),
    key("Numpad5", "5", 1, "numpad"),
    key("Numpad6", "6", 1, "numpad"),
  ],
  [
    SHIFT_LEFT_ANSI,
    ...BOTTOM_LETTERS,
    SHIFT_RIGHT_ANSI,
    ARROW_UP_TKL,
    key("Numpad1", "1", 1, "numpad", { gapBefore: 1.25 }),
    key("Numpad2", "2", 1, "numpad"),
    key("Numpad3", "3", 1, "numpad"),
    key("NumpadEnter", "Enter", 1, "numpad", { h: 2 }),
  ],
  [
    ...BOTTOM_MODS,
    ...ARROWS_TKL,
    key("Numpad0", "0", 2, "numpad", { gapBefore: 0.25 }),
    key("NumpadDecimal", ".", 1, "numpad"),
  ],
];