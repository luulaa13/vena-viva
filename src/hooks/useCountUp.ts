import { useEffect, useRef, useState } from "react";

/**
 * Anima un número desde 0 hasta `target` cuando `active` pasa a true.
 * Devuelve el valor formateado con 4 decimales y padding ("00.0000" → "28.2726").
 */
export function useCountUp(target: number, active: boolean, duration = 1100, delay = 0) {
  const [display, setDisplay] = useState("00.0000");
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;

    let raf = 0;
    const timeout = setTimeout(() => {
      const start = performance.now();
      const frame = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay((target * eased).toFixed(4).padStart(7, "0"));
        if (t < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }, delay);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [active, target, duration, delay]);

  return display;
}
