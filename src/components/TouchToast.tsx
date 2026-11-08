"use client";

import { useState, useSyncExternalStore } from "react";
import Toast from "@/components/Toast";

const QUERY = "(pointer: coarse)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

export default function TouchToast() {
  const [dismissed, setDismissed] = useState(false);
  const isTouch = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!isTouch || dismissed) return null;

  return (
    <Toast
      title="Physical keyboard needed"
      body="On-screen keyboards usually do not report keys correctly. Connect a physical keyboard to run the test."
      onDismiss={() => setDismissed(true)}
    />
  );
}