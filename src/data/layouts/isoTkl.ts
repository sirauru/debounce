import type { KeyboardLayout } from "@/types/keyboard";
import {
  ARROW_UP_TKL,
  ARROWS_TKL,
  BACKQUOTE,
  BACKSPACE,
  BOTTOM_LETTERS,
  BOTTOM_MODS_ISO,
  CAPS,
  ENTER_ISO,
  ESC,
  F_KEYS,
  HASH_ISO,
  HOME_LETTERS,
  INTL_BACKSLASH,
  NAV_DELETE,
  NAV_INSERT,
  NAV_PRINT,
  NUMBER_KEYS,
  SHIFT_LEFT_ISO,
  SHIFT_RIGHT_ANSI,
  TAB,
  TOP_LETTERS,
} from "@/data/layouts/shared";

/* ISO 80%: ANSI TKL with the ISO Enter, # key and extra key left of Z. */
export const ISO_TKL: KeyboardLayout = [
  [ESC, ...F_KEYS, ...NAV_PRINT],
  [BACKQUOTE, ...NUMBER_KEYS, BACKSPACE, ...NAV_INSERT],
  [TAB, ...TOP_LETTERS, ENTER_ISO, ...NAV_DELETE],
  [CAPS, ...HOME_LETTERS, HASH_ISO],
  [
    SHIFT_LEFT_ISO,
    INTL_BACKSLASH,
    ...BOTTOM_LETTERS,
    SHIFT_RIGHT_ANSI,
    ARROW_UP_TKL,
  ],
  [...BOTTOM_MODS_ISO, ...ARROWS_TKL],
];