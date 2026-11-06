import type { DoubleTapStats } from "@/types/keyboard";
import { MANUAL_MAX, MANUAL_MIN, MIN_THRESHOLD } from "@/hooks/useKeyTester";
import type { KeyboardLockStatus } from "@/hooks/useKeyTester";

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
  onToggle: () => void;
  onReset: () => void;
  onDoubleTap: () => void;
  onFullscreen: () => void;
  advancedOpen: boolean;
  lockStatus: KeyboardLockStatus;
  advancedView: boolean;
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
  onToggle,
  onReset,
  onDoubleTap,
  onFullscreen,
  advancedOpen,
  lockStatus,
  advancedView,
  onToggleView,
  manualThreshold,
  autoThreshold,
  onToggleAdvanced,
  onManualMode,
  onManualThreshold,
}: ControlsProps) {
  return (
    <div className="rounded-[16px] border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.03)] p-4 md:p-5">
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
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <div className="mono text-[12px] font-medium text-zinc-700">
              {untestedCount} / {totalKeys} untested
            </div>
            <div className="mt-1 h-1.5 w-[140px] rounded-full bg-zinc-100 overflow-hidden border border-zinc-200">
              <div
                className="h-full bg-zinc-900 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      {advancedView && advancedOpen && (
        <div className="mt-3 pt-3 border-t border-zinc-200 space-y-3">
          <div className="flex items-center justify-between">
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
          <div className="flex items-center gap-3 rounded-xl bg-zinc-50 border border-zinc-200 p-3">
            <span className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
              Threshold
            </span>
            <input
              type="range"
              min={MANUAL_MIN}
              max={MANUAL_MAX}
              value={manualThreshold}
              onChange={(event) => onManualThreshold(Number(event.target.value))}
              aria-label="Manual chatter threshold in milliseconds"
              className="w-[112px] flex-1"
            />
            <span
              className={`mono text-[12px] font-medium border rounded-full px-2.5 py-1 ${
                manualMode
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "bg-white text-zinc-600 border-zinc-200"
              }`}
            >
              {manualThreshold} ms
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

      <div
        className={`mt-4 flex-wrap gap-2 text-[11.5px] leading-[1.4] text-zinc-500 ${
          advancedView ? "flex" : "hidden"
        }`}
      >
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${
            lockStatus === "active"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : lockStatus === "inactive"
                ? "bg-zinc-50 border-zinc-200 text-zinc-600"
                : "bg-amber-50 border-amber-200 text-amber-800"
          }`}
        >
          {lockStatus === "active" &&
            "Keyboard lock on • Win key and shortcuts captured"}
          {lockStatus === "inactive" &&
            "Enter fullscreen to capture Win key and shortcuts"}
          {lockStatus === "denied" &&
            "Keyboard lock denied by browser • Win key may trigger"}
          {lockStatus === "unsupported" &&
            "Keyboard lock unavailable in this browser • Win key and shortcuts will trigger"}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />{" "}
          {manualMode ? "Manual" : "Auto"} threshold: {activeThreshold}ms
        </span>
        {doubleTapMode && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 border border-violet-600 px-2.5 py-1 text-white animate-pulse">
            <span className="h-1.5 w-1.5 rounded-full bg-white" /> DOUBLE-TAP
            CALIBRATION
          </span>
        )}
      </div>
    </div>
  );
}