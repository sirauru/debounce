import type { CSSProperties, RefObject } from "react";
import type { KeyboardLayout, KeyState, KeyStats } from "@/types/keyboard";
import BoardDots from "@/components/BoardDots";
import Keycap, { KEY_GAP } from "@/components/Keycap";

interface KeyboardBoardProps {
  boardRef: RefObject<HTMLDivElement | null>;
  layout: KeyboardLayout;
  units: number;
  isFullscreen: boolean;
  onToggleTest: () => void;
  onToggleFullscreen: () => void;
  onExit: () => void;
  running: boolean;
  heldCount: number;
  maxHeld: number;
  stats: Record<string, KeyStats>;
  getKeyState: (code: string) => KeyState;
  onSelect: (code: string) => void;
}

export default function KeyboardBoard({
  boardRef,
  layout,
  units,
  isFullscreen,
  onToggleTest,
  onToggleFullscreen,
  onExit,
  running,
  heldCount,
  maxHeld,
  stats,
  getKeyState,
  onSelect,
}: KeyboardBoardProps) {
  /*
   * Key size comes from the board width. In fullscreen the screen height
   * limits it too, so every row fits without scrolling. 220px covers the
   * board header, legend and padding.
   */
  const byWidth = `calc((100cqw - ${(units - 1) * KEY_GAP}px) / ${units})`;
  const byHeight = `calc((100vh - ${220 + (layout.length - 1) * KEY_GAP}px) / ${layout.length})`;
  const keySize = isFullscreen
    ? `clamp(26px, min(${byWidth}, ${byHeight}), 120px)`
    : `clamp(26px, ${byWidth}, 72px)`;
  return (
    <div
      ref={boardRef}
      className={`flex flex-col overflow-hidden border border-zinc-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_rgba(0,0,0,0.06)] ${
        isFullscreen ? "h-full rounded-none border-0" : "rounded-[20px]"
      }`}
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100 bg-[#fcfcfb]">
        <div className="flex items-center gap-2">
          <BoardDots
            running={running}
            isFullscreen={isFullscreen}
            onToggleTest={onToggleTest}
            onToggleFullscreen={onToggleFullscreen}
            onExit={onExit}
          />
          <span className="ml-3 mono text-[11px] tracking-wide text-zinc-400 uppercase">
            Keyboard • {running ? "Listening" : "Stopped"}
          </span>
        </div>
        <div className="flex items-center gap-2 mono text-[10px] text-zinc-400">
          {isFullscreen && (
            <>
              <span>Red dot: exit • Yellow: stop test</span>
              <span className="h-3 w-px bg-zinc-200" />
            </>
          )}
          <span>Held: {heldCount}</span>
          <span className="h-3 w-px bg-zinc-200" />
          <span>Max: {maxHeld}</span>
        </div>
      </div>

      <div
        className={`p-3 md:p-5 overflow-x-auto overflow-y-hidden [scrollbar-width:thin] [container-type:inline-size] ${
          isFullscreen ? "flex flex-1 flex-col justify-center" : ""
        }`}
      >
        <div
          className="mx-auto flex w-fit flex-col gap-[6px]"
          style={
            {
              "--u": keySize,
            } as CSSProperties
          }
        >
          {layout.map((row, rowIndex) => (
            <div key={rowIndex} className="flex gap-[6px]">
              {row.map((def) => (
                <Keycap
                  key={def.code}
                  def={def}
                  state={getKeyState(def.code)}
                  count={stats[def.code]?.count ?? 0}
                  onSelect={onSelect}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-200 flex flex-wrap gap-4 text-[11px]">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-[4px] bg-zinc-100 border border-zinc-200" />{" "}
          Not tested
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-[4px] bg-white border border-zinc-900/15 flex items-center justify-center text-[8px]">
            ✓
          </span>{" "}
          Works
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-[4px] bg-zinc-900" /> Pressing
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-[4px] bg-amber-50 border border-amber-300 flex items-center justify-center text-[8px] text-amber-700">
            !
          </span>{" "}
          Check this key
        </span>
      </div>
    </div>
  );
}