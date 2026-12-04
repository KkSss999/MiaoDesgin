import { useCallback, useEffect, useRef, useState } from "react";

/** Copies text and keeps a `copied` flag on for `timeout` ms. Reports failures instead of throwing. */
export function useCopy({
  timeout = 2000,
  onCopy,
  onError,
}: {
  timeout?: number;
  onCopy?: () => void;
  onError?: (error: Error) => void;
} = {}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text: string) => {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        onError?.(new Error("Clipboard API not available"));
        return;
      }
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        onCopy?.();
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), timeout);
      } catch (error) {
        onError?.(error instanceof Error ? error : new Error("Copy failed"));
      }
    },
    [onCopy, onError, timeout],
  );

  return [copied, copy] as const;
}

/** A value that is either controlled by `value` or held locally from `defaultValue`. */
export function useControllable<T>({
  value,
  defaultValue,
  onChange,
}: {
  value: T | undefined;
  defaultValue: T;
  onChange?: (value: T) => void;
}) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [current, set] as const;
}
