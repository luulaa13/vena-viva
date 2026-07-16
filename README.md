# Vena Viva — Archivo de Origen (React + TypeScript)

Landing en dirección "archivo geológico": portada a pantalla completa con secuencia
de entrada coreografiada, tres documentos (uno por manantial), verificador de
trazabilidad con resultado en formato expediente, y anexo de la Source Collection.

## Arrancar en local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build && npm run preview
```

## Estructura

```
src/
  assets/                fotos de manantial, botellas individuales, fichas
  components/
    Cover.tsx            portada: intro (typewriter → despliegue → sellos → contadores)
                         + parallax scroll/ratón vía refs (sin re-render por frame)
    Archivo.tsx          TopBar, Documento, IndexStrip, Anexo, Footer
    Consulta.tsx         verificador + Expediente (remonta con key={code})
  data/archivo.ts        DOCUMENTOS (los 3 manantiales) + BOTELLAS_DB (verificador)
  hooks/
    useIntroSequence.ts  orquesta las fases de la intro (intro → unfolding → done)
    useCountUp.ts        contador animado de coordenadas
  styles/global.css      sistema visual del archivo (retícula, mono, papel)
  types.ts
```

## Notas

- La secuencia de intro vive en `useIntroSequence` (fases) y los componentes solo
  leen la fase — la coreografía concreta (delays escalonados) va por estilos inline
  y `animationDelay`, de forma que las animaciones son CSS puro.
- El parallax de la portada manipula `ref.current.style.transform` dentro de
  `requestAnimationFrame`; React no re-renderiza durante el scroll.
- `prefers-reduced-motion` salta la intro y muestra el estado final directamente.
- Códigos de ejemplo del verificador: `VV-TEI-0417`, `VV-GAR-0892`, `VV-CHA-1204`.
