import type { KeyDef, KeyState } from "@/types/keyboard";

const UNIT_WIDTH = 52;

const STATE_CLASSES: Record<KeyState, string> = {
  pressed:
    "bg-zinc-900 text-white border-zinc-900 shadow-[0_2px_8px_rgba(0,0,0,0.3)]",
  flagged: "bg-amber-50 text-amber-900 border-amber-300 shadow-sm",
  tested:
    "bg-white text-zinc-900 border-zinc-900/15 shadow-[0_1px_0_0_rgba(0,0,0,0.04)]",
  untested: "bg-zinc-50 text-zinc-500 border-zinc-200",
};

interface KeycapProps {
  def: KeyDef;
  state: KeyState;
  count: number;
  onSelect: (code: string) => void;
}

export default function Keycap({ def, state, count, onSelect }: KeycapProps) {
  const width = def.w * UNIT_WIDTH;
  const isSpace = def.type === "space";

  return (
    <div
      onClick={() => onSelect(def.code)}
      role="button"
      tabIndex={0}
      aria-label={`${def.label} ${def.code} ${state}`}
      className={`keycap motion-safe relative select-none rounded-[10px] border flex flex-col justify-between p-[7px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
        STATE_CLASSES[state]
      } ${isSpace ? "items-center justify-center" : ""}`}
      style={{ width, minWidth: width, height: UNIT_WIDTH }}
    >
      <div className="flex items-start justify-between w-full">
        <span className="mono text-[11px] font-medium leading-none tracking-tight">
          {def.label}
        </span>
        {state === "tested" && (
          <span className="h-3 w-3 rounded-full bg-emerald-500 grid place-items-center text-[9px] text-white leading-none">
            ✓
          </span>
        )}
        {state === "flagged" && (
          <span className="h-3 w-3 rounded-full bg-amber-500 grid place-items-center text-[9px] text-white">
            !
          </span>
        )}
      </div>
      {def.subLabel && (
        <span className="mono text-[9px] opacity-60 leading-none">
          {def.subLabel}
        </span>
      )}
      <span className="mono text-[8.5px] opacity-40 leading-none truncate">
        {def.code}
      </span>
      {count > 0 && (
        <span className="absolute -bottom-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-zinc-900 text-white mono text-[9px] grid place-items-center">
          {count}
        </span>
      )}
    </div>
  );
}