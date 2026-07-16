import { useEffect, useRef } from "react";
import { DOCUMENTOS } from "../data/archivo";
import { useIntroSequence } from "../hooks/useIntroSequence";
import { useCountUp } from "../hooks/useCountUp";
import type { DocumentoData, } from "../types";
import type { IntroPhase } from "../hooks/useIntroSequence";

const PARALLAX = [
  { scrollF: 0.08, mouseF: 3 },
  { scrollF: 0.14, mouseF: 5 },
  { scrollF: 0.22, mouseF: 4 },
];

function Strip({
  doc,
  index,
  phase,
  reduced,
  mediaRef,
}: {
  doc: DocumentoData;
  index: number;
  phase: IntroPhase;
  reduced: boolean;
  mediaRef: (el: HTMLDivElement | null) => void;
}) {
  const unfolded = phase !== "intro";
  const coordText = useCountUp(doc.coordValue, phase === "done" || reduced, 1100, index * 140);

  return (
   <a
      className="strip"
      href={`#${doc.id}`}
      aria-label={`Ir al documento de ${doc.title}`}
      style={{
        transform: unfolded ? "translateY(0)" : "translateY(120%)",
        opacity: unfolded ? 1 : 0,
        transitionDelay: phase === "unfolding" ? `${index * 140}ms` : "0ms",
      }}
    >
      <div className="strip-media" ref={mediaRef}>
        <img
          src={doc.springImage}
          alt=""
          className={phase === "done" ? "kb" : ""}
          style={phase === "done" ? undefined : { transform: unfolded
  ? "scale(1)"
  : "scale(1.05)"}}
        />
      </div>
      <span className="strip-coord" style={{ opacity: phase === "done" ? 1 : 0 }}>
        {doc.num} — <span className="coord-num">{coordText}</span>
        {doc.coordSuffix}
      </span>
    </a>
  );
}

export function Cover() {
  const { phase, typed, reduced } = useIntroSequence("VENA VIVA — REG. VV-2025");
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouseX = useRef(0);

  /* parallax: manipula los wrappers vía ref dentro de rAF, sin re-render */
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const apply = () => {
      const y = window.scrollY;
      if (y > window.innerHeight * 1.3) return;
      mediaRefs.current.forEach((el, i) => {
        if (!el) return;
        const { scrollF, mouseF } = PARALLAX[i];
        el.style.transform = `translate(${mouseX.current * mouseF}px, ${y * scrollF}px)`;
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };
    const onMouse = (e: MouseEvent) => {
      mouseX.current = (e.clientX / window.innerWidth - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const done = phase === "done";
  const words = ["Archivo", "de", "origen"];

  return (
    <section className="cover" id="portada">
      <div className="cover-strips">
        {DOCUMENTOS.map((doc, i) => (
          <Strip
            key={doc.id}
            doc={doc}
            index={i}
            phase={phase}
            reduced={reduced}
            mediaRef={(el) => (mediaRefs.current[i] = el)}
          />
        ))}
      </div>

      <svg className="stamp" viewBox="0 0 120 120" aria-hidden="true" style={{ opacity: done ? 1 : 0 }}>
        <defs>
          <path id="circ" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
        </defs>
        <circle cx="60" cy="60" r="54" />
        <circle cx="60" cy="60" r="34" />
        <text>
          <textPath href="#circ">REGISTRO DE MANANTIALES · VV-2025 ·</textPath>
        </text>
      </svg>

      <div className="cover-center">
        <div className="cover-reg">
          <span>{typed}</span>
          {!done && <span className="caret" />}
        </div>
        <h1 className="cover-title">
          {words.map((w, i) => (
            <span key={w}>
              <span
                className={`word ${phase !== "intro" || reduced ? "stamped" : ""}`}
                style={{ animationDelay: `${700 + i * 240}ms` }}
              >
                {w}
              </span>
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <div className="cover-sub" style={{ opacity: done ? 1 : 0, transform: done ? "none" : undefined }}>
          Tres manantiales · Tres documentos · Una consulta
        </div>
      </div>

      <div className="cover-cue" style={{ opacity: done ? 1 : 0 }}>
        <span>DESPLAZAR PARA ABRIR EL ARCHIVO</span>
        <span className="bar" />
      </div>
    </section>
  );
}
