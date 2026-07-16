import { useEffect, useRef, useState } from "react";
import { BOTELLAS_DB } from "../data/archivo";
import type { BotellaData } from "../types";

const EXAMPLE_CODES = Object.keys(BOTELLAS_DB);

function ExpedienteRow({
  k,
  children,
  index,
}: {
  k: string;
  children: React.ReactNode;
  index: number;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120 + index * 130);
    return () => clearTimeout(t);
  }, [index]);
  return (
    <div className={`exp-row ${visible ? "in" : ""}`}>
      <span className="k">{k}</span>
      <span className="v">{children}</span>
    </div>
  );
}

function Expediente({ data }: { data: BotellaData }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    rootRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  return (
    <div id="result" className="show" ref={rootRef}>
      <div className="exp-head">
        <span className="t">EXPEDIENTE — {data.manantial}</span>
        <span className="code">{data.code}</span>
      </div>
      <div className="exp-grid">
        <div className="exp-photo">
          <span className="fig-label">FIG. — MANANTIAL</span>
          <img src={data.photo} alt="Fotografía del manantial de origen" />
        </div>
        <div className="exp-body">
          <ExpedienteRow k="Manantial" index={0}>
            <b>{data.manantial}</b> — {data.coords}
          </ExpedienteRow>
          <ExpedienteRow k="Extracción" index={1}>
            {data.extraccion}
          </ExpedienteRow>
          <ExpedienteRow k="Análisis (mg/L)" index={2}>
            <span className="mineral-line">
              {Object.entries(data.minerales).map(([name, val]) => (
                <span key={name}>
                  {name} <b>{val}</b>
                </span>
              ))}
            </span>
          </ExpedienteRow>
          <ExpedienteRow k="Envasado" index={3}>
            {data.envasado} — {data.envasadoFecha}
          </ExpedienteRow>
          <ExpedienteRow k="Ciclo del vidrio" index={4}>
            Reutilización nº <b>{data.reuse}</b> de 12 recomendadas
          </ExpedienteRow>
        </div>
      </div>
    </div>
  );
}

export function Consulta() {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [result, setResult] = useState<BotellaData | null>(null);

  function verify(code: string) {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setMessage({ text: "INTRODUCE UN NÚMERO O USA UN EJEMPLO.", ok: false });
      return;
    }
    const data = BOTELLAS_DB[normalized];
    if (data) {
      setMessage({ text: "✓ REGISTRO ENCONTRADO", ok: true });
      setResult(data);
    } else {
      setMessage({ text: "NÚMERO NO ENCONTRADO EN EL ARCHIVO.", ok: false });
      setResult(null);
    }
  }

  return (
    <section className="consulta" id="consulta">
      <div className="consulta-inner">
        <span className="mono-label dim">CONSULTA DE REGISTRO</span>
        <h2>¿Qué botella tienes en la mano?</h2>
        <p className="sub">
          Introduce el número grabado en la base de tu botella para abrir su expediente:
          manantial, fecha de extracción, análisis del lote y ciclo del vidrio.
        </p>

        <div className="form-row">
          <input
            id="code"
            type="text"
            placeholder="VV-TEI-0417"
            maxLength={12}
            aria-label="Número de botella"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") verify(value);
            }}
          />
          <button className="btn-verify" onClick={() => verify(value)}>
            CONSULTAR
          </button>
        </div>
        <div className="chips">
          {EXAMPLE_CODES.map((code) => (
            <button
              key={code}
              className="chip"
              onClick={() => {
                setValue(code);
                verify(code);
              }}
            >
              {code}
            </button>
          ))}
        </div>
        {message && (
          <div className={`verify-msg ${message.ok ? "ok" : "err"}`}>{message.text}</div>
        )}

        {result && <Expediente data={result} key={result.code} />}
      </div>
    </section>
  );
}
