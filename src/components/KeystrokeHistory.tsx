import type { KeyStats, LogEvent } from "@/types/keyboard";

interface KeystrokeHistoryProps {
  log: LogEvent[];
  selectedKey: string | null;
  selectedStats: KeyStats | null;
  activeThreshold: number;
  onClear: () => void;
}

/*
 * DOCU: Formats a timestamp as HH:MM:SS.mmm.
 * @param {number} ts - Epoch time in ms
 * @returns {string} - Formatted time
 */
function formatTime(ts: number): string {
  const clock = new Date(ts).toLocaleTimeString().split(" ")[0];
  return `${clock}.${String(ts % 1000).padStart(3, "0")}`;
}

export default function KeystrokeHistory({
  log,
  selectedKey,
  selectedStats,
  activeThreshold,
  onClear,
}: KeystrokeHistoryProps) {
  return (
    <section className="rounded-[16px] border border-zinc-200 bg-white shadow-sm p-4 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[12px] font-semibold tracking-wide uppercase text-zinc-500">
          Keystroke History
        </h2>
        <button
          onClick={onClear}
          className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900 border border-zinc-200 rounded-full px-2.5 py-1"
        >
          Clear
        </button>
      </div>

      {selectedStats && selectedKey && (
        <div className="mb-3 rounded-xl bg-zinc-50 border border-zinc-200 p-3">
          <div className="flex items-center justify-between">
            <span className="mono text-[12px] font-medium">{selectedKey}</span>
            <span className="text-[11px] text-zinc-500">
              {selectedStats.count} presses • {selectedStats.chatterCount}{" "}
              chatter
            </span>
          </div>
          <div className="mt-2 grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-3">
            <div>
              <span className="text-zinc-500">Last:</span>{" "}
              <span className="mono">
                {new Date(selectedStats.lastPressed).toLocaleTimeString()}
              </span>
            </div>
            <div>
              <span className="text-zinc-500">Shortest gap:</span>{" "}
              <span className="mono">{selectedStats.shortestGap ?? "—"}ms</span>
            </div>
            <div>
              <span className="text-zinc-500">Gaps:</span>{" "}
              <span className="mono">
                {selectedStats.gaps.slice(-5).join(", ") || "—"}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-zinc-200 bg-[#fcfcfb] overflow-hidden">
        <div className="max-h-[280px] overflow-auto">
          {log.length === 0 ? (
            <p className="p-6 text-center text-[12px] text-zinc-400">
              No events yet. Start test and press keys.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-100">
              {log.map((event) => (
                <li
                  key={event.id}
                className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 px-3 py-1.5 mono text-[11px] ${
                    event.flagged ? "bg-amber-50" : ""
                  } ${event.repeat ? "opacity-60" : ""}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      event.type === "down" ? "bg-zinc-900" : "bg-zinc-300"
                    }`}
                  />
                  <span className="w-[92px] truncate font-medium">
                    {event.code}
                  </span>
                  <span
                    className={`w-8 ${
                      event.type === "down" ? "text-zinc-900" : "text-zinc-400"
                    }`}
                  >
                    {event.type}
                  </span>
                  <span className="text-zinc-400">{formatTime(event.ts)}</span>
                  {event.gap !== undefined && (
                    <span
                      className={`ml-auto ${
                        event.flagged
                          ? "text-amber-700 font-medium"
                          : "text-zinc-500"
                      }`}
                    >
                      {event.gap}ms{event.gap < activeThreshold ? " ⚠" : ""}
                    </span>
                  )}
                  {event.flagged && (
                    <span className="ml-1 text-[9px] px-1 py-0.5 rounded bg-amber-200 text-amber-900">
                      CHATTER
                    </span>
                  )}
                  {event.repeat && (
                    <span className="ml-1 text-[9px] px-1 py-0.5 rounded bg-zinc-200">
                      REPEAT
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-3 text-[11px] text-zinc-500 leading-relaxed">
        <span className="font-medium text-zinc-700">Per-key stats:</span> click
        any keycap to see press count, last pressed, flagged events. History
        keeps last 80 events.
      </div>
    </section>
  );
}