"use client";

import { useState } from "react";
import FooterLinks from "@/components/FooterLinks";

import ChatterReport from "@/components/ChatterReport";
import Controls from "@/components/Controls";
import Header from "@/components/Header";
import KeyboardBoard from "@/components/KeyboardBoard";
import KeystrokeHistory from "@/components/KeystrokeHistory";
import LiveStats from "@/components/LiveStats";
import LockToast from "@/components/LockToast";
import TouchToast from "@/components/TouchToast";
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
   * DOCU: Switches the layout and resets the test.
   * @param {string} id - Layout id from the picker
   */
  const changeLayout = (id: string) => {
    setLayoutId(id);
    tester.resetTest();
  };

  const exitTest = async () => {
    if (tester.running) tester.toggleTest();
    if (tester.isFullscreen) await tester.toggleFullscreen();
  };
  const [advancedView, setAdvancedView] = useState(false);

  return (
    <div className="min-h-dvh bg-[#fafaf9] text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
      <div className="box-border min-h-dvh pt-[var(--safe-area-inset-top,0px)]">
        <Header />
        <div className="fixed right-4 bottom-[calc(var(--safe-area-inset-bottom,0px)+1rem)] z-50 flex flex-col items-end gap-3">
          <TouchToast />
          <LockToast status={tester.lockStatus} running={tester.running} />
        </div>

        <main
          className={`mx-auto px-3 md:px-8 py-5 md:py-7 grid grid-cols-1 gap-5 items-start ${
            advancedView
              ? "max-w-[1680px] xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.85fr)]"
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
          </div>
        </main>

        <footer className="px-4 pb-10 pt-2 text-center text-[11px] leading-relaxed text-zinc-400">
          <p>
            Debounce v0.1 • Built for mechanical keeb builders
          </p>
          <FooterLinks className="mt-1.5" />
        </footer>
      </div>
    </div>
  );
}