import { Cover } from "./components/Cover";
import { TopBar, Documento, IndexStrip, Anexo, Footer } from "./components/Archivo";
import { Consulta } from "./components/Consulta";
import { DOCUMENTOS } from "./data/archivo";

export default function App() {
  return (
    <>
      <TopBar />
      <Cover />
      {DOCUMENTOS.map((doc, i) => (
        <div key={doc.id}>
          <Documento doc={doc} />
          {doc.pais && i < DOCUMENTOS.length - 1 && <IndexStrip right={doc.pais} />}
        </div>
      ))}
      <Consulta />
      <Anexo />
      <Footer />
    </>
  );
}
