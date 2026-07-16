import springTeide from "../assets/spring-teide.webp";
import springGarrotxa from "../assets/spring-garrotxa.webp";
import springChachani from "../assets/spring-chachani.webp";
import bottleTeide from "../assets/bottle-teide.webp";
import bottleGarrotxa from "../assets/bottle-garrotxa.webp";
import bottleChachani from "../assets/bottle-chachani.webp";
import type { BotellaData, DocumentoData } from "../types";

export const DOCUMENTOS: DocumentoData[] = [
  {
    id: "doc01",
    num: "N°01",
    region: "DOCUMENTO 01/03 — ESPAÑA",
    pais: "PÁG. 02 — CATALUÑA",
    title: "Manantial El Teide",
    coords: "28.2726°N 16.6423°O — TENERIFE, ESPAÑA",
    coordValue: 28.2726,
    coordSuffix: "°N",
    rows: [
      ["Extracción", "03.03.2025"],
      ["Altitud", "2.180 m"],
      ["Silicio", "45 mg/L"],
      ["Bicarbonato", "210 mg/L"],
      ["Base tallada", "Agujas de lava"],
    ],
    springImage: springTeide,
    bottleImage: bottleTeide,
    springAlt: "El Teide al atardecer, Tenerife",
    bottleAlt: "Botella Vena Viva del manantial El Teide",
  },
  {
    id: "doc02",
    num: "N°02",
    region: "DOCUMENTO 02/03 — ESPAÑA",
    pais: "PÁG. 03 — PERÚ",
    title: "Manantial Garrotxa",
    coords: "42.1712°N 2.4801°E — GIRONA, ESPAÑA",
    coordValue: 42.1712,
    coordSuffix: "°N",
    rows: [
      ["Extracción", "19.06.2025"],
      ["Altitud", "540 m"],
      ["Magnesio", "24 mg/L"],
      ["Bicarbonato", "196 mg/L"],
      ["Base tallada", "Columnas basálticas"],
    ],
    springImage: springGarrotxa,
    bottleImage: bottleGarrotxa,
    springAlt: "Conos volcánicos de la Garrotxa entre bosque, Girona",
    bottleAlt: "Botella Vena Viva del manantial Garrotxa",
  },
  {
    id: "doc03",
    num: "N°03",
    region: "DOCUMENTO 03/03 — PERÚ",
    pais: "",
    title: "Manantial Chachani",
    coords: "16.1940°S 71.5316°O — AREQUIPA, PERÚ",
    coordValue: 16.194,
    coordSuffix: "°S",
    rows: [
      ["Extracción", "02.09.2025"],
      ["Altitud", "3.480 m"],
      ["Silicio", "52 mg/L"],
      ["Bicarbonato", "224 mg/L"],
      ["Base tallada", "Bloques de sillar"],
    ],
    springImage: springChachani,
    bottleImage: bottleChachani,
    springAlt: "El volcán Chachani nevado, Arequipa",
    bottleAlt: "Botella Vena Viva del manantial Chachani",
  },
];

export const BOTELLAS_DB: Record<string, BotellaData> = {
  "VV-TEI-0417": {
    code: "VV-TEI-0417",
    manantial: "EL TEIDE",
    coords: "28.2726°N 16.6423°O · Tenerife, España",
    extraccion: "03.03.2025",
    envasado: "Planta Tenerife Norte",
    envasadoFecha: "08.03.2025",
    reuse: 4,
    photo: springTeide,
    minerales: { Silicio: 45, Bicarbonato: 210, Magnesio: 18, Calcio: 12, Potasio: 6, Sodio: 8 },
  },
  "VV-GAR-0892": {
    code: "VV-GAR-0892",
    manantial: "GARROTXA",
    coords: "42.1712°N 2.4801°E · Girona, España",
    extraccion: "19.06.2025",
    envasado: "Planta Garrotxa",
    envasadoFecha: "22.06.2025",
    reuse: 1,
    photo: springGarrotxa,
    minerales: { Silicio: 38, Bicarbonato: 196, Magnesio: 24, Calcio: 15, Potasio: 5, Sodio: 6 },
  },
  "VV-CHA-1204": {
    code: "VV-CHA-1204",
    manantial: "CHACHANI",
    coords: "16.1940°S 71.5316°O · Arequipa, Perú",
    extraccion: "02.09.2025",
    envasado: "Planta Arequipa",
    envasadoFecha: "05.09.2025",
    reuse: 9,
    photo: springChachani,
    minerales: { Silicio: 52, Bicarbonato: 224, Magnesio: 16, Calcio: 11, Potasio: 7, Sodio: 9 },
  },
};
