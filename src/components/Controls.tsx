import type { DoubleTapStats } from "@/types/keyboard";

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
  onToggle: () => void;
  onReset: () => void;
  onSimulate: () => void;
  onDoubleTap: () => void;
  onFullscreen: () => void;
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
  onToggle,
  onReset,
  onSimulate,
  onDoubleTap,
  onFullscreen,
}: ControlsProps) {
  return (
    <div className="rounded-[16px] border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_rgba(0,0,0,0.03)] p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={onToggle}
          className={`inline-flex h-10 items-center justify-center rounded-full px-5 text-[13.5px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 ${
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
          className="inline-flex h-10 items-center rounded-full border border-zinc-200 bg-white px-4 text-[13px] font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
        >
          Reset
        </button>
        <button
          onClick={onSimulate}
          className="inline-flex h-8 items-center rounded-full bg-amber-50 border border-amber-200 px-3 text-[11.5px] font-medium text-amber-800 hover:bg-amber-100"
        >
          Simulate chatter
        </button>
        <div
          className={`flex items-center gap-2.5 rounded-full border px-3 py-1.5 transition-all ${
            doubleTapMode
              ? "bg-violet-50 border-violet-300 shadow-sm"
              : "bg-white border-zinc-200"
          }`}
        >
          <span
            className={`text-[11.5px] font-medium tracking-tight ${
              doubleTapMode ? "text-violet-900" : "text-zinc-700"
            }`}
          >
            {doubleTapMode ? "Calibrating double-tap..." : "Double-tap mode"}
          </span>
          <button
            role="switch"
            aria-checked={doubleTapMode}
            aria-label="Double-tap mode"
            onClick={onDoubleTap}
            className={`relative inline-flex h-[22px] w-[40px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 ${
              doubleTapMode ? "bg-violet-600" : "bg-zinc-200"
            }`}
          >
            <span
              className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm ring-0 transition-transform ${
                doubleTapMode ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
        <button
          onClick={onFullscreen}
          className="inline-flex h-8 items-center rounded-full border border-zinc-200 bg-white px-3 text-[11.5px] font-medium hover:bg-zinc-50"
        >
          {isFullscreen ? "⛶ Exit Fullscreen" : "⛶ Fullscreen"}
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

      <div className="mt-4 flex flex-wrap gap-2 text-[11.5px] leading-[1.4] text-zinc-500">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-50 border border-zinc-200 px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" /> Blocks F5,
          Tab, Backspace, Alt+← while testing
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-50 border border-zinc-200 px-2.5 py-1">
          Fn invisible to browser • OS-reserved combos (Ctrl+W, Alt+F4, Win)
          can&apos;t be captured
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />{" "}
          Auto threshold: {activeThreshold}ms {manualMode ? "(manual)" : "(auto)"}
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