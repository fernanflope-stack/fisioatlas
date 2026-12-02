# FisioAtlas · instrucciones para Claude Code

App web (PWA) de patologías frecuentes en fisioterapia, organizada por regiones corporales
al estilo de un atlas de anatomía. Todo el contenido debe estar **basado en evidencia y actualizado**.
Idioma de la app y del contenido: **español de España**.

## Stack (coste de mantenimiento 0 €)

- **Astro** genera una web estática. Sin servidor, sin base de datos, sin cuentas de pago.
- Contenido en **Markdown** dentro de `src/content/patologias/<region>/<slug>.md`.
- Se publica gratis en **GitHub Pages** con `.github/workflows/deploy.yml` en cada push a `main`.
- PWA: `public/manifest.webmanifest` + `public/sw.js` (se instala en el móvil y funciona sin conexión).
- No añadas dependencias si no son imprescindibles: cada dependencia es mantenimiento.

## Comandos

```bash
npm install          # una vez
npm run dev          # servidor local en http://localhost:4321
npm run validar      # comprueba plantilla, citas y referencias de todas las fichas
npm run build        # valida + genera /dist (falla si alguna ficha no cumple)
```

## Estructura

```
src/
  content.config.ts          # esquema obligatorio del frontmatter (zod)
  content/patologias/<region>/<slug>.md
  data/regiones.ts           # lista de regiones y posición de cada punto en el mapa corporal
  components/MapaCorporal.astro
  pages/                     # index, region/[id], patologia/[...slug], buscar, acerca
scripts/validar-fichas.mjs   # validación de secciones y citas
plantillas/ficha.md          # plantilla para nuevas fichas
```

Regiones válidas (campo `region`): `cabeza-atm`, `cervical`, `hombro`, `codo`, `muneca-mano`,
`dorsal`, `lumbar`, `cadera-pelvis`, `rodilla`, `tobillo-pie`.

## Reglas de contenido (obligatorias)

1. **Copia `plantillas/ficha.md`** y respeta las 12 secciones `##` en este orden:
   Definición · Epidemiología · Etiología y factores de riesgo · Patogenia y fisiopatología ·
   Clínica · Exploración · Diagnóstico · Diagnóstico diferencial · Pruebas complementarias ·
   Abordaje fisioterapéutico · Pronóstico · Puntos clave.
2. **Busca la evidencia antes de escribir.** Orden de preferencia:
   guías de práctica clínica (JOSPT/APTA, KNGF, NICE, consensos BJSM) → consensos internacionales →
   revisiones sistemáticas y metaanálisis de los últimos ~8 años → ECA relevantes.
   Usa revisiones narrativas solo para conceptos o modelos.
3. **Cómo buscar en PubMed:**
   - Si tienes el conector de PubMed (herramientas `mcp__...PubMed...`), úsalo: `search_articles` + `get_article_metadata`.
   - Si no, usa la API gratuita E-utilities del NCBI:
     `curl "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=10&term=<consulta>"`
     y `curl "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=<pmids>"`.
     Para leer el resumen: `efetch.fcgi?db=pubmed&rettype=abstract&retmode=text&id=<pmid>`.
4. **Nunca inventes un PMID, DOI, cifra ni recomendación.** Cada referencia debe haberse
   comprobado en PubMed (título, autores, año, PMID y DOI). Si no encuentras apoyo para una
   afirmación concreta, quítala o redáctala como conocimiento general sin cifras.
5. **Cita en el texto con `[n]`** (o `[1], [3]`), donde `n` es la posición en `referencias`.
   Toda afirmación con cifras, recomendaciones de tratamiento o de pruebas lleva cita.
   El build convierte `[n]` en un enlace a la referencia.
6. Distingue lo que dicen las guías («se recomienda», «puede considerarse», «no se recomienda»)
   y la certeza de la evidencia. No exageres efectos.
7. `nivelEvidencia`: **alto** si hay guías de calidad y metaanálisis concordantes; **moderado** si
   hay discrepancias o certeza moderada; **bajo** si se basa sobre todo en consenso de expertos.
8. La sección **Diagnóstico** tiene tres partes: criterios diagnósticos (de un consenso o guía si existe),
   tabla de precisión de los tests (sensibilidad, especificidad o LR, cada fila con su cita; si no hay datos,
   pon «—» y no inventes) y razonamiento clínico (qué test sirve para descartar y cuál para confirmar).
9. `revisado`: fecha de hoy (AAAA-MM-DD). `banderasRojas`: siempre, específicas de la región.
10. Código CIE-11 (`cie11`) solo si lo has comprobado en https://icd.who.int/browse/es. Si no, omítelo.
11. Redacción clara para estudiantes y fisioterapeutas: frases cortas, sin copiar párrafos de los artículos
    (parafrasea siempre), tablas para el diagnóstico diferencial.
12. Ejecuta `npm run validar` al terminar y corrige todos los errores y avisos.

## Flujo para añadir una patología

Usa el comando `/nueva-patologia <nombre> <region>` (definido en `.claude/commands/`).

## Flujo para actualizar fichas

`/revisar-ficha <ruta>`: busca guías y revisiones publicadas después de la fecha `revisado`,
actualiza lo que haya cambiado y la fecha.

## Estilo de la interfaz

Lámina de atlas anatómico: fondo blanco, tinta casi negra, rojo músculo `--acento` como único
color de acento, mucho aire. Variables en `src/styles/global.css`; soporta modo oscuro.
Comprueba siempre la vista en móvil (390 px de ancho): sin scroll horizontal.
