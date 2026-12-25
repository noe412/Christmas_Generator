import { useCallback, useEffect, useState } from "react";
import { APP_CONFIG } from "@/config";
import { readJson, writeJson } from "@/lib/storage";

/** Persisted on/off switch for the Grummel visits (on by default). */
export function useGrummelPreference() {
  const [enabled, setEnabled] = useState(() => readJson(APP_CONFIG.grummelStorageKey, true) !== false);
  useEffect(() => writeJson(APP_CONFIG.grummelStorageKey, enabled), [enabled]);
  const toggle = useCallback(() => setEnabled((v) => !v), []);
  return { enabled, toggle };
}
