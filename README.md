<div align="center">

# Debounce | Keyboard Tester

Press every key, see which ones register, and catch switches that type twice. Runs in the browser. No install, no account, nothing leaves the device.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[![Live](https://img.shields.io/badge/Live-debounce--site.vercel.app-18181b?style=for-the-badge&logo=vercel&logoColor=white)](https://debounce-site.vercel.app/)

</div>

---

![Simple view](docs/tester.png)

## What it is

A keyboard tester for anyone checking a new board, a used board, or a switch that feels wrong. Click Start Test and press every key. Each key gets a check when it registers. A key that fires again too fast after release is flagged as possible double-typing (chatter).

The test follows physical key position (`event.code`), not the character a key types, so it works the same on any language layout.

![Advanced view](docs/advanced.png)

## How it works

| Step | What happens |
| --- | --- |
| 1. Pick | Choose the layout that matches the keyboard. Switching clears the test |
| 2. Start | Start Test begins key capture. Default browser actions for keys are blocked so they can be tested safely |
| 3. Press | Each key turns green once it registers. Press counts show on the keycaps |
| 4. Review | Keys that repeat too fast are flagged. The status chip shows All keys work or lists the keys to check |

## Key states

| State | Meaning |
| --- | --- |
| Not tested | No press seen yet |
| Works | Press registered. Shown with a check, not color alone |
| Pressing | Key is held down right now |
| Check this key | Pressed again faster than the chatter threshold |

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

## Views

| View | Best for | Includes |
| --- | --- | --- |
| Simple | Anyone who just wants to check that a keyboard works | Start Test, Reset, size dropdown, Fullscreen, the board, and a status chip |
| Advanced | Gamers, mechanical keyboard builders, and enthusiasts | Everything in Simple, plus double-tap calibration, manual threshold, live stats, double-typing report, and keystroke history |

## How double-typing detection works

Chatter is a key pressed again less than a threshold number of milliseconds after it was released.

| Setting | Behavior |
| --- | --- |
| Auto threshold | Half of the fastest intentional tap, never below 20ms. Starts at 35ms until taps are measured |
| Intentional tap | A gap over 50ms and under 2 seconds |
| Calibration | Three taps of the same key finish auto learning |
| Double-tap mode | Tap one key as fast as possible. Stops by itself after 10 samples and saves the fastest gap. Chatter detection is paused meanwhile |
| Manual threshold | Slider from 10ms to 100ms. Locked while Auto is on |

A flagged key is a hint, not proof of a failing switch. Repeat the test before replacing parts.

## The board

- Press count on each keycap
- Click a key to see its press count, last press, shortest gap, and recent gaps
- Keys held at once, plus the highest count reached
- Fullscreen board that scales to the screen height
- Three header dots: red stops the test and exits fullscreen, yellow starts or stops the test, green toggles fullscreen

## Live stats and history

| Panel | Shows |
| --- | --- |
| Live stats | Keys held at once, double-typing key count, last key, keys held now |
| Double-typing report | Flagged keys with suspect count, recent gaps, and shortest gap |
| Keystroke history | Last 80 events with the gap in ms for each press |

Auto-repeat events are logged and marked REPEAT. They are never counted as presses.

## Fullscreen and system keys

| Topic | Behavior |
| --- | --- |
| Chrome and Edge | Fullscreen uses the Keyboard Lock API, so the Win key and shortcuts like Ctrl+W do not trigger while testing |
| Brave | The API is removed. A toast says so, and those keys will still trigger |
| PrtSc | Often sends only a key release on Windows. A release counts as a press, so the key still turns green |
| Touch devices | A toast asks for a physical keyboard |

## Limits

| Limit | Why |
| --- | --- |
| Fn is not visible | Browsers never receive it |
| Chatter can be hidden | Keyboard firmware or OS debouncing, such as Windows Filter Keys, can remove it before the page sees it |
| Not a ghosting test | Max keys held is limited by the browser |
| System shortcuts | Some cannot be blocked by a website, depending on the browser |

## Accessibility

- Test events announced through an `aria-live` region
- Keycaps are real buttons, and all controls work by keyboard
- Size dropdown supports Arrow keys, Home, End, Enter, Space, and Escape
- Visible focus rings
- Reduced motion follows the OS setting
- Status shown with icons and borders, not color alone

## Routes

| Route | What it does |
| --- | --- |
| `/` | Tester |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Use |
| `/opengraph-image` | Generated share image for link previews |

## Privacy

- No backend, accounts, cookies, analytics, or storage
- Only key codes and timing are read. Typed characters are not recorded
- Keys are captured only after Start Test, and only while the tab is in focus
- Results live in the tab and are erased on Reset, reload, or close
- Fonts are bundled, with no third-party requests

## Built with

| Area | Tools |
| --- | --- |
| Framework | Next.js (App Router), React |
| Language | TypeScript |
| UI | Tailwind CSS 3 |
| Browser APIs | Keyboard Lock, Fullscreen, `matchMedia` |
| Hosting | Vercel |

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/sirauru/debounce.git
cd debounce
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

<details>
<summary><strong>Project structure</strong></summary>

```
src/
  app/
    privacy/              Privacy Policy page
    terms/                Terms of Use page
    layout.tsx            Metadata and fonts
    page.tsx              Tester page
    opengraph-image.tsx   Generated share image
    icon.svg              Favicon
    globals.css           Base styles
  components/
    KeyboardTester.tsx    Page shell and view state
    KeyboardBoard.tsx     Board, header dots, and legend
    Keycap.tsx            Single key and its states
    Controls.tsx          Start, Reset, layout, fullscreen, threshold
    LayoutPicker.tsx      Keyboard size dropdown
    BoardDots.tsx         Red, yellow, green header controls
    LiveStats.tsx         Held keys and counts
    ChatterReport.tsx     Double-typing report
    KeystrokeHistory.tsx  Event log and per-key stats
    LockToast.tsx         Keyboard Lock warning
    TouchToast.tsx        Physical keyboard notice
    Toast.tsx             Shared toast card
    Header.tsx            Site header
    FooterLinks.tsx       Legal links
    LegalPage.tsx         Layout for Privacy and Terms
  data/
    layouts/              The seven layouts and shared key groups
    legal/                Privacy and Terms text
    links.ts              Footer links
  hooks/
    useKeyTester.ts       All tester state and detection
  types/
    keyboard.ts           Shared types
docs/                     Screenshots
```

</details>