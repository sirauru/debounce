import type { KeyboardLayout, KeyDef, KeyType } from "@/types/keyboard";

/*
 * DOCU: Builds one key definition with fewer lines than a hand-written object.
 * @param {string} code - Physical key code (event.code)
 * @param {string} label - Text shown on the keycap
 * @param {number} w - Width in key units
 * @param {KeyType} type - Key group
 * @param {Partial<KeyDef>} extra - Optional subLabel, gapBefore, h
 * @returns {KeyDef} - Key definition
 */
export function key(
  code: string,
  label: string,
  w = 1,
  type: KeyType = "alpha",
  extra: Partial<KeyDef> = {}
): KeyDef {
  return { code, label, w, type, ...extra };
}

/*
 * DOCU: Width of the widest row in key units, spacers included.
 * The board uses it to size the keys so the layout fits without scrolling.
 * @param {KeyboardLayout} layout - Rows of key definitions
 * @returns {number} - Widest row in key units
 */
export function getLayoutUnits(layout: KeyboardLayout): number {
  return Math.max(
    ...layout.map((row) =>
      row.reduce((sum, def) => sum + def.w + (def.gapBefore ?? 0), 0)
    )
  );
}

/* Single keys shared by the ANSI layouts */
export const ESC = key("Escape", "Esc", 1, "esc");
export const BACKQUOTE = key("Backquote", "`", 1, "alpha", { subLabel: "~" });
export const BACKSPACE = key("Backspace", "Backspace", 2, "mod");
export const TAB = key("Tab", "Tab", 1.5, "mod");
export const BACKSLASH_ANSI = key("Backslash", "\\", 1.5, "alpha", {
  subLabel: "|",
});
export const CAPS = key("CapsLock", "Caps", 1.75, "mod");
export const ENTER_ANSI = key("Enter", "Enter", 2.25, "enter");
export const SHIFT_LEFT_ANSI = key("ShiftLeft", "Shift", 2.25, "mod");
export const SHIFT_RIGHT_ANSI = key("ShiftRight", "Shift", 2.75, "mod");

/* Single keys used only by the ISO layouts */
export const ENTER_ISO = key("Enter", "Enter", 1.25, "enter", {
  h: 2,
  gapBefore: 0.25,
});
export const HASH_ISO = key("Backslash", "#", 1, "alpha", { subLabel: "~" });
export const SHIFT_LEFT_ISO = key("ShiftLeft", "Shift", 1.25, "mod");
export const INTL_BACKSLASH = key("IntlBackslash", "\\", 1, "alpha", {
  subLabel: "|",
});

/* Letter and number blocks */
export const NUMBER_KEYS: KeyDef[] = [
  key("Digit1", "1", 1, "alpha", { subLabel: "!" }),
  key("Digit2", "2", 1, "alpha", { subLabel: "@" }),
  key("Digit3", "3", 1, "alpha", { subLabel: "#" }),
  key("Digit4", "4", 1, "alpha", { subLabel: "$" }),
  key("Digit5", "5", 1, "alpha", { subLabel: "%" }),
  key("Digit6", "6", 1, "alpha", { subLabel: "^" }),
  key("Digit7", "7", 1, "alpha", { subLabel: "&" }),
  key("Digit8", "8", 1, "alpha", { subLabel: "*" }),
  key("Digit9", "9", 1, "alpha", { subLabel: "(" }),
  key("Digit0", "0", 1, "alpha", { subLabel: ")" }),
  key("Minus", "-", 1, "alpha", { subLabel: "_" }),
  key("Equal", "=", 1, "alpha", { subLabel: "+" }),
];

export const TOP_LETTERS: KeyDef[] = [
  key("KeyQ", "Q"),
  key("KeyW", "W"),
  key("KeyE", "E"),
  key("KeyR", "R"),
  key("KeyT", "T"),
  key("KeyY", "Y"),
  key("KeyU", "U"),
  key("KeyI", "I"),
  key("KeyO", "O"),
  key("KeyP", "P"),
  key("BracketLeft", "[", 1, "alpha", { subLabel: "{" }),
  key("BracketRight", "]", 1, "alpha", { subLabel: "}" }),
];

export const HOME_LETTERS: KeyDef[] = [
  key("KeyA", "A"),
  key("KeyS", "S"),
  key("KeyD", "D"),
  key("KeyF", "F"),
  key("KeyG", "G"),
  key("KeyH", "H"),
  key("KeyJ", "J"),
  key("KeyK", "K"),
  key("KeyL", "L"),
  key("Semicolon", ";", 1, "alpha", { subLabel: ":" }),
  key("Quote", "'", 1, "alpha", { subLabel: '"' }),
];

export const BOTTOM_LETTERS: KeyDef[] = [
  key("KeyZ", "Z"),
  key("KeyX", "X"),
  key("KeyC", "C"),
  key("KeyV", "V"),
  key("KeyB", "B"),
  key("KeyN", "N"),
  key("KeyM", "M"),
  key("Comma", ",", 1, "alpha", { subLabel: "<" }),
  key("Period", ".", 1, "alpha", { subLabel: ">" }),
  key("Slash", "/", 1, "alpha", { subLabel: "?" }),
];

/* Function row with the usual gaps: Esc | F1-F4 | F5-F8 | F9-F12 */
export const F_KEYS: KeyDef[] = [
  key("F1", "F1", 1, "f", { gapBefore: 1 }),
  key("F2", "F2", 1, "f"),
  key("F3", "F3", 1, "f"),
  key("F4", "F4", 1, "f"),
  key("F5", "F5", 1, "f", { gapBefore: 0.5 }),
  key("F6", "F6", 1, "f"),
  key("F7", "F7", 1, "f"),
  key("F8", "F8", 1, "f"),
  key("F9", "F9", 1, "f", { gapBefore: 0.5 }),
  key("F10", "F10", 1, "f"),
  key("F11", "F11", 1, "f"),
  key("F12", "F12", 1, "f"),
];

/* Navigation cluster pieces for TKL and full-size */
export const NAV_PRINT: KeyDef[] = [
  key("PrintScreen", "PrtSc", 1, "nav", { gapBefore: 0.25 }),
  key("ScrollLock", "ScrLk", 1, "nav"),
  key("Pause", "Pause", 1, "nav"),
];

export const NAV_INSERT: KeyDef[] = [
  key("Insert", "Ins", 1, "nav", { gapBefore: 0.25 }),
  key("Home", "Home", 1, "nav"),
  key("PageUp", "PgUp", 1, "nav"),
];

export const NAV_DELETE: KeyDef[] = [
  key("Delete", "Del", 1, "nav", { gapBefore: 0.25 }),
  key("End", "End", 1, "nav"),
  key("PageDown", "PgDn", 1, "nav"),
];

export const ARROW_UP_TKL = key("ArrowUp", "↑", 1, "arrow", { gapBefore: 1.25 });

export const ARROWS_TKL: KeyDef[] = [
  key("ArrowLeft", "←", 1, "arrow", { gapBefore: 0.25 }),
  key("ArrowDown", "↓", 1, "arrow"),
  key("ArrowRight", "→", 1, "arrow"),
];

/* Bottom row, 60% block */
export const BOTTOM_MODS: KeyDef[] = [
  key("ControlLeft", "Ctrl", 1.25, "mod"),
  key("MetaLeft", "⌘", 1.25, "mod", { subLabel: "Win" }),
  key("AltLeft", "Alt", 1.25, "mod"),
  key("Space", "Space", 6.25, "space"),
  key("AltRight", "Alt", 1.25, "mod"),
  key("MetaRight", "⌘", 1.25, "mod", { subLabel: "Win" }),
  key("ContextMenu", "Menu", 1.25, "mod"),
  key("ControlRight", "Ctrl", 1.25, "mod"),
];

export const BOTTOM_MODS_ISO: KeyDef[] = BOTTOM_MODS.map((def) =>
  def.code === "AltRight" ? { ...def, label: "AltGr" } : def
);