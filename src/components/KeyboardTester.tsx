"use client";

import { useState } from "react";

import ChatterReport from "@/components/ChatterReport";
import Controls from "@/components/Controls";
import Header from "@/components/Header";
import KeyboardBoard from "@/components/KeyboardBoard";
import KeystrokeHistory from "@/components/KeystrokeHistory";
import LiveStats from "@/components/LiveStats";
import LockToast from "@/components/LockToast";
import {
  DEFAULT_LAYOUT_ID,
  getLayoutOption,
  LAYOUT_OPTIONS,
} from "@/data/layouts";
import { useKeyTester } from "@/hooks/useKeyTester";

export default function KeyboardTester() {
  const [layoutId, setLayoutId] = useState(DEFAULT_LAYOUT_ID);
  const layoutOption = getLayoutOption(layoutId);
  const tester = useKeyTester(layoutOption.layout);

  /*
   * DOCU: Switches the keyboard size and clears the test. Keys from the old
   * layout would otherwise count as tested on the new one.
   * @param {string} id - Layout id from the picker
   */
  const changeLayout = (id: string) => {
    setLayoutId(id);
    tester.resetTest();
  };

  /*
   * DOCU: Stops the test and leaves fullscreen. Used by the red dot, since
   * keys are captured during a test and cannot be used to get out.
   */
  const exitTest = async () => {
    if (tester.running) tester.toggleTest();
    if (tester.isFullscreen) await tester.toggleFullscreen();
  };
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
        <LockToast status={tester.lockStatus} running={tester.running} />

        <main
          className={`mx-auto px-3 md:px-8 py-5 md:py-7 grid grid-cols-1 gap-5 items-start ${
            advancedView
              ? "max-w-[1680px] lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.85fr)]"
              : "max-w-[1060px]"
          }`}
        >
          <div className="flex flex-col gap-4 min-w-0">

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
              chatterKeys={tester.chatterKeys}
              doubleTapSaved={tester.doubleTapSaved}
              advancedOpen={tester.advancedOpen}
              advancedView={advancedView}
              layoutOptions={LAYOUT_OPTIONS}
              layoutId={layoutId}
              onLayoutChange={changeLayout}
              onToggleView={() => setAdvancedView((open) => !open)}
              manualThreshold={tester.manualThreshold}
              autoThreshold={tester.autoThreshold}
              onToggleAdvanced={() => tester.setAdvancedOpen((open) => !open)}
              onManualMode={tester.setManualMode}
              onManualThreshold={tester.setManualThreshold}
            />

            <KeyboardBoard
              boardRef={tester.boardRef}
              layout={layoutOption.layout}
              units={layoutOption.units}
              isFullscreen={tester.isFullscreen}
              onToggleTest={tester.toggleTest}
              onToggleFullscreen={tester.toggleFullscreen}
              onExit={exitTest}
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