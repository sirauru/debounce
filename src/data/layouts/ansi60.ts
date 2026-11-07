import type { KeyboardLayout } from "@/types/keyboard";
import {
  BACKSLASH_ANSI,
  BACKSPACE,
  BOTTOM_LETTERS,
  BOTTOM_MODS,
  CAPS,
  ENTER_ANSI,
  ESC,
  HOME_LETTERS,
  NUMBER_KEYS,
  SHIFT_LEFT_ANSI,
  SHIFT_RIGHT_ANSI,
  TAB,
  TOP_LETTERS,
} from "@/data/layouts/shared";

/*
 * Esc takes the ` position, as on most 60% boards.
 */
export const ANSI_60: KeyboardLayout = [
  [ESC, ...NUMBER_KEYS, BACKSPACE],
  [TAB, ...TOP_LETTERS, BACKSLASH_ANSI],
  [CAPS, ...HOME_LETTERS, ENTER_ANSI],
  [SHIFT_LEFT_ANSI, ...BOTTOM_LETTERS, SHIFT_RIGHT_ANSI],
  BOTTOM_MODS,
];