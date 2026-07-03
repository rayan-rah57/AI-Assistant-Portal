"use client";

import { useState, useEffect, useCallback } from "react";
import { getLocalStorage, setLocalStorage } from "@/lib/utils";

/**
 * Typed hook for localStorage with live sync across tabs.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() =>
    getLocalStorage<T>(key, initialValue)
  );

  // Sync with storage events (other tabs)
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setValue(JSON.parse(e.newValue) as T);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [key]);

  const set = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof newValue === "function"
            ? (newValue as (prev: T) => T)(prev)
            : newValue;
        setLocalStorage(key, resolved);
        return resolved;
      });
    },
    [key]
  );

  return [value, set] as const;
}
