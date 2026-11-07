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
} from "@/data/layouts/shared";

/* 80%: main block, function row, and the 3x3 navigation cluster. No numpad. */
export const ANSI_TKL: KeyboardLayout = [
  [ESC, ...F_KEYS, ...NAV_PRINT],
  [BACKQUOTE, ...NUMBER_KEYS, BACKSPACE, ...NAV_INSERT],
  [TAB, ...TOP_LETTERS, BACKSLASH_ANSI, ...NAV_DELETE],
  [CAPS, ...HOME_LETTERS, ENTER_ANSI],
  [SHIFT_LEFT_ANSI, ...BOTTOM_LETTERS, SHIFT_RIGHT_ANSI, ARROW_UP_TKL],
  [...BOTTOM_MODS, ...ARROWS_TKL],
];