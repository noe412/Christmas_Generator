import { useCallback, useEffect, useState, type RefObject } from "react";

/** Older Safari / iPadOS only offer the prefixed Fullscreen API. */
type WebkitDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => void;
};
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => void };

const fullscreenElement = () =>
  document.fullscreenElement ?? (document as WebkitDocument).webkitFullscreenElement ?? null;

/** Toggles a fullscreen presentation mode and stays in sync when the user exits via ESC or the system UI. */
export function usePresentationMode(targetRef?: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const onChange = () => {
      if (!fullscreenElement()) setActive(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  const enter = useCallback(() => {
    setActive(true);
    const el = (targetRef?.current ?? document.documentElement) as WebkitElement;
    // Fullscreen may be unsupported (e.g. iPhone Safari); presentation mode still works in-page.
    try {
      if (el.requestFullscreen) el.requestFullscreen().catch(() => undefined);
      else el.webkitRequestFullscreen?.();
    } catch {
      /* ignore – the in-page presentation layout still applies */
    }
  }, [targetRef]);

  const exit = useCallback(() => {
    setActive(false);
    if (!fullscreenElement()) return;
    const doc = document as WebkitDocument;
    try {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => undefined);
      else doc.webkitExitFullscreen?.();
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(() => (active ? exit() : enter()), [active, enter, exit]);

  return { active, enter, exit, toggle };
}
