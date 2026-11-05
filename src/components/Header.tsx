export default function Header() {
  return (
    <header className="sticky top-[var(--safe-area-inset-top,0px)] z-30 backdrop-blur-xl bg-[#fafaf9]/80 border-b border-zinc-200">
      <div className="max-w-[1680px] mx-auto px-4 md:px-8 h-[64px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="flex items-baseline gap-3">
            <div className="h-7 w-7 rounded-[8px] bg-zinc-900 text-white grid place-items-center font-semibold text-[13px] tracking-tight">
              D
            </div>
            <h1 className="text-[20px] font-semibold tracking-[-0.02em] leading-none">
              Debounce
            </h1>
            <span className="hidden sm:inline text-[13px] font-medium text-zinc-500 tracking-wide uppercase">
              Keyboard Tester
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-2 pl-5 border-l border-zinc-200">
            <p className="text-[13px] text-zinc-500 leading-[1.2] max-w-[360px]">
              Check every switch in real time. No install, no account. Works
              offline in your browser.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="mono text-[11px] tracking-widest font-medium text-zinc-600">
              ANSI • NO BACKEND • A11Y READY
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}