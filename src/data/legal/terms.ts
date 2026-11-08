import type { LegalDoc } from "@/data/legal/types";

export const TERMS: LegalDoc = {
  title: "Terms of Use",
  updated: "November 7, 2026",
  intro:
    "These terms apply to anyone who uses Debounce. Using the site means accepting them.",
  sections: [
    {
      heading: "What Debounce is",
      content: [
        "Debounce is a free keyboard tester that runs in the browser. It shows which keys register and flags keys that may be typing twice. No account is needed.",
      ],
    },
    {
      heading: "Results are a hint, not proof",
      content: [
        "The tester reads key events as the browser reports them. Keyboard firmware, the operating system (for example Windows Filter Keys), or the browser can hide, merge, or change those events before the page sees them.",
        "A flagged key does not prove a failing switch, and a clean result does not prove a healthy one. Repeat the test before replacing parts, opening a warranty claim, or returning a product. Debounce is not responsible for decisions made from its results.",
      ],
    },
    {
      heading: "Keys while testing",
      content: [
        "During a test, the page blocks the default action of most keys so they can be tested without side effects. Some system keys and shortcuts cannot be blocked by a website and may still act, such as the Win key, PrtSc, or Ctrl+W, depending on the browser.",
        "Save any open work before starting a test.",
      ],
    },
    {
      heading: "Acceptable use",
      content: [
        "The tester may be used for personal or commercial testing of keyboards. Not allowed:",
        [
          "Attacking or overloading the site, or trying to break it.",
          "Using the site to harm others or to break the law.",
          "Presenting Debounce, its name, or its design as the work or product of someone else.",
        ],
      ],
    },
    {
      heading: "Availability",
      content: [
        "Debounce is provided as is, without a guarantee that it is always available, accurate, or free of errors. Features may change or end at any time.",
        "To the extent the law allows, Debounce is not liable for losses from using the site, from wrong results, or from a shortcut that fired during a test.",
      ],
    },
    {
      heading: "Privacy",
      content: [
        "How test data is handled is explained in the Privacy Policy. In short, it stays in the browser tab.",
      ],
    },
    {
      heading: "Changes and contact",
      content: [
        "These terms may change. The new version is posted on this page with a new date. Continued use means the new version is accepted.",
        "Questions go to jcsngcn@gmail.com",
      ],
    },
  ],
};