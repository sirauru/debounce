import Link from "next/link";

const TITLE_CLASS =
  "text-[20px] font-semibold tracking-[-0.02em] leading-none";

interface HeaderProps {
  isHome?: boolean;
}

export default function Header({ isHome = true }: HeaderProps) {
  return (
    <header className="sticky top-[var(--safe-area-inset-top,0px)] z-30 backdrop-blur-xl bg-[#fafaf9]/80 border-b border-zinc-200">
      <div className="max-w-[1680px] mx-auto px-4 md:px-8 h-[64px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 shrink-0 rounded-[9px] bg-zinc-900 text-white grid place-items-center font-semibold text-[18px] leading-none tracking-tight">
              D
            </div>
            <div className="flex flex-col gap-1">
              {isHome ? (
                <h1 className={TITLE_CLASS}>Debounce</h1>
              ) : (
                <p className={TITLE_CLASS}>
                  <Link href="/">Debounce</Link>
                </p>
              )}
              <span className="text-[10px] font-medium leading-none tracking-[0.14em] text-zinc-500 uppercase">
                Keyboard Tester
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}