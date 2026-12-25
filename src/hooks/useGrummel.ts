import { useCallback, useEffect, useRef, useState } from "react";
import { APP_CONFIG } from "@/config";
import { randomIndex } from "@/lib/random";

/**
 * The Grummel's five little appearances:
 * - thief:    a long green arm steals a present from under the tree ("Just borrowing!")
 * - window:   glowing eyes, then his face at the window – he fogs the glass and draws a frown
 * - lights:   he dangles from the string lights and yanks the plug; the room goes dark
 * - chimney:  a soot cloud bursts out of the fireplace, eyes glint in the fire, a cough
 * - imposter: during the draw his own name flashes up – "Nice try, Grummel!" (the real winner is unaffected)
 */
export type GrummelAct = "thief" | "window" | "lights" | "chimney" | "imposter";

/** Acts that work without a running draw (the imposter needs the shuffle). */
export const IDLE_ACTS: readonly GrummelAct[] = ["thief", "window", "lights", "chimney"];
export const ALL_ACTS: readonly GrummelAct[] = [...IDLE_ACTS, "imposter"];

/** How long each scene act stays on screen (ms). Must match the CSS animations. */
export const ACT_MS: Record<Exclude<GrummelAct, "imposter">, number> = {
  thief: 6500,
  window: 6500,
  lights: 6500,
  chimney: 4500,
};

export interface GrummelVisit {
  act: Exclude<GrummelAct, "imposter">;
  /** Unique per visit, used to remount (restart) one-shot animations. */
  key: number;
}

interface UseGrummelOptions {
  /** Visits switched on (and animations allowed). */
  enabled: boolean;
  /** No idle visits while true (draw running, setup open). */
  paused: boolean;
  /** Called when an act starts – e.g. to play its sound. */
  onAct?: (act: GrummelAct) => void;
  everyNthDraw?: number;
  idleMs?: number;
  afterWinnerMs?: number;
  /** Injectable for tests. */
  pick?: (acts: readonly GrummelAct[]) => GrummelAct;
}

const defaultPick = (acts: readonly GrummelAct[]) => acts[randomIndex(acts.length)];

/**
 * Schedules Grummel visits: on every n-th draw (any act, the imposter during the shuffle,
 * the others shortly after the winner reveal) and after a quiet period without draws.
 */
export function useGrummel({
  enabled,
  paused,
  onAct,
  everyNthDraw = APP_CONFIG.grummel.everyNthDraw,
  idleMs = APP_CONFIG.grummel.idleMs,
  afterWinnerMs = APP_CONFIG.grummel.afterWinnerMs,
  pick = defaultPick,
}: UseGrummelOptions) {
  const [visit, setVisit] = useState<GrummelVisit | null>(null);
  const [quietSince, setQuietSince] = useState(0); // bumping it restarts the idle timer
  const draws = useRef(0);
  const pending = useRef<GrummelVisit["act"] | null>(null);
  const timers = useRef<number[]>([]);
  const visitRef = useRef(visit);
  const onActRef = useRef(onAct);

  useEffect(() => {
    visitRef.current = visit;
    onActRef.current = onAct;
  });
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const play = useCallback((act: GrummelVisit["act"]) => {
    const key = Date.now() + Math.random();
    setVisit({ act, key });
    onActRef.current?.(act);
    timers.current.push(window.setTimeout(() => setVisit((v) => (v?.key === key ? null : v)), ACT_MS[act]));
  }, []);

  const noteActivity = useCallback(() => setQuietSince((n) => n + 1), []);

  // Quiet-time visits.
  useEffect(() => {
    if (!enabled || paused) return;
    const t = window.setTimeout(() => {
      if (!visitRef.current) play(pick(IDLE_ACTS) as GrummelVisit["act"]);
      setQuietSince((n) => n + 1);
    }, idleMs);
    return () => window.clearTimeout(t);
  }, [enabled, paused, idleMs, quietSince, play, pick]);

  /** Call when a draw starts. Returns true if the Grummel crashes this shuffle (imposter act). */
  const onDrawStart = useCallback((): boolean => {
    noteActivity();
    if (!enabled) return false;
    draws.current += 1;
    if (draws.current % everyNthDraw !== 0) return false;
    const act = pick(ALL_ACTS);
    if (act === "imposter") {
      onActRef.current?.("imposter");
      return true;
    }
    pending.current = act;
    return false;
  }, [enabled, everyNthDraw, noteActivity, pick]);

  /** Call when the winner is revealed. */
  const onDrawEnd = useCallback(() => {
    noteActivity();
    const act = pending.current;
    pending.current = null;
    if (act) timers.current.push(window.setTimeout(() => play(act), afterWinnerMs));
  }, [afterWinnerMs, noteActivity, play]);

  return { visit, onDrawStart, onDrawEnd, noteActivity };
}
