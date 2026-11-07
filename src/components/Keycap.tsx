import type { KeyDef, KeyState } from "@/types/keyboard";

export const KEY_GAP = 6;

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
  /*
   * Size adds the gaps a wide or tall key spans, so every row lines up.
   * One unit step on the grid is a key plus one gap.
   */
  const rows = def.h ?? 1;
  const gapUnits = def.gapBefore ?? 0;
  const width = `calc(var(--u) * ${def.w} + ${(def.w - 1) * KEY_GAP}px)`;
  const height = `calc(var(--u) * ${rows} + ${(rows - 1) * KEY_GAP}px)`;
  const step = `(var(--u) + ${KEY_GAP}px)`;
  const isSpace = def.type === "space";

  return (
    <div
      onClick={() => onSelect(def.code)}
      role="button"
      tabIndex={0}
      aria-label={`${def.label} ${def.code} ${state}`}
      className={`keycap motion-safe relative select-none border flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
        STATE_CLASSES[state]
      } ${isSpace ? "items-center justify-center" : ""}`}
      style={{
        width,
        minWidth: width,
        height,
        padding: "calc(var(--u) * 0.13)",
        borderRadius: "clamp(6px, calc(var(--u) * 0.19), 20px)",
        /* Spacer before the key, in grid steps. */
        marginLeft: gapUnits ? `calc(${step} * ${gapUnits})` : undefined,
        /* Tall key hangs over the next row without growing its own row. */
        marginBottom: rows > 1 ? `calc(${step} * ${-(rows - 1)})` : undefined,
      }}
    >
      <div className="flex items-start justify-between w-full">
        <span
          className="mono font-medium leading-none tracking-tight"
          style={{ fontSize: "clamp(8px, calc(var(--u) * 0.24), 28px)" }}
        >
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
        <span
          className="mono opacity-60 leading-none"
          style={{ fontSize: "clamp(7px, calc(var(--u) * 0.19), 22px)" }}
        >
          {def.subLabel}
        </span>
      )}
      <span
        className="mono opacity-40 leading-none truncate"
style={{ fontSize: "clamp(6.5px, calc(var(--u) * 0.17), 20px)" }}
      >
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