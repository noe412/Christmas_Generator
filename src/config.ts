/**
 * Central application configuration.
 * All tunable values live here so behaviour can be adjusted without touching UI code.
 */
export const APP_CONFIG = {
  /** localStorage key for the persisted participant list (bump the suffix on breaking changes). */
  storageKey: "christmas_gift_generator_names_v1",
  /** localStorage key for names already drawn in the current round. */
  drawnStorageKey: "christmas_gift_generator_drawn_v1",
  /** localStorage key for the sound preference. */
  soundStorageKey: "christmas_gift_generator_sound_v1",
  /** localStorage key for the Grummel visits switch. */
  grummelStorageKey: "christmas_gift_generator_grummel_v1",
  /** Grummel visits: on every n-th draw and after this much quiet time. */
  grummel: {
    everyNthDraw: 5,
    idleMs: 3 * 60 * 1000,
    /** Pause between the winner reveal and a Grummel act triggered by that draw. */
    afterWinnerMs: 1800,
  },
  /** localStorage key for the animation preference ("system" | "on" | "off"). */
  motionStorageKey: "christmas_gift_generator_motion_v1",
  /** Interval between name swaps during the draw animation (ms). */
  spinStepMs: 120,
  /** Total duration of the draw animation (ms). */
  spinTotalMs: 6000,
  /** Slideshow auto-advance interval (ms). */
  slideIntervalMs: 4000,
  /** Hard limits protecting the browser from oversized input. */
  limits: {
    maxNameLength: 60,
    maxNames: 500,
    maxImportBytes: 256 * 1024,
    maxImageBytes: 15 * 1024 * 1024,
    maxImages: 100,
  },
} as const;
