import { ImageResponse } from "next/og";

export const alt = "Debounce — Keyboard Tester";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type CapState = "tested" | "pressed" | "flagged" | "untested";

interface Cap {
  label: string;
  state: CapState;
}

const CAPS: Cap[] = [
  { label: "Q", state: "tested" },
  { label: "W", state: "tested" },
  { label: "E", state: "flagged" },
  { label: "R", state: "pressed" },
  { label: "T", state: "untested" },
  { label: "Y", state: "untested" },
];

const CAP_STYLES: Record<
  CapState,
  { background: string; color: string; border: string }
> = {
  tested: { background: "#ffffff", color: "#18181b", border: "#d4d4d8" },
  pressed: { background: "#18181b", color: "#ffffff", border: "#18181b" },
  flagged: { background: "#fffbeb", color: "#78350f", border: "#fcd34d" },
  untested: { background: "#fafafa", color: "#a1a1aa", border: "#e4e4e7" },
};

/*
 * DOCU: Generates the 1200x630 preview image used by Open Graph and Twitter cards.
 * @returns {ImageResponse} - PNG image
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#fafaf9",
          color: "#18181b",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 24,
              background: "#18181b",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 56,
              fontWeight: 700,
            }}
          >
            D
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 28 }}>
            <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2 }}>
              Debounce
            </div>
            <div
              style={{
                fontSize: 22,
                letterSpacing: 4,
                color: "#71717a",
                textTransform: "uppercase",
              }}
            >
              Keyboard Tester
            </div>
          </div>
        </div>

        <div style={{ display: "flex" }}>
          {CAPS.map((cap, index) => (
            <div
              key={cap.label}
              style={{
                width: 140,
                height: 140,
                marginLeft: index === 0 ? 0 : 20,
                borderRadius: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 52,
                fontWeight: 600,
                background: CAP_STYLES[cap.state].background,
                color: CAP_STYLES[cap.state].color,
                border: `3px solid ${CAP_STYLES[cap.state].border}`,
              }}
            >
              {cap.label}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>
            Find dead switches, chatter, and rollover limits.
          </div>
          <div style={{ fontSize: 26, color: "#71717a", marginTop: 12 }}>
            Free. No install. No account. Runs in the browser.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}