import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { TERMS } from "@/data/legal/terms";

export const metadata: Metadata = {
  title: "Terms of Use — Debounce",
  description: "Terms for using the Debounce keyboard tester.",
};

export default function Page() {
  return <LegalPage doc={TERMS} />;
}