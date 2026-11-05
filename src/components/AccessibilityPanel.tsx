interface AccessibilityPanelProps {
  announcement: string;
}

export default function AccessibilityPanel({
  announcement,
}: AccessibilityPanelProps) {
  return (
    <div className="rounded-[16px] border border-zinc-200 bg-zinc-900 text-zinc-100 shadow-sm p-4">
      <h3 className="text-[11px] font-semibold tracking-wide uppercase text-zinc-400 mb-3">
        Accessibility &amp; Shortcuts
      </h3>
      <div className="space-y-3">
        <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3">
          <div className="text-[11px] uppercase tracking-wide text-zinc-400">
            Aria-live
          </div>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="mono text-[12px] mt-1 min-h-[18px]"
          >
            {announcement}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="flex items-center gap-2">
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 mono text-[10px]">
              Esc
            </kbd>{" "}
            Stop test / exit trap
          </div>
          <div className="flex items-center gap-2">
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 mono text-[10px]">
              R
            </kbd>{" "}
            Hint to reset
          </div>
          <div className="flex items-center gap-2">
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 mono text-[10px]">
              Tab
            </kbd>{" "}
            Navigate controls
          </div>
          <div className="flex items-center gap-2">
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10 mono text-[10px]">
              Space
            </kbd>{" "}
            Activate buttons
          </div>
        </div>
        <ul className="text-[11.5px] leading-relaxed text-zinc-400 list-disc pl-4 space-y-1">
          <li>Opt-in capture: keys only intercepted after Start Test.</li>
          <li>Not color-only: pressed/flagged have icons + borders.</li>
          <li>Reduced-motion respects OS setting.</li>
          <li>Keyboard-only usable with visible focus rings.</li>
        </ul>
      </div>
    </div>
  );
}