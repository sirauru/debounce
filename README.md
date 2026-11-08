# Debounce

A keyboard tester that runs in the browser. Press every key, see which ones register, and catch switches that type twice. No install, no account, and nothing leaves the device.

Check it out [here](https://debounce-jcs.vercel.app/)

![Simple view](docs/tester.png)

![Advanced view](docs/advanced.png)

## What it is

Click Start Test and press every key. Each key gets a check when it registers. A key that fires again too fast after release is flagged as possible double-typing (chatter). The layout can be switched to match the keyboard being tested.

## Layouts

Seven layouts, picked from the size dropdown. Switching clears the test.

| Layout | Standard | Keys | Notes |
| --- | --- | --- | --- |
| 60% | ANSI | 61 | No arrows, F-row, or nav keys |
| 65% | ANSI | 68 | 60% plus arrows and a column of nav keys |
| 75% | ANSI | 87 | Compact with F-row and arrows |
| 80% TKL | ANSI | 87 | Full size without the numpad |
| 100% | ANSI | 104 | Full size. Numpad keys have their own codes |
| 75% | ISO | 88 | Tall Enter and an extra key left of Z |
| 80% TKL | ISO | 88 | Tall Enter and an extra key left of Z |

The test follows physical key position (`event.code`), not the character a key types, so it works the same on any language layout.

## Views

| View | Best for | Includes |
| --- | --- | --- |
| Simple | Anyone who just wants to check that their keyboard works | Start Test, Reset, size dropdown, Fullscreen, and the keyboard, with a status chip that says All keys work or lists keys that may be typing twice |
| Advanced | Gamers, mechanical keyboard builders, and enthusiasts | Everything in Simple, plus double-tap calibration, the manual threshold, live stats, the double-typing report, and keystroke history |

## How double-typing detection works

Chatter is a key pressed again less than a threshold number of milliseconds after it was released.

- **Auto threshold:** half of the fastest intentional tap, never below 20ms. The default is 35ms until taps are measured. A gap counts as an intentional tap when it is over 50ms. Three taps finish the learning.
- **Double-tap mode:** tap one key as fast as possible. After 10 samples it stops by itself and saves the fastest gap.
- **Manual threshold:** a slider from 10ms to 100ms. Locked while Auto is on.
- A flagged key is a hint, not proof of a failing switch. Repeat the test before replacing parts.

## The board

- Key states: not tested, works, pressing, check this key
- Press count on each key
- Click a key to see its press count, last press, and shortest gap
- Keys held at once, to see how many keys register together
- Fullscreen board that fits the screen height
- Three header dots: red stops the test and exits fullscreen, yellow starts or stops the test, green toggles fullscreen

## Live stats and history

- Keys held at once, double-typing keys, last key, and keys held now
- The last 80 events with the gap in ms for each press
- Auto-repeat events are logged and marked, and never counted as presses

## Fullscreen and system keys

- In Chrome and Edge, fullscreen uses the Keyboard Lock API, so the Win key and shortcuts like Ctrl+W do not trigger while testing
- Brave removes that API. A toast says so, and those keys will still trigger there
- PrtSc often sends only a key release on Windows. A release counts as a press, so the key still turns green
- Fn is not visible to browsers
- Keyboard firmware or OS debouncing (such as Windows Filter Keys) can hide chatter before it reaches the page
- Max keys held is limited by the browser, so it is not a definitive ghosting test
- On touch devices, a toast asks for a physical keyboard

## Accessibility

- Test events are announced through an `aria-live` region
- Keycaps are real buttons, and all controls work by keyboard
- The size dropdown supports Arrow keys, Home, End, Enter, Space, and Escape
- Visible focus rings
- Reduced motion follows the OS setting
- Status is shown with icons and borders, not color alone

## Privacy

- No backend, accounts, cookies, analytics, or storage
- Only key codes and timing are read. Typed characters are not recorded
- Keys are captured only after Start Test, and only while the tab is in focus
- Results live in the tab and are erased on Reset, reload, or close
- Fonts are bundled, with no third-party requests
- Privacy Policy and Terms of Use pages at `/privacy` and `/terms`

## Built with

Next.js, React, TypeScript, Tailwind CSS 3, and Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Project structure

```
src/
├── app/            Pages: tester, /privacy, /terms, icon
├── components/     Board, keycaps, controls, toasts, layout dropdown
├── data/
│   ├── layouts/    The seven layouts and shared key groups
│   └── legal/      Privacy and Terms text
├── hooks/          useKeyTester: all tester state and detection
└── types/          Shared types
```