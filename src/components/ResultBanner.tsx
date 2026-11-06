import type { ChatterEntry } from "@/hooks/useKeyTester";

interface ResultBannerProps {
  running: boolean;
  untestedCount: number;
  totalKeys: number;
  chatterKeys: ChatterEntry[];
}

/*
 * DOCU: Turns a key code into a short readable name.
 * @param {string} code - Physical key code (event.code)
 * @returns {string} - Name without the Key or Digit prefix
 */
function readableKey(code: string): string {
  return code.replace(/^(Key|Digit)/, "");
}

/*
 * DOCU: Plain language test result for normal users. Shows the steps before
 * the first key, a progress message while testing, and the final verdict.
 */
export default function ResultBanner({
  running,
  untestedCount,
  totalKeys,
  chatterKeys,
}: ResultBannerProps) {
  const testedCount = totalKeys - untestedCount;
  const flagged = chatterKeys.map((entry) => readableKey(entry.code));

  let tone = "border-zinc-200 bg-white text-zinc-700";
  let title = "";
  let detail = "";

  if (testedCount === 0) {
    title = running ? "Press any key to begin." : "Press Start Test to begin.";
    detail =
      "1. Click Start Test.  2. Press every key on the keyboard.  3. Each key gets a green check when it works.";
  } else if (flagged.length > 0) {
    tone = "border-amber-200 bg-amber-50 text-amber-900";
    title = `${flagged.join(", ")} may be typing twice.`;
    detail = "Press the key slowly a few more times to check again.";
  } else if (untestedCount === 0) {
    tone = "border-emerald-200 bg-emerald-50 text-emerald-900";
    title = "All keys work.";
    detail = "Every key was pressed and registered.";
  } else {
    title = `${untestedCount} ${untestedCount === 1 ? "key" : "keys"} left to test.`;
    detail = running
      ? "Keep pressing the keys that are not checked yet."
      : "Test is stopped. Click Start Test to continue.";
  }

  return (
    <div className={`rounded-[16px] border px-4 py-3 ${tone}`}>
      <div className="text-[14px] font-semibold">{title}</div>
      <div className="mt-0.5 text-[12px] leading-relaxed opacity-80">
        {detail}
      </div>
    </div>
  );
}