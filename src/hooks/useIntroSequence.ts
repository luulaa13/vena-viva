import { useEffect, useState } from "react";

export type IntroPhase = "intro" | "unfolding" | "done";

export function usePrefersReducedMotion(): boolean {
  const [reduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  return reduced;
}

/**
 * Orquesta la secuencia de entrada de la portada.
 * Devuelve la fase actual y el texto tecleado de la línea de registro.
 *
 * Timeline (aprox):
 *   0.25s  → empieza el typewriter del registro
 *   +~0.9s → fase "unfolding": las tiras se despliegan y el titular se estampa
 *   +1.5s  → fase "done": contadores de coordenadas, sello, subtítulo y cue
 */
export function useIntroSequence(fullText: string) {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<IntroPhase>(reduced ? "done" : "intro");
  const [typed, setTyped] = useState(reduced ? fullText : "");

  useEffect(() => {
    if (reduced) return;

    const timeouts: ReturnType<typeof setTimeout>[] = [];
    let i = 0;

    const startTyping = () => {
      const tick = () => {
        i += 1;
        setTyped(fullText.slice(0, i));
        if (i < fullText.length) {
          timeouts.push(setTimeout(tick, 34));
        } else {
          setPhase("unfolding");
          timeouts.push(setTimeout(() => setPhase("done"), 1500));
        }
      };
      tick();
    };

    timeouts.push(setTimeout(startTyping, 250));
    return () => timeouts.forEach(clearTimeout);
  }, [fullText, reduced]);

  return { phase, typed, reduced };
}
