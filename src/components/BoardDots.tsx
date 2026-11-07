import type { ReactNode } from "react";

interface BoardDotsProps {
  running: boolean;
  isFullscreen: boolean;
  onToggleTest: () => void;
  onToggleFullscreen: () => void;
  onExit: () => void;
}

interface DotProps {
  label: string;
  /* Full class names, so Tailwind can find them. */
  activeClass: string;
  hoverClass: string;
  colored: boolean;
  onClick: () => void;
  children: ReactNode;
}

/*
 * DOCU: One round control with an instant tooltip. The tooltip has no
 * transition and no delay. It opens on hover and on keyboard focus.
 * @param {string} label - Tooltip and screen reader text
 * @param {string} activeClass - Background class when always colored
 * @param {string} hoverClass - Background class when the group is hovered
 * @param {boolean} colored - True in fullscreen, where the dots stay colored
 * @param {function} onClick - Click handler
 */
function Dot({
  label,
  activeClass,
  hoverClass,
  colored,
  onClick,
  children,
}: DotProps) {
  return (
    <button
      type="button"
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      aria-label={label}
      className={`group/dot relative grid h-4 w-4 place-items-center rounded-full border border-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1 ${
        colored ? activeClass : `bg-zinc-200 ${hoverClass}`
      }`}
    >
      <span className="text-black/60 opacity-0 group-hover:opacity-100">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-full z-20 mt-2.5 hidden whitespace-nowrap rounded-lg bg-zinc-900 px-2.5 py-1.5 text-[11px] font-medium leading-none text-white shadow-lg group-hover/dot:block group-focus-visible/dot:block"
      >
        <span className="absolute -top-1 left-[5px] h-2 w-2 rotate-45 bg-zinc-900" />
        {label}
      </span>
    </button>
  );
}

/*
 * DOCU: Three round controls in the board header. Red stops the test and
 * leaves fullscreen, yellow starts or stops the test, green toggles fullscreen.
 * Always colored in fullscreen. Gray in normal view, colored on hover.
 * @param {boolean} running - True while the test is running
 * @param {boolean} isFullscreen - True while the board is fullscreen
 * @param {function} onToggleTest - Starts or stops the test
 * @param {function} onToggleFullscreen - Enters or exits fullscreen
 * @param {function} onExit - Stops the test and exits fullscreen
 */
export default function BoardDots({
  running,
  isFullscreen,
  onToggleTest,
  onToggleFullscreen,
  onExit,
}: BoardDotsProps) {
  return (
    <div className="group flex gap-2">
      <Dot
        label="Stop test and exit fullscreen"
        activeClass="bg-red-400"
        hoverClass="group-hover:bg-red-400"
        colored={isFullscreen}
        onClick={onExit}
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
          <path
            d="M2 2L6 6M6 2L2 6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </Dot>
      <Dot
        label={running ? "Stop test" : "Start test"}
        activeClass="bg-amber-400"
        hoverClass="group-hover:bg-amber-400"
        colored={isFullscreen}
        onClick={onToggleTest}
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
          {running ? (
            <path
              d="M2.75 2V6M5.25 2V6"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          ) : (
            <path d="M2.75 1.75L6.25 4L2.75 6.25Z" fill="currentColor" />
          )}
        </svg>
      </Dot>
      <Dot
        label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        activeClass="bg-emerald-400"
        hoverClass="group-hover:bg-emerald-400"
        colored={isFullscreen}
        onClick={onToggleFullscreen}
      >
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
          <path
            d={
              isFullscreen
                ? "M1.5 3H3V1.5M6.5 5H5V6.5"
                : "M3 1.5H1.5V3M5 6.5H6.5V5"
            }
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Dot>
    </div>
  );
}