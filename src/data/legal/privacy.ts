import type { LegalDoc } from "@/data/legal/types";

export const PRIVACY: LegalDoc = {
  title: "Privacy Policy",
  updated: "November 7, 2026",
  intro:
    "This page explains what Debounce does with the data from a keyboard test. In short: it stays in the browser tab and is gone when the tab closes.",
  sections: [
    {
      heading: "What Debounce collects",
      content: [
        "Debounce has no accounts, sign-up, forms, or uploads. It does not ask for or store a name, an email, or any other personal detail.",
        "During a test, the page reads:",
        [
          "Which key was pressed or released, as a physical key code such as KeyA or Space.",
          "When each press and release happened, to measure the gap between taps.",
          "Counts, such as presses per key and how many keys were held at once.",
        ],
        "Typed characters are not recorded. Only key codes and timing are used.",
      ],
    },
    {
      heading: "Where test data stays",
      content: [
        "Test results live in the memory of the open tab. They are never sent to a server and never saved to cookies or local storage.",
        "Reset, reloading the page, or closing the tab erases them.",
      ],
    },
    {
      heading: "When keys are captured",
      content: [
        "Keys are read only after Start Test is clicked, and only while the Debounce tab is in focus. Stop Test ends it. Typing in other tabs or apps is not seen.",
        "While a test runs, the page blocks the default action of keys such as Tab, F5, and Backspace, so they can be tested without changing the page.",
        "In fullscreen, Chrome and Edge are asked to send system keys to the page through the Keyboard Lock feature. Other browsers may not allow this.",
      ],
    },
    {
      heading: "Technical data",
      content: [
        "Like any website, the hosting provider may keep standard server logs, such as IP address, browser type, and the time of a visit. Debounce does not use these logs and cannot see them.",
        "Fonts are served from the site itself, not from a third party.",
      ],
    },
    {
      heading: "Cookies, ads, and analytics",
      content: [
        "Debounce sets no cookies and runs no ads or analytics. Personal data is not sold or shared.",
      ],
    },
    {
      heading: "Children",
      content: [
        "Debounce is not directed to children under 13. Since no personal data is collected, there is none to delete or request.",
      ],
    },
    {
      heading: "Changes and contact",
      content: [
        "Updates to this page are posted here with a new date. If data collection is ever added, this page is updated to say so.",
        "Questions go to jcsngcn@gmail.com",
      ],
    },
  ],
};