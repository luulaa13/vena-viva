import tags from "../assets/tags.webp";
import type { DocumentoData } from "../types";

export function TopBar() {
  return (
    <div className="topbar">
      <b>VENA VIVA — ARCHIVO DE ORIGEN</b>
      <nav>
        <a href="#doc01">N°01</a>
        <a href="#doc02">N°02</a>
        <a href="#doc03">N°03</a>
        <a href="#consulta">CONSULTA</a>
        <a href="#anexo">ANEXO</a>
      </nav>
      <span className="reg">REG. VV-2025 · 3 DOCUMENTOS</span>
    </div>
  );
}

export function Documento({ doc }: { doc: DocumentoData }) {
  return (
    <section className="doc" id={doc.id}>
      <div className="doc-data">
        <span className="mono-label dim">{doc.region}</span>
        <div className="doc-num">{doc.num}</div>
        <div className="doc-title">{doc.title}</div>
        <div className="doc-coords">{doc.coords}</div>
        <table className="data">
          <tbody>
            {doc.rows.map(([k, v]) => (
              <tr key={k}>
                <td>{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="doc-cta">
          <a href="#consulta">→ VERIFICAR ESTA BOTELLA</a>
        </div>
      </div>
      <div className="doc-media">
        <div className="fig">
          <span className="fig-label">FIG. 1 — EL MANANTIAL</span>
          <img src={doc.springImage} alt={doc.springAlt} />
        </div>
        <div className="fig f2">
          <span className="fig-label">FIG. 2 — ESPÉCIMEN</span>
          <img src={doc.bottleImage} alt={doc.bottleAlt} />
        </div>
      </div>
    </section>
  );
}

export function IndexStrip({ right }: { right: string }) {
  return (
    <div className="index-strip">
      <span>ARCHIVO DE ORIGEN</span>
      <span>{right}</span>
    </div>
  );
}

export function Anexo() {
  return (
    <section className="anexo" id="anexo">
      <div className="anexo-img">
        <img src={tags} alt="Fichas de origen de la Source Collection" />
      </div>
      <div className="anexo-data">
        <span className="mono-label dim">ANEXO — SOURCE COLLECTION</span>
        <h2>Cada botella viaja con su ficha</h2>
        <p>
          Una ficha colgante numerada acompaña cada unidad: la fotografía del manantial por
          delante y, por detrás, el QR que abre este mismo archivo con el expediente de esa
          botella concreta.
        </p>
        <table className="data compact">
          <tbody>
            <tr><td>Contenido 01</td><td>Ubicación y área protegida</td></tr>
            <tr><td>Contenido 02</td><td>Análisis mineral del lote</td></tr>
            <tr><td>Contenido 03</td><td>Fecha de envasado</td></tr>
            <tr><td>Contenido 04</td><td>ID único de botella</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <span>
        <b>VENA VIVA</b> — AGUA DE MANANTIAL VOLCÁNICO
      </span>
      <span>PROYECTO DE PORTFOLIO · RETO 30 MARCAS · PRODUCTO Y WEB</span>
    </footer>
  );
}
