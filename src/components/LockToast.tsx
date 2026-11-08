"use client";

import { useState } from "react";
import Toast from "@/components/Toast";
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
 * DOCU: Dismissible keyboard lock warning. "unsupported" shows only while testing.
 * @param {KeyboardLockStatus} status - Lock status from the tester
 * @param {boolean} running - True while the test runs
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
    <Toast
      title={message.title}
      body={message.body}
      onDismiss={() => setDismissed(status)}
    />
  );
}