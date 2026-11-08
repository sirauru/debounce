import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { PRIVACY } from "@/data/legal/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy — Debounce",
  description:
    "What Debounce does with keyboard test data. It stays in the browser tab.",
};

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}