import { useCallback, useSyncExternalStore } from "react";

const values = new Map<string, unknown>();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function isSameKind(value: unknown, fallback: unknown) {
  return (
    value !== null &&
    typeof value === typeof fallback &&
    Array.isArray(value) === Array.isArray(fallback)
  );
}

function read<T>(key: string, fallback: T): T {
  if (!values.has(key)) {
    let value: unknown = fallback;
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      if (isSameKind(saved, fallback)) value = saved;
    } catch {
      // Storage is blocked or damaged, so start fresh.
    }
    values.set(key, value);
  }
  return values.get(key) as T;
}

/** Picks up what another tab has saved. */
function handleStorage(event: StorageEvent) {
  if (event.key === null) values.clear();
  else values.delete(event.key);
  notify();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorage);
      // Changes in other tabs go unseen from here on.
      values.clear();
    }
  };
}

/**
 * State that stays in the visitor's browser. The server and the first render
 * use the fallback, which has to be a constant.
 */
export function useSavedState<T>(key: string, fallback: T) {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key, fallback),
    () => fallback,
  );

  const setValue = useCallback(
    (update: (current: T) => T) => {
      const next = update(read(key, fallback));
      values.set(key, next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Still works for this visit, it just isn't saved.
      }
      notify();
    },
    [key, fallback],
  );

  return [value, setValue] as const;
}

/** Also works without HTTPS, unlike crypto.randomUUID. */
export function createId() {
  return Math.random().toString(36).slice(2, 11);
}
