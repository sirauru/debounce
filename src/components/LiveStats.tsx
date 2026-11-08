interface LiveStatsProps {
  maxHeld: number;
  chatterCount: number;
  activeThreshold: number;
  manualMode: boolean;
  lastKey: string | null;
  selectedCount: number | null;
  held: string[];
}

export default function LiveStats({
  maxHeld,
  chatterCount,
  activeThreshold,
  manualMode,
  lastKey,
  selectedCount,
  held,
}: LiveStatsProps) {
  const heldLabel = held.length
    ? held.slice(0, 4).join(", ") +
      (held.length > 4 ? ` +${held.length - 4}` : "")
    : "—";

  return (
    <section className="rounded-[16px] border border-zinc-200 bg-white shadow-sm p-4">
      <h2 className="text-[12px] font-semibold tracking-wide uppercase text-zinc-500 mb-3">
        Live Stats
      </h2>
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
        <div className="rounded-xl bg-zinc-900 text-white p-3">
          <div className="text-[10px] uppercase tracking-wide opacity-60">
            Keys Held At Once
          </div>
          <div className="mono text-[28px] font-medium leading-none mt-1">
            {maxHeld}
          </div>
          <div className="text-[11px] opacity-60 mt-1">
            Browser-limited, not a definitive ghosting test
          </div>
        </div>
        <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3">
          <div className="text-[10px] uppercase tracking-wide text-zinc-500">
            Double-typing Keys
          </div>
          <div className="mono text-[28px] font-medium leading-none mt-1">
            {chatterCount}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            {activeThreshold}ms {manualMode ? "manual" : "auto"}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 p-3">
          <div className="text-[10px] uppercase tracking-wide text-zinc-500">
            Last Key
          </div>
          <div className="mono text-[13px] font-medium mt-1 truncate">
            {lastKey || "—"}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            {selectedCount !== null
              ? `${selectedCount} presses`
              : "No press yet"}
          </div>
        </div>
        <div className="rounded-xl border border-zinc-200 p-3">
          <div className="text-[10px] uppercase tracking-wide text-zinc-500">
            Held Now
          </div>
          <div className="mono text-[13px] font-medium mt-1 break-words">
            {heldLabel}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            {held.length} keys
          </div>
        </div>
      </div>
    </section>
  );
}