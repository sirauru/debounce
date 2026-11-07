import type { KeyboardLayout } from "@/types/keyboard";
import { ANSI_60 } from "@/data/layouts/ansi60";
import { ANSI_65 } from "@/data/layouts/ansi65";
import { ANSI_75 } from "@/data/layouts/ansi75";
import { ANSI_100 } from "@/data/layouts/ansi100";
import { ANSI_TKL } from "@/data/layouts/ansiTkl";
import { ISO_75 } from "@/data/layouts/iso75";
import { ISO_TKL } from "@/data/layouts/isoTkl";
import { getLayoutUnits } from "@/data/layouts/shared";

export type LayoutStandard = "ANSI" | "ISO";

export interface LayoutOption {
  id: string;
  label: string;
  standard: LayoutStandard;
  hint: string;
  layout: KeyboardLayout;
  units: number;
}

/*
 * DOCU: Builds one picker entry and measures the layout width once.
 * @param {string} id - Unique id, also used as the picker value
 * @param {string} label - Size name shown on the picker button
 * @param {LayoutStandard} standard - ANSI or ISO
 * @param {string} hint - One line shown under the picker
 * @param {KeyboardLayout} layout - Rows of key definitions
 * @returns {LayoutOption} - Picker entry
 */
function option(
  id: string,
  label: string,
  standard: LayoutStandard,
  hint: string,
  layout: KeyboardLayout
): LayoutOption {
  return { id, label, standard, hint, layout, units: getLayoutUnits(layout) };
}

export const LAYOUT_OPTIONS: LayoutOption[] = [
  option("ansi60", "60%", "ANSI", "Compact. No arrows, F-row or nav keys.", ANSI_60),
  option("ansi65", "65%", "ANSI", "Compact with arrow keys.", ANSI_65),
  option("ansi75", "75%", "ANSI", "Compact with F-row and arrow keys.", ANSI_75),
  option("ansi80", "80% TKL", "ANSI", "Full size without the numpad.", ANSI_TKL),
  option(
    "ansi100",
    "100%",
    "ANSI",
    "Full size with numpad. Numpad keys count as their own keys.",
    ANSI_100
  ),
  option(
    "iso75",
    "75%",
    "ISO",
    "European layout. Tall Enter and an extra key left of Z.",
    ISO_75
  ),
  option(
    "iso80",
    "80% TKL",
    "ISO",
    "European layout. Tall Enter and an extra key left of Z.",
    ISO_TKL
  ),
];

export const DEFAULT_LAYOUT_ID = "ansi75";

/*
 * DOCU: Finds a layout entry by id. Falls back to the default layout.
 * @param {string} id - Layout id from the picker
 * @returns {LayoutOption} - Matching entry
 */
export function getLayoutOption(id: string): LayoutOption {
  return (
    LAYOUT_OPTIONS.find((item) => item.id === id) ??
    LAYOUT_OPTIONS.find((item) => item.id === DEFAULT_LAYOUT_ID)!
  );
}