import { useEffect, useMemo, useRef } from "react";

type SpotlightOptions = {
  disabled?: boolean;
};

/**
 * Updates CSS vars --spot-x / --spot-y on the returned ref element.
 * Used by the `.spotlight` class in index.css.
 */
export function useSpotlight<T extends HTMLElement>({ disabled }: SpotlightOptions = {}) {
  const ref = useRef<T | null>(null);
  const raf = useRef<number | null>(null);

  const set = useMemo(() => {
    return (x: number, y: number) => {
      const el = ref.current;
      if (!el) return;
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
    };
  }, []);

  useEffect(() => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        set(e.clientX - rect.left, e.clientY - rect.top);
      });
    };

    // Prime with a pleasant default.
    const rect = el.getBoundingClientRect();
    set(rect.width * 0.35, rect.height * 0.28);

    el.addEventListener("pointermove", onMove);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      el.removeEventListener("pointermove", onMove);
    };
  }, [disabled, set]);

  return ref;
}
