import type { KeyboardLayout, KeyDef } from "@/types/keyboard";
import {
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
  key,
} from "@/data/layouts/shared";

/*
 * DOCU: Removes the spacing from a key group so a compact 75% row has no gaps.
 * @param {KeyDef[]} keys - Keys with optional gapBefore
 * @returns {KeyDef[]} - Same keys without gapBefore
 */
function flat(keys: KeyDef[]): KeyDef[] {
  return keys.map((def) => ({ ...def, gapBefore: undefined }));
}

/*
 * ISO 75%: tall Enter, # key above it, and the extra key left of Z.
 * Right Shift is 2.75 wide so the arrow cluster sits at the end of the row.
 */
export const ISO_75: KeyboardLayout = [
  [ESC, ...flat(F_KEYS), ...flat(NAV_PRINT)],
  [BACKQUOTE, ...NUMBER_KEYS, BACKSPACE, ...flat(NAV_INSERT)],
  [TAB, ...TOP_LETTERS, ENTER_ISO, ...flat(NAV_DELETE)],
  [CAPS, ...HOME_LETTERS, HASH_ISO],
  [
    SHIFT_LEFT_ISO,
    INTL_BACKSLASH,
    ...BOTTOM_LETTERS,
    SHIFT_RIGHT_ANSI,
    key("ArrowUp", "↑", 1, "arrow", { gapBefore: 1 }),
  ],
  [...BOTTOM_MODS_ISO, ...flat(ARROWS_TKL)],
];