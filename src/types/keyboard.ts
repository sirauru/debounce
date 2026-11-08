export type KeyType =
  | "esc"
  | "f"
  | "nav"
  | "alpha"
  | "mod"
  | "enter"
  | "space"
  | "arrow"
  | "numpad";

export interface KeyDef {
  code: string;
  label: string;
  subLabel?: string;
  w: number;
  type: KeyType;
  gapBefore?: number;
  h?: number;
}

export type KeyboardLayout = KeyDef[][];

export type KeyState = "pressed" | "flagged" | "tested" | "untested";

export interface KeyStats {
  count: number;
  lastPressed: number;
  lastUp: number | null;
  shortestGap: number | null;
  chatterCount: number;
  gaps: number[];
}

export interface DoubleTapStats {
  last: number | null;
  fastest: number | null;
  avg: number | null;
  count: number;
}

export interface LogEvent {
  id: number;
  code: string;
  type: "down" | "up";
  ts: number;
  gap?: number;
  flagged?: boolean;
  repeat?: boolean;
}