"use client";

import { useState } from "react";
import type { KeyboardLockStatus } from "@/hooks/useKeyTester";

interface LockToastProps {
  status: KeyboardLockStatus;
  running: boolean;
}

const MESSAGES: Partial<
  Record<KeyboardLockStatus, { title: string; body: string }>
> = {
  unsupported: {
    title: "Keyboard lock unavailable",
    body: "This browser cannot capture the Win key, PrtSc or shortcuts like Ctrl+W. They will still trigger while testing. Chrome or Edge in fullscreen can capture most of them.",
  },
  denied: {
    title: "Keyboard lock denied",
    body: "The browser refused to lock the keyboard. The Win key, PrtSc and shortcuts may still trigger.",
  },
};

/*
 * DOCU: Dismissible warning for browsers that cannot lock the keyboard.
 * Shows for "unsupported" only while a test runs, and for "denied" right away.
 * Stays until the X is clicked, then stays hidden for that status.
 * @param {KeyboardLockStatus} status - Keyboard lock status from the tester
 * @param {boolean} running - True while the test is running
 */
export default function LockToast({ status, running }: LockToastProps) {
  const [dismissed, setDismissed] = useState<KeyboardLockStatus | null>(null);
  const message = MESSAGES[status];
  const visible =
    message !== undefined &&
    dismissed !== status &&
    (status === "denied" || running);

  if (!visible || !message) return null;

  return (
    <div
      role="status"
      className="fixed right-4 z-50 w-[340px] max-w-[calc(100vw-2rem)] rounded-[14px] border border-zinc-800 bg-zinc-900 p-3.5 pr-10 text-white shadow-[0_1px_2px_rgba(0,0,0,0.2),0_12px_32px_rgba(0,0,0,0.25)]"
      style={{ bottom: "calc(var(--safe-area-inset-bottom, 0px) + 1rem)" }}
    >
      <div className="text-[13px] font-semibold">{message.title}</div>
      <p className="mt-1 text-[12px] leading-relaxed text-zinc-400">
        {message.body}
      </p>
      <button
        type="button"
        onClick={() => setDismissed(status)}
        aria-label="Dismiss warning"
        className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 3L9 9M9 3L3 9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}