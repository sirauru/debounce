"use client";

import { useState } from "react";

import ChatterReport from "@/components/ChatterReport";
import Controls from "@/components/Controls";
import Header from "@/components/Header";
import KeyboardBoard from "@/components/KeyboardBoard";
import KeystrokeHistory from "@/components/KeystrokeHistory";
import LiveStats from "@/components/LiveStats";
import ResultBanner from "@/components/ResultBanner";
import { ANSI_75 } from "@/data/layouts/ansi75";
import { useKeyTester } from "@/hooks/useKeyTester";

export default function KeyboardTester() {
  const tester = useKeyTester(ANSI_75);
  const [advancedView, setAdvancedView] = useState(false);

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

        <main
          className={`max-w-[1680px] mx-auto px-3 md:px-8 py-5 md:py-7 grid grid-cols-1 gap-5 items-start ${
            advancedView
              ? "lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.85fr)]"
              : "max-w-[1200px]"
          }`}
        >
          <div className="flex flex-col gap-4 min-w-0">
            <ResultBanner
              running={tester.running}
              untestedCount={tester.untestedCount}
              totalKeys={tester.totalKeys}
              chatterKeys={tester.chatterKeys}
            />

            <div aria-live="polite" aria-atomic="true" className="sr-only">
              {tester.announcement}
            </div>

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
              onFullscreen={tester.toggleFullscreen}
              doubleTapMode={tester.doubleTapMode}
              doubleTapStats={tester.doubleTapStats}
              onDoubleTap={tester.toggleDoubleTap}
              doubleTapSaved={tester.doubleTapSaved}
              advancedOpen={tester.advancedOpen}
              lockStatus={tester.lockStatus}
              advancedView={advancedView}
              onToggleView={() => setAdvancedView((open) => !open)}
              manualThreshold={tester.manualThreshold}
              autoThreshold={tester.autoThreshold}
              onToggleAdvanced={() => tester.setAdvancedOpen((open) => !open)}
              onManualMode={tester.setManualMode}
              onManualThreshold={tester.setManualThreshold}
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

            <p className="px-1 text-[12px] text-zinc-500 leading-relaxed">
              A key not showing? Fn is usually invisible to the browser. The
              Win key and shortcuts like Ctrl+W may be taken by the computer
              first. Fullscreen helps in Chrome and Edge. Some keyboards and
              Windows Filter Keys can also hide double-typing. A flagged key is
              a hint, not proof of a broken switch, so test it again.
            </p>

          </div>

          <div className={`flex-col gap-4 ${advancedView ? "flex" : "hidden"}`}>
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
              chatterKeys={tester.chatterKeys}
            />

            <KeystrokeHistory
              log={tester.log}
              selectedKey={tester.selectedKey}
              selectedStats={tester.selectedStats}
              activeThreshold={tester.activeThreshold}
              onClear={tester.clearLog}
            />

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