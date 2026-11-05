"use client";

import AccessibilityPanel from "@/components/AccessibilityPanel";
import ChatterReport from "@/components/ChatterReport";
import Controls from "@/components/Controls";
import Header from "@/components/Header";
import KeyboardBoard from "@/components/KeyboardBoard";
import KeystrokeHistory from "@/components/KeystrokeHistory";
import LiveStats from "@/components/LiveStats";
import { ANSI_75 } from "@/data/layouts/ansi75";
import { useKeyTester } from "@/hooks/useKeyTester";

export default function KeyboardTester() {
  const tester = useKeyTester(ANSI_75);

  return (
    <div className="min-h-screen bg-[#fafaf9] text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
      <div
        style={{
          paddingTop: "var(--safe-area-inset-top, 0px)",
          boxSizing: "border-box",
        }}
        className="min-h-screen"
      >
        <Header />

        <main className="max-w-[1680px] mx-auto px-3 md:px-8 py-5 md:py-7 grid grid-cols-1 lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.85fr)] gap-5 items-start">
          <div className="flex flex-col gap-4 min-w-0">
            <Controls
              running={tester.running}
              isFullscreen={tester.isFullscreen}
              untestedCount={tester.untestedCount}
              totalKeys={tester.totalKeys}
              progress={tester.progress}
              activeThreshold={tester.activeThreshold}
              manualMode={tester.manualMode}
              onToggle={tester.toggleTest}
              onReset={tester.resetTest}
              onSimulate={tester.simulateChatter}
              onFullscreen={tester.toggleFullscreen}
              doubleTapMode={tester.doubleTapMode}
              doubleTapStats={tester.doubleTapStats}
              onDoubleTap={tester.toggleDoubleTap}
            />

            <KeyboardBoard
              boardRef={tester.boardRef}
              layout={ANSI_75}
              running={tester.running}
              heldCount={tester.held.size}
              maxHeld={tester.maxHeld}
              stats={tester.stats}
              getKeyState={tester.getKeyState}
              onSelect={tester.setSelectedKey}
            />

            <div className="rounded-xl border border-dashed border-zinc-300 bg-[#fbfaf9] p-3 text-[12px] text-zinc-500 leading-relaxed">
              <span className="font-medium text-zinc-700">
                Known limitations:
              </span>{" "}
              Fn key is usually not visible to the browser. Keyboard firmware or
              OS debouncing (Windows Filter Keys) can hide chatter before it
              reaches the page. A flagged key is a hint, not proof of a failing
              switch — repeat the test before drawing conclusions.
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <LiveStats
              maxHeld={tester.maxHeld}
              chatterCount={tester.chatterKeys.length}
              activeThreshold={tester.activeThreshold}
              manualMode={tester.manualMode}
              lastKey={tester.lastKey}
              selectedCount={tester.selectedStats?.count ?? null}
              held={Array.from(tester.held)}
            />

            <ChatterReport
              manualMode={tester.manualMode}
              manualThreshold={tester.manualThreshold}
              autoThreshold={tester.autoThreshold}
              activeThreshold={tester.activeThreshold}
              fastestTap={tester.fastestTap}
              recentGaps={tester.recentGaps}
              isCalibrating={tester.isCalibrating}
              calibrationTaps={tester.calibrationTaps}
              doubleTapMode={tester.doubleTapMode}
              doubleTapSamples={tester.doubleTapSamples}
              doubleTapStats={tester.doubleTapStats}
              advancedOpen={tester.advancedOpen}
              chatterKeys={tester.chatterKeys}
              onManualMode={tester.setManualMode}
              onManualThreshold={tester.setManualThreshold}
              onToggleAdvanced={() => tester.setAdvancedOpen((open) => !open)}
            />

            <KeystrokeHistory
              log={tester.log}
              selectedKey={tester.selectedKey}
              selectedStats={tester.selectedStats}
              activeThreshold={tester.activeThreshold}
              onClear={tester.clearLog}
            />

            <AccessibilityPanel announcement={tester.announcement} />

            <footer className="px-1 py-2 text-[11px] text-zinc-400 leading-relaxed">
              Debounce v0.1 • Built for mechanical keeb builders • No data
              leaves your device.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}