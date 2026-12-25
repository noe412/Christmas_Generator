import { useCallback, useEffect, useRef } from "react";
import giggleUrl from "@/assets/grummel/giggle.mp3";
import laughUrl from "@/assets/grummel/laugh.mp3";
import coughUrl from "@/assets/grummel/cough.mp3";

export type GrummelSound = "giggle" | "laugh" | "cough";

const URLS: Record<GrummelSound, string> = { giggle: giggleUrl, laugh: laughUrl, cough: coughUrl };

/** Plays the Grummel's sound effects after an optional delay; pending sounds are cancelled on unmount. */
export function useGrummelSounds(enabled: boolean) {
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  return useCallback(
    (sound: GrummelSound, delayMs = 0) => {
      if (!enabled) return;
      timers.current.push(
        window.setTimeout(() => {
          new Audio(URLS[sound]).play().catch(() => undefined);
        }, delayMs),
      );
    },
    [enabled],
  );
}
