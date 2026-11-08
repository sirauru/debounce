import type { ChatterEntry } from "@/hooks/useKeyTester";
import { CALIBRATION_TAPS, MIN_THRESHOLD } from "@/hooks/useKeyTester";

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
  chatterKeys: ChatterEntry[];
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
  chatterKeys,
}: ChatterReportProps) {
  return (
    <section className="rounded-[16px] border border-zinc-200 bg-white shadow-sm p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="text-[12px] font-semibold tracking-wide uppercase text-zinc-500">
          Double-typing Report
        </h2>
        <div className="flex items-center gap-2">
          {doubleTapMode ? (
            <>
              <span className="mono text-[10px] px-2 py-0.5 rounded-full bg-violet-600 text-white border border-violet-600 animate-pulse">
                DOUBLE-TAP ACTIVE
              </span>
              <span className="mono text-[10px] px-2 py-0.5 rounded-full border bg-violet-50 text-violet-800 border-violet-200">
                Calibrating
              </span>
            </>
          ) : (
            <span
              className={`mono text-[10px] px-2 py-0.5 rounded-full border ${
                manualMode
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200"
              }`}
            >
              {manualMode ? "Manual" : "Auto"} threshold: {activeThreshold}ms
            </span>
          )}
        </div>
      </div>

      <div className="rounded-[12px] border border-zinc-200 bg-[#fcfcfb] p-3 mb-3">
        <div className="flex flex-wrap items-center gap-2 mb-2">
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
              Your fastest tap:{" "}
              <span className="font-semibold">{fastestTap}ms</span> · Chatter
              threshold:{" "}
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
            Tip: Enable double-tap mode to measure precisely, or tap same key 3×
            to help auto-calibrate
          </div>
        </div>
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
            No double-typing detected
          </div>
          <div className="text-[11.5px] text-zinc-500 mt-1 max-w-[28ch] mx-auto">
            Press keys repeatedly. Short gaps under {activeThreshold}ms will
            appear here with shortest gap.
          </div>
        </div>
      ) : (
        <ul className="flex flex-col gap-2 max-h-[220px] overflow-auto pr-1">
          {chatterKeys.map((entry) => (
            <li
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
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}