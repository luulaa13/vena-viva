export interface Minerales {
  Silicio: number;
  Bicarbonato: number;
  Magnesio: number;
  Calcio: number;
  Potasio: number;
  Sodio: number;
}

export interface BotellaData {
  code: string;
  manantial: string;
  coords: string;
  extraccion: string;
  envasado: string;
  envasadoFecha: string;
  reuse: number;
  photo: string;
  minerales: Minerales;
}

export interface DocumentoData {
  id: string;
  num: string;
  region: string;
  pais: string;
  title: string;
  coords: string;
  /** Valor numérico de la coordenada principal, para el contador de la portada */
  coordValue: number;
  coordSuffix: string;
  rows: [string, string][];
  springImage: string;
  bottleImage: string;
  springAlt: string;
  bottleAlt: string;
}
