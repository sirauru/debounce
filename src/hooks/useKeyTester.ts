import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ANSI_75, getLayoutCodes } from "@/data/layouts/ansi75";
import type {
  DoubleTapStats,
  KeyboardLayout,
  KeyState,
  KeyStats,
  LogEvent,
} from "@/types/keyboard";

export const DEFAULT_THRESHOLD = 35;
export const MIN_THRESHOLD = 20;
export const MANUAL_MIN = 10;
export const MANUAL_MAX = 100;
export const BOUNCE_FLOOR = 50;
export const MAX_INTENTIONAL_GAP = 2000;
export const CALIBRATION_TAPS = 3;
export const LOG_LIMIT = 80;
export const DOUBLE_TAP_TARGET = 10;

const RECENT_GAPS_LIMIT = 10;
const KEY_GAPS_LIMIT = 20;
const DOUBLE_TAP_MIN_GAP = 20;
const DOUBLE_TAP_SAMPLES_LIMIT = 20;

const EMPTY_TAP_STATS: DoubleTapStats = {
  last: null,
  fastest: null,
  avg: null,
  count: 0,
};

const EMPTY_STATS: KeyStats = {
  count: 0,
  lastPressed: 0,
  lastUp: null,
  shortestGap: null,
  chatterCount: 0,
  gaps: [],
};

export interface ChatterEntry extends KeyStats {
  code: string;
}

interface KeyboardLockApi {
  lock?: (codes?: string[]) => Promise<void>;
  unlock?: () => void;
}

export type KeyboardLockStatus =
  | "unsupported"
  | "inactive"
  | "active"
  | "denied";

function getKeyboardApi(): KeyboardLockApi | null | undefined {
  return (navigator as Navigator & { keyboard?: KeyboardLockApi | null })
    .keyboard;
}

/*
 * DOCU: Checks if the browser exposes the Keyboard Lock API.
 * Brave sets navigator.keyboard to null, so this returns false there.
 * @returns {boolean} - True if keyboard.lock is available
 */
function getLockSupport(): boolean {
  return typeof getKeyboardApi()?.lock === "function";
}

const subscribeNoop = () => () => undefined;

/*
 * DOCU: Holds all keyboard tester state: pressed and tested keys, chatter
 * detection with auto-learning threshold, rollover count, history log,
 * fullscreen and Keyboard Lock handling.
 * @param {KeyboardLayout} layout - Layout used for key totals and progress
 * @returns {object} - State values, derived values, and actions for the UI
 */
export function useKeyTester(layout: KeyboardLayout = ANSI_75) {
  const [running, setRunning] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const [manualThreshold, setManualThreshold] = useState(DEFAULT_THRESHOLD);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [lockResult, setLockResult] = useState<
    "inactive" | "active" | "denied"
  >("inactive");
  const lockSupported = useSyncExternalStore(
    subscribeNoop,
    getLockSupport,
    () => true,
  );
  const lockStatus: KeyboardLockStatus = lockSupported
    ? lockResult
    : "unsupported";
  const [fastestTap, setFastestTap] = useState<number | null>(null);
  const [recentGaps, setRecentGaps] = useState<number[]>([]);
  const [firstTapSeen, setFirstTapSeen] = useState(false);
  const [doubleTapMode, setDoubleTapMode] = useState(false);
  const [doubleTapSamples, setDoubleTapSamples] = useState<number[]>([]);
  const [doubleTapStats, setDoubleTapStats] =
    useState<DoubleTapStats>(EMPTY_TAP_STATS);
  const [doubleTapSaved, setDoubleTapSaved] = useState(false);
  const [held, setHeld] = useState<Set<string>>(new Set());
  const [tested, setTested] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState<Record<string, KeyStats>>({});
  const [log, setLog] = useState<LogEvent[]>([]);
  const [maxHeld, setMaxHeld] = useState(0);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [lastKey, setLastKey] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState(
    "Tester idle. Press Start Test to begin.",
  );

  const boardRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<Record<string, KeyStats>>({});
  const heldRef = useRef<Set<string>>(new Set());
  const thresholdRef = useRef(DEFAULT_THRESHOLD);
  const idRef = useRef(0);
  const doubleTapRef = useRef(false);
  const samplesRef = useRef<number[]>([]);

  const codes = useMemo(() => getLayoutCodes(layout), [layout]);

  const autoThreshold = useMemo(() => {
    if (fastestTap === null) return DEFAULT_THRESHOLD;
    return Math.max(MIN_THRESHOLD, Math.floor(fastestTap * 0.5));
  }, [fastestTap]);

  const activeThreshold = manualMode ? manualThreshold : autoThreshold;
  /*
   * DOCU: Taps seen for calibration. The first tap has no gap, so taps = gaps + 1.
   */
  const calibrationTaps =
    recentGaps.length > 0 ? recentGaps.length + 1 : firstTapSeen ? 1 : 0;
  const isCalibrating = calibrationTaps < CALIBRATION_TAPS && !manualMode;

  /*
   * Handlers read the threshold from a ref so the key listeners are not
   * re-attached every time the threshold changes.
   */
  useEffect(() => {
    thresholdRef.current = activeThreshold;
  }, [activeThreshold]);

  const addLog = useCallback((entry: Omit<LogEvent, "id">) => {
    idRef.current += 1;
    const id = idRef.current;
    setLog((prev) => [{ ...entry, id }, ...prev].slice(0, LOG_LIMIT));
  }, []);

  /*
   * DOCU: Registers a key press: updates stats, tested set, auto calibration,
   * history log, and the screen reader message.
   * @param {string} code - Physical key code (event.code)
   * @param {number} now - High resolution time of the press (event.timeStamp)
   * @param {number} wallClock - Date.now() value shown in the history log
   */
  const recordPress = useCallback(
    (code: string, now: number, wallClock: number) => {
      const prev = statsRef.current[code] ?? EMPTY_STATS;
      const gap =
        prev.lastUp !== null ? Math.round(now - prev.lastUp) : undefined;
      const threshold = thresholdRef.current;
      const calibrating = doubleTapRef.current;
      const chatterGap =
        !calibrating && gap !== undefined && gap >= 0 && gap < threshold
          ? gap
          : null;

      if (calibrating) {
        if (
          gap !== undefined &&
          gap > DOUBLE_TAP_MIN_GAP &&
          gap < MAX_INTENTIONAL_GAP
        ) {
          const samples = [...samplesRef.current, gap].slice(
            -DOUBLE_TAP_SAMPLES_LIMIT,
          );
          samplesRef.current = samples;
          setDoubleTapSamples(samples);
          setDoubleTapStats({
            last: gap,
            fastest: Math.min(...samples),
            avg:
              samples.reduce((sum, value) => sum + value, 0) / samples.length,
            count: samples.length,
          });
        }
      } else if (
        gap !== undefined &&
        gap > BOUNCE_FLOOR &&
        gap < MAX_INTENTIONAL_GAP
      ) {
        setRecentGaps((gaps) => [...gaps, gap].slice(-RECENT_GAPS_LIMIT));
        setFastestTap((fastest) =>
          fastest === null ? gap : Math.min(fastest, gap),
        );
      }

      if (!calibrating && gap === undefined) setFirstTapSeen(true);

      const next: KeyStats = {
        count: prev.count + 1,
        lastPressed: wallClock,
        lastUp: null,
        shortestGap:
          chatterGap !== null
            ? Math.min(prev.shortestGap ?? chatterGap, chatterGap)
            : prev.shortestGap,
        chatterCount: prev.chatterCount + (chatterGap !== null ? 1 : 0),
        gaps:
          gap !== undefined
            ? [...prev.gaps.slice(-(KEY_GAPS_LIMIT - 1)), gap]
            : prev.gaps,
      };

      statsRef.current = { ...statsRef.current, [code]: next };
      setStats(statsRef.current);
      setTested((set) => new Set(set).add(code));
      setLastKey(code);
      addLog({
        code,
        type: "down",
        ts: wallClock,
        gap,
        flagged: chatterGap !== null,
      });

      if (calibrating) {
        setAnnouncement(
          gap !== undefined
            ? `${code} double-tap ${gap}ms — ${samplesRef.current.length} of ${DOUBLE_TAP_TARGET} samples`
            : `${code} pressed — tap again rapidly to measure`,
        );
      } else if (chatterGap !== null) {
        setAnnouncement(
          `Warning: ${code} chatter ${chatterGap}ms under ${threshold}ms`,
        );
      } else {
        setAnnouncement(
          `${code} pressed${gap !== undefined ? `, ${gap}ms since release` : ""}`,
        );
      }
    },
    [addLog],
  );

  const recordRelease = useCallback(
    (code: string, now: number, wallClock: number) => {
      const prev = statsRef.current[code];
      if (prev) {
        statsRef.current = {
          ...statsRef.current,
          [code]: { ...prev, lastUp: now },
        };
        setStats(statsRef.current);
      }
      addLog({ code, type: "up", ts: wallClock });
    },
    [addLog],
  );

  const releaseAll = useCallback(() => {
    heldRef.current = new Set();
    setHeld(new Set());
  }, []);

  const startTest = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setRunning(true);
    setAnnouncement("Test started. Keyboard capture active.");
  }, []);

  const stopTest = useCallback(
    (message = "Test stopped.") => {
      setRunning(false);
      releaseAll();
      setAnnouncement(message);
    },
    [releaseAll],
  );

  const toggleTest = useCallback(() => {
    if (running) stopTest();
    else startTest();
  }, [running, startTest, stopTest]);

  /*
   * Focus is cleared on start. Without it, Space or Enter would press the
   * focused Start/Stop button again while keys are being captured.
   */
  useEffect(() => {
    if (!running) return;

    const onKeyDown = (event: KeyboardEvent) => {
      event.preventDefault();
      const wallClock = Date.now();

      if (event.repeat) {
        addLog({ code: event.code, type: "down", ts: wallClock, repeat: true });
        return;
      }

      const nextHeld = new Set(heldRef.current).add(event.code);
      heldRef.current = nextHeld;
      setHeld(nextHeld);
      setMaxHeld((max) => Math.max(max, nextHeld.size));
      setSelectedKey(event.code);
      recordPress(event.code, event.timeStamp, wallClock);
    };

    const onKeyUp = (event: KeyboardEvent) => {
      /*
       * Browsers on Windows often send only keyup for PrintScreen.
       * Count it as a press so the key is marked as tested.
       */
      if (event.code === "PrintScreen" && !heldRef.current.has(event.code)) {
        setSelectedKey(event.code);
        recordPress(event.code, event.timeStamp, Date.now());
      }

      const nextHeld = new Set(heldRef.current);
      nextHeld.delete(event.code);
      heldRef.current = nextHeld;
      setHeld(nextHeld);
      recordRelease(event.code, event.timeStamp, Date.now());
    };

    window.addEventListener("keydown", onKeyDown, { capture: true });
    window.addEventListener("keyup", onKeyUp, { capture: true });
    window.addEventListener("blur", releaseAll);

    return () => {
      window.removeEventListener("keydown", onKeyDown, { capture: true });
      window.removeEventListener("keyup", onKeyUp, { capture: true });
      window.removeEventListener("blur", releaseAll);
    };
  }, [running, addLog, recordPress, recordRelease, releaseAll]);

  useEffect(() => {
    const onChange = () => {
      const active = document.fullscreenElement !== null;
      const keyboard = getKeyboardApi();
      setIsFullscreen(active);
      setAnnouncement(active ? "Entered fullscreen" : "Exited fullscreen");
      if (active) {
        keyboard
          ?.lock?.()
          ?.then(() => setLockResult("active"))
          .catch(() => setLockResult("denied"));
      } else {
        keyboard?.unlock?.();
        setLockResult("inactive");
      }
    };

    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await boardRef.current?.requestFullscreen();
    } catch {
      setAnnouncement("Fullscreen is not available in this browser.");
    }
  }, []);

  const resetTest = useCallback(() => {
    statsRef.current = {};
    heldRef.current = new Set();
    setStats({});
    setHeld(new Set());
    setTested(new Set());
    setLog([]);
    setMaxHeld(0);
    setLastKey(null);
    setSelectedKey(null);
    setFastestTap(null);
    setRecentGaps([]);
    setFirstTapSeen(false);
    doubleTapRef.current = false;
    samplesRef.current = [];
    setDoubleTapMode(false);
    setDoubleTapSaved(false);
    setDoubleTapSamples([]);
    setDoubleTapStats(EMPTY_TAP_STATS);
    setAnnouncement(
      "Test reset. Pressed keys cleared. Auto calibration reset.",
    );
  }, []);

  /*
   * DOCU: Turns double-tap calibration on or off. While on, chatter flags are
   * paused and each gap between taps of the same key is stored as a sample.
   * On exit, the fastest sample feeds the auto threshold (fastest x 0.5).
   */
  const toggleDoubleTap = useCallback(() => {
    if (doubleTapRef.current) {
      doubleTapRef.current = false;
      setDoubleTapMode(false);
      const samples = samplesRef.current;

      if (samples.length > 0) {
        const fastest = Math.min(...samples);
        setDoubleTapSaved(true);
        setFastestTap((prev) =>
          prev === null ? fastest : Math.min(prev, fastest),
        );
        setRecentGaps((gaps) =>
          [...gaps, ...samples].slice(-DOUBLE_TAP_SAMPLES_LIMIT),
        );
        setAnnouncement(
          `Double-tap calibration saved. Fastest: ${fastest}ms → auto threshold ${Math.max(
            MIN_THRESHOLD,
            Math.floor(fastest * 0.5),
          )}ms`,
        );
      } else {
        setAnnouncement("Double-tap calibration exited with no data.");
      }
      return;
    }

    doubleTapRef.current = true;
    setDoubleTapSaved(false);
    samplesRef.current = [];
    setDoubleTapMode(true);
    setDoubleTapSamples([]);
    setDoubleTapStats(EMPTY_TAP_STATS);
    setAnnouncement(
      "Double-tap calibration active — tap same key rapidly. Chatter detection paused.",
    );
  }, []);

  /*
   * DOCU: Ends double-tap calibration once enough samples are collected.
   * Runs the same save logic as flipping the switch off.
   */
  useEffect(() => {
    if (doubleTapMode && doubleTapStats.count >= DOUBLE_TAP_TARGET) {
      toggleDoubleTap();
    }
  }, [doubleTapMode, doubleTapStats.count, toggleDoubleTap]);

  const clearLog = useCallback(() => setLog([]), []);

  const getKeyState = useCallback(
    (code: string): KeyState => {
      if (held.has(code)) return "pressed";
      if ((stats[code]?.chatterCount ?? 0) > 0) return "flagged";
      if (tested.has(code)) return "tested";
      return "untested";
    },
    [held, stats, tested],
  );

  const chatterKeys = useMemo<ChatterEntry[]>(
    () =>
      Object.entries(stats)
        .filter(([, keyStats]) => keyStats.chatterCount > 0)
        .map(([code, keyStats]) => ({ code, ...keyStats }))
        .sort((a, b) => b.chatterCount - a.chatterCount),
    [stats],
  );

  const totalKeys = codes.length;
  const testedCount = codes.filter((code) => tested.has(code)).length;
  const untestedCount = totalKeys - testedCount;
  const progress = totalKeys ? (testedCount / totalKeys) * 100 : 0;
  const selectedStats = selectedKey ? (stats[selectedKey] ?? null) : null;

  return {
    boardRef,
    running,
    manualMode,
    manualThreshold,
    advancedOpen,
    isFullscreen,
    lockStatus,
    fastestTap,
    recentGaps,
    doubleTapMode,
    doubleTapSamples,
    doubleTapStats,
    doubleTapSaved,
    held,
    stats,
    log,
    maxHeld,
    selectedKey,
    selectedStats,
    lastKey,
    announcement,
    autoThreshold,
    activeThreshold,
    isCalibrating,
    calibrationTaps,
    chatterKeys,
    totalKeys,
    untestedCount,
    progress,
    toggleTest,
    resetTest,
    toggleDoubleTap,
    toggleFullscreen,
    clearLog,
    getKeyState,
    setManualMode,
    setManualThreshold,
    setAdvancedOpen,
    setSelectedKey,
  };
}
