import type { ChatterEntry } from "@/hooks/useKeyTester";
import type { DoubleTapStats } from "@/types/keyboard";
import {
  CALIBRATION_TAPS,
  MANUAL_MAX,
  MANUAL_MIN,
  MIN_THRESHOLD,
} from "@/hooks/useKeyTester";

interface ChatterReportProps {
  manualMode: boolean;
  manualThreshold: number;
  autoThreshold: number;
  activeThreshold: number;
  fastestTap: number | null;
  recentGaps: number[];
  isCalibrating: boolean;
  calibrationTaps: number;
  doubleTapMode: boolean;
  doubleTapSamples: number[];
  doubleTapStats: DoubleTapStats;
  advancedOpen: boolean;
  chatterKeys: ChatterEntry[];
  onManualMode: (value: boolean) => void;
  onManualThreshold: (value: number) => void;
  onToggleAdvanced: () => void;
}

export default function ChatterReport({
  manualMode,
  manualThreshold,
  autoThreshold,
  activeThreshold,
  fastestTap,
  recentGaps,
  isCalibrating,
  calibrationTaps,
  doubleTapMode,
  doubleTapSamples,
  doubleTapStats,
  advancedOpen,
  chatterKeys,
  onManualMode,
  onManualThreshold,
  onToggleAdvanced,
}: ChatterReportProps) {
  return (
    <div className="rounded-[16px] border border-zinc-200 bg-white shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[12px] font-semibold tracking-wide uppercase text-zinc-500">
          Chatter Report
        </h3>
        <div className="flex items-center gap-2">
          {doubleTapMode ? (
            <span className="mono text-[10px] px-2 py-0.5 rounded-full bg-violet-600 text-white border border-violet-600 animate-pulse">
              DOUBLE-TAP ACTIVE
            </span>
          ) : (
            <span className="mono text-[10px] px-2 py-0.5 rounded-full bg-zinc-100 border border-zinc-200">
              Auto-repeat ignored
            </span>
          )}
          <span
            className={`mono text-[10px] px-2 py-0.5 rounded-full border ${
              manualMode
                ? "bg-zinc-900 text-white border-zinc-900"
                : doubleTapMode
                  ? "bg-violet-50 text-violet-800 border-violet-200"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
            }`}
          >
            {doubleTapMode ? "Calibrating" : manualMode ? "Manual" : "Auto"}
          </span>
        </div>
      </div>

      {doubleTapMode && (
        <div className="mb-3 rounded-[12px] border border-violet-200 bg-violet-50 px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-violet-600 animate-pulse" />
            <span className="text-[12px] font-medium text-violet-900">
              Double-tap calibration active — chatter detection paused
            </span>
          </div>
          <div className="mt-1.5 mono text-[11px] text-violet-800 leading-relaxed">
            {doubleTapStats.count > 0 ? (
              <span>
                Last interval:{" "}
                <span className="font-semibold">{doubleTapStats.last}ms</span> |
                Fastest:{" "}
                <span className="font-semibold">{doubleTapStats.fastest}ms</span>{" "}
                | Average:{" "}
                <span className="font-semibold">
                  {Math.round(doubleTapStats.avg ?? 0)}ms
                </span>{" "}
                · {doubleTapStats.count} samples
              </span>
            ) : (
              <span>
                Tap same key rapidly to measure your speed. This sets your auto
                threshold.
              </span>
            )}
          </div>
          {doubleTapSamples.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {doubleTapSamples.slice(-8).map((sample, index) => (
                <span
                  key={index}
                  className="mono text-[10px] px-1.5 py-0.5 rounded-full bg-white border border-violet-200 text-violet-700"
                >
                  {sample}ms
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="rounded-[12px] border border-zinc-200 bg-[#fcfcfb] p-3 mb-3">
        <div className="flex items-center gap-2 mb-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium border ${
              manualMode
                ? "bg-zinc-100 border-zinc-200 text-zinc-600"
                : "bg-emerald-50 border-emerald-200 text-emerald-800"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                manualMode ? "bg-zinc-400" : "bg-emerald-500 animate-pulse"
              }`}
            />
            {manualMode ? "Manual" : isCalibrating ? "Auto (learning...)" : "Auto"}
          </span>
          {isCalibrating && !manualMode && (
            <span className="mono text-[10px] text-zinc-500 border border-zinc-200 bg-white rounded-full px-2 py-0.5">
              {calibrationTaps}/{CALIBRATION_TAPS} taps to calibrate
            </span>
          )}
          {doubleTapMode && (
            <span className="mono text-[10px] text-violet-700 border border-violet-200 bg-violet-50 rounded-full px-2 py-0.5">
              Feeding from double-tap
            </span>
          )}
        </div>

        <div className="mono text-[12px] leading-[1.4] text-zinc-700">
          {manualMode ? (
            <span>
              Chatter threshold:{" "}
              <span className="font-semibold">{manualThreshold}ms manual</span>{" "}
              · Auto would be {autoThreshold}ms
            </span>
          ) : fastestTap === null ? (
            <span>
              {doubleTapMode
                ? "Calibrating via double-tap"
                : "Tap any key twice quickly to calibrate"}{" "}
              · Threshold:{" "}
              <span className="font-semibold">{autoThreshold}ms auto</span>
            </span>
          ) : (
            <span>
              Your fastest tap: <span className="font-semibold">{fastestTap}ms</span>{" "}
              · Chatter threshold:{" "}
              <span className="font-semibold">{autoThreshold}ms auto</span>{" "}
              <span className="text-zinc-400">
                ({fastestTap} × 0.5 → {autoThreshold})
              </span>
            </span>
          )}
        </div>

        {fastestTap !== null && !manualMode && (
          <div className="mt-2 text-[11px] text-zinc-500 leading-relaxed">
            Last intentional gaps: {recentGaps.slice(-3).join("ms, ")}ms · Min{" "}
            {MIN_THRESHOLD}ms
          </div>
        )}

        <div className="mt-2 flex items-center justify-between">
          <div className="text-[11px] text-zinc-500">
            Tip: Enable double-tap mode to measure precisely, or tap same key 3× to help auto-calibrate
          </div>
          <button
            onClick={onToggleAdvanced}
            aria-expanded={advancedOpen}
            className="text-[11px] font-medium text-zinc-700 hover:text-zinc-900 underline underline-offset-4 decoration-zinc-300 hover:decoration-zinc-700"
          >
            Advanced → manual threshold
          </button>
        </div>

        {advancedOpen && (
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
              fastestTap × 0.5). Intentional taps are gaps &gt;50ms. Chatter is
              gaps &lt; {activeThreshold}ms.
            </div>
          </div>
        )}
      </div>

      {doubleTapMode ? (
        <div className="rounded-xl border border-dashed border-violet-200 bg-violet-50/50 p-6 text-center">
          <div className="h-8 w-8 rounded-full bg-violet-600 text-white border border-violet-600 mx-auto grid place-items-center mb-2 text-[14px] animate-pulse">
            ◍
          </div>
          <div className="text-[13px] font-medium text-violet-900">
            Calibration mode — chatter paused
          </div>
          <div className="text-[11.5px] text-violet-700/80 mt-1 max-w-[32ch] mx-auto">
            Keep tapping the same key as fast as you can. Your speed will set
            the auto chatter threshold when you exit this mode.
          </div>
        </div>
      ) : chatterKeys.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-6 text-center">
          <div className="h-8 w-8 rounded-full bg-white border border-zinc-200 mx-auto grid place-items-center mb-2 text-zinc-400">
            ✓
          </div>
          <div className="text-[13px] font-medium text-zinc-700">
            No chatter detected
          </div>
          <div className="text-[11.5px] text-zinc-500 mt-1 max-w-[28ch] mx-auto">
            Press keys repeatedly. Short gaps under {activeThreshold}ms will
            appear here with shortest gap.
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2 max-h-[220px] overflow-auto pr-1">
          {chatterKeys.map((entry) => (
            <div
              key={entry.code}
              className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2.5"
            >
              <div>
                <div className="mono text-[12px] font-medium text-amber-900">
                  {entry.code}
                </div>
                <div className="text-[11px] text-amber-800/70">
                  {entry.chatterCount} suspect • last gaps:{" "}
                  {entry.gaps.slice(-3).join("ms, ")}ms
                </div>
              </div>
              <div className="text-right">
                <div className="mono text-[12px] font-medium text-amber-900">
                  {entry.shortestGap}ms
                </div>
                <div className="text-[10px] uppercase tracking-wide text-amber-700">
                  shortest
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}