import type { DoubleTapStats } from "@/types/keyboard";
import LayoutPicker from "@/components/LayoutPicker";
import type { LayoutOption } from "@/data/layouts";
import type { ChatterEntry } from "@/hooks/useKeyTester";
import { MANUAL_MAX, MANUAL_MIN, MIN_THRESHOLD } from "@/hooks/useKeyTester";

interface ControlsProps {
  running: boolean;
  isFullscreen: boolean;
  untestedCount: number;
  totalKeys: number;
  progress: number;
  activeThreshold: number;
  manualMode: boolean;
  doubleTapMode: boolean;
  doubleTapStats: DoubleTapStats;
  doubleTapSaved: boolean;
  chatterKeys: ChatterEntry[];
  onToggle: () => void;
  onReset: () => void;
  onDoubleTap: () => void;
  onFullscreen: () => void;
  advancedOpen: boolean;
  advancedView: boolean;
  layoutOptions: LayoutOption[];
  layoutId: string;
  onLayoutChange: (id: string) => void;
  onToggleView: () => void;
  manualThreshold: number;
  autoThreshold: number;
  onToggleAdvanced: () => void;
  onManualMode: (value: boolean) => void;
  onManualThreshold: (value: number) => void;
}

export default function Controls({
  running,
  isFullscreen,
  untestedCount,
  totalKeys,
  progress,
  activeThreshold,
  manualMode,
  doubleTapMode,
  doubleTapStats,
  doubleTapSaved,
  chatterKeys,
  onToggle,
  onReset,
  onDoubleTap,
  onFullscreen,
  advancedOpen,
  advancedView,
  layoutOptions,
  layoutId,
  onLayoutChange,
  onToggleView,
  manualThreshold,
  autoThreshold,
  onToggleAdvanced,
  onManualMode,
  onManualThreshold,
}: ControlsProps) {
  const flagged = chatterKeys.map((entry) =>
    entry.code.replace(/^(Key|Digit)/, "")
  );
  const flaggedLabel =
    flagged.slice(0, 3).join(", ") +
    (flagged.length > 3 ? ` +${flagged.length - 3}` : "");
  const status =
    flagged.length > 0
      ? {
          text: `${flaggedLabel} may be typing twice`,
          tone: "bg-amber-50 border-amber-200 text-amber-800",
        }
      : totalKeys > 0 && untestedCount === 0
        ? {
            text: "All keys work",
            tone: "bg-emerald-50 border-emerald-200 text-emerald-800",
          }
        : null;
  const progressBlock = (
    <div className="ml-auto text-right">
      <div className="mono text-[12px] font-medium text-zinc-700">
        {untestedCount} / {totalKeys} untested
      </div>
      <div className="mt-1 ml-auto h-1.5 w-[140px] rounded-full bg-zinc-100 overflow-hidden border border-zinc-200">
        <div
          className="h-full bg-zinc-900 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );

  return (
    <section
      aria-label="Test controls"
      className="rounded-[16px] border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.03)] p-4 md:p-5"
    >
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={onToggle}
          className={`inline-flex h-8 items-center justify-center rounded-full px-3.5 text-[12px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 ${
            running
              ? "bg-zinc-900 text-white hover:bg-zinc-800"
              : "bg-zinc-900 text-white hover:bg-black"
          }`}
        >
          <span
            className={`mr-2 h-2 w-2 rounded-full ${
              running ? "bg-emerald-400 animate-pulse" : "bg-white/60"
            }`}
          />
          {running ? "Stop Test" : "Start Test"}
        </button>
        <button
          onClick={onReset}
          className="inline-flex h-8 items-center rounded-full border border-zinc-200 bg-white px-3.5 text-[12px] font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
        >
          Reset
        </button>
        <LayoutPicker
          options={layoutOptions}
          selectedId={layoutId}
          disabled={running}
          onChange={onLayoutChange}
        />
        <div
          className={`${advancedView ? "inline-flex" : "hidden"} h-8 items-center gap-2.5 rounded-full border px-3.5 transition-all ${
            doubleTapMode
              ? "bg-violet-50 border-violet-300 shadow-sm"
              : doubleTapSaved
                ? "bg-emerald-50 border-emerald-300 shadow-sm"
                : "bg-white border-zinc-200"
          }`}
        >
          <span
            className={`text-[12px] font-medium tracking-tight ${
              doubleTapMode
                ? "text-violet-900"
                : doubleTapSaved
                  ? "text-emerald-900"
                  : "text-zinc-700"
            }`}
          >
            {doubleTapMode
              ? "Calibrating double-tap..."
              : doubleTapSaved
                ? "Double-tap saved ✓"
                : "Double-tap mode"}
          </span>
          <button
            role="switch"
            aria-checked={doubleTapMode}
            aria-label="Double-tap mode"
            onClick={onDoubleTap}
            className={`relative inline-flex h-[22px] w-[40px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 ${
              doubleTapMode
                ? "bg-violet-600"
                : doubleTapSaved
                  ? "bg-emerald-600"
                  : "bg-zinc-200"
            }`}
          >
            <span
              className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-0 transition-transform ${
                doubleTapMode || doubleTapSaved
                  ? "translate-x-5"
                  : "translate-x-0"
              }`}
            />
          </button>
        </div>
        <button
          onClick={onFullscreen}
          className="inline-flex h-8 items-center rounded-full border border-zinc-200 bg-white px-3.5 text-[12px] font-medium hover:bg-zinc-50"
        >
          {isFullscreen ? "⛶ Exit Fullscreen" : "⛶ Fullscreen"}
        </button>
        <button
          onClick={onToggleAdvanced}
          aria-expanded={advancedOpen}
          className={`${advancedView ? "inline-flex" : "hidden"} h-8 items-center rounded-full border px-3.5 text-[12px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
            advancedOpen
              ? "bg-zinc-900 text-white border-zinc-900 hover:bg-zinc-800"
              : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50"
          }`}
        >
          ⚙ Manual threshold
        </button>
        <button
          onClick={onToggleView}
          aria-pressed={advancedView}
          className="inline-flex h-8 items-center rounded-full border border-zinc-200 bg-white px-3.5 text-[12px] font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
        >
          {advancedView ? "Hide advanced" : "Advanced"}
        </button>
        {status && !advancedView && (
          <span
            className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${status.tone}`}
          >
            {status.text}
          </span>
        )}
        {!advancedView && progressBlock}
      </div>
      {advancedView && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            {status && (
              <span
                className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${status.tone}`}
              >
                {status.text}
              </span>
            )}
          </div>
          {progressBlock}
        </div>
      )}
      {advancedView && advancedOpen && (
        <div className="mt-3 pt-3 border-t border-zinc-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-medium tracking-wide uppercase text-zinc-500">
              Override auto detection
            </span>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={manualMode}
                onChange={(event) => onManualMode(event.target.checked)}
                aria-label="Use manual threshold"
                className="sr-only"
              />
              <span
                className={`h-4 w-7 rounded-full p-0.5 flex transition ${
                  manualMode ? "bg-zinc-900 justify-end" : "bg-zinc-300 justify-start"
                }`}
              >
                <span className="h-3 w-3 rounded-full bg-white block shadow-sm" />
              </span>
              <span className="text-[11px] font-medium text-zinc-700">
                {manualMode ? "Manual on" : "Auto"}
              </span>
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl bg-zinc-50 border border-zinc-200 p-3">
            <label
              htmlFor="manual-threshold"
              className="text-[11px] font-medium uppercase tracking-wide text-zinc-500"
            >
              Threshold
            </label>
            <input
              id="manual-threshold"
              type="range"
              min={MANUAL_MIN}
              max={MANUAL_MAX}
              value={manualMode ? manualThreshold : autoThreshold}
              disabled={!manualMode}
              onChange={(event) => onManualThreshold(Number(event.target.value))}
              className="w-[112px] flex-1"
            />
            <span
              className={`mono text-[12px] font-medium border rounded-full px-2.5 py-1 ${
                manualMode
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "bg-white text-zinc-600 border-zinc-200"
              }`}
            >
              {manualMode ? manualThreshold : autoThreshold} ms
            </span>
          </div>
          <div className="text-[10.5px] text-zinc-500 leading-relaxed">
            Manual overrides auto calculation. Auto = max({MIN_THRESHOLD},
            fastestTap × 0.5), currently {autoThreshold}ms. Intentional taps
            are gaps &gt;50ms. Chatter is gaps &lt; {activeThreshold}ms.
          </div>
        </div>
      )}

      {doubleTapMode && (
        <div className="mt-3 rounded-[12px] border border-violet-200 bg-violet-50/70 px-3.5 py-2.5 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-white text-[11px]">
              ◍
            </span>
            <span className="mono text-[12px] font-medium text-violet-900">
              {doubleTapStats.count === 0
                ? "Tap same key rapidly..."
                : `Last interval: ${doubleTapStats.last}ms | Fastest: ${doubleTapStats.fastest}ms | Average: ${Math.round(doubleTapStats.avg ?? 0)}ms`}
            </span>
          </div>
          <span className="h-3 w-px bg-violet-200 hidden sm:block" />
          <span className="text-[11px] text-violet-700 leading-relaxed">
            Tap same key rapidly to measure your speed. This sets your auto
            threshold. Chatter detection paused.
          </span>
          <span className="ml-auto mono text-[10px] px-2 py-0.5 rounded-full bg-white border border-violet-200 text-violet-700">
            {doubleTapStats.count} samples
          </span>
        </div>
      )}

    </section>
  );
}